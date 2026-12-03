import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Effect, Schema, SchemaTransformation } from 'effect'

export const geofencesHandler = new Hono()
  .get(
    '/geofences/v2',
    describeRoute({
      description:
        'Gets all geofences of a project. \nResults can be filtered by using the query parameters.\nIndoor geofences with the `floor` properties\nmay be filtered by `floor[id]`, which specifies the ID of the venue associated with the geofence.\n',
      responses: {
        '200': {
          content: {
            'application/json': {
              example: {
                count: 2,
                data: [
                  {
                    geofence: {
                      definition: {
                        points: [
                          { lat: 52.5308398, lng: 13.38490035 },
                          { lat: 52.5408398, lng: 14.38490035 },
                          { lat: 53.5308398, lng: 13.39490035 },
                        ],
                      },
                      type: 'polygon',
                    },
                    id: 'd0c29690-5d26-4cf1-a37e-b7816e72cb99',
                  },
                  {
                    geofence: {
                      definition: {
                        center: { lat: 52.5308398, lng: 13.38490035 },
                        floor: { id: 'DM_82228', name: 'House 3' },
                        radius: 100,
                      },
                      description: 'This is a circular geofence',
                      name: '16fbc82c-88d1-4219-bfad-6e5de52688a2',
                      type: 'circle',
                    },
                    id: 'ff92eda0-3114-4640-b7e6-4ba641ae1124',
                  },
                ],
                pageToken: '027ffffea253d79fc',
              },
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    ...Schema.Struct({
                      count: Schema.Number.check(
                        Schema.isInt(),
                        Schema.isGreaterThanOrEqualTo(0),
                        Schema.isLessThanOrEqualTo(100),
                      )
                        .pipe(Schema.withDecodingDefault(Effect.succeed(100)))
                        .annotate({ description: 'The number of items in the response.' }),
                      pageToken: Schema.optionalKey(
                        Schema.String.annotate({
                          description:
                            'A token that can be used to retrieve the next page of the response.',
                        }),
                      ),
                    }).fields,
                    ...Schema.Struct({
                      data: Schema.optionalKey(
                        Schema.Array(
                          Schema.Struct({
                            geofence: Schema.Union([
                              Schema.Struct({
                                definition: Schema.Struct({
                                  center: Schema.Struct({
                                    lat: Schema.Number.check(
                                      Schema.isGreaterThanOrEqualTo(-90),
                                      Schema.isLessThanOrEqualTo(90),
                                    ).annotate({
                                      description:
                                        'Latitude in WGS-84 format, decimal representation ranging from -90 to 90.',
                                    }),
                                    lng: Schema.Number.check(
                                      Schema.isGreaterThanOrEqualTo(-180),
                                      Schema.isLessThanOrEqualTo(180),
                                    ).annotate({
                                      description:
                                        'Longitude in WGS-84 format, decimal representation ranging from -180 to 180.',
                                    }),
                                  }).annotate({
                                    description:
                                      'The coordinates of the center point of the circle.',
                                  }),
                                  floor: Schema.optionalKey(
                                    Schema.Struct({
                                      id: Schema.String.check(
                                        Schema.makeFilter((input) => [...input].length >= 1, {
                                          expected: 'a string of at least 1 character',
                                        }),
                                        Schema.makeFilter((input) => [...input].length <= 100, {
                                          expected: 'a string of at most 100 characters',
                                        }),
                                      ).annotate({ description: 'The building ID' }),
                                      level: Schema.optionalKey(
                                        Schema.Number.check(
                                          Schema.isGreaterThanOrEqualTo(-999),
                                          Schema.isLessThanOrEqualTo(999),
                                        ).annotate({
                                          description:
                                            'The floor of the geofence in integer format',
                                        }),
                                      ),
                                      name: Schema.String.check(
                                        Schema.makeFilter((input) => [...input].length >= 1, {
                                          expected: 'a string of at least 1 character',
                                        }),
                                        Schema.makeFilter((input) => [...input].length <= 255, {
                                          expected: 'a string of at most 255 characters',
                                        }),
                                      ).annotate({ description: 'The building name' }),
                                    }).annotate({
                                      description: 'The building associated with the geofence',
                                    }),
                                  ),
                                  radius: Schema.Number.check(
                                    Schema.isGreaterThanOrEqualTo(0),
                                  ).annotate({
                                    description: 'The radius of the circle in meters.',
                                  }),
                                }).annotate({
                                  description:
                                    'An object that defines the area of a circular geofence',
                                }),
                                description: Schema.optionalKey(
                                  Schema.String.check(
                                    Schema.makeFilter((input) => [...input].length <= 1000, {
                                      expected: 'a string of at most 1000 characters',
                                    }),
                                  ).annotate({
                                    description:
                                      'A description of the area that the geofence encloses and the purpose of the geofence.',
                                  }),
                                ),
                                name: Schema.optionalKey(
                                  Schema.String.check(
                                    Schema.makeFilter((input) => [...input].length <= 50, {
                                      expected: 'a string of at most 50 characters',
                                    }),
                                  ).annotate({
                                    description: 'A human-readable name of the geofence.',
                                  }),
                                ),
                                type: Schema.Literal('circle').annotate({
                                  description: 'The geofence type.',
                                }),
                              }),
                              Schema.Struct({
                                definition: Schema.Struct({
                                  floor: Schema.optionalKey(
                                    Schema.Struct({
                                      id: Schema.String.check(
                                        Schema.makeFilter((input) => [...input].length >= 1, {
                                          expected: 'a string of at least 1 character',
                                        }),
                                        Schema.makeFilter((input) => [...input].length <= 100, {
                                          expected: 'a string of at most 100 characters',
                                        }),
                                      ).annotate({ description: 'The building ID' }),
                                      level: Schema.optionalKey(
                                        Schema.Number.check(
                                          Schema.isGreaterThanOrEqualTo(-999),
                                          Schema.isLessThanOrEqualTo(999),
                                        ).annotate({
                                          description:
                                            'The floor of the geofence in integer format',
                                        }),
                                      ),
                                      name: Schema.String.check(
                                        Schema.makeFilter((input) => [...input].length >= 1, {
                                          expected: 'a string of at least 1 character',
                                        }),
                                        Schema.makeFilter((input) => [...input].length <= 255, {
                                          expected: 'a string of at most 255 characters',
                                        }),
                                      ).annotate({ description: 'The building name' }),
                                    }).annotate({
                                      description: 'The building associated with the geofence',
                                    }),
                                  ),
                                  points: Schema.Array(
                                    Schema.Struct({
                                      lat: Schema.Number.check(
                                        Schema.isGreaterThanOrEqualTo(-90),
                                        Schema.isLessThanOrEqualTo(90),
                                      ).annotate({
                                        description:
                                          'Latitude in WGS-84 format, decimal representation ranging from -90 to 90.',
                                      }),
                                      lng: Schema.Number.check(
                                        Schema.isGreaterThanOrEqualTo(-180),
                                        Schema.isLessThanOrEqualTo(180),
                                      ).annotate({
                                        description:
                                          'Longitude in WGS-84 format, decimal representation ranging from -180 to 180.',
                                      }),
                                    }),
                                  )
                                    .check(Schema.isMinLength(3), Schema.isMaxLength(10))
                                    .annotate({
                                      description:
                                        'An array of points that define the polygon. A minimum of three and a maximum of ten points is required.',
                                    }),
                                }).annotate({
                                  description:
                                    'An object that defines the area of a polygonal geofence.',
                                }),
                                description: Schema.optionalKey(
                                  Schema.String.check(
                                    Schema.makeFilter((input) => [...input].length <= 1000, {
                                      expected: 'a string of at most 1000 characters',
                                    }),
                                  ).annotate({
                                    description:
                                      'A description of the area that the geofence encloses and the purpose of the geofence.',
                                  }),
                                ),
                                name: Schema.optionalKey(
                                  Schema.String.check(
                                    Schema.makeFilter((input) => [...input].length <= 50, {
                                      expected: 'a string of at most 50 characters',
                                    }),
                                  ).annotate({
                                    description: 'A human-readable name of the geofence.',
                                  }),
                                ),
                                type: Schema.Literal('polygon').annotate({
                                  description: 'The geofence type.',
                                }),
                              }),
                              Schema.Struct({
                                definition: Schema.optionalKey(
                                  Schema.Struct({
                                    floor: Schema.optionalKey(
                                      Schema.Struct({
                                        id: Schema.String.check(
                                          Schema.makeFilter((input) => [...input].length >= 1, {
                                            expected: 'a string of at least 1 character',
                                          }),
                                          Schema.makeFilter((input) => [...input].length <= 100, {
                                            expected: 'a string of at most 100 characters',
                                          }),
                                        ).annotate({ description: 'The building ID' }),
                                        level: Schema.optionalKey(
                                          Schema.Number.check(
                                            Schema.isGreaterThanOrEqualTo(-999),
                                            Schema.isLessThanOrEqualTo(999),
                                          ).annotate({
                                            description:
                                              'The floor of the geofence in integer format',
                                          }),
                                        ),
                                        name: Schema.String.check(
                                          Schema.makeFilter((input) => [...input].length >= 1, {
                                            expected: 'a string of at least 1 character',
                                          }),
                                          Schema.makeFilter((input) => [...input].length <= 255, {
                                            expected: 'a string of at most 255 characters',
                                          }),
                                        ).annotate({ description: 'The building name' }),
                                      }).annotate({
                                        description: 'The building associated with the geofence',
                                      }),
                                    ),
                                    location: Schema.optionalKey(
                                      Schema.Struct({
                                        address: Schema.optionalKey(
                                          Schema.String.check(
                                            Schema.makeFilter((input) => [...input].length >= 1, {
                                              expected: 'a string of at least 1 character',
                                            }),
                                            Schema.makeFilter((input) => [...input].length <= 255, {
                                              expected: 'a string of at most 255 characters',
                                            }),
                                          ).annotate({ description: 'Address' }),
                                        ),
                                        country: Schema.optionalKey(
                                          Schema.String.check(
                                            Schema.makeFilter((input) => [...input].length >= 1, {
                                              expected: 'a string of at least 1 character',
                                            }),
                                            Schema.makeFilter((input) => [...input].length <= 255, {
                                              expected: 'a string of at most 255 characters',
                                            }),
                                          ).annotate({ description: 'Country' }),
                                        ),
                                        position: Schema.optionalKey(
                                          Schema.Struct({
                                            lat: Schema.Number.check(
                                              Schema.isGreaterThanOrEqualTo(-90),
                                              Schema.isLessThanOrEqualTo(90),
                                            ).annotate({
                                              description:
                                                'Latitude in WGS-84 format, decimal representation ranging from -90 to 90.',
                                            }),
                                            lng: Schema.Number.check(
                                              Schema.isGreaterThanOrEqualTo(-180),
                                              Schema.isLessThanOrEqualTo(180),
                                            ).annotate({
                                              description:
                                                'Longitude in WGS-84 format, decimal representation ranging from -180 to 180.',
                                            }),
                                          }).annotate({
                                            description: 'Coordinates for visualization purposes',
                                          }),
                                        ),
                                        room: Schema.optionalKey(
                                          Schema.String.check(
                                            Schema.makeFilter((input) => [...input].length >= 1, {
                                              expected: 'a string of at least 1 character',
                                            }),
                                            Schema.makeFilter((input) => [...input].length <= 100, {
                                              expected: 'a string of at most 100 characters',
                                            }),
                                          ).annotate({ description: 'The room ID' }),
                                        ),
                                      }).annotate({
                                        description: 'Details of the geofence location',
                                      }),
                                    ),
                                  }).annotate({
                                    description:
                                      'An object that defines the area of a POI geofence.',
                                  }),
                                ),
                                description: Schema.optionalKey(
                                  Schema.String.check(
                                    Schema.makeFilter((input) => [...input].length <= 1000, {
                                      expected: 'a string of at most 1000 characters',
                                    }),
                                  ).annotate({
                                    description:
                                      'A description of the area that the geofence encloses and the purpose of the geofence.',
                                  }),
                                ),
                                name: Schema.optionalKey(
                                  Schema.String.check(
                                    Schema.makeFilter((input) => [...input].length <= 50, {
                                      expected: 'a string of at most 50 characters',
                                    }),
                                  ).annotate({
                                    description: 'A human-readable name of the geofence.',
                                  }),
                                ),
                                trainingStatus: Schema.Struct({
                                  metadata: Schema.optionalKey(
                                    Schema.Struct({
                                      coordinate: Schema.optionalKey(
                                        Schema.Struct({
                                          lat: Schema.Number.check(
                                            Schema.isGreaterThanOrEqualTo(-90),
                                            Schema.isLessThanOrEqualTo(90),
                                          ).annotate({
                                            description:
                                              'Latitude in WGS-84 format, decimal representation ranging from -90 to 90.',
                                          }),
                                          lng: Schema.Number.check(
                                            Schema.isGreaterThanOrEqualTo(-180),
                                            Schema.isLessThanOrEqualTo(180),
                                          ).annotate({
                                            description:
                                              'Longitude in WGS-84 format, decimal representation ranging from -180 to 180.',
                                          }),
                                        }).annotate({ description: 'Training data position' }),
                                      ),
                                      timestamp: Schema.optionalKey(
                                        Schema.Number.check(
                                          Schema.isInt(),
                                          Schema.isGreaterThanOrEqualTo(2),
                                          Schema.isLessThanOrEqualTo(4102448400000),
                                        ).annotate({ description: 'Training data timestamp' }),
                                      ),
                                      trackingId: Schema.optionalKey(
                                        Schema.String.check(
                                          Schema.makeFilter((input) => [...input].length >= 1, {
                                            expected: 'a string of at least 1 character',
                                          }),
                                          Schema.makeFilter((input) => [...input].length <= 50, {
                                            expected: 'a string of at most 50 characters',
                                          }),
                                        ).annotate({
                                          description:
                                            'This is a unique ID associated with the device data in HERE Tracking. For physical devices the `trackingId` gets assigned to a device when the device is claimed by a user, and for virtual devices it is an external device ID along with the device project `appId`.',
                                        }),
                                      ),
                                      usedWlanApCount: Schema.Number.annotate({
                                        description:
                                          'The number of WLAN access point used in training',
                                      }),
                                    }),
                                  ),
                                  trained: Schema.Boolean.annotate({
                                    description: 'True if the POI geofence is trained',
                                  }),
                                }),
                                type: Schema.Literal('poi').annotate({
                                  description: 'The geofence type.',
                                }),
                              }),
                            ]),
                            id: Schema.String.check(Schema.isUUID()).annotate({
                              description: 'Geofence ID',
                            }),
                          }),
                        ),
                      ),
                    }).fields,
                  }).annotate({
                    description:
                      'Response body contains an array of geofence objects. `count` indicates the number of returned geofences, and `pageToken` indicates the next available page in the matching result set. If no geofences are found, an object with empty data array is returned.',
                  }),
                ),
              ),
            },
            'application/octet-stream': {
              example: '34 56 18 93 45 29 54 62 77 28 23 79 22',
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Array(Schema.Unknown).annotate({
                    description:
                      'Response body contains an array of geofence objects, `count` specifies the number of returned geofences,\nand `pageToken` indicates the next available page in the matching result set.\n\nIf no geofences are found, an object with empty data array is returned.\n',
                    jsonSchemaExamples: [
                      {
                        'response data as Protobuf binary, format as follows':
                          'message GeofenceMsg {\n  message GeofenceCircular {\n    //Latitude value\n    float lat = 1;\n    //Longitude value\n    float lng = 2;\n    //Center radius value\n    uint32 radius = 3;\n    //Geofence ID\n    string id = 4;\n  }\n  message GeofencePolygonal {\n    //Latitude value array\n    repeated float lat = 1;\n    //Longitude value array\n    repeated float lng = 2;\n    //Geofence ID\n    string id = 3;\n  }\n  //Circular geofence array\n  repeated GeofenceCircular circulars = 1;\n  //Polygonal geofence array\n  repeated GeofencePolygonal polygonals = 2;\n  //Page token\n  string pageToken = 3;\n}\n',
                      },
                    ],
                  }),
                ),
              ),
            },
          },
          description:
            "Response body contains an array of geofence objects, `count` specifies the number of returned geofences,\nand `pageToken` indicates the next available page in the matching result set.\n\nIf no geofences are found, an object with empty data array is returned.\nResponse content type can be either JSON or protobuf depending on the 'Content-Type' request header.\n",
        },
        '400': {
          content: {
            'application/json': {
              example: {
                code: 400,
                details: { hereErrorCode: 400306 },
                error: 'Bad request',
                id: '5771b3d4-95ae-4959-ac63-fbaa3d5d06ee-lds2',
                message:
                  'The request object is in an incorrect format or has values that are invalid or out of range.',
              },
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    code: Schema.Number.check(Schema.isInt()).annotate({
                      description: 'An HTTP status code',
                    }),
                    details: Schema.optionalKey(
                      Schema.Unknown.annotate({
                        description:
                          'An optional object containing more information about the error',
                      }),
                    ),
                    error: Schema.String.annotate({ description: 'An HTTP error description' }),
                    id: Schema.String.check(Schema.isUUID()).annotate({
                      description: 'An error ID that allows you to trace the error details',
                    }),
                    message: Schema.optionalKey(
                      Schema.String.annotate({
                        description: 'Descriptive text that explains the error',
                      }),
                    ),
                  }),
                ),
              ),
            },
          },
          description:
            'Bad request\n\nThe request object is in an incorrect format or has values that are invalid or out of range.\n\nIf available, further error details are provided in the response body.\n',
        },
        '401': {
          content: {
            'application/json': {
              example: {
                code: 401,
                details: { hereErrorCode: 401306 },
                error: 'Unauthorized',
                id: '5771b3d4-95ae-4959-ac63-fbaa3d5d06ee-lds2',
                message: 'The provided credentials are not valid.',
              },
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    code: Schema.Number.check(Schema.isInt()).annotate({
                      description: 'An HTTP status code',
                    }),
                    details: Schema.optionalKey(
                      Schema.Unknown.annotate({
                        description:
                          'An optional object containing more information about the error',
                      }),
                    ),
                    error: Schema.String.annotate({ description: 'An HTTP error description' }),
                    id: Schema.String.check(Schema.isUUID()).annotate({
                      description: 'An error ID that allows you to trace the error details',
                    }),
                    message: Schema.optionalKey(
                      Schema.String.annotate({
                        description: 'Descriptive text that explains the error',
                      }),
                    ),
                  }),
                ),
              ),
            },
          },
          description:
            'Unauthorized\n\nThe request did not provide correct authentication details\n',
        },
        '403': {
          content: {
            'application/json': {
              example: {
                code: 403,
                details: { hereErrorCode: 403306 },
                error: 'Forbidden',
                id: '5771b3d4-95ae-4959-ac63-fbaa3d5d06ee-lds2',
                message: 'The account does not have the correct privileges.',
              },
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    code: Schema.Number.check(Schema.isInt()).annotate({
                      description: 'An HTTP status code',
                    }),
                    details: Schema.optionalKey(
                      Schema.Unknown.annotate({
                        description:
                          'An optional object containing more information about the error',
                      }),
                    ),
                    error: Schema.String.annotate({ description: 'An HTTP error description' }),
                    id: Schema.String.check(Schema.isUUID()).annotate({
                      description: 'An error ID that allows you to trace the error details',
                    }),
                    message: Schema.optionalKey(
                      Schema.String.annotate({
                        description: 'Descriptive text that explains the error',
                      }),
                    ),
                  }),
                ),
              ),
            },
          },
          description: 'Forbidden\n\nThe account does not have the correct privileges\n',
        },
      },
      security: [{ Bearer: [] }],
      summary: 'Gets all geofences',
      tags: ['Geofences'],
    }),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          projectId: Schema.optionalKey(
            Schema.String.check(
              Schema.makeFilter((input) => [...input].length >= 1, {
                expected: 'a string of at least 1 character',
              }),
              Schema.makeFilter((input) => [...input].length <= 50, {
                expected: 'a string of at most 50 characters',
              }),
            ).annotate({
              description:
                'Project ID.\nAny HERE Tracking user must be a member of a Tracking project.\nThe project ID can be implicitly resolved if the user calling the API is a member of a single project.\nIf the user is a member of multiple projects, the `projectId` query parameter needs to be specified explicitly.\n',
            }),
          ),
          pageToken: Schema.optionalKey(Schema.String),
          count: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(
              Schema.isInt(),
              Schema.isGreaterThanOrEqualTo(1),
              Schema.isLessThanOrEqualTo(100),
            )
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(100))),
          floor: Schema.optionalKey(
            Schema.Union([
              Schema.Struct({
                id: Schema.optionalKey(
                  Schema.String.check(
                    Schema.makeFilter((input) => [...input].length >= 1, {
                      expected: 'a string of at least 1 character',
                    }),
                    Schema.makeFilter((input) => [...input].length <= 100, {
                      expected: 'a string of at most 100 characters',
                    }),
                  ).annotate({
                    description: 'ID of the venue, which is associated with the geofence',
                  }),
                ),
              }),
              Schema.Literal('null').annotate({
                description:
                  'Null option can be used to query for geofences without a floor property',
              }),
            ]),
          ),
          type: Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(Schema.Array(Schema.Literals(['circle', 'polygon', 'poi']))),
            ),
          ),
          bbox: Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(
                Schema.Array(
                  Schema.String.check(
                    Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
                  )
                    .pipe(
                      Schema.decodeTo(
                        Schema.Finite,
                        SchemaTransformation.transform({
                          decode: (input) => Number(input),
                          encode: (output) => String(output),
                        }),
                      ),
                    )
                    .check(Schema.isGreaterThanOrEqualTo(-180), Schema.isLessThanOrEqualTo(180))
                    .annotate({
                      description: 'Latitude and longitude of Northwest and Southeast corners.',
                    }),
                ).check(Schema.isBetweenLength(4, 4)),
              ),
            ),
          ),
          fields: Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(Schema.Array(Schema.String)),
            ),
          ),
        }),
      ),
    ),
    validator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({ 'x-request-id': Schema.optionalKey(Schema.String.check(Schema.isUUID())) }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/geofences/v2',
    describeRoute({
      description:
        'One can specify a geofence as a circle, as a polygon or as POI (Point of Interest). One can also\nassign a name and a description to each geofence to help identify them.\n\nCircle\n---\n\nSpecify coordinates of the center point of the circle and a radius in\nmeters.\n\n```json\n    {\n      "name": "Home",\n      "type": "circle",\n      "definition": {\n        "center": {\n          "lat": 52.5308398,\n          "lng": 13.38490035\n        },\n        "radius": 100\n      },\n      "description": "Small area around my house."\n    }\n```\n\nPolygon\n---\n\nSpecify an array of points. A minimum of three points is required.\n\n*NOTE: If the array of points does not describe a closed polygon, the polygon is\nautomatically closed between the last and first points.*\n\n```json\n    {\n      "name": "Work",\n      "type": "polygon",\n      "definition": {\n        "points": [{\n          "lat": 52.5308398,\n          "lng": 13.38490035\n        }, {\n          "lat": 52.530443,\n          "lng": 13.38482003\n        }, {\n          "lat": 52.5308298,\n          "lng": 13.38492235\n        }]\n      },\n      "description": "The area around work."\n    }\n```\n\nIndoor geofence\n---\n\nCircular and polygonal geofences can be both outdoors and indoors.\nTo create a `circular` `indoor` geofence, add the `floor` property to the request body.\n\n```json\n    {\n      "name": "Office indoor",\n      "type": "circle",\n      "definition": {\n        "center": {\n          "lat": 52.5308398,\n          "lng": 13.38490035\n        },\n        "radius": 20,\n        "floor": {\n          "level": 2,\n          "id": "DM_1234",\n          "name": "Office floor 2"\n        }\n      },\n      "description": "Floor 2 of the office."\n    }\n\n```\n\nPOI geofence\n---\n\nSpecify location details of a POI geofence for its initial creation.\n\nAfter the POI geofence has been created, it will need to be trained.\nThe POI geofence boundary is defined using radio measurements.\nThe POI geofence is trained using a telemetry \nthat a device has ingested while being at this desired point of interest.\n\nFor a trained POI geofence, an associated device is considered to be inside the \ngeofence when the radio measurements of the device-ingested telemetry and \nthe training data match.\n\n```json\n    {\n      "name": "POI room in the office",\n      "type": "poi",\n      "definition": {\n        "location": {\n          "room": ROOM_201,\n          "address": Invalidenstrasse 116,\n          "country": Germany,\n          "position": {\n            "lat": 52.5308398,\n            "lng": 13.38490035\n          }\n        },\n        "floor": {\n          "level": 2,\n          "id": "DM_1234",\n          "name": "Office floor 2"\n        }\n      },\n      "description": "A room where goods should be delivered."\n    }\n```\n\nSuccessful requests have the HTTP status 201 and the response body provides\nthe ID of the created geofence.\n',
      responses: {
        '201': {
          content: {
            'application/json': {
              example: { id: '0d994f31-ceea-42e4-96a5-4484585c3802' },
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    id: Schema.String.check(Schema.isUUID()).annotate({
                      description: 'Geofence ID',
                    }),
                    message: Schema.optionalKey(Schema.String),
                  }),
                ),
              ),
            },
          },
          description: 'Created\n\nThe geofence was successfully created.\n',
        },
        '400': {
          content: {
            'application/json': {
              example: {
                code: 400,
                details: { hereErrorCode: 400306 },
                error: 'Bad request',
                id: '5771b3d4-95ae-4959-ac63-fbaa3d5d06ee-lds2',
                message:
                  'The request object is in an incorrect format or has values that are invalid or out of range.',
              },
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    code: Schema.Number.check(Schema.isInt()).annotate({
                      description: 'An HTTP status code',
                    }),
                    details: Schema.optionalKey(
                      Schema.Unknown.annotate({
                        description:
                          'An optional object containing more information about the error',
                      }),
                    ),
                    error: Schema.String.annotate({ description: 'An HTTP error description' }),
                    id: Schema.String.check(Schema.isUUID()).annotate({
                      description: 'An error ID that allows you to trace the error details',
                    }),
                    message: Schema.optionalKey(
                      Schema.String.annotate({
                        description: 'Descriptive text that explains the error',
                      }),
                    ),
                  }),
                ),
              ),
            },
          },
          description:
            'Bad request\n\nThe request object is in an incorrect format or has values that are invalid or out of range.\n\nIf available, further error details are provided in the response body.\n',
        },
        '401': {
          content: {
            'application/json': {
              example: {
                code: 401,
                details: { hereErrorCode: 401306 },
                error: 'Unauthorized',
                id: '5771b3d4-95ae-4959-ac63-fbaa3d5d06ee-lds2',
                message: 'The provided credentials are not valid.',
              },
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    code: Schema.Number.check(Schema.isInt()).annotate({
                      description: 'An HTTP status code',
                    }),
                    details: Schema.optionalKey(
                      Schema.Unknown.annotate({
                        description:
                          'An optional object containing more information about the error',
                      }),
                    ),
                    error: Schema.String.annotate({ description: 'An HTTP error description' }),
                    id: Schema.String.check(Schema.isUUID()).annotate({
                      description: 'An error ID that allows you to trace the error details',
                    }),
                    message: Schema.optionalKey(
                      Schema.String.annotate({
                        description: 'Descriptive text that explains the error',
                      }),
                    ),
                  }),
                ),
              ),
            },
          },
          description:
            'Unauthorized\n\nThe request did not provide correct authentication details\n',
        },
        '403': {
          content: {
            'application/json': {
              example: {
                code: 403,
                details: { hereErrorCode: 403306 },
                error: 'Forbidden',
                id: '5771b3d4-95ae-4959-ac63-fbaa3d5d06ee-lds2',
                message: 'The account does not have the correct privileges.',
              },
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    code: Schema.Number.check(Schema.isInt()).annotate({
                      description: 'An HTTP status code',
                    }),
                    details: Schema.optionalKey(
                      Schema.Unknown.annotate({
                        description:
                          'An optional object containing more information about the error',
                      }),
                    ),
                    error: Schema.String.annotate({ description: 'An HTTP error description' }),
                    id: Schema.String.check(Schema.isUUID()).annotate({
                      description: 'An error ID that allows you to trace the error details',
                    }),
                    message: Schema.optionalKey(
                      Schema.String.annotate({
                        description: 'Descriptive text that explains the error',
                      }),
                    ),
                  }),
                ),
              ),
            },
          },
          description: 'Forbidden\n\nThe account does not have the correct privileges\n',
        },
      },
      security: [{ Bearer: [] }],
      summary: 'Creates a geofence',
      tags: ['Geofences'],
    }),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          projectId: Schema.optionalKey(
            Schema.String.check(
              Schema.makeFilter((input) => [...input].length >= 1, {
                expected: 'a string of at least 1 character',
              }),
              Schema.makeFilter((input) => [...input].length <= 50, {
                expected: 'a string of at most 50 characters',
              }),
            ).annotate({
              description:
                'Project ID.\nAny HERE Tracking user must be a member of a Tracking project.\nThe project ID can be implicitly resolved if the user calling the API is a member of a single project.\nIf the user is a member of multiple projects, the `projectId` query parameter needs to be specified explicitly.\n',
            }),
          ),
        }),
      ),
    ),
    validator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({ 'x-request-id': Schema.optionalKey(Schema.String.check(Schema.isUUID())) }),
      ),
    ),
    validator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Union([
          Schema.Struct({
            definition: Schema.Struct({
              center: Schema.Struct({
                lat: Schema.Number.check(
                  Schema.isGreaterThanOrEqualTo(-90),
                  Schema.isLessThanOrEqualTo(90),
                ).annotate({
                  description:
                    'Latitude in WGS-84 format, decimal representation ranging from -90 to 90.',
                }),
                lng: Schema.Number.check(
                  Schema.isGreaterThanOrEqualTo(-180),
                  Schema.isLessThanOrEqualTo(180),
                ).annotate({
                  description:
                    'Longitude in WGS-84 format, decimal representation ranging from -180 to 180.',
                }),
              }).annotate({ description: 'The coordinates of the center point of the circle.' }),
              floor: Schema.optionalKey(
                Schema.Struct({
                  id: Schema.String.check(
                    Schema.makeFilter((input) => [...input].length >= 1, {
                      expected: 'a string of at least 1 character',
                    }),
                    Schema.makeFilter((input) => [...input].length <= 100, {
                      expected: 'a string of at most 100 characters',
                    }),
                  ).annotate({ description: 'The building ID' }),
                  level: Schema.optionalKey(
                    Schema.Number.check(
                      Schema.isGreaterThanOrEqualTo(-999),
                      Schema.isLessThanOrEqualTo(999),
                    ).annotate({ description: 'The floor of the geofence in integer format' }),
                  ),
                  name: Schema.String.check(
                    Schema.makeFilter((input) => [...input].length >= 1, {
                      expected: 'a string of at least 1 character',
                    }),
                    Schema.makeFilter((input) => [...input].length <= 255, {
                      expected: 'a string of at most 255 characters',
                    }),
                  ).annotate({ description: 'The building name' }),
                }).annotate({ description: 'The building associated with the geofence' }),
              ),
              radius: Schema.Number.check(Schema.isGreaterThanOrEqualTo(0)).annotate({
                description: 'The radius of the circle in meters.',
              }),
            }).annotate({ description: 'An object that defines the area of a circular geofence' }),
            description: Schema.optionalKey(
              Schema.String.check(
                Schema.makeFilter((input) => [...input].length <= 1000, {
                  expected: 'a string of at most 1000 characters',
                }),
              ).annotate({
                description:
                  'A description of the area that the geofence encloses and the purpose of the geofence.',
              }),
            ),
            name: Schema.optionalKey(
              Schema.String.check(
                Schema.makeFilter((input) => [...input].length <= 50, {
                  expected: 'a string of at most 50 characters',
                }),
              ).annotate({ description: 'A human-readable name of the geofence.' }),
            ),
            type: Schema.Literal('circle').annotate({ description: 'The geofence type.' }),
          }),
          Schema.Struct({
            definition: Schema.Struct({
              floor: Schema.optionalKey(
                Schema.Struct({
                  id: Schema.String.check(
                    Schema.makeFilter((input) => [...input].length >= 1, {
                      expected: 'a string of at least 1 character',
                    }),
                    Schema.makeFilter((input) => [...input].length <= 100, {
                      expected: 'a string of at most 100 characters',
                    }),
                  ).annotate({ description: 'The building ID' }),
                  level: Schema.optionalKey(
                    Schema.Number.check(
                      Schema.isGreaterThanOrEqualTo(-999),
                      Schema.isLessThanOrEqualTo(999),
                    ).annotate({ description: 'The floor of the geofence in integer format' }),
                  ),
                  name: Schema.String.check(
                    Schema.makeFilter((input) => [...input].length >= 1, {
                      expected: 'a string of at least 1 character',
                    }),
                    Schema.makeFilter((input) => [...input].length <= 255, {
                      expected: 'a string of at most 255 characters',
                    }),
                  ).annotate({ description: 'The building name' }),
                }).annotate({ description: 'The building associated with the geofence' }),
              ),
              points: Schema.Array(
                Schema.Struct({
                  lat: Schema.Number.check(
                    Schema.isGreaterThanOrEqualTo(-90),
                    Schema.isLessThanOrEqualTo(90),
                  ).annotate({
                    description:
                      'Latitude in WGS-84 format, decimal representation ranging from -90 to 90.',
                  }),
                  lng: Schema.Number.check(
                    Schema.isGreaterThanOrEqualTo(-180),
                    Schema.isLessThanOrEqualTo(180),
                  ).annotate({
                    description:
                      'Longitude in WGS-84 format, decimal representation ranging from -180 to 180.',
                  }),
                }),
              )
                .check(Schema.isMinLength(3), Schema.isMaxLength(10))
                .annotate({
                  description:
                    'An array of points that define the polygon. A minimum of three and a maximum of ten points is required.',
                }),
            }).annotate({
              description: 'An object that defines the area of a polygonal geofence.',
            }),
            description: Schema.optionalKey(
              Schema.String.check(
                Schema.makeFilter((input) => [...input].length <= 1000, {
                  expected: 'a string of at most 1000 characters',
                }),
              ).annotate({
                description:
                  'A description of the area that the geofence encloses and the purpose of the geofence.',
              }),
            ),
            name: Schema.optionalKey(
              Schema.String.check(
                Schema.makeFilter((input) => [...input].length <= 50, {
                  expected: 'a string of at most 50 characters',
                }),
              ).annotate({ description: 'A human-readable name of the geofence.' }),
            ),
            type: Schema.Literal('polygon').annotate({ description: 'The geofence type.' }),
          }),
          Schema.Struct({
            definition: Schema.optionalKey(
              Schema.Struct({
                floor: Schema.optionalKey(
                  Schema.Struct({
                    id: Schema.String.check(
                      Schema.makeFilter((input) => [...input].length >= 1, {
                        expected: 'a string of at least 1 character',
                      }),
                      Schema.makeFilter((input) => [...input].length <= 100, {
                        expected: 'a string of at most 100 characters',
                      }),
                    ).annotate({ description: 'The building ID' }),
                    level: Schema.optionalKey(
                      Schema.Number.check(
                        Schema.isGreaterThanOrEqualTo(-999),
                        Schema.isLessThanOrEqualTo(999),
                      ).annotate({ description: 'The floor of the geofence in integer format' }),
                    ),
                    name: Schema.String.check(
                      Schema.makeFilter((input) => [...input].length >= 1, {
                        expected: 'a string of at least 1 character',
                      }),
                      Schema.makeFilter((input) => [...input].length <= 255, {
                        expected: 'a string of at most 255 characters',
                      }),
                    ).annotate({ description: 'The building name' }),
                  }).annotate({ description: 'The building associated with the geofence' }),
                ),
                location: Schema.optionalKey(
                  Schema.Struct({
                    address: Schema.optionalKey(
                      Schema.String.check(
                        Schema.makeFilter((input) => [...input].length >= 1, {
                          expected: 'a string of at least 1 character',
                        }),
                        Schema.makeFilter((input) => [...input].length <= 255, {
                          expected: 'a string of at most 255 characters',
                        }),
                      ).annotate({ description: 'Address' }),
                    ),
                    country: Schema.optionalKey(
                      Schema.String.check(
                        Schema.makeFilter((input) => [...input].length >= 1, {
                          expected: 'a string of at least 1 character',
                        }),
                        Schema.makeFilter((input) => [...input].length <= 255, {
                          expected: 'a string of at most 255 characters',
                        }),
                      ).annotate({ description: 'Country' }),
                    ),
                    position: Schema.optionalKey(
                      Schema.Struct({
                        lat: Schema.Number.check(
                          Schema.isGreaterThanOrEqualTo(-90),
                          Schema.isLessThanOrEqualTo(90),
                        ).annotate({
                          description:
                            'Latitude in WGS-84 format, decimal representation ranging from -90 to 90.',
                        }),
                        lng: Schema.Number.check(
                          Schema.isGreaterThanOrEqualTo(-180),
                          Schema.isLessThanOrEqualTo(180),
                        ).annotate({
                          description:
                            'Longitude in WGS-84 format, decimal representation ranging from -180 to 180.',
                        }),
                      }).annotate({ description: 'Coordinates for visualization purposes' }),
                    ),
                    room: Schema.optionalKey(
                      Schema.String.check(
                        Schema.makeFilter((input) => [...input].length >= 1, {
                          expected: 'a string of at least 1 character',
                        }),
                        Schema.makeFilter((input) => [...input].length <= 100, {
                          expected: 'a string of at most 100 characters',
                        }),
                      ).annotate({ description: 'The room ID' }),
                    ),
                  }).annotate({ description: 'Details of the geofence location' }),
                ),
              }).annotate({ description: 'An object that defines the area of a POI geofence.' }),
            ),
            description: Schema.optionalKey(
              Schema.String.check(
                Schema.makeFilter((input) => [...input].length <= 1000, {
                  expected: 'a string of at most 1000 characters',
                }),
              ).annotate({
                description:
                  'A description of the area that the geofence encloses and the purpose of the geofence.',
              }),
            ),
            name: Schema.optionalKey(
              Schema.String.check(
                Schema.makeFilter((input) => [...input].length <= 50, {
                  expected: 'a string of at most 50 characters',
                }),
              ).annotate({ description: 'A human-readable name of the geofence.' }),
            ),
            type: Schema.Literal('poi').annotate({ description: 'The geofence type.' }),
          }),
        ]),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/geofences/v2',
    describeRoute({
      description:
        'Deletes all geofences of a project.\n\nIf a geofence is associated with a stock rule, the rule will also be deleted.\n\nNote that one needs to supply an HTTP header `x-confirm` with the value `true` to force the deletion. \nIf the header is not provided, the request will fail.\n',
      responses: {
        '204': {
          description:
            'Successful (no content)\n\nAll geofence definitions were successfully deleted.\n',
        },
        '400': {
          content: {
            'application/json': {
              example: {
                code: 400,
                details: { hereErrorCode: 400306 },
                error: 'Bad request',
                id: '5771b3d4-95ae-4959-ac63-fbaa3d5d06ee-lds2',
                message:
                  'The request object is in an incorrect format or has values that are invalid or out of range.',
              },
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    code: Schema.Number.check(Schema.isInt()).annotate({
                      description: 'An HTTP status code',
                    }),
                    details: Schema.optionalKey(
                      Schema.Unknown.annotate({
                        description:
                          'An optional object containing more information about the error',
                      }),
                    ),
                    error: Schema.String.annotate({ description: 'An HTTP error description' }),
                    id: Schema.String.check(Schema.isUUID()).annotate({
                      description: 'An error ID that allows you to trace the error details',
                    }),
                    message: Schema.optionalKey(
                      Schema.String.annotate({
                        description: 'Descriptive text that explains the error',
                      }),
                    ),
                  }),
                ),
              ),
            },
          },
          description:
            'Bad request\n\nThe request object is in an incorrect format or has values that are invalid or out of range.\n\nIf available, further error details are provided in the response body.\n',
        },
        '401': {
          content: {
            'application/json': {
              example: {
                code: 401,
                details: { hereErrorCode: 401306 },
                error: 'Unauthorized',
                id: '5771b3d4-95ae-4959-ac63-fbaa3d5d06ee-lds2',
                message: 'The provided credentials are not valid.',
              },
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    code: Schema.Number.check(Schema.isInt()).annotate({
                      description: 'An HTTP status code',
                    }),
                    details: Schema.optionalKey(
                      Schema.Unknown.annotate({
                        description:
                          'An optional object containing more information about the error',
                      }),
                    ),
                    error: Schema.String.annotate({ description: 'An HTTP error description' }),
                    id: Schema.String.check(Schema.isUUID()).annotate({
                      description: 'An error ID that allows you to trace the error details',
                    }),
                    message: Schema.optionalKey(
                      Schema.String.annotate({
                        description: 'Descriptive text that explains the error',
                      }),
                    ),
                  }),
                ),
              ),
            },
          },
          description:
            'Unauthorized\n\nThe request did not provide correct authentication details\n',
        },
        '403': {
          content: {
            'application/json': {
              example: {
                code: 403,
                details: { hereErrorCode: 403306 },
                error: 'Forbidden',
                id: '5771b3d4-95ae-4959-ac63-fbaa3d5d06ee-lds2',
                message: 'The account does not have the correct privileges.',
              },
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    code: Schema.Number.check(Schema.isInt()).annotate({
                      description: 'An HTTP status code',
                    }),
                    details: Schema.optionalKey(
                      Schema.Unknown.annotate({
                        description:
                          'An optional object containing more information about the error',
                      }),
                    ),
                    error: Schema.String.annotate({ description: 'An HTTP error description' }),
                    id: Schema.String.check(Schema.isUUID()).annotate({
                      description: 'An error ID that allows you to trace the error details',
                    }),
                    message: Schema.optionalKey(
                      Schema.String.annotate({
                        description: 'Descriptive text that explains the error',
                      }),
                    ),
                  }),
                ),
              ),
            },
          },
          description: 'Forbidden\n\nThe account does not have the correct privileges\n',
        },
      },
      security: [{ Bearer: [] }],
      summary: 'Deletes all geofences',
      tags: ['Geofences'],
    }),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          projectId: Schema.optionalKey(
            Schema.String.check(
              Schema.makeFilter((input) => [...input].length >= 1, {
                expected: 'a string of at least 1 character',
              }),
              Schema.makeFilter((input) => [...input].length <= 50, {
                expected: 'a string of at most 50 characters',
              }),
            ).annotate({
              description:
                'Project ID.\nAny HERE Tracking user must be a member of a Tracking project.\nThe project ID can be implicitly resolved if the user calling the API is a member of a single project.\nIf the user is a member of multiple projects, the `projectId` query parameter needs to be specified explicitly.\n',
            }),
          ),
        }),
      ),
    ),
    validator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'x-request-id': Schema.optionalKey(Schema.String.check(Schema.isUUID())),
          'x-confirm': Schema.Literal('true'),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/geofences/v2/health',
    describeRoute({
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    message: Schema.optionalKey(
                      Schema.String.annotate({ description: 'Health status' }),
                    ),
                  }).annotate({ jsonSchemaExamples: [{ message: 'healthy' }] }),
                ),
              ),
            },
          },
          description: 'OK\n\nThe service is performing as expected\n',
        },
        '500': {
          description: 'Service unavailable\n\nThe service is not performing as expected\n',
        },
      },
      security: [],
      summary: 'Gets service health',
      tags: ['Geofences'],
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/geofences/v2/trainingTest',
    describeRoute({
      description:
        'Checks if a POI geofence training is possible with the given request parameters.\n\nThe request body contains a training data sample in form of either a device tracking ID \nalong with a specific time range for the ingested device telemetry or a WLAN scan.\n',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    metadata: Schema.optionalKey(
                      Schema.Struct({
                        coordinate: Schema.optionalKey(
                          Schema.Struct({
                            lat: Schema.Number.check(
                              Schema.isGreaterThanOrEqualTo(-90),
                              Schema.isLessThanOrEqualTo(90),
                            ).annotate({
                              description:
                                'Latitude in WGS-84 format, decimal representation ranging from -90 to 90.',
                            }),
                            lng: Schema.Number.check(
                              Schema.isGreaterThanOrEqualTo(-180),
                              Schema.isLessThanOrEqualTo(180),
                            ).annotate({
                              description:
                                'Longitude in WGS-84 format, decimal representation ranging from -180 to 180.',
                            }),
                          }).annotate({ description: 'Training data position' }),
                        ),
                        timestamp: Schema.optionalKey(
                          Schema.Number.check(
                            Schema.isInt(),
                            Schema.isGreaterThanOrEqualTo(2),
                            Schema.isLessThanOrEqualTo(4102448400000),
                          ).annotate({ description: 'Training data timestamp' }),
                        ),
                        trackingId: Schema.optionalKey(
                          Schema.String.check(
                            Schema.makeFilter((input) => [...input].length >= 1, {
                              expected: 'a string of at least 1 character',
                            }),
                            Schema.makeFilter((input) => [...input].length <= 50, {
                              expected: 'a string of at most 50 characters',
                            }),
                          ).annotate({
                            description:
                              'This is a unique ID associated with the device data in HERE Tracking. For physical devices the `trackingId` gets assigned to a device when the device is claimed by a user, and for virtual devices it is an external device ID along with the device project `appId`.',
                          }),
                        ),
                        usedWlanApCount: Schema.Number.annotate({
                          description: 'The number of WLAN access point used in training',
                        }),
                      }),
                    ),
                    reason: Schema.optionalKey(Schema.String),
                    success: Schema.Boolean,
                  }),
                ),
              ),
            },
          },
          description:
            'Returns an object indicating if the training is possible with the given parameters\n',
        },
        '400': {
          content: {
            'application/json': {
              example: {
                code: 400,
                details: { hereErrorCode: 400306 },
                error: 'Bad request',
                id: '5771b3d4-95ae-4959-ac63-fbaa3d5d06ee-lds2',
                message:
                  'The request object is in an incorrect format or has values that are invalid or out of range.',
              },
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    code: Schema.Number.check(Schema.isInt()).annotate({
                      description: 'An HTTP status code',
                    }),
                    details: Schema.optionalKey(
                      Schema.Unknown.annotate({
                        description:
                          'An optional object containing more information about the error',
                      }),
                    ),
                    error: Schema.String.annotate({ description: 'An HTTP error description' }),
                    id: Schema.String.check(Schema.isUUID()).annotate({
                      description: 'An error ID that allows you to trace the error details',
                    }),
                    message: Schema.optionalKey(
                      Schema.String.annotate({
                        description: 'Descriptive text that explains the error',
                      }),
                    ),
                  }),
                ),
              ),
            },
          },
          description:
            'Bad request\n\nThe request object is in an incorrect format or has values that are invalid or out of range.\n\nIf available, further error details are provided in the response body.\n',
        },
        '401': {
          content: {
            'application/json': {
              example: {
                code: 401,
                details: { hereErrorCode: 401306 },
                error: 'Unauthorized',
                id: '5771b3d4-95ae-4959-ac63-fbaa3d5d06ee-lds2',
                message: 'The provided credentials are not valid.',
              },
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    code: Schema.Number.check(Schema.isInt()).annotate({
                      description: 'An HTTP status code',
                    }),
                    details: Schema.optionalKey(
                      Schema.Unknown.annotate({
                        description:
                          'An optional object containing more information about the error',
                      }),
                    ),
                    error: Schema.String.annotate({ description: 'An HTTP error description' }),
                    id: Schema.String.check(Schema.isUUID()).annotate({
                      description: 'An error ID that allows you to trace the error details',
                    }),
                    message: Schema.optionalKey(
                      Schema.String.annotate({
                        description: 'Descriptive text that explains the error',
                      }),
                    ),
                  }),
                ),
              ),
            },
          },
          description:
            'Unauthorized\n\nThe request did not provide correct authentication details\n',
        },
        '403': {
          content: {
            'application/json': {
              example: {
                code: 403,
                details: { hereErrorCode: 403306 },
                error: 'Forbidden',
                id: '5771b3d4-95ae-4959-ac63-fbaa3d5d06ee-lds2',
                message: 'The account does not have the correct privileges.',
              },
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    code: Schema.Number.check(Schema.isInt()).annotate({
                      description: 'An HTTP status code',
                    }),
                    details: Schema.optionalKey(
                      Schema.Unknown.annotate({
                        description:
                          'An optional object containing more information about the error',
                      }),
                    ),
                    error: Schema.String.annotate({ description: 'An HTTP error description' }),
                    id: Schema.String.check(Schema.isUUID()).annotate({
                      description: 'An error ID that allows you to trace the error details',
                    }),
                    message: Schema.optionalKey(
                      Schema.String.annotate({
                        description: 'Descriptive text that explains the error',
                      }),
                    ),
                  }),
                ),
              ),
            },
          },
          description: 'Forbidden\n\nThe account does not have the correct privileges\n',
        },
        '404': {
          content: {
            'application/json': {
              example: {
                code: 404,
                details: { hereErrorCode: 404306 },
                error: 'Not Found',
                id: '5771b3d4-95ae-4959-ac63-fbaa3d5d06ee-lds2',
                message: 'The specified resource was not found.',
              },
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    code: Schema.Number.check(Schema.isInt()).annotate({
                      description: 'An HTTP status code',
                    }),
                    details: Schema.optionalKey(
                      Schema.Unknown.annotate({
                        description:
                          'An optional object containing more information about the error',
                      }),
                    ),
                    error: Schema.String.annotate({ description: 'An HTTP error description' }),
                    id: Schema.String.check(Schema.isUUID()).annotate({
                      description: 'An error ID that allows you to trace the error details',
                    }),
                    message: Schema.optionalKey(
                      Schema.String.annotate({
                        description: 'Descriptive text that explains the error',
                      }),
                    ),
                  }),
                ),
              ),
            },
          },
          description: 'Not Found\n\nThe specified resource was not found\n',
        },
        '422': {
          content: {
            'application/json': {
              example: {
                code: 422,
                details: { hereErrorCode: 422306 },
                error: 'Unprocessable Entity',
                id: '5771b3d4-95ae-4959-ac63-fbaa3d5d06ee-lds2',
                message:
                  'The request was well-formed but was unable to be followed due to semantic errors.',
              },
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    code: Schema.Number.check(Schema.isInt()).annotate({
                      description: 'An HTTP status code',
                    }),
                    details: Schema.optionalKey(
                      Schema.Unknown.annotate({
                        description:
                          'An optional object containing more information about the error',
                      }),
                    ),
                    error: Schema.String.annotate({ description: 'An HTTP error description' }),
                    id: Schema.String.check(Schema.isUUID()).annotate({
                      description: 'An error ID that allows you to trace the error details',
                    }),
                    message: Schema.optionalKey(
                      Schema.String.annotate({
                        description: 'Descriptive text that explains the error',
                      }),
                    ),
                  }),
                ),
              ),
            },
          },
          description:
            'Unprocessable Entity\n\nThe request was well-formed but was unable to be followed due to semantic errors.\n',
        },
      },
      security: [{ Bearer: [] }],
      summary: 'Checks if a POI geofence training is possible with the given parameters',
      tags: ['Geofences'],
    }),
    validator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({ 'x-request-id': Schema.optionalKey(Schema.String.check(Schema.isUUID())) }),
      ),
    ),
    validator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Union([
          Schema.StructWithRest(
            Schema.Struct({
              after: Schema.Number.check(Schema.isInt()).annotate({
                description:
                  'Milliseconds elapsed since 1 January 1970 00:00:00 UTC.\n\nThe value must be within the past 24 hours from the current timestamp\n',
              }),
              before: Schema.Number.check(Schema.isInt()).annotate({
                description:
                  'Milliseconds elapsed since 1 January 1970 00:00:00 UTC.\n\nThe value must not be greater than current timestamp\n',
              }),
              id: Schema.String.check(
                Schema.makeFilter((input) => [...input].length >= 1, {
                  expected: 'a string of at least 1 character',
                }),
                Schema.makeFilter((input) => [...input].length <= 50, {
                  expected: 'a string of at most 50 characters',
                }),
              ).annotate({
                description:
                  'This is a unique ID associated with the device data in HERE Tracking. For physical devices the `trackingId` gets assigned to a device when the device is claimed by a user, and for virtual devices it is an external device ID along with the device project `appId`.',
              }),
            }),
            [Schema.Record(Schema.String, Schema.Unknown)],
          ).check(
            Schema.makeFilter((input) =>
              Object.keys(input).every((key) => ['after', 'before', 'id'].includes(key)),
            ),
          ),
          Schema.StructWithRest(
            Schema.Struct({
              wlan: Schema.Array(
                Schema.StructWithRest(
                  Schema.Struct({
                    band: Schema.optionalKey(
                      Schema.Literals([2.4, 3.65, 5]).annotate({
                        description:
                          'Frequency range (GHz). Allowed values are 2.4, 3.65, and 5. (Possible future values include 4.9, 5.9, 60, and 900.)',
                      }),
                    ),
                    mac: Schema.String.check(
                      Schema.isPattern(
                        /^(([a-fA-F0-9]{2}:){5}[a-fA-F0-9]{2})|(([a-fA-F0-9]{2}-){5}[a-fA-F0-9]{2})$/,
                      ),
                    ).annotate({
                      description:
                        "The MAC address of the WLAN access point. MAC-48 address with colon (:) or hyphen (-) separators, upper or lower case hex digits. Note that if the SSID contains postfix '_nomap', the AP should not be used for positioning. For privacy reasons positioning based on a single WLAN AP is not possible; there has to be at least one other matching wlan or cell.",
                    }),
                    powrx: Schema.Number.check(
                      Schema.isInt(),
                      Schema.isGreaterThanOrEqualTo(-128),
                      Schema.isLessThanOrEqualTo(0),
                    ).annotate({
                      description: 'Received signal level (dBm) at the terminal (Optional)',
                    }),
                    timestamp: Schema.optionalKey(
                      Schema.String.check(
                        Schema.isPattern(
                          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                        ),
                      ).annotate({ description: 'Time of the wlan measurement (UTC) (Optional)' }),
                    ),
                  }),
                  [Schema.Record(Schema.String, Schema.Unknown)],
                )
                  .check(
                    Schema.makeFilter((input) =>
                      Object.keys(input).every((key) =>
                        ['band', 'mac', 'powrx', 'timestamp'].includes(key),
                      ),
                    ),
                  )
                  .annotate({ description: 'WLAN measurement' }),
              )
                .check(Schema.isMinLength(2), Schema.isMaxLength(128))
                .annotate({ description: 'WLAN access points' }),
            }),
            [Schema.Record(Schema.String, Schema.Unknown)],
          ).check(
            Schema.makeFilter((input) => Object.keys(input).every((key) => ['wlan'].includes(key))),
          ),
        ]),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/geofences/v2/version',
    describeRoute({
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: {
                description:
                  'OK\nService returns its current version number\nschema:\n    type: object\n    properties:\n        "service-name":\n            type: string\n            description: Version of service\n    example:\n        servicename: "1.0.0"\n',
              },
            },
          },
          description: 'Success\n',
        },
        '500': {
          description: 'Service unavailable\n\nThe service is not performing as expected\n',
        },
      },
      security: [],
      summary: 'Gets service version',
      tags: ['Geofences'],
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/geofences/v2/:geofenceId',
    describeRoute({
      description: 'Gets details of a single geofence identified by the `geofenceId`.\n',
      responses: {
        '200': {
          content: {
            'application/json': {
              example: {
                geofence: {
                  definition: {
                    floor: { id: 'DM_82228', level: 2, name: 'House 3' },
                    points: [
                      { lat: 52.5308398, lng: 13.38490035 },
                      { lat: 52.5408398, lng: 14.38490035 },
                      { lat: 53.5308398, lng: 13.39490035 },
                    ],
                  },
                  type: 'polygon',
                },
                id: 'd0c29690-5d26-4cf1-a37e-b7816e72cb99',
              },
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    geofence: Schema.Union([
                      Schema.Struct({
                        definition: Schema.Struct({
                          center: Schema.Struct({
                            lat: Schema.Number.check(
                              Schema.isGreaterThanOrEqualTo(-90),
                              Schema.isLessThanOrEqualTo(90),
                            ).annotate({
                              description:
                                'Latitude in WGS-84 format, decimal representation ranging from -90 to 90.',
                            }),
                            lng: Schema.Number.check(
                              Schema.isGreaterThanOrEqualTo(-180),
                              Schema.isLessThanOrEqualTo(180),
                            ).annotate({
                              description:
                                'Longitude in WGS-84 format, decimal representation ranging from -180 to 180.',
                            }),
                          }).annotate({
                            description: 'The coordinates of the center point of the circle.',
                          }),
                          floor: Schema.optionalKey(
                            Schema.Struct({
                              id: Schema.String.check(
                                Schema.makeFilter((input) => [...input].length >= 1, {
                                  expected: 'a string of at least 1 character',
                                }),
                                Schema.makeFilter((input) => [...input].length <= 100, {
                                  expected: 'a string of at most 100 characters',
                                }),
                              ).annotate({ description: 'The building ID' }),
                              level: Schema.optionalKey(
                                Schema.Number.check(
                                  Schema.isGreaterThanOrEqualTo(-999),
                                  Schema.isLessThanOrEqualTo(999),
                                ).annotate({
                                  description: 'The floor of the geofence in integer format',
                                }),
                              ),
                              name: Schema.String.check(
                                Schema.makeFilter((input) => [...input].length >= 1, {
                                  expected: 'a string of at least 1 character',
                                }),
                                Schema.makeFilter((input) => [...input].length <= 255, {
                                  expected: 'a string of at most 255 characters',
                                }),
                              ).annotate({ description: 'The building name' }),
                            }).annotate({
                              description: 'The building associated with the geofence',
                            }),
                          ),
                          radius: Schema.Number.check(Schema.isGreaterThanOrEqualTo(0)).annotate({
                            description: 'The radius of the circle in meters.',
                          }),
                        }).annotate({
                          description: 'An object that defines the area of a circular geofence',
                        }),
                        description: Schema.optionalKey(
                          Schema.String.check(
                            Schema.makeFilter((input) => [...input].length <= 1000, {
                              expected: 'a string of at most 1000 characters',
                            }),
                          ).annotate({
                            description:
                              'A description of the area that the geofence encloses and the purpose of the geofence.',
                          }),
                        ),
                        name: Schema.optionalKey(
                          Schema.String.check(
                            Schema.makeFilter((input) => [...input].length <= 50, {
                              expected: 'a string of at most 50 characters',
                            }),
                          ).annotate({ description: 'A human-readable name of the geofence.' }),
                        ),
                        type: Schema.Literal('circle').annotate({
                          description: 'The geofence type.',
                        }),
                      }),
                      Schema.Struct({
                        definition: Schema.Struct({
                          floor: Schema.optionalKey(
                            Schema.Struct({
                              id: Schema.String.check(
                                Schema.makeFilter((input) => [...input].length >= 1, {
                                  expected: 'a string of at least 1 character',
                                }),
                                Schema.makeFilter((input) => [...input].length <= 100, {
                                  expected: 'a string of at most 100 characters',
                                }),
                              ).annotate({ description: 'The building ID' }),
                              level: Schema.optionalKey(
                                Schema.Number.check(
                                  Schema.isGreaterThanOrEqualTo(-999),
                                  Schema.isLessThanOrEqualTo(999),
                                ).annotate({
                                  description: 'The floor of the geofence in integer format',
                                }),
                              ),
                              name: Schema.String.check(
                                Schema.makeFilter((input) => [...input].length >= 1, {
                                  expected: 'a string of at least 1 character',
                                }),
                                Schema.makeFilter((input) => [...input].length <= 255, {
                                  expected: 'a string of at most 255 characters',
                                }),
                              ).annotate({ description: 'The building name' }),
                            }).annotate({
                              description: 'The building associated with the geofence',
                            }),
                          ),
                          points: Schema.Array(
                            Schema.Struct({
                              lat: Schema.Number.check(
                                Schema.isGreaterThanOrEqualTo(-90),
                                Schema.isLessThanOrEqualTo(90),
                              ).annotate({
                                description:
                                  'Latitude in WGS-84 format, decimal representation ranging from -90 to 90.',
                              }),
                              lng: Schema.Number.check(
                                Schema.isGreaterThanOrEqualTo(-180),
                                Schema.isLessThanOrEqualTo(180),
                              ).annotate({
                                description:
                                  'Longitude in WGS-84 format, decimal representation ranging from -180 to 180.',
                              }),
                            }),
                          )
                            .check(Schema.isMinLength(3), Schema.isMaxLength(10))
                            .annotate({
                              description:
                                'An array of points that define the polygon. A minimum of three and a maximum of ten points is required.',
                            }),
                        }).annotate({
                          description: 'An object that defines the area of a polygonal geofence.',
                        }),
                        description: Schema.optionalKey(
                          Schema.String.check(
                            Schema.makeFilter((input) => [...input].length <= 1000, {
                              expected: 'a string of at most 1000 characters',
                            }),
                          ).annotate({
                            description:
                              'A description of the area that the geofence encloses and the purpose of the geofence.',
                          }),
                        ),
                        name: Schema.optionalKey(
                          Schema.String.check(
                            Schema.makeFilter((input) => [...input].length <= 50, {
                              expected: 'a string of at most 50 characters',
                            }),
                          ).annotate({ description: 'A human-readable name of the geofence.' }),
                        ),
                        type: Schema.Literal('polygon').annotate({
                          description: 'The geofence type.',
                        }),
                      }),
                      Schema.Struct({
                        definition: Schema.optionalKey(
                          Schema.Struct({
                            floor: Schema.optionalKey(
                              Schema.Struct({
                                id: Schema.String.check(
                                  Schema.makeFilter((input) => [...input].length >= 1, {
                                    expected: 'a string of at least 1 character',
                                  }),
                                  Schema.makeFilter((input) => [...input].length <= 100, {
                                    expected: 'a string of at most 100 characters',
                                  }),
                                ).annotate({ description: 'The building ID' }),
                                level: Schema.optionalKey(
                                  Schema.Number.check(
                                    Schema.isGreaterThanOrEqualTo(-999),
                                    Schema.isLessThanOrEqualTo(999),
                                  ).annotate({
                                    description: 'The floor of the geofence in integer format',
                                  }),
                                ),
                                name: Schema.String.check(
                                  Schema.makeFilter((input) => [...input].length >= 1, {
                                    expected: 'a string of at least 1 character',
                                  }),
                                  Schema.makeFilter((input) => [...input].length <= 255, {
                                    expected: 'a string of at most 255 characters',
                                  }),
                                ).annotate({ description: 'The building name' }),
                              }).annotate({
                                description: 'The building associated with the geofence',
                              }),
                            ),
                            location: Schema.optionalKey(
                              Schema.Struct({
                                address: Schema.optionalKey(
                                  Schema.String.check(
                                    Schema.makeFilter((input) => [...input].length >= 1, {
                                      expected: 'a string of at least 1 character',
                                    }),
                                    Schema.makeFilter((input) => [...input].length <= 255, {
                                      expected: 'a string of at most 255 characters',
                                    }),
                                  ).annotate({ description: 'Address' }),
                                ),
                                country: Schema.optionalKey(
                                  Schema.String.check(
                                    Schema.makeFilter((input) => [...input].length >= 1, {
                                      expected: 'a string of at least 1 character',
                                    }),
                                    Schema.makeFilter((input) => [...input].length <= 255, {
                                      expected: 'a string of at most 255 characters',
                                    }),
                                  ).annotate({ description: 'Country' }),
                                ),
                                position: Schema.optionalKey(
                                  Schema.Struct({
                                    lat: Schema.Number.check(
                                      Schema.isGreaterThanOrEqualTo(-90),
                                      Schema.isLessThanOrEqualTo(90),
                                    ).annotate({
                                      description:
                                        'Latitude in WGS-84 format, decimal representation ranging from -90 to 90.',
                                    }),
                                    lng: Schema.Number.check(
                                      Schema.isGreaterThanOrEqualTo(-180),
                                      Schema.isLessThanOrEqualTo(180),
                                    ).annotate({
                                      description:
                                        'Longitude in WGS-84 format, decimal representation ranging from -180 to 180.',
                                    }),
                                  }).annotate({
                                    description: 'Coordinates for visualization purposes',
                                  }),
                                ),
                                room: Schema.optionalKey(
                                  Schema.String.check(
                                    Schema.makeFilter((input) => [...input].length >= 1, {
                                      expected: 'a string of at least 1 character',
                                    }),
                                    Schema.makeFilter((input) => [...input].length <= 100, {
                                      expected: 'a string of at most 100 characters',
                                    }),
                                  ).annotate({ description: 'The room ID' }),
                                ),
                              }).annotate({ description: 'Details of the geofence location' }),
                            ),
                          }).annotate({
                            description: 'An object that defines the area of a POI geofence.',
                          }),
                        ),
                        description: Schema.optionalKey(
                          Schema.String.check(
                            Schema.makeFilter((input) => [...input].length <= 1000, {
                              expected: 'a string of at most 1000 characters',
                            }),
                          ).annotate({
                            description:
                              'A description of the area that the geofence encloses and the purpose of the geofence.',
                          }),
                        ),
                        name: Schema.optionalKey(
                          Schema.String.check(
                            Schema.makeFilter((input) => [...input].length <= 50, {
                              expected: 'a string of at most 50 characters',
                            }),
                          ).annotate({ description: 'A human-readable name of the geofence.' }),
                        ),
                        trainingStatus: Schema.Struct({
                          metadata: Schema.optionalKey(
                            Schema.Struct({
                              coordinate: Schema.optionalKey(
                                Schema.Struct({
                                  lat: Schema.Number.check(
                                    Schema.isGreaterThanOrEqualTo(-90),
                                    Schema.isLessThanOrEqualTo(90),
                                  ).annotate({
                                    description:
                                      'Latitude in WGS-84 format, decimal representation ranging from -90 to 90.',
                                  }),
                                  lng: Schema.Number.check(
                                    Schema.isGreaterThanOrEqualTo(-180),
                                    Schema.isLessThanOrEqualTo(180),
                                  ).annotate({
                                    description:
                                      'Longitude in WGS-84 format, decimal representation ranging from -180 to 180.',
                                  }),
                                }).annotate({ description: 'Training data position' }),
                              ),
                              timestamp: Schema.optionalKey(
                                Schema.Number.check(
                                  Schema.isInt(),
                                  Schema.isGreaterThanOrEqualTo(2),
                                  Schema.isLessThanOrEqualTo(4102448400000),
                                ).annotate({ description: 'Training data timestamp' }),
                              ),
                              trackingId: Schema.optionalKey(
                                Schema.String.check(
                                  Schema.makeFilter((input) => [...input].length >= 1, {
                                    expected: 'a string of at least 1 character',
                                  }),
                                  Schema.makeFilter((input) => [...input].length <= 50, {
                                    expected: 'a string of at most 50 characters',
                                  }),
                                ).annotate({
                                  description:
                                    'This is a unique ID associated with the device data in HERE Tracking. For physical devices the `trackingId` gets assigned to a device when the device is claimed by a user, and for virtual devices it is an external device ID along with the device project `appId`.',
                                }),
                              ),
                              usedWlanApCount: Schema.Number.annotate({
                                description: 'The number of WLAN access point used in training',
                              }),
                            }),
                          ),
                          trained: Schema.Boolean.annotate({
                            description: 'True if the POI geofence is trained',
                          }),
                        }),
                        type: Schema.Literal('poi').annotate({ description: 'The geofence type.' }),
                      }),
                    ]),
                    id: Schema.String.check(Schema.isUUID()).annotate({
                      description: 'Geofence ID',
                    }),
                  }).annotate({ description: 'Response body contains a single geofence object' }),
                ),
              ),
            },
            'application/octet-stream': {
              example: '34 56 18 93 45 29 54 62 77 28 23 79 22',
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Array(Schema.Unknown).annotate({
                    description: 'Response body contains a single geofence object.\n',
                    jsonSchemaExamples: [
                      {
                        'response data as Protobuf binary, format as follows':
                          'message GeofenceMsg {\n  message GeofenceCircular {\n    //Latitude value\n    float lat = 1;\n    //Longitude value\n    float lng = 2;\n    //Center radius value\n    uint32 radius = 3;\n    //Geofence ID\n    string id = 4;\n  }\n  message GeofencePolygonal {\n    //Latitude value array\n    repeated float lat = 1;\n    //Longitude value array\n    repeated float lng = 2;\n    //Geofence ID\n    string id = 3;\n  }\n  //Circular geofence array\n  repeated GeofenceCircular circulars = 1;\n  //Polygonal geofence array\n  repeated GeofencePolygonal polygonals = 2;\n  //Page token\n  string pageToken = 3;\n}\n',
                      },
                    ],
                  }),
                ),
              ),
            },
          },
          description:
            "Response body contains a single geofence object.\nResponse content type can be either JSON or protobuf depending on the 'Content-Type' request header.\n",
        },
        '400': {
          content: {
            'application/json': {
              example: {
                code: 400,
                details: { hereErrorCode: 400306 },
                error: 'Bad request',
                id: '5771b3d4-95ae-4959-ac63-fbaa3d5d06ee-lds2',
                message:
                  'The request object is in an incorrect format or has values that are invalid or out of range.',
              },
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    code: Schema.Number.check(Schema.isInt()).annotate({
                      description: 'An HTTP status code',
                    }),
                    details: Schema.optionalKey(
                      Schema.Unknown.annotate({
                        description:
                          'An optional object containing more information about the error',
                      }),
                    ),
                    error: Schema.String.annotate({ description: 'An HTTP error description' }),
                    id: Schema.String.check(Schema.isUUID()).annotate({
                      description: 'An error ID that allows you to trace the error details',
                    }),
                    message: Schema.optionalKey(
                      Schema.String.annotate({
                        description: 'Descriptive text that explains the error',
                      }),
                    ),
                  }),
                ),
              ),
            },
          },
          description:
            'Bad request\n\nThe request object is in an incorrect format or has values that are invalid or out of range.\n\nIf available, further error details are provided in the response body.\n',
        },
        '401': {
          content: {
            'application/json': {
              example: {
                code: 401,
                details: { hereErrorCode: 401306 },
                error: 'Unauthorized',
                id: '5771b3d4-95ae-4959-ac63-fbaa3d5d06ee-lds2',
                message: 'The provided credentials are not valid.',
              },
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    code: Schema.Number.check(Schema.isInt()).annotate({
                      description: 'An HTTP status code',
                    }),
                    details: Schema.optionalKey(
                      Schema.Unknown.annotate({
                        description:
                          'An optional object containing more information about the error',
                      }),
                    ),
                    error: Schema.String.annotate({ description: 'An HTTP error description' }),
                    id: Schema.String.check(Schema.isUUID()).annotate({
                      description: 'An error ID that allows you to trace the error details',
                    }),
                    message: Schema.optionalKey(
                      Schema.String.annotate({
                        description: 'Descriptive text that explains the error',
                      }),
                    ),
                  }),
                ),
              ),
            },
          },
          description:
            'Unauthorized\n\nThe request did not provide correct authentication details\n',
        },
        '403': {
          content: {
            'application/json': {
              example: {
                code: 403,
                details: { hereErrorCode: 403306 },
                error: 'Forbidden',
                id: '5771b3d4-95ae-4959-ac63-fbaa3d5d06ee-lds2',
                message: 'The account does not have the correct privileges.',
              },
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    code: Schema.Number.check(Schema.isInt()).annotate({
                      description: 'An HTTP status code',
                    }),
                    details: Schema.optionalKey(
                      Schema.Unknown.annotate({
                        description:
                          'An optional object containing more information about the error',
                      }),
                    ),
                    error: Schema.String.annotate({ description: 'An HTTP error description' }),
                    id: Schema.String.check(Schema.isUUID()).annotate({
                      description: 'An error ID that allows you to trace the error details',
                    }),
                    message: Schema.optionalKey(
                      Schema.String.annotate({
                        description: 'Descriptive text that explains the error',
                      }),
                    ),
                  }),
                ),
              ),
            },
          },
          description: 'Forbidden\n\nThe account does not have the correct privileges\n',
        },
        '404': {
          content: {
            'application/json': {
              example: {
                code: 404,
                error: 'Not Found',
                id: '5771b3d4-95ae-4959-ac63-fbaa3d5d06ee',
                message: 'The Geofence ID was not found.',
              },
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    code: Schema.Number.check(Schema.isInt()).annotate({
                      description: 'An HTTP status code',
                    }),
                    details: Schema.optionalKey(
                      Schema.Unknown.annotate({
                        description:
                          'An optional object containing more information about the error',
                      }),
                    ),
                    error: Schema.String.annotate({ description: 'An HTTP error description' }),
                    id: Schema.String.check(Schema.isUUID()).annotate({
                      description: 'An error ID that allows you to trace the error details',
                    }),
                    message: Schema.optionalKey(
                      Schema.String.annotate({
                        description: 'Descriptive text that explains the error',
                      }),
                    ),
                  }),
                ),
              ),
            },
          },
          description: 'Geofence ID not found',
        },
      },
      security: [{ Bearer: [] }],
      summary: 'Gets a single geofence',
      tags: ['Geofences'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ geofenceId: Schema.String.check(Schema.isUUID()) }),
      ),
    ),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          fields: Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(Schema.Array(Schema.String)),
            ),
          ),
        }),
      ),
    ),
    validator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({ 'x-request-id': Schema.optionalKey(Schema.String.check(Schema.isUUID())) }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/geofences/v2/:geofenceId',
    describeRoute({
      description:
        'Updates the geofence `type`, `name`, `description` or `definition` property. \nThe old geofence will be replaced by the new one, and hence the full set of the \ngeofence properties must be provided in the request body. \n`POI` geofence type cannot be changed to `circle` or `polygon` and vice versa.\n\nIf the update was successful, the response will contain the updated geofence details.\n',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    geofence: Schema.Union([
                      Schema.Struct({
                        definition: Schema.Struct({
                          center: Schema.Struct({
                            lat: Schema.Number.check(
                              Schema.isGreaterThanOrEqualTo(-90),
                              Schema.isLessThanOrEqualTo(90),
                            ).annotate({
                              description:
                                'Latitude in WGS-84 format, decimal representation ranging from -90 to 90.',
                            }),
                            lng: Schema.Number.check(
                              Schema.isGreaterThanOrEqualTo(-180),
                              Schema.isLessThanOrEqualTo(180),
                            ).annotate({
                              description:
                                'Longitude in WGS-84 format, decimal representation ranging from -180 to 180.',
                            }),
                          }).annotate({
                            description: 'The coordinates of the center point of the circle.',
                          }),
                          floor: Schema.optionalKey(
                            Schema.Struct({
                              id: Schema.String.check(
                                Schema.makeFilter((input) => [...input].length >= 1, {
                                  expected: 'a string of at least 1 character',
                                }),
                                Schema.makeFilter((input) => [...input].length <= 100, {
                                  expected: 'a string of at most 100 characters',
                                }),
                              ).annotate({ description: 'The building ID' }),
                              level: Schema.optionalKey(
                                Schema.Number.check(
                                  Schema.isGreaterThanOrEqualTo(-999),
                                  Schema.isLessThanOrEqualTo(999),
                                ).annotate({
                                  description: 'The floor of the geofence in integer format',
                                }),
                              ),
                              name: Schema.String.check(
                                Schema.makeFilter((input) => [...input].length >= 1, {
                                  expected: 'a string of at least 1 character',
                                }),
                                Schema.makeFilter((input) => [...input].length <= 255, {
                                  expected: 'a string of at most 255 characters',
                                }),
                              ).annotate({ description: 'The building name' }),
                            }).annotate({
                              description: 'The building associated with the geofence',
                            }),
                          ),
                          radius: Schema.Number.check(Schema.isGreaterThanOrEqualTo(0)).annotate({
                            description: 'The radius of the circle in meters.',
                          }),
                        }).annotate({
                          description: 'An object that defines the area of a circular geofence',
                        }),
                        description: Schema.optionalKey(
                          Schema.String.check(
                            Schema.makeFilter((input) => [...input].length <= 1000, {
                              expected: 'a string of at most 1000 characters',
                            }),
                          ).annotate({
                            description:
                              'A description of the area that the geofence encloses and the purpose of the geofence.',
                          }),
                        ),
                        name: Schema.optionalKey(
                          Schema.String.check(
                            Schema.makeFilter((input) => [...input].length <= 50, {
                              expected: 'a string of at most 50 characters',
                            }),
                          ).annotate({ description: 'A human-readable name of the geofence.' }),
                        ),
                        type: Schema.Literal('circle').annotate({
                          description: 'The geofence type.',
                        }),
                      }),
                      Schema.Struct({
                        definition: Schema.Struct({
                          floor: Schema.optionalKey(
                            Schema.Struct({
                              id: Schema.String.check(
                                Schema.makeFilter((input) => [...input].length >= 1, {
                                  expected: 'a string of at least 1 character',
                                }),
                                Schema.makeFilter((input) => [...input].length <= 100, {
                                  expected: 'a string of at most 100 characters',
                                }),
                              ).annotate({ description: 'The building ID' }),
                              level: Schema.optionalKey(
                                Schema.Number.check(
                                  Schema.isGreaterThanOrEqualTo(-999),
                                  Schema.isLessThanOrEqualTo(999),
                                ).annotate({
                                  description: 'The floor of the geofence in integer format',
                                }),
                              ),
                              name: Schema.String.check(
                                Schema.makeFilter((input) => [...input].length >= 1, {
                                  expected: 'a string of at least 1 character',
                                }),
                                Schema.makeFilter((input) => [...input].length <= 255, {
                                  expected: 'a string of at most 255 characters',
                                }),
                              ).annotate({ description: 'The building name' }),
                            }).annotate({
                              description: 'The building associated with the geofence',
                            }),
                          ),
                          points: Schema.Array(
                            Schema.Struct({
                              lat: Schema.Number.check(
                                Schema.isGreaterThanOrEqualTo(-90),
                                Schema.isLessThanOrEqualTo(90),
                              ).annotate({
                                description:
                                  'Latitude in WGS-84 format, decimal representation ranging from -90 to 90.',
                              }),
                              lng: Schema.Number.check(
                                Schema.isGreaterThanOrEqualTo(-180),
                                Schema.isLessThanOrEqualTo(180),
                              ).annotate({
                                description:
                                  'Longitude in WGS-84 format, decimal representation ranging from -180 to 180.',
                              }),
                            }),
                          )
                            .check(Schema.isMinLength(3), Schema.isMaxLength(10))
                            .annotate({
                              description:
                                'An array of points that define the polygon. A minimum of three and a maximum of ten points is required.',
                            }),
                        }).annotate({
                          description: 'An object that defines the area of a polygonal geofence.',
                        }),
                        description: Schema.optionalKey(
                          Schema.String.check(
                            Schema.makeFilter((input) => [...input].length <= 1000, {
                              expected: 'a string of at most 1000 characters',
                            }),
                          ).annotate({
                            description:
                              'A description of the area that the geofence encloses and the purpose of the geofence.',
                          }),
                        ),
                        name: Schema.optionalKey(
                          Schema.String.check(
                            Schema.makeFilter((input) => [...input].length <= 50, {
                              expected: 'a string of at most 50 characters',
                            }),
                          ).annotate({ description: 'A human-readable name of the geofence.' }),
                        ),
                        type: Schema.Literal('polygon').annotate({
                          description: 'The geofence type.',
                        }),
                      }),
                      Schema.Struct({
                        definition: Schema.optionalKey(
                          Schema.Struct({
                            floor: Schema.optionalKey(
                              Schema.Struct({
                                id: Schema.String.check(
                                  Schema.makeFilter((input) => [...input].length >= 1, {
                                    expected: 'a string of at least 1 character',
                                  }),
                                  Schema.makeFilter((input) => [...input].length <= 100, {
                                    expected: 'a string of at most 100 characters',
                                  }),
                                ).annotate({ description: 'The building ID' }),
                                level: Schema.optionalKey(
                                  Schema.Number.check(
                                    Schema.isGreaterThanOrEqualTo(-999),
                                    Schema.isLessThanOrEqualTo(999),
                                  ).annotate({
                                    description: 'The floor of the geofence in integer format',
                                  }),
                                ),
                                name: Schema.String.check(
                                  Schema.makeFilter((input) => [...input].length >= 1, {
                                    expected: 'a string of at least 1 character',
                                  }),
                                  Schema.makeFilter((input) => [...input].length <= 255, {
                                    expected: 'a string of at most 255 characters',
                                  }),
                                ).annotate({ description: 'The building name' }),
                              }).annotate({
                                description: 'The building associated with the geofence',
                              }),
                            ),
                            location: Schema.optionalKey(
                              Schema.Struct({
                                address: Schema.optionalKey(
                                  Schema.String.check(
                                    Schema.makeFilter((input) => [...input].length >= 1, {
                                      expected: 'a string of at least 1 character',
                                    }),
                                    Schema.makeFilter((input) => [...input].length <= 255, {
                                      expected: 'a string of at most 255 characters',
                                    }),
                                  ).annotate({ description: 'Address' }),
                                ),
                                country: Schema.optionalKey(
                                  Schema.String.check(
                                    Schema.makeFilter((input) => [...input].length >= 1, {
                                      expected: 'a string of at least 1 character',
                                    }),
                                    Schema.makeFilter((input) => [...input].length <= 255, {
                                      expected: 'a string of at most 255 characters',
                                    }),
                                  ).annotate({ description: 'Country' }),
                                ),
                                position: Schema.optionalKey(
                                  Schema.Struct({
                                    lat: Schema.Number.check(
                                      Schema.isGreaterThanOrEqualTo(-90),
                                      Schema.isLessThanOrEqualTo(90),
                                    ).annotate({
                                      description:
                                        'Latitude in WGS-84 format, decimal representation ranging from -90 to 90.',
                                    }),
                                    lng: Schema.Number.check(
                                      Schema.isGreaterThanOrEqualTo(-180),
                                      Schema.isLessThanOrEqualTo(180),
                                    ).annotate({
                                      description:
                                        'Longitude in WGS-84 format, decimal representation ranging from -180 to 180.',
                                    }),
                                  }).annotate({
                                    description: 'Coordinates for visualization purposes',
                                  }),
                                ),
                                room: Schema.optionalKey(
                                  Schema.String.check(
                                    Schema.makeFilter((input) => [...input].length >= 1, {
                                      expected: 'a string of at least 1 character',
                                    }),
                                    Schema.makeFilter((input) => [...input].length <= 100, {
                                      expected: 'a string of at most 100 characters',
                                    }),
                                  ).annotate({ description: 'The room ID' }),
                                ),
                              }).annotate({ description: 'Details of the geofence location' }),
                            ),
                          }).annotate({
                            description: 'An object that defines the area of a POI geofence.',
                          }),
                        ),
                        description: Schema.optionalKey(
                          Schema.String.check(
                            Schema.makeFilter((input) => [...input].length <= 1000, {
                              expected: 'a string of at most 1000 characters',
                            }),
                          ).annotate({
                            description:
                              'A description of the area that the geofence encloses and the purpose of the geofence.',
                          }),
                        ),
                        name: Schema.optionalKey(
                          Schema.String.check(
                            Schema.makeFilter((input) => [...input].length <= 50, {
                              expected: 'a string of at most 50 characters',
                            }),
                          ).annotate({ description: 'A human-readable name of the geofence.' }),
                        ),
                        type: Schema.Literal('poi').annotate({ description: 'The geofence type.' }),
                      }),
                    ]),
                    id: Schema.String.check(Schema.isUUID()).annotate({
                      description: 'Geofence ID',
                    }),
                  }).annotate({ description: 'Response body contains a single geofence object' }),
                ),
              ),
            },
            'application/octet-stream': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Array(Schema.Unknown).annotate({
                    description: 'Response body contains a single geofence object.\n',
                    jsonSchemaExamples: [
                      {
                        'response data as Protobuf binary, format as follows':
                          'message GeofenceMsg {\n  message GeofenceCircular {\n    //Latitude value\n    float lat = 1;\n    //Longitude value\n    float lng = 2;\n    //Center radius value\n    uint32 radius = 3;\n    //Geofence ID\n    string id = 4;\n  }\n  message GeofencePolygonal {\n    //Latitude value array\n    repeated float lat = 1;\n    //Longitude value array\n    repeated float lng = 2;\n    //Geofence ID\n    string id = 3;\n  }\n  //Circular geofence array\n  repeated GeofenceCircular circulars = 1;\n  //Polygonal geofence array\n  repeated GeofencePolygonal polygonals = 2;\n  //Page token\n  string pageToken = 3;\n}\n',
                      },
                    ],
                  }),
                ),
              ),
            },
          },
          description: 'Successful\n\nThe geofence definition was updated.\n',
        },
        '400': {
          content: {
            'application/json': {
              example: {
                code: 400,
                details: { hereErrorCode: 400306 },
                error: 'Bad request',
                id: '5771b3d4-95ae-4959-ac63-fbaa3d5d06ee-lds2',
                message:
                  'The request object is in an incorrect format or has values that are invalid or out of range.',
              },
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    code: Schema.Number.check(Schema.isInt()).annotate({
                      description: 'An HTTP status code',
                    }),
                    details: Schema.optionalKey(
                      Schema.Unknown.annotate({
                        description:
                          'An optional object containing more information about the error',
                      }),
                    ),
                    error: Schema.String.annotate({ description: 'An HTTP error description' }),
                    id: Schema.String.check(Schema.isUUID()).annotate({
                      description: 'An error ID that allows you to trace the error details',
                    }),
                    message: Schema.optionalKey(
                      Schema.String.annotate({
                        description: 'Descriptive text that explains the error',
                      }),
                    ),
                  }),
                ),
              ),
            },
          },
          description:
            'Bad request\n\nThe request object is in an incorrect format or has values that are invalid or out of range.\n\nIf available, further error details are provided in the response body.\n',
        },
        '401': {
          content: {
            'application/json': {
              example: {
                code: 401,
                details: { hereErrorCode: 401306 },
                error: 'Unauthorized',
                id: '5771b3d4-95ae-4959-ac63-fbaa3d5d06ee-lds2',
                message: 'The provided credentials are not valid.',
              },
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    code: Schema.Number.check(Schema.isInt()).annotate({
                      description: 'An HTTP status code',
                    }),
                    details: Schema.optionalKey(
                      Schema.Unknown.annotate({
                        description:
                          'An optional object containing more information about the error',
                      }),
                    ),
                    error: Schema.String.annotate({ description: 'An HTTP error description' }),
                    id: Schema.String.check(Schema.isUUID()).annotate({
                      description: 'An error ID that allows you to trace the error details',
                    }),
                    message: Schema.optionalKey(
                      Schema.String.annotate({
                        description: 'Descriptive text that explains the error',
                      }),
                    ),
                  }),
                ),
              ),
            },
          },
          description:
            'Unauthorized\n\nThe request did not provide correct authentication details\n',
        },
        '403': {
          content: {
            'application/json': {
              example: {
                code: 403,
                details: { hereErrorCode: 403306 },
                error: 'Forbidden',
                id: '5771b3d4-95ae-4959-ac63-fbaa3d5d06ee-lds2',
                message: 'The account does not have the correct privileges.',
              },
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    code: Schema.Number.check(Schema.isInt()).annotate({
                      description: 'An HTTP status code',
                    }),
                    details: Schema.optionalKey(
                      Schema.Unknown.annotate({
                        description:
                          'An optional object containing more information about the error',
                      }),
                    ),
                    error: Schema.String.annotate({ description: 'An HTTP error description' }),
                    id: Schema.String.check(Schema.isUUID()).annotate({
                      description: 'An error ID that allows you to trace the error details',
                    }),
                    message: Schema.optionalKey(
                      Schema.String.annotate({
                        description: 'Descriptive text that explains the error',
                      }),
                    ),
                  }),
                ),
              ),
            },
          },
          description: 'Forbidden\n\nThe account does not have the correct privileges\n',
        },
        '404': {
          content: {
            'application/json': {
              example: {
                code: 404,
                error: 'Not Found',
                id: '5771b3d4-95ae-4959-ac63-fbaa3d5d06ee',
                message: 'The Geofence ID was not found.',
              },
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    code: Schema.Number.check(Schema.isInt()).annotate({
                      description: 'An HTTP status code',
                    }),
                    details: Schema.optionalKey(
                      Schema.Unknown.annotate({
                        description:
                          'An optional object containing more information about the error',
                      }),
                    ),
                    error: Schema.String.annotate({ description: 'An HTTP error description' }),
                    id: Schema.String.check(Schema.isUUID()).annotate({
                      description: 'An error ID that allows you to trace the error details',
                    }),
                    message: Schema.optionalKey(
                      Schema.String.annotate({
                        description: 'Descriptive text that explains the error',
                      }),
                    ),
                  }),
                ),
              ),
            },
          },
          description: 'Geofence ID not found',
        },
      },
      security: [{ Bearer: [] }],
      summary: 'Updates a single geofence',
      tags: ['Geofences'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ geofenceId: Schema.String.check(Schema.isUUID()) }),
      ),
    ),
    validator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({ 'x-request-id': Schema.optionalKey(Schema.String.check(Schema.isUUID())) }),
      ),
    ),
    validator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Union([
          Schema.Struct({
            definition: Schema.Struct({
              center: Schema.Struct({
                lat: Schema.Number.check(
                  Schema.isGreaterThanOrEqualTo(-90),
                  Schema.isLessThanOrEqualTo(90),
                ).annotate({
                  description:
                    'Latitude in WGS-84 format, decimal representation ranging from -90 to 90.',
                }),
                lng: Schema.Number.check(
                  Schema.isGreaterThanOrEqualTo(-180),
                  Schema.isLessThanOrEqualTo(180),
                ).annotate({
                  description:
                    'Longitude in WGS-84 format, decimal representation ranging from -180 to 180.',
                }),
              }).annotate({ description: 'The coordinates of the center point of the circle.' }),
              floor: Schema.optionalKey(
                Schema.Struct({
                  id: Schema.String.check(
                    Schema.makeFilter((input) => [...input].length >= 1, {
                      expected: 'a string of at least 1 character',
                    }),
                    Schema.makeFilter((input) => [...input].length <= 100, {
                      expected: 'a string of at most 100 characters',
                    }),
                  ).annotate({ description: 'The building ID' }),
                  level: Schema.optionalKey(
                    Schema.Number.check(
                      Schema.isGreaterThanOrEqualTo(-999),
                      Schema.isLessThanOrEqualTo(999),
                    ).annotate({ description: 'The floor of the geofence in integer format' }),
                  ),
                  name: Schema.String.check(
                    Schema.makeFilter((input) => [...input].length >= 1, {
                      expected: 'a string of at least 1 character',
                    }),
                    Schema.makeFilter((input) => [...input].length <= 255, {
                      expected: 'a string of at most 255 characters',
                    }),
                  ).annotate({ description: 'The building name' }),
                }).annotate({ description: 'The building associated with the geofence' }),
              ),
              radius: Schema.Number.check(Schema.isGreaterThanOrEqualTo(0)).annotate({
                description: 'The radius of the circle in meters.',
              }),
            }).annotate({ description: 'An object that defines the area of a circular geofence' }),
            description: Schema.optionalKey(
              Schema.String.check(
                Schema.makeFilter((input) => [...input].length <= 1000, {
                  expected: 'a string of at most 1000 characters',
                }),
              ).annotate({
                description:
                  'A description of the area that the geofence encloses and the purpose of the geofence.',
              }),
            ),
            name: Schema.optionalKey(
              Schema.String.check(
                Schema.makeFilter((input) => [...input].length <= 50, {
                  expected: 'a string of at most 50 characters',
                }),
              ).annotate({ description: 'A human-readable name of the geofence.' }),
            ),
            type: Schema.Literal('circle').annotate({ description: 'The geofence type.' }),
          }),
          Schema.Struct({
            definition: Schema.Struct({
              floor: Schema.optionalKey(
                Schema.Struct({
                  id: Schema.String.check(
                    Schema.makeFilter((input) => [...input].length >= 1, {
                      expected: 'a string of at least 1 character',
                    }),
                    Schema.makeFilter((input) => [...input].length <= 100, {
                      expected: 'a string of at most 100 characters',
                    }),
                  ).annotate({ description: 'The building ID' }),
                  level: Schema.optionalKey(
                    Schema.Number.check(
                      Schema.isGreaterThanOrEqualTo(-999),
                      Schema.isLessThanOrEqualTo(999),
                    ).annotate({ description: 'The floor of the geofence in integer format' }),
                  ),
                  name: Schema.String.check(
                    Schema.makeFilter((input) => [...input].length >= 1, {
                      expected: 'a string of at least 1 character',
                    }),
                    Schema.makeFilter((input) => [...input].length <= 255, {
                      expected: 'a string of at most 255 characters',
                    }),
                  ).annotate({ description: 'The building name' }),
                }).annotate({ description: 'The building associated with the geofence' }),
              ),
              points: Schema.Array(
                Schema.Struct({
                  lat: Schema.Number.check(
                    Schema.isGreaterThanOrEqualTo(-90),
                    Schema.isLessThanOrEqualTo(90),
                  ).annotate({
                    description:
                      'Latitude in WGS-84 format, decimal representation ranging from -90 to 90.',
                  }),
                  lng: Schema.Number.check(
                    Schema.isGreaterThanOrEqualTo(-180),
                    Schema.isLessThanOrEqualTo(180),
                  ).annotate({
                    description:
                      'Longitude in WGS-84 format, decimal representation ranging from -180 to 180.',
                  }),
                }),
              )
                .check(Schema.isMinLength(3), Schema.isMaxLength(10))
                .annotate({
                  description:
                    'An array of points that define the polygon. A minimum of three and a maximum of ten points is required.',
                }),
            }).annotate({
              description: 'An object that defines the area of a polygonal geofence.',
            }),
            description: Schema.optionalKey(
              Schema.String.check(
                Schema.makeFilter((input) => [...input].length <= 1000, {
                  expected: 'a string of at most 1000 characters',
                }),
              ).annotate({
                description:
                  'A description of the area that the geofence encloses and the purpose of the geofence.',
              }),
            ),
            name: Schema.optionalKey(
              Schema.String.check(
                Schema.makeFilter((input) => [...input].length <= 50, {
                  expected: 'a string of at most 50 characters',
                }),
              ).annotate({ description: 'A human-readable name of the geofence.' }),
            ),
            type: Schema.Literal('polygon').annotate({ description: 'The geofence type.' }),
          }),
          Schema.Struct({
            definition: Schema.optionalKey(
              Schema.Struct({
                floor: Schema.optionalKey(
                  Schema.Struct({
                    id: Schema.String.check(
                      Schema.makeFilter((input) => [...input].length >= 1, {
                        expected: 'a string of at least 1 character',
                      }),
                      Schema.makeFilter((input) => [...input].length <= 100, {
                        expected: 'a string of at most 100 characters',
                      }),
                    ).annotate({ description: 'The building ID' }),
                    level: Schema.optionalKey(
                      Schema.Number.check(
                        Schema.isGreaterThanOrEqualTo(-999),
                        Schema.isLessThanOrEqualTo(999),
                      ).annotate({ description: 'The floor of the geofence in integer format' }),
                    ),
                    name: Schema.String.check(
                      Schema.makeFilter((input) => [...input].length >= 1, {
                        expected: 'a string of at least 1 character',
                      }),
                      Schema.makeFilter((input) => [...input].length <= 255, {
                        expected: 'a string of at most 255 characters',
                      }),
                    ).annotate({ description: 'The building name' }),
                  }).annotate({ description: 'The building associated with the geofence' }),
                ),
                location: Schema.optionalKey(
                  Schema.Struct({
                    address: Schema.optionalKey(
                      Schema.String.check(
                        Schema.makeFilter((input) => [...input].length >= 1, {
                          expected: 'a string of at least 1 character',
                        }),
                        Schema.makeFilter((input) => [...input].length <= 255, {
                          expected: 'a string of at most 255 characters',
                        }),
                      ).annotate({ description: 'Address' }),
                    ),
                    country: Schema.optionalKey(
                      Schema.String.check(
                        Schema.makeFilter((input) => [...input].length >= 1, {
                          expected: 'a string of at least 1 character',
                        }),
                        Schema.makeFilter((input) => [...input].length <= 255, {
                          expected: 'a string of at most 255 characters',
                        }),
                      ).annotate({ description: 'Country' }),
                    ),
                    position: Schema.optionalKey(
                      Schema.Struct({
                        lat: Schema.Number.check(
                          Schema.isGreaterThanOrEqualTo(-90),
                          Schema.isLessThanOrEqualTo(90),
                        ).annotate({
                          description:
                            'Latitude in WGS-84 format, decimal representation ranging from -90 to 90.',
                        }),
                        lng: Schema.Number.check(
                          Schema.isGreaterThanOrEqualTo(-180),
                          Schema.isLessThanOrEqualTo(180),
                        ).annotate({
                          description:
                            'Longitude in WGS-84 format, decimal representation ranging from -180 to 180.',
                        }),
                      }).annotate({ description: 'Coordinates for visualization purposes' }),
                    ),
                    room: Schema.optionalKey(
                      Schema.String.check(
                        Schema.makeFilter((input) => [...input].length >= 1, {
                          expected: 'a string of at least 1 character',
                        }),
                        Schema.makeFilter((input) => [...input].length <= 100, {
                          expected: 'a string of at most 100 characters',
                        }),
                      ).annotate({ description: 'The room ID' }),
                    ),
                  }).annotate({ description: 'Details of the geofence location' }),
                ),
              }).annotate({ description: 'An object that defines the area of a POI geofence.' }),
            ),
            description: Schema.optionalKey(
              Schema.String.check(
                Schema.makeFilter((input) => [...input].length <= 1000, {
                  expected: 'a string of at most 1000 characters',
                }),
              ).annotate({
                description:
                  'A description of the area that the geofence encloses and the purpose of the geofence.',
              }),
            ),
            name: Schema.optionalKey(
              Schema.String.check(
                Schema.makeFilter((input) => [...input].length <= 50, {
                  expected: 'a string of at most 50 characters',
                }),
              ).annotate({ description: 'A human-readable name of the geofence.' }),
            ),
            type: Schema.Literal('poi').annotate({ description: 'The geofence type.' }),
          }),
        ]),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/geofences/v2/:geofenceId',
    describeRoute({
      description: 'Deletes a single geofence identified by the `geofenceId`.\n',
      responses: {
        '204': { description: 'Successful (no content)' },
        '400': {
          content: {
            'application/json': {
              example: {
                code: 400,
                details: { hereErrorCode: 400306 },
                error: 'Bad request',
                id: '5771b3d4-95ae-4959-ac63-fbaa3d5d06ee-lds2',
                message:
                  'The request object is in an incorrect format or has values that are invalid or out of range.',
              },
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    code: Schema.Number.check(Schema.isInt()).annotate({
                      description: 'An HTTP status code',
                    }),
                    details: Schema.optionalKey(
                      Schema.Unknown.annotate({
                        description:
                          'An optional object containing more information about the error',
                      }),
                    ),
                    error: Schema.String.annotate({ description: 'An HTTP error description' }),
                    id: Schema.String.check(Schema.isUUID()).annotate({
                      description: 'An error ID that allows you to trace the error details',
                    }),
                    message: Schema.optionalKey(
                      Schema.String.annotate({
                        description: 'Descriptive text that explains the error',
                      }),
                    ),
                  }),
                ),
              ),
            },
          },
          description:
            'Bad request\n\nThe request object is in an incorrect format or has values that are invalid or out of range.\n\nIf available, further error details are provided in the response body.\n',
        },
        '401': {
          content: {
            'application/json': {
              example: {
                code: 401,
                details: { hereErrorCode: 401306 },
                error: 'Unauthorized',
                id: '5771b3d4-95ae-4959-ac63-fbaa3d5d06ee-lds2',
                message: 'The provided credentials are not valid.',
              },
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    code: Schema.Number.check(Schema.isInt()).annotate({
                      description: 'An HTTP status code',
                    }),
                    details: Schema.optionalKey(
                      Schema.Unknown.annotate({
                        description:
                          'An optional object containing more information about the error',
                      }),
                    ),
                    error: Schema.String.annotate({ description: 'An HTTP error description' }),
                    id: Schema.String.check(Schema.isUUID()).annotate({
                      description: 'An error ID that allows you to trace the error details',
                    }),
                    message: Schema.optionalKey(
                      Schema.String.annotate({
                        description: 'Descriptive text that explains the error',
                      }),
                    ),
                  }),
                ),
              ),
            },
          },
          description:
            'Unauthorized\n\nThe request did not provide correct authentication details\n',
        },
        '403': {
          content: {
            'application/json': {
              example: {
                code: 403,
                details: { hereErrorCode: 403306 },
                error: 'Forbidden',
                id: '5771b3d4-95ae-4959-ac63-fbaa3d5d06ee-lds2',
                message: 'The account does not have the correct privileges.',
              },
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    code: Schema.Number.check(Schema.isInt()).annotate({
                      description: 'An HTTP status code',
                    }),
                    details: Schema.optionalKey(
                      Schema.Unknown.annotate({
                        description:
                          'An optional object containing more information about the error',
                      }),
                    ),
                    error: Schema.String.annotate({ description: 'An HTTP error description' }),
                    id: Schema.String.check(Schema.isUUID()).annotate({
                      description: 'An error ID that allows you to trace the error details',
                    }),
                    message: Schema.optionalKey(
                      Schema.String.annotate({
                        description: 'Descriptive text that explains the error',
                      }),
                    ),
                  }),
                ),
              ),
            },
          },
          description: 'Forbidden\n\nThe account does not have the correct privileges\n',
        },
        '404': {
          content: {
            'application/json': {
              example: {
                code: 404,
                error: 'Not Found',
                id: '5771b3d4-95ae-4959-ac63-fbaa3d5d06ee',
                message: 'The Geofence ID was not found.',
              },
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    code: Schema.Number.check(Schema.isInt()).annotate({
                      description: 'An HTTP status code',
                    }),
                    details: Schema.optionalKey(
                      Schema.Unknown.annotate({
                        description:
                          'An optional object containing more information about the error',
                      }),
                    ),
                    error: Schema.String.annotate({ description: 'An HTTP error description' }),
                    id: Schema.String.check(Schema.isUUID()).annotate({
                      description: 'An error ID that allows you to trace the error details',
                    }),
                    message: Schema.optionalKey(
                      Schema.String.annotate({
                        description: 'Descriptive text that explains the error',
                      }),
                    ),
                  }),
                ),
              ),
            },
          },
          description: 'Geofence ID not found',
        },
        '409': {
          content: {
            'application/json': {
              example: {
                code: 409,
                details: { hereErrorCode: 404306 },
                error: 'Conflict',
                id: '5771b3d4-95ae-4959-ac63-fbaa3d5d06ee-lds2',
                message: 'The specified resource already exists.',
              },
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    code: Schema.Number.check(Schema.isInt()).annotate({
                      description: 'An HTTP status code',
                    }),
                    details: Schema.optionalKey(
                      Schema.Unknown.annotate({
                        description:
                          'An optional object containing more information about the error',
                      }),
                    ),
                    error: Schema.String.annotate({ description: 'An HTTP error description' }),
                    id: Schema.String.check(Schema.isUUID()).annotate({
                      description: 'An error ID that allows you to trace the error details',
                    }),
                    message: Schema.optionalKey(
                      Schema.String.annotate({
                        description: 'Descriptive text that explains the error',
                      }),
                    ),
                  }),
                ),
              ),
            },
          },
          description: 'Conflict\n\nThe specified resource already exists\n',
        },
      },
      security: [{ Bearer: [] }],
      summary: 'Deletes a geofence',
      tags: ['Geofences'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ geofenceId: Schema.String.check(Schema.isUUID()) }),
      ),
    ),
    validator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({ 'x-request-id': Schema.optionalKey(Schema.String.check(Schema.isUUID())) }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/geofences/v2/:geofenceId/poiTraining',
    describeRoute({
      description:
        'Trains the POI geofence `geofenceId` using a device telemetry.\nThe POI geofence boundary is defined using radio measurements.\nThe geofence is trained using a telemetry that the device with `trackingId` has ingested \nduring the specified time range, while being at this point of interest.\nOnly telemetries that have been ingested during the last 24 hours can be used in the training.\n\nOptionally, a WLAN scan be used for the training.\n',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    trainingStatus: Schema.Struct({
                      metadata: Schema.optionalKey(
                        Schema.Struct({
                          coordinate: Schema.optionalKey(
                            Schema.Struct({
                              lat: Schema.Number.check(
                                Schema.isGreaterThanOrEqualTo(-90),
                                Schema.isLessThanOrEqualTo(90),
                              ).annotate({
                                description:
                                  'Latitude in WGS-84 format, decimal representation ranging from -90 to 90.',
                              }),
                              lng: Schema.Number.check(
                                Schema.isGreaterThanOrEqualTo(-180),
                                Schema.isLessThanOrEqualTo(180),
                              ).annotate({
                                description:
                                  'Longitude in WGS-84 format, decimal representation ranging from -180 to 180.',
                              }),
                            }).annotate({ description: 'Training data position' }),
                          ),
                          timestamp: Schema.optionalKey(
                            Schema.Number.check(
                              Schema.isInt(),
                              Schema.isGreaterThanOrEqualTo(2),
                              Schema.isLessThanOrEqualTo(4102448400000),
                            ).annotate({ description: 'Training data timestamp' }),
                          ),
                          trackingId: Schema.optionalKey(
                            Schema.String.check(
                              Schema.makeFilter((input) => [...input].length >= 1, {
                                expected: 'a string of at least 1 character',
                              }),
                              Schema.makeFilter((input) => [...input].length <= 50, {
                                expected: 'a string of at most 50 characters',
                              }),
                            ).annotate({
                              description:
                                'This is a unique ID associated with the device data in HERE Tracking. For physical devices the `trackingId` gets assigned to a device when the device is claimed by a user, and for virtual devices it is an external device ID along with the device project `appId`.',
                            }),
                          ),
                          usedWlanApCount: Schema.Number.annotate({
                            description: 'The number of WLAN access point used in training',
                          }),
                        }),
                      ),
                      trained: Schema.Boolean.annotate({
                        description: 'True if the POI geofence is trained',
                      }),
                    }),
                  }),
                ),
              ),
            },
          },
          description: 'The POI geofence was trained successfully\n',
        },
        '400': {
          content: {
            'application/json': {
              example: {
                code: 400,
                details: { hereErrorCode: 400306 },
                error: 'Bad request',
                id: '5771b3d4-95ae-4959-ac63-fbaa3d5d06ee-lds2',
                message:
                  'The request object is in an incorrect format or has values that are invalid or out of range.',
              },
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    code: Schema.Number.check(Schema.isInt()).annotate({
                      description: 'An HTTP status code',
                    }),
                    details: Schema.optionalKey(
                      Schema.Unknown.annotate({
                        description:
                          'An optional object containing more information about the error',
                      }),
                    ),
                    error: Schema.String.annotate({ description: 'An HTTP error description' }),
                    id: Schema.String.check(Schema.isUUID()).annotate({
                      description: 'An error ID that allows you to trace the error details',
                    }),
                    message: Schema.optionalKey(
                      Schema.String.annotate({
                        description: 'Descriptive text that explains the error',
                      }),
                    ),
                  }),
                ),
              ),
            },
          },
          description:
            'Bad request\n\nThe request object is in an incorrect format or has values that are invalid or out of range.\n\nIf available, further error details are provided in the response body.\n',
        },
        '401': {
          content: {
            'application/json': {
              example: {
                code: 401,
                details: { hereErrorCode: 401306 },
                error: 'Unauthorized',
                id: '5771b3d4-95ae-4959-ac63-fbaa3d5d06ee-lds2',
                message: 'The provided credentials are not valid.',
              },
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    code: Schema.Number.check(Schema.isInt()).annotate({
                      description: 'An HTTP status code',
                    }),
                    details: Schema.optionalKey(
                      Schema.Unknown.annotate({
                        description:
                          'An optional object containing more information about the error',
                      }),
                    ),
                    error: Schema.String.annotate({ description: 'An HTTP error description' }),
                    id: Schema.String.check(Schema.isUUID()).annotate({
                      description: 'An error ID that allows you to trace the error details',
                    }),
                    message: Schema.optionalKey(
                      Schema.String.annotate({
                        description: 'Descriptive text that explains the error',
                      }),
                    ),
                  }),
                ),
              ),
            },
          },
          description:
            'Unauthorized\n\nThe request did not provide correct authentication details\n',
        },
        '403': {
          content: {
            'application/json': {
              example: {
                code: 403,
                details: { hereErrorCode: 403306 },
                error: 'Forbidden',
                id: '5771b3d4-95ae-4959-ac63-fbaa3d5d06ee-lds2',
                message: 'The account does not have the correct privileges.',
              },
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    code: Schema.Number.check(Schema.isInt()).annotate({
                      description: 'An HTTP status code',
                    }),
                    details: Schema.optionalKey(
                      Schema.Unknown.annotate({
                        description:
                          'An optional object containing more information about the error',
                      }),
                    ),
                    error: Schema.String.annotate({ description: 'An HTTP error description' }),
                    id: Schema.String.check(Schema.isUUID()).annotate({
                      description: 'An error ID that allows you to trace the error details',
                    }),
                    message: Schema.optionalKey(
                      Schema.String.annotate({
                        description: 'Descriptive text that explains the error',
                      }),
                    ),
                  }),
                ),
              ),
            },
          },
          description: 'Forbidden\n\nThe account does not have the correct privileges\n',
        },
        '404': {
          content: {
            'application/json': {
              example: {
                code: 404,
                details: { hereErrorCode: 404306 },
                error: 'Not Found',
                id: '5771b3d4-95ae-4959-ac63-fbaa3d5d06ee-lds2',
                message: 'The specified resource was not found.',
              },
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    code: Schema.Number.check(Schema.isInt()).annotate({
                      description: 'An HTTP status code',
                    }),
                    details: Schema.optionalKey(
                      Schema.Unknown.annotate({
                        description:
                          'An optional object containing more information about the error',
                      }),
                    ),
                    error: Schema.String.annotate({ description: 'An HTTP error description' }),
                    id: Schema.String.check(Schema.isUUID()).annotate({
                      description: 'An error ID that allows you to trace the error details',
                    }),
                    message: Schema.optionalKey(
                      Schema.String.annotate({
                        description: 'Descriptive text that explains the error',
                      }),
                    ),
                  }),
                ),
              ),
            },
          },
          description: 'Not Found\n\nThe specified resource was not found\n',
        },
        '422': {
          content: {
            'application/json': {
              example: {
                code: 422,
                details: { hereErrorCode: 422306 },
                error: 'Unprocessable Entity',
                id: '5771b3d4-95ae-4959-ac63-fbaa3d5d06ee-lds2',
                message:
                  'The request was well-formed but was unable to be followed due to semantic errors.',
              },
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    code: Schema.Number.check(Schema.isInt()).annotate({
                      description: 'An HTTP status code',
                    }),
                    details: Schema.optionalKey(
                      Schema.Unknown.annotate({
                        description:
                          'An optional object containing more information about the error',
                      }),
                    ),
                    error: Schema.String.annotate({ description: 'An HTTP error description' }),
                    id: Schema.String.check(Schema.isUUID()).annotate({
                      description: 'An error ID that allows you to trace the error details',
                    }),
                    message: Schema.optionalKey(
                      Schema.String.annotate({
                        description: 'Descriptive text that explains the error',
                      }),
                    ),
                  }),
                ),
              ),
            },
          },
          description:
            'Unprocessable Entity\n\nThe request was well-formed but was unable to be followed due to semantic errors.\n',
        },
      },
      security: [{ Bearer: [] }],
      summary: 'Trains a POI geofence',
      tags: ['Geofences'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ geofenceId: Schema.String.check(Schema.isUUID()) }),
      ),
    ),
    validator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({ 'x-request-id': Schema.optionalKey(Schema.String.check(Schema.isUUID())) }),
      ),
    ),
    validator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Union([
          Schema.StructWithRest(
            Schema.Struct({
              after: Schema.Number.check(Schema.isInt()).annotate({
                description:
                  'Milliseconds elapsed since 1 January 1970 00:00:00 UTC.\n\nThe value must be within the past 24 hours from the current timestamp\n',
              }),
              before: Schema.Number.check(Schema.isInt()).annotate({
                description:
                  'Milliseconds elapsed since 1 January 1970 00:00:00 UTC.\n\nThe value must not be greater than current timestamp\n',
              }),
              id: Schema.String.check(
                Schema.makeFilter((input) => [...input].length >= 1, {
                  expected: 'a string of at least 1 character',
                }),
                Schema.makeFilter((input) => [...input].length <= 50, {
                  expected: 'a string of at most 50 characters',
                }),
              ).annotate({
                description:
                  'This is a unique ID associated with the device data in HERE Tracking. For physical devices the `trackingId` gets assigned to a device when the device is claimed by a user, and for virtual devices it is an external device ID along with the device project `appId`.',
              }),
            }),
            [Schema.Record(Schema.String, Schema.Unknown)],
          ).check(
            Schema.makeFilter((input) =>
              Object.keys(input).every((key) => ['after', 'before', 'id'].includes(key)),
            ),
          ),
          Schema.StructWithRest(
            Schema.Struct({
              wlan: Schema.Array(
                Schema.StructWithRest(
                  Schema.Struct({
                    band: Schema.optionalKey(
                      Schema.Literals([2.4, 3.65, 5]).annotate({
                        description:
                          'Frequency range (GHz). Allowed values are 2.4, 3.65, and 5. (Possible future values include 4.9, 5.9, 60, and 900.)',
                      }),
                    ),
                    mac: Schema.String.check(
                      Schema.isPattern(
                        /^(([a-fA-F0-9]{2}:){5}[a-fA-F0-9]{2})|(([a-fA-F0-9]{2}-){5}[a-fA-F0-9]{2})$/,
                      ),
                    ).annotate({
                      description:
                        "The MAC address of the WLAN access point. MAC-48 address with colon (:) or hyphen (-) separators, upper or lower case hex digits. Note that if the SSID contains postfix '_nomap', the AP should not be used for positioning. For privacy reasons positioning based on a single WLAN AP is not possible; there has to be at least one other matching wlan or cell.",
                    }),
                    powrx: Schema.Number.check(
                      Schema.isInt(),
                      Schema.isGreaterThanOrEqualTo(-128),
                      Schema.isLessThanOrEqualTo(0),
                    ).annotate({
                      description: 'Received signal level (dBm) at the terminal (Optional)',
                    }),
                    timestamp: Schema.optionalKey(
                      Schema.String.check(
                        Schema.isPattern(
                          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                        ),
                      ).annotate({ description: 'Time of the wlan measurement (UTC) (Optional)' }),
                    ),
                  }),
                  [Schema.Record(Schema.String, Schema.Unknown)],
                )
                  .check(
                    Schema.makeFilter((input) =>
                      Object.keys(input).every((key) =>
                        ['band', 'mac', 'powrx', 'timestamp'].includes(key),
                      ),
                    ),
                  )
                  .annotate({ description: 'WLAN measurement' }),
              )
                .check(Schema.isMinLength(2), Schema.isMaxLength(128))
                .annotate({ description: 'WLAN access points' }),
            }),
            [Schema.Record(Schema.String, Schema.Unknown)],
          ).check(
            Schema.makeFilter((input) => Object.keys(input).every((key) => ['wlan'].includes(key))),
          ),
        ]),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
