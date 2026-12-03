import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Effect, Schema, SchemaTransformation } from 'effect'

export const transitionsHandler = new Hono()
  .get(
    '/transitions/v2/devices/:trackingId',
    describeRoute({
      deprecated: true,
      description:
        'Gets all transitions that were recorded within a specific time range.\nDefine the range with `before` and `after` parameters.\nThe returned transitions are listed in descending order based on their timestamps.\n\nNote:\n---\nBy default, the `after` parameter value is 0, and the `before` parameter is set to the current\nsystem time. \nAlways make sure to specify `before` and `after` parameters explicitly, as otherwise it may \ntake a very long time for an API call to complete.\n\nThe `count` and `pageToken` parameters are used for pagination.\n',
      responses: {
        '200': {
          content: {
            'application/json': {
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
                          Schema.StructWithRest(
                            Schema.Struct({
                              geofence: Schema.optionalKey(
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
                                              Schema.makeFilter(
                                                (input) => [...input].length <= 100,
                                                { expected: 'a string of at most 100 characters' },
                                              ),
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
                                              Schema.makeFilter(
                                                (input) => [...input].length <= 255,
                                                { expected: 'a string of at most 255 characters' },
                                              ),
                                            ).annotate({ description: 'The building name' }),
                                          }).annotate({
                                            description:
                                              'The building associated with the geofence',
                                          }),
                                        ),
                                        location: Schema.optionalKey(
                                          Schema.Struct({
                                            address: Schema.optionalKey(
                                              Schema.String.check(
                                                Schema.makeFilter(
                                                  (input) => [...input].length >= 1,
                                                  { expected: 'a string of at least 1 character' },
                                                ),
                                                Schema.makeFilter(
                                                  (input) => [...input].length <= 255,
                                                  {
                                                    expected: 'a string of at most 255 characters',
                                                  },
                                                ),
                                              ).annotate({ description: 'Address' }),
                                            ),
                                            country: Schema.optionalKey(
                                              Schema.String.check(
                                                Schema.makeFilter(
                                                  (input) => [...input].length >= 1,
                                                  { expected: 'a string of at least 1 character' },
                                                ),
                                                Schema.makeFilter(
                                                  (input) => [...input].length <= 255,
                                                  {
                                                    expected: 'a string of at most 255 characters',
                                                  },
                                                ),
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
                                                description:
                                                  'Coordinates for visualization purposes',
                                              }),
                                            ),
                                            room: Schema.optionalKey(
                                              Schema.String.check(
                                                Schema.makeFilter(
                                                  (input) => [...input].length >= 1,
                                                  { expected: 'a string of at least 1 character' },
                                                ),
                                                Schema.makeFilter(
                                                  (input) => [...input].length <= 100,
                                                  {
                                                    expected: 'a string of at most 100 characters',
                                                  },
                                                ),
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
                                    type: Schema.Literal('poi').annotate({
                                      description: 'The geofence type.',
                                    }),
                                  }),
                                ]),
                              ),
                              geofenceId: Schema.String.check(Schema.isUUID()).annotate({
                                description: 'Must be a valid UUIDv4.\n',
                              }),
                              inOut: Schema.Literals(['PING_OUTSIDE_FENCE', 'PING_IN_FENCE']),
                              notificationStatus: Schema.Literals(['SENT', 'NOT_SENT']),
                              timestamp: Schema.Number.check(
                                Schema.isInt(),
                                Schema.isGreaterThanOrEqualTo(2),
                                Schema.isLessThanOrEqualTo(4102448400000),
                              ).annotate({
                                description:
                                  'Milliseconds elapsed since 1 January 1970 00:00:00 UTC.',
                              }),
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
                            [Schema.Record(Schema.String, Schema.Unknown)],
                          )
                            .check(
                              Schema.makeFilter((input) =>
                                Object.keys(input).every((key) =>
                                  [
                                    'geofence',
                                    'geofenceId',
                                    'inOut',
                                    'notificationStatus',
                                    'timestamp',
                                    'trackingId',
                                  ].includes(key),
                                ),
                              ),
                            )
                            .annotate({
                              description:
                                '| Transition Type          | Meaning                                  |\n| ------------------------ | ---------------------------------------- |\n| PING_OUTSIDE_FENCE       | The device has transitioned outside the geofence. |\n| PING_IN_FENCE            | The device has transitioned inside the geofence. |\n',
                              jsonSchemaExamples: [
                                {
                                  geofence:
                                    '{ "name": "Berlin Office", "type": "circle", "definition": { "center": { "lat": 52.5308398, "lng": 13.38490035}, "radius": 100 }, "description": "An area in berlin" }',
                                  geofenceId: 'e2f651ee-f196-4fa3-bf88-894dc131dea3',
                                  inOut: 'PING_IN_FENCE',
                                  notificationStatus: 'NOT_SENT',
                                  timestamp: 1499258057036,
                                  trackingId: 'HERE-871eb4c9-76f6-4e9d-bed7-fa114f793e83',
                                },
                              ],
                            }),
                        ),
                      ),
                    }).fields,
                  }).annotate({
                    description:
                      'The response body contains an array of transitions, `count` is the number of\nreturned items and `pageToken` is the next page token if available.\n\nIf no transitions are found, an object with an empty data array is\nreturned.\n\nTransitions are sorted in descending order based on their timestamps.\n',
                    jsonSchemaExamples: [
                      {
                        count: 2,
                        data: [
                          {
                            geofenceId: 'e2f651ee-f196-4fa3-bf88-894dc131dea3',
                            inOut: 'PING_OUTSIDE_FENCE',
                            notificationStatus: 'SENT',
                            timestamp: 1499258184142,
                            trackingId: 'HERE-871eb4c9-76f6-4e9d-bed7-fa114f793e83',
                          },
                          {
                            geofenceId: 'e2f651ee-f196-4fa3-bf88-894dc131dea3',
                            inOut: 'PING_IN_FENCE',
                            notificationStatus: 'NOT_SENT',
                            timestamp: 1499258057035,
                            trackingId: 'HERE-871eb4c9-76f6-4e9d-bed7-fa114f793e83',
                          },
                        ],
                        pageToken: '1234abcd',
                      },
                    ],
                  }),
                ),
              ),
            },
          },
          description:
            'Successful\n\nThe response body contains an array of transitions, `count` is the number of\nreturned items and `pageToken` is the next page token if available.\n\nIf no transitions are found, an object with an empty data array is\nreturned.\n\nTransitions are sorted in descending order based on their timestamps.\n',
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
      summary: 'Gets transitions for a device',
      tags: ['Transitions'],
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
          appId: Schema.optionalKey(
            Schema.String.check(
              Schema.makeFilter((input) => [...input].length >= 8, {
                expected: 'a string of at least 8 characters',
              }),
            ),
          ),
          before: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .check(Schema.isGreaterThanOrEqualTo(1)),
          ),
          after: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .check(Schema.isGreaterThanOrEqualTo(0)),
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
  .get(
    '/transitions/v2/health',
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
      tags: ['Transitions'],
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/transitions/v2/version',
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
      tags: ['Transitions'],
    }),
    (c) => { throw new Error('Not implemented') },
  )
