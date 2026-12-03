import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'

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
                          z.object({
                            geofence: z.xor([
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
                                        description: 'The building associated with the geofence',
                                      })
                                      .exactOptional(),
                                    radius: z
                                      .number()
                                      .min(0)
                                      .meta({ description: 'The radius of the circle in meters.' }),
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
                                  .meta({ description: 'A human-readable name of the geofence.' })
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
                                        description: 'The building associated with the geofence',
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
                                  .meta({ description: 'A human-readable name of the geofence.' })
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
                                        description: 'The building associated with the geofence',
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
                                            description: 'Coordinates for visualization purposes',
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
                                  .meta({ description: 'A human-readable name of the geofence.' })
                                  .exactOptional(),
                                trainingStatus: z.object({
                                  metadata: z
                                    .object({
                                      coordinate: z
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
                                        .meta({ description: 'Training data position' })
                                        .exactOptional(),
                                      timestamp: z
                                        .int()
                                        .min(2)
                                        .max(4102448400000)
                                        .meta({ description: 'Training data timestamp' })
                                        .exactOptional(),
                                      trackingId: z
                                        .string()
                                        .min(1)
                                        .max(50)
                                        .meta({
                                          description:
                                            'This is a unique ID associated with the device data in HERE Tracking. For physical devices the `trackingId` gets assigned to a device when the device is claimed by a user, and for virtual devices it is an external device ID along with the device project `appId`.',
                                        })
                                        .exactOptional(),
                                      usedWlanApCount: z
                                        .number()
                                        .meta({
                                          description:
                                            'The number of WLAN access point used in training',
                                        }),
                                    })
                                    .exactOptional(),
                                  trained: z
                                    .boolean()
                                    .meta({ description: 'True if the POI geofence is trained' }),
                                }),
                                type: z.literal('poi').meta({ description: 'The geofence type.' }),
                              }),
                            ]),
                            id: z.uuid().meta({ description: 'Geofence ID' }),
                          }),
                        )
                        .exactOptional(),
                    }),
                  )
                  .meta({
                    description:
                      'Response body contains an array of geofence objects. `count` indicates the number of returned geofences, and `pageToken` indicates the next available page in the matching result set. If no geofences are found, an object with empty data array is returned.',
                  }),
              ),
            },
            'application/octet-stream': {
              example: '34 56 18 93 45 29 54 62 77 28 23 79 22',
              schema: resolver(
                z
                  .array(z.any())
                  .meta({
                    description:
                      'Response body contains an array of geofence objects, `count` specifies the number of returned geofences,\nand `pageToken` indicates the next available page in the matching result set.\n\nIf no geofences are found, an object with empty data array is returned.\n',
                    examples: [
                      {
                        'response data as Protobuf binary, format as follows':
                          'message GeofenceMsg {\n  message GeofenceCircular {\n    //Latitude value\n    float lat = 1;\n    //Longitude value\n    float lng = 2;\n    //Center radius value\n    uint32 radius = 3;\n    //Geofence ID\n    string id = 4;\n  }\n  message GeofencePolygonal {\n    //Latitude value array\n    repeated float lat = 1;\n    //Longitude value array\n    repeated float lng = 2;\n    //Geofence ID\n    string id = 3;\n  }\n  //Circular geofence array\n  repeated GeofenceCircular circulars = 1;\n  //Polygonal geofence array\n  repeated GeofencePolygonal polygonals = 2;\n  //Page token\n  string pageToken = 3;\n}\n',
                      },
                    ],
                  }),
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
      summary: 'Gets geofences associated with a device',
      tags: ['Device Associations'],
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
        pageToken: z.string().exactOptional(),
        count: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1).max(100),
          )
          .default(100)
          .exactOptional(),
        appId: z.string().min(8).exactOptional(),
      }),
    ),
    validator('header', z.object({ 'x-request-id': z.uuid().exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
