import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'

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
                z
                  .intersection(
                    z.object({
                      count: z
                        .int()
                        .min(0)
                        .max(100)
                        .default(100)
                        .meta({ description: 'The number of items in the response.' })
                        .exactOptional(),
                      pageToken: z
                        .string()
                        .meta({
                          description:
                            'A token that can be used to retrieve the next page of the response.',
                        })
                        .exactOptional(),
                    }),
                    z.object({
                      data: z
                        .array(
                          z
                            .strictObject({
                              geofence: z
                                .xor([
                                  z.object({
                                    definition: z
                                      .object({
                                        center: z
                                          .object({
                                            lat: z
                                              .number()
                                              .min(-90)
                                              .max(90)
                                              .meta({
                                                description:
                                                  'Latitude in WGS-84 format, decimal representation ranging from -90 to 90.',
                                              }),
                                            lng: z
                                              .number()
                                              .min(-180)
                                              .max(180)
                                              .meta({
                                                description:
                                                  'Longitude in WGS-84 format, decimal representation ranging from -180 to 180.',
                                              }),
                                          })
                                          .meta({
                                            description:
                                              'The coordinates of the center point of the circle.',
                                          }),
                                        floor: z
                                          .object({
                                            id: z
                                              .string()
                                              .min(1)
                                              .max(100)
                                              .meta({ description: 'The building ID' }),
                                            level: z
                                              .number()
                                              .min(-999)
                                              .max(999)
                                              .meta({
                                                description:
                                                  'The floor of the geofence in integer format',
                                              })
                                              .exactOptional(),
                                            name: z
                                              .string()
                                              .min(1)
                                              .max(255)
                                              .meta({ description: 'The building name' }),
                                          })
                                          .meta({
                                            description:
                                              'The building associated with the geofence',
                                          })
                                          .exactOptional(),
                                        radius: z
                                          .number()
                                          .min(0)
                                          .meta({
                                            description: 'The radius of the circle in meters.',
                                          }),
                                      })
                                      .meta({
                                        description:
                                          'An object that defines the area of a circular geofence',
                                      }),
                                    description: z
                                      .string()
                                      .max(1000)
                                      .meta({
                                        description:
                                          'A description of the area that the geofence encloses and the purpose of the geofence.',
                                      })
                                      .exactOptional(),
                                    name: z
                                      .string()
                                      .max(50)
                                      .meta({
                                        description: 'A human-readable name of the geofence.',
                                      })
                                      .exactOptional(),
                                    type: z
                                      .literal('circle')
                                      .meta({ description: 'The geofence type.' }),
                                  }),
                                  z.object({
                                    definition: z
                                      .object({
                                        floor: z
                                          .object({
                                            id: z
                                              .string()
                                              .min(1)
                                              .max(100)
                                              .meta({ description: 'The building ID' }),
                                            level: z
                                              .number()
                                              .min(-999)
                                              .max(999)
                                              .meta({
                                                description:
                                                  'The floor of the geofence in integer format',
                                              })
                                              .exactOptional(),
                                            name: z
                                              .string()
                                              .min(1)
                                              .max(255)
                                              .meta({ description: 'The building name' }),
                                          })
                                          .meta({
                                            description:
                                              'The building associated with the geofence',
                                          })
                                          .exactOptional(),
                                        points: z
                                          .array(
                                            z.object({
                                              lat: z
                                                .number()
                                                .min(-90)
                                                .max(90)
                                                .meta({
                                                  description:
                                                    'Latitude in WGS-84 format, decimal representation ranging from -90 to 90.',
                                                }),
                                              lng: z
                                                .number()
                                                .min(-180)
                                                .max(180)
                                                .meta({
                                                  description:
                                                    'Longitude in WGS-84 format, decimal representation ranging from -180 to 180.',
                                                }),
                                            }),
                                          )
                                          .min(3)
                                          .max(10)
                                          .meta({
                                            description:
                                              'An array of points that define the polygon. A minimum of three and a maximum of ten points is required.',
                                          }),
                                      })
                                      .meta({
                                        description:
                                          'An object that defines the area of a polygonal geofence.',
                                      }),
                                    description: z
                                      .string()
                                      .max(1000)
                                      .meta({
                                        description:
                                          'A description of the area that the geofence encloses and the purpose of the geofence.',
                                      })
                                      .exactOptional(),
                                    name: z
                                      .string()
                                      .max(50)
                                      .meta({
                                        description: 'A human-readable name of the geofence.',
                                      })
                                      .exactOptional(),
                                    type: z
                                      .literal('polygon')
                                      .meta({ description: 'The geofence type.' }),
                                  }),
                                  z.object({
                                    definition: z
                                      .object({
                                        floor: z
                                          .object({
                                            id: z
                                              .string()
                                              .min(1)
                                              .max(100)
                                              .meta({ description: 'The building ID' }),
                                            level: z
                                              .number()
                                              .min(-999)
                                              .max(999)
                                              .meta({
                                                description:
                                                  'The floor of the geofence in integer format',
                                              })
                                              .exactOptional(),
                                            name: z
                                              .string()
                                              .min(1)
                                              .max(255)
                                              .meta({ description: 'The building name' }),
                                          })
                                          .meta({
                                            description:
                                              'The building associated with the geofence',
                                          })
                                          .exactOptional(),
                                        location: z
                                          .object({
                                            address: z
                                              .string()
                                              .min(1)
                                              .max(255)
                                              .meta({ description: 'Address' })
                                              .exactOptional(),
                                            country: z
                                              .string()
                                              .min(1)
                                              .max(255)
                                              .meta({ description: 'Country' })
                                              .exactOptional(),
                                            position: z
                                              .object({
                                                lat: z
                                                  .number()
                                                  .min(-90)
                                                  .max(90)
                                                  .meta({
                                                    description:
                                                      'Latitude in WGS-84 format, decimal representation ranging from -90 to 90.',
                                                  }),
                                                lng: z
                                                  .number()
                                                  .min(-180)
                                                  .max(180)
                                                  .meta({
                                                    description:
                                                      'Longitude in WGS-84 format, decimal representation ranging from -180 to 180.',
                                                  }),
                                              })
                                              .meta({
                                                description:
                                                  'Coordinates for visualization purposes',
                                              })
                                              .exactOptional(),
                                            room: z
                                              .string()
                                              .min(1)
                                              .max(100)
                                              .meta({ description: 'The room ID' })
                                              .exactOptional(),
                                          })
                                          .meta({ description: 'Details of the geofence location' })
                                          .exactOptional(),
                                      })
                                      .meta({
                                        description:
                                          'An object that defines the area of a POI geofence.',
                                      })
                                      .exactOptional(),
                                    description: z
                                      .string()
                                      .max(1000)
                                      .meta({
                                        description:
                                          'A description of the area that the geofence encloses and the purpose of the geofence.',
                                      })
                                      .exactOptional(),
                                    name: z
                                      .string()
                                      .max(50)
                                      .meta({
                                        description: 'A human-readable name of the geofence.',
                                      })
                                      .exactOptional(),
                                    type: z
                                      .literal('poi')
                                      .meta({ description: 'The geofence type.' }),
                                  }),
                                ])
                                .exactOptional(),
                              geofenceId: z
                                .uuid()
                                .meta({ description: 'Must be a valid UUIDv4.\n' }),
                              inOut: z.enum(['PING_OUTSIDE_FENCE', 'PING_IN_FENCE']),
                              notificationStatus: z.enum(['SENT', 'NOT_SENT']),
                              timestamp: z
                                .int()
                                .min(2)
                                .max(4102448400000)
                                .meta({
                                  description:
                                    'Milliseconds elapsed since 1 January 1970 00:00:00 UTC.',
                                }),
                              trackingId: z
                                .string()
                                .min(1)
                                .max(50)
                                .meta({
                                  description:
                                    'This is a unique ID associated with the device data in HERE Tracking. For physical devices the `trackingId` gets assigned to a device when the device is claimed by a user, and for virtual devices it is an external device ID along with the device project `appId`.',
                                }),
                            })
                            .meta({
                              description:
                                '| Transition Type          | Meaning                                  |\n| ------------------------ | ---------------------------------------- |\n| PING_OUTSIDE_FENCE       | The device has transitioned outside the geofence. |\n| PING_IN_FENCE            | The device has transitioned inside the geofence. |\n',
                              examples: [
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
                        )
                        .exactOptional(),
                    }),
                  )
                  .meta({
                    description:
                      'The response body contains an array of transitions, `count` is the number of\nreturned items and `pageToken` is the next page token if available.\n\nIf no transitions are found, an object with an empty data array is\nreturned.\n\nTransitions are sorted in descending order based on their timestamps.\n',
                    examples: [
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
                z.object({
                  code: z.int().meta({ description: 'An HTTP status code' }),
                  details: z
                    .any()
                    .meta({
                      description: 'An optional object containing more information about the error',
                    })
                    .exactOptional(),
                  error: z.string().meta({ description: 'An HTTP error description' }),
                  id: z
                    .uuid()
                    .meta({
                      description: 'An error ID that allows you to trace the error details',
                    }),
                  message: z
                    .string()
                    .meta({ description: 'Descriptive text that explains the error' })
                    .exactOptional(),
                }),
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
                z.object({
                  code: z.int().meta({ description: 'An HTTP status code' }),
                  details: z
                    .any()
                    .meta({
                      description: 'An optional object containing more information about the error',
                    })
                    .exactOptional(),
                  error: z.string().meta({ description: 'An HTTP error description' }),
                  id: z
                    .uuid()
                    .meta({
                      description: 'An error ID that allows you to trace the error details',
                    }),
                  message: z
                    .string()
                    .meta({ description: 'Descriptive text that explains the error' })
                    .exactOptional(),
                }),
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
                z.object({
                  code: z.int().meta({ description: 'An HTTP status code' }),
                  details: z
                    .any()
                    .meta({
                      description: 'An optional object containing more information about the error',
                    })
                    .exactOptional(),
                  error: z.string().meta({ description: 'An HTTP error description' }),
                  id: z
                    .uuid()
                    .meta({
                      description: 'An error ID that allows you to trace the error details',
                    }),
                  message: z
                    .string()
                    .meta({ description: 'Descriptive text that explains the error' })
                    .exactOptional(),
                }),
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
                z.object({
                  code: z.int().meta({ description: 'An HTTP status code' }),
                  details: z
                    .any()
                    .meta({
                      description: 'An optional object containing more information about the error',
                    })
                    .exactOptional(),
                  error: z.string().meta({ description: 'An HTTP error description' }),
                  id: z
                    .uuid()
                    .meta({
                      description: 'An error ID that allows you to trace the error details',
                    }),
                  message: z
                    .string()
                    .meta({ description: 'Descriptive text that explains the error' })
                    .exactOptional(),
                }),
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
      z.object({
        trackingId: z
          .string()
          .min(1)
          .max(50)
          .meta({
            description:
              'This is a unique ID associated with the device data in HERE Tracking. For physical devices the `trackingId` gets assigned to a device when the device is claimed by a user, and for virtual devices it is an external device ID along with the device project `appId`.',
          }),
      }),
    ),
    validator(
      'query',
      z.object({
        appId: z.string().min(8).exactOptional(),
        before: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.number().min(1),
          )
          .exactOptional(),
        after: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.number().min(0),
          )
          .exactOptional(),
        pageToken: z.string().exactOptional(),
        count: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1).max(100),
          )
          .default(100)
          .exactOptional(),
      }),
    ),
    validator('header', z.object({ 'x-request-id': z.uuid().exactOptional() })),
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
                z
                  .object({
                    message: z.string().meta({ description: 'Health status' }).exactOptional(),
                  })
                  .meta({ examples: [{ message: 'healthy' }] }),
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
