import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Effect, Schema, SchemaTransformation } from 'effect'

export const deviceAssociationsHandler = new Hono()
  .get(
    '/device-associations/v2/health',
    describeRoute({
      deprecated: true,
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
      tags: ['Device Associations'],
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/device-associations/v2/version',
    describeRoute({
      deprecated: true,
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
      tags: ['Device Associations'],
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/device-associations/v2/:trackingId/geofences',
    describeRoute({
      deprecated: true,
      description: 'Gets all geofences associated with the device with `trackingId`.',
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
        '404': {
          content: {
            'application/json': {
              example: {
                code: 404,
                details: { hereErrorCode: 404306 },
                error: 'Not Found',
                id: '5771b3d4-95ae-4959-ac63-fbaa3d5d06ee',
                message: 'The trackingId was not found.',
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
          description: 'TrackingId not found.',
        },
      },
      security: [{ Bearer: [] }],
      summary: 'Gets geofences associated with a device',
      tags: ['Device Associations'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          trackingId: Schema.String.check(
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
      ),
    ),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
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
          appId: Schema.optionalKey(
            Schema.String.check(
              Schema.makeFilter((input) => [...input].length >= 8, {
                expected: 'a string of at least 8 characters',
              }),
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
