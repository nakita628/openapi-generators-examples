import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'

export const geofenceAssociationsHandler = new Hono()
  .get(
    '/geofence-associations/v2/health',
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
      tags: ['Geofence Associations'],
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/geofence-associations/v2/version',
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
      tags: ['Geofence Associations'],
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/geofence-associations/v2/:geofenceId/devices',
    describeRoute({
      deprecated: true,
      description: 'Returns all devices associated with the geofence `geofenceId`.\n',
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
                            .object({
                              appId: z
                                .string()
                                .min(8)
                                .meta({
                                  description:
                                    'Virtual device application ID, only present when the device is virtual',
                                })
                                .exactOptional(),
                              externalId: z
                                .string()
                                .min(1)
                                .max(50)
                                .meta({
                                  description:
                                    'Virtual device external ID, only present when the device is virtual',
                                })
                                .exactOptional(),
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
                              description: 'Response body contains a single device object.\n',
                            }),
                        )
                        .exactOptional(),
                    }),
                  )
                  .meta({
                    description:
                      'Response body contains an array of device objects, `count` indicates the number of returned devices,\nand `pageToken` is the next page token if available. \nIf no devices are found, an object with an empty data array is returned.\n',
                  }),
              ),
            },
          },
          description: 'Successful',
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
                id: '5771b3d4-95ae-4959-ac63-fbaa3d5d06ee-lds2',
                message: 'The specified resource was not found.',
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
          description: 'Not Found\n\nThe specified resource was not found\n',
        },
      },
      security: [{ Bearer: [] }],
      summary: 'Gets all devices associated with a geofence',
      tags: ['Geofence Associations'],
    }),
    validator('param', z.object({ geofenceId: z.uuid() })),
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
      }),
    ),
    validator('header', z.object({ 'x-request-id': z.uuid().exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/geofence-associations/v2/:geofenceId/:trackingId',
    describeRoute({
      deprecated: true,
      description:
        'Associates the device with `trackingId` to the geofence with `geofenceId`. \nWhenever the device enters or exits the associated geofence, an event is generated.\n',
      responses: {
        '200': { description: 'Successful\n\nDevice was already associated with the geofence\n' },
        '201': {
          description: 'Successful\n\nThe device was successfully associated with the geofence\n',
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
                id: '5771b3d4-95ae-4959-ac63-fbaa3d5d06ee-lds2',
                message: 'The specified resource was not found.',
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
          description: 'Not Found\n\nThe specified resource was not found\n',
        },
      },
      security: [{ Bearer: [] }],
      summary: 'Associates a device with a geofence',
      tags: ['Geofence Associations'],
    }),
    validator(
      'param',
      z.object({
        geofenceId: z.uuid(),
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
    validator('query', z.object({ appId: z.string().min(8).exactOptional() })),
    validator('header', z.object({ 'x-request-id': z.uuid().exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/geofence-associations/v2/:geofenceId/:trackingId',
    describeRoute({
      deprecated: true,
      description:
        'Deletes an association between the geofence `geofenceId` and the device `trackingId`.\n',
      responses: {
        '204': {
          description: 'Successful (no content)\n\nThe association was successfully removed.\n',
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
                id: '5771b3d4-95ae-4959-ac63-fbaa3d5d06ee-lds2',
                message: 'The specified resource was not found.',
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
          description: 'Not Found\n\nThe specified resource was not found\n',
        },
      },
      security: [{ Bearer: [] }],
      summary: 'Disassociates a device and a geofence',
      tags: ['Geofence Associations'],
    }),
    validator(
      'param',
      z.object({
        geofenceId: z.uuid(),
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
    validator('query', z.object({ appId: z.string().min(8).exactOptional() })),
    validator('header', z.object({ 'x-request-id': z.uuid().exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
