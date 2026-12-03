import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'

export const bulkjobsHandler = new Hono()
  .get(
    '/bulkjobs/v4/deviceUploads',
    describeRoute({
      description:
        'Gets the bulk upload job IDs for a project. The jobs and their results are available for one week.\n',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(
                z.strictObject({
                  count: z
                    .int()
                    .min(0)
                    .max(100)
                    .meta({ description: 'Number of items returned in the response' }),
                  items: z.array(
                    z.strictObject({
                      jobId: z
                        .string()
                        .regex(
                          /^BULK-[0-9a-f]{8}-[0-9a-f]{4}-4[0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/,
                        )
                        .meta({ description: 'Bulk upload job ID' }),
                      status: z
                        .enum([
                          'pending',
                          'ongoing',
                          'completed',
                          'failed',
                          'cancelled',
                          'acknowledged',
                        ])
                        .meta({ description: 'Status of the bulk upload.' }),
                      type: z
                        .enum(['create', 'delete'])
                        .meta({ description: 'Type of bulk job (either `create` or `delete`)' })
                        .exactOptional(),
                    }),
                  ),
                  limit: z
                    .int()
                    .min(1)
                    .max(100)
                    .meta({ description: 'Maximum number of items as specified in request' }),
                  nextPageToken: z
                    .string()
                    .meta({ description: 'Token to fetch the next page (if exists)' })
                    .exactOptional(),
                }),
              ),
            },
          },
          description: 'Success\n',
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
        '429': {
          content: {
            'application/json': {
              example: {
                code: 429,
                error: 'Too Many Requests',
                id: '5771b3d4-95ae-4959-ac63-fbaa3d5d06ee-lds2',
                message: 'Too Many Requests',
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
            'Too Many Requests\n\nUser has sent too many requests in a given amount of time.\n',
        },
      },
      security: [{ Bearer: [] }],
      summary: 'Gets the bulk upload job IDs for a project',
      tags: ['Bulk jobs'],
    }),
    validator(
      'query',
      z.object({
        projectId: z
          .string()
          .min(1)
          .max(50)
          .meta({
            description:
              'Project ID.\nAny HERE Tracking user must be a member of a Tracking project.\nThe project ID can be implicitly resolved if the user calling the API is a member of a single project.\nIf the user is a member of multiple projects, the `projectId` query parameter needs to be specified explicitly.\n',
          })
          .exactOptional(),
        pageToken: z.string().exactOptional(),
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1).max(100),
          )
          .default(100)
          .exactOptional(),
        type: z
          .enum(['create', 'delete'])
          .meta({ description: 'Type of bulk job (either `create` or `delete`)' })
          .exactOptional(),
        status: z
          .union([
            z
              .enum(['pending', 'ongoing', 'completed', 'failed', 'cancelled', 'acknowledged'])
              .meta({ description: 'Status of the bulk upload.' }),
            z.preprocess(
              (val) => (val === undefined || Array.isArray(val) ? val : [val]),
              z.array(
                z
                  .enum(['pending', 'ongoing', 'completed', 'failed', 'cancelled', 'acknowledged'])
                  .meta({ description: 'Status of the bulk upload.' }),
              ),
            ),
          ])
          .exactOptional(),
      }),
    ),
    validator('header', z.object({ 'x-request-id': z.uuid().exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/bulkjobs/v4/deviceUploads',
    describeRoute({
      description: 'Starts bulk upload process\n',
      responses: {
        '202': {
          content: {
            'application/json': {
              schema: resolver(
                z.strictObject({
                  jobId: z
                    .string()
                    .regex(
                      /^BULK-[0-9a-f]{8}-[0-9a-f]{4}-4[0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/,
                    )
                    .meta({ description: 'Bulk upload job ID' }),
                }),
              ),
            },
          },
          description: 'Accepted\n\nThe bulk upload job has been started successfully.\n',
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
        '412': {
          content: {
            'application/json': {
              example: {
                code: 412,
                details: { hereErrorCode: 412306 },
                error: 'Precondition Failed',
                id: '5771b3d4-95ae-4959-ac63-fbaa3d5d06ee-lds2',
                message:
                  'The server does not meet one of the preconditions that the requester put on the request.',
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
            'Precondition Failed\n\nThe server does not meet one of the preconditions that the requester put on the request.\n',
        },
        '429': {
          content: {
            'application/json': {
              example: {
                code: 429,
                error: 'Too Many Requests',
                id: '5771b3d4-95ae-4959-ac63-fbaa3d5d06ee-lds2',
                message: 'Too Many Requests',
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
            'Too Many Requests\n\nUser has sent too many requests in a given amount of time.\n',
        },
      },
      security: [{ Bearer: [] }],
      summary: 'Starts bulk upload',
      tags: ['Bulk jobs'],
    }),
    validator(
      'query',
      z.object({
        projectId: z
          .string()
          .min(1)
          .max(50)
          .meta({
            description:
              'Project ID.\nAny HERE Tracking user must be a member of a Tracking project.\nThe project ID can be implicitly resolved if the user calling the API is a member of a single project.\nIf the user is a member of multiple projects, the `projectId` query parameter needs to be specified explicitly.\n',
          })
          .exactOptional(),
        fileName: z
          .string()
          .min(1)
          .max(50)
          .meta({ description: 'The name of the upload file.' })
          .exactOptional(),
      }),
    ),
    validator('header', z.object({ 'x-request-id': z.uuid().exactOptional() })),
    validator(
      'json',
      z.xor([
        z.array(
          z.xor([
            z.strictObject({
              areaBased: z
                .boolean()
                .default(false)
                .meta({
                  description:
                    'True if device should be configured to be in area based mode.\nArea based mode can be set to true only if device has maximum of 3 associated geofences.\n',
                })
                .exactOptional(),
              distanceM: z
                .number()
                .min(0)
                .meta({
                  description:
                    'Send an update if the device has moved farther than the specified distance in meters',
                })
                .exactOptional(),
              geofences: z
                .array(z.uuid().meta({ description: 'Geofence ID' }))
                .max(10)
                .meta({ description: 'Geofence IDs to be associated with the device' })
                .exactOptional(),
              name: z
                .string()
                .min(1)
                .max(50)
                .meta({ description: 'The name of the device. Must be unique within a project.' }),
              rules: z
                .array(z.uuid().meta({ description: 'An ID of a rule or a sensor rule' }))
                .max(10)
                .meta({ description: 'Rule or sensor rule IDs to be associated with the device' })
                .exactOptional(),
              sampleMs: z
                .number()
                .min(0)
                .meta({ description: 'The rate at which to sample signals in milliseconds' })
                .exactOptional(),
              sendMs: z
                .number()
                .min(0)
                .meta({ description: 'The rate at which to send sample results in milliseconds' })
                .exactOptional(),
              tags: z
                .array(
                  z.string().meta({ description: 'Arbitrary tag to be assigned to the device' }),
                )
                .max(10)
                .meta({ description: 'Arbitrary tags to be assigned to the device' })
                .exactOptional(),
              type: z
                .string()
                .min(1)
                .max(50)
                .meta({
                  description:
                    'The type of the asset. Can be any user defined string, but if one of the following types is\nselected, the asset icon in asset.tracking.here.com application will be changed accordingly:\n\n* `Phone`\n* `Heavy Machinery`\n* `Tracker`\n* `Airport / Air Cargo`\n* `Warehouse`\n* `Returnable / Reusable`\n* `Generic`\n* `Hospital`\n',
                })
                .exactOptional(),
            }),
            z.strictObject({
              areaBased: z
                .boolean()
                .default(false)
                .meta({
                  description:
                    'True if device should be configured to be in area based mode.\nArea based mode can be set to true only if device has maximum of 3 associated geofences.\n',
                })
                .exactOptional(),
              deviceId: z
                .string()
                .min(1)
                .max(50)
                .meta({ description: 'Device ID of a provisioned device' }),
              distanceM: z
                .number()
                .min(0)
                .meta({
                  description:
                    'Send an update if the device has moved farther than the specified distance in meters',
                })
                .exactOptional(),
              geofences: z
                .array(z.uuid().meta({ description: 'Geofence ID' }))
                .max(10)
                .meta({ description: 'Geofence IDs to be associated with the device' })
                .exactOptional(),
              name: z
                .string()
                .min(1)
                .max(50)
                .meta({ description: 'The name of the device. Must be unique within a project.' }),
              rules: z
                .array(z.uuid().meta({ description: 'An ID of a rule or a sensor rule' }))
                .max(10)
                .meta({ description: 'Rule or sensor rule IDs to be associated with the device' })
                .exactOptional(),
              sampleMs: z
                .number()
                .min(0)
                .meta({ description: 'The rate at which to sample signals in milliseconds' })
                .exactOptional(),
              sendMs: z
                .number()
                .min(0)
                .meta({ description: 'The rate at which to send sample results in milliseconds' })
                .exactOptional(),
              tags: z
                .array(
                  z.string().meta({ description: 'Arbitrary tag to be assigned to the device' }),
                )
                .max(10)
                .meta({ description: 'Arbitrary tags to be assigned to the device' })
                .exactOptional(),
              type: z
                .string()
                .min(1)
                .max(50)
                .meta({
                  description:
                    'The type of the asset. Can be any user defined string, but if one of the following types is\nselected, the asset icon in asset.tracking.here.com application will be changed accordingly:\n\n* `Phone`\n* `Heavy Machinery`\n* `Tracker`\n* `Airport / Air Cargo`\n* `Warehouse`\n* `Returnable / Reusable`\n* `Generic`\n* `Hospital`\n',
                })
                .exactOptional(),
            }),
            z.strictObject({
              areaBased: z
                .boolean()
                .default(false)
                .meta({
                  description:
                    'True if device should be configured to be in area based mode.\nArea based mode can be set to true only if device has maximum of 3 associated geofences.\n',
                })
                .exactOptional(),
              distanceM: z
                .number()
                .min(0)
                .meta({
                  description:
                    'Send an update if the device has moved farther than the specified distance in meters',
                })
                .exactOptional(),
              externalId: z
                .string()
                .min(1)
                .max(50)
                .meta({
                  description:
                    'Virtual device external ID, only present when the device is virtual',
                }),
              geofences: z
                .array(z.uuid().meta({ description: 'Geofence ID' }))
                .max(10)
                .meta({ description: 'Geofence IDs to be associated with the device' })
                .exactOptional(),
              name: z
                .string()
                .min(1)
                .max(50)
                .meta({ description: 'The name of the device. Must be unique within a project.' }),
              rules: z
                .array(z.uuid().meta({ description: 'An ID of a rule or a sensor rule' }))
                .max(10)
                .meta({ description: 'Rule or sensor rule IDs to be associated with the device' })
                .exactOptional(),
              sampleMs: z
                .number()
                .min(0)
                .meta({ description: 'The rate at which to sample signals in milliseconds' })
                .exactOptional(),
              sendMs: z
                .number()
                .min(0)
                .meta({ description: 'The rate at which to send sample results in milliseconds' })
                .exactOptional(),
              tags: z
                .array(
                  z.string().meta({ description: 'Arbitrary tag to be assigned to the device' }),
                )
                .max(10)
                .meta({ description: 'Arbitrary tags to be assigned to the device' })
                .exactOptional(),
              type: z
                .string()
                .min(1)
                .max(50)
                .meta({
                  description:
                    'The type of the asset. Can be any user defined string, but if one of the following types is\nselected, the asset icon in asset.tracking.here.com application will be changed accordingly:\n\n* `Phone`\n* `Heavy Machinery`\n* `Tracker`\n* `Airport / Air Cargo`\n* `Warehouse`\n* `Returnable / Reusable`\n* `Generic`\n* `Hospital`\n',
                })
                .exactOptional(),
            }),
            z.strictObject({
              areaBased: z
                .boolean()
                .default(false)
                .meta({
                  description:
                    'True if device should be configured to be in area based mode.\nArea based mode can be set to true only if device has maximum of 3 associated geofences.\n',
                })
                .exactOptional(),
              connectorId: z
                .string()
                .min(1)
                .max(50)
                .meta({ description: 'Identifier of the connector.' }),
              distanceM: z
                .number()
                .min(0)
                .meta({
                  description:
                    'Send an update if the device has moved farther than the specified distance in meters',
                })
                .exactOptional(),
              externalDeviceId: z
                .string()
                .min(1)
                .max(50)
                .meta({ description: 'Identifier of the device on the external cloud.' }),
              geofences: z
                .array(z.uuid().meta({ description: 'Geofence ID' }))
                .max(10)
                .meta({ description: 'Geofence IDs to be associated with the device' })
                .exactOptional(),
              name: z
                .string()
                .min(1)
                .max(50)
                .meta({ description: 'The name of the device. Must be unique within a project.' }),
              rules: z
                .array(z.uuid().meta({ description: 'An ID of a rule or a sensor rule' }))
                .max(10)
                .meta({ description: 'Rule or sensor rule IDs to be associated with the device' })
                .exactOptional(),
              sampleMs: z
                .number()
                .min(0)
                .meta({ description: 'The rate at which to sample signals in milliseconds' })
                .exactOptional(),
              sendMs: z
                .number()
                .min(0)
                .meta({ description: 'The rate at which to send sample results in milliseconds' })
                .exactOptional(),
              tags: z
                .array(
                  z.string().meta({ description: 'Arbitrary tag to be assigned to the device' }),
                )
                .max(10)
                .meta({ description: 'Arbitrary tags to be assigned to the device' })
                .exactOptional(),
              type: z
                .string()
                .min(1)
                .max(50)
                .meta({
                  description:
                    'The type of the asset. Can be any user defined string, but if one of the following types is\nselected, the asset icon in asset.tracking.here.com application will be changed accordingly:\n\n* `Phone`\n* `Heavy Machinery`\n* `Tracker`\n* `Airport / Air Cargo`\n* `Warehouse`\n* `Returnable / Reusable`\n* `Generic`\n* `Hospital`\n',
                })
                .exactOptional(),
            }),
          ]),
        ),
        z.array(
          z.xor([
            z.strictObject({
              trackingId: z
                .string()
                .min(1)
                .max(50)
                .meta({
                  description:
                    'This is a unique ID associated with the device data in HERE Tracking.',
                }),
              unclaimOnly: z
                .boolean()
                .default(false)
                .meta({
                  description:
                    'If set to true, the device will only be unclaimed but not unprovisioned. Set `unclaimOnly`\nto true in case you want to use the already existing deviceId and deviceSecret of the device\nto claim the device in this or other project in the future.\n',
                })
                .exactOptional(),
            }),
            z.strictObject({
              externalId: z
                .string()
                .min(1)
                .max(50)
                .meta({
                  description:
                    'Virtual device external ID, only present when the device is virtual',
                }),
              unclaimOnly: z
                .boolean()
                .default(false)
                .meta({
                  description:
                    'If set to true, the device will only be unclaimed but not unprovisioned. Set `unclaimOnly`\nto true in case you want to use the already existing deviceId and deviceSecret of the device\nto claim the device in this or other project in the future.\n',
                })
                .exactOptional(),
            }),
            z.strictObject({
              connectorId: z
                .string()
                .min(1)
                .max(50)
                .meta({ description: 'Identifier of the connector.' }),
              externalDeviceId: z
                .string()
                .min(1)
                .max(50)
                .meta({ description: 'Identifier of the device on the external cloud.' }),
              removeFromConnectorOnly: z
                .boolean()
                .default(false)
                .meta({
                  description:
                    'If set to true, external device is only removed from the connector but the virtual device\nwill remain claimed and provisioned in Tracking Cloud. Can be true only when removing c2c\ndevice, i.e. when `externalDeviceId` and `connectorId` are provided.\n',
                })
                .exactOptional(),
              unclaimOnly: z
                .boolean()
                .default(false)
                .meta({
                  description:
                    'If set to true, the device will only be unclaimed but not unprovisioned. Set `unclaimOnly`\nto true in case you want to use the already existing deviceId and deviceSecret of the device\nto claim the device in this or other project in the future.\n',
                })
                .exactOptional(),
            }),
          ]),
        ),
      ]),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/bulkjobs/v4/deviceUploads/:jobId',
    describeRoute({
      description:
        'Updates bulk upload status. In case current status is pending or ongoing, user can perform action `cancel`,\nwhich cancels the bulk upload processes of the job that are still in the pending state.\nIn case current status is completed, failed or cancelled, user can perform action `acknowledged`\nwhich can be used to mark the job acknowledged.\n',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(
                z.strictObject({
                  status: z
                    .enum([
                      'pending',
                      'ongoing',
                      'completed',
                      'failed',
                      'cancelled',
                      'acknowledged',
                    ])
                    .meta({ description: 'Status of the bulk upload.' })
                    .exactOptional(),
                }),
              ),
            },
          },
          description: 'Successful\n',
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
        '412': {
          content: {
            'application/json': {
              example: {
                code: 412,
                details: { hereErrorCode: 412306 },
                error: 'Precondition Failed',
                id: '5771b3d4-95ae-4959-ac63-fbaa3d5d06ee-lds2',
                message:
                  'The server does not meet one of the preconditions that the requester put on the request.',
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
            'Precondition Failed\n\nThe server does not meet one of the preconditions that the requester put on the request.\n',
        },
        '429': {
          content: {
            'application/json': {
              example: {
                code: 429,
                error: 'Too Many Requests',
                id: '5771b3d4-95ae-4959-ac63-fbaa3d5d06ee-lds2',
                message: 'Too Many Requests',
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
            'Too Many Requests\n\nUser has sent too many requests in a given amount of time.\n',
        },
      },
      security: [{ Bearer: [] }],
      summary: 'Updates bulk upload job status',
      tags: ['Bulk jobs'],
    }),
    validator(
      'param',
      z.object({
        jobId: z
          .string()
          .regex(/^BULK-[0-9a-f]{8}-[0-9a-f]{4}-4[0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/)
          .meta({ description: 'Bulk upload job ID' }),
      }),
    ),
    validator(
      'query',
      z.object({
        projectId: z
          .string()
          .min(1)
          .max(50)
          .meta({
            description:
              'Project ID.\nAny HERE Tracking user must be a member of a Tracking project.\nThe project ID can be implicitly resolved if the user calling the API is a member of a single project.\nIf the user is a member of multiple projects, the `projectId` query parameter needs to be specified explicitly.\n',
          })
          .exactOptional(),
      }),
    ),
    validator('header', z.object({ 'x-request-id': z.uuid().exactOptional() })),
    validator('json', z.strictObject({ action: z.enum(['cancel', 'acknowledge']) })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/bulkjobs/v4/deviceUploads/:jobId/results',
    describeRoute({
      description: 'Gets bulk upload results\n',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(
                z.strictObject({
                  count: z
                    .int()
                    .min(0)
                    .max(100)
                    .meta({ description: 'Number of items returned in the response' }),
                  items: z.array(
                    z.strictObject({
                      connectorId: z
                        .string()
                        .min(1)
                        .max(50)
                        .meta({ description: 'Identifier of the connector.' })
                        .exactOptional(),
                      deviceId: z
                        .string()
                        .min(1)
                        .max(50)
                        .meta({ description: 'Device ID of a provisioned device' })
                        .exactOptional(),
                      deviceSecret: z
                        .string()
                        .meta({
                          description:
                            'A newly created device secret. A physical device license is a `deviceId` and `deviceSecret` credential pair.',
                        })
                        .exactOptional(),
                      errors: z
                        .array(
                          z.strictObject({
                            code: z.int().meta({ description: 'Error code' }).exactOptional(),
                            details: z
                              .string()
                              .meta({ description: 'Error details' })
                              .exactOptional(),
                            message: z
                              .string()
                              .meta({ description: 'Error description' })
                              .exactOptional(),
                          }),
                        )
                        .exactOptional(),
                      externalDeviceId: z
                        .string()
                        .min(1)
                        .max(50)
                        .meta({ description: 'Identifier of the device on the external cloud.' })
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
                      name: z
                        .string()
                        .min(1)
                        .max(50)
                        .meta({
                          description: 'The name of the device. Must be unique within a project.',
                        })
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
                    }),
                  ),
                  limit: z
                    .int()
                    .min(1)
                    .max(100)
                    .meta({ description: 'Maximum number of items as specified in request' }),
                  nextPageToken: z
                    .string()
                    .meta({ description: 'Token to fetch the next page (if exists)' })
                    .exactOptional(),
                  status: z
                    .enum([
                      'pending',
                      'ongoing',
                      'completed',
                      'failed',
                      'cancelled',
                      'acknowledged',
                    ])
                    .meta({ description: 'Status of the bulk upload.' }),
                  type: z
                    .enum(['create', 'delete'])
                    .meta({ description: 'Type of bulk job (either `create` or `delete`)' })
                    .exactOptional(),
                }),
              ),
            },
          },
          description: 'Successful\n',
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
        '429': {
          content: {
            'application/json': {
              example: {
                code: 429,
                error: 'Too Many Requests',
                id: '5771b3d4-95ae-4959-ac63-fbaa3d5d06ee-lds2',
                message: 'Too Many Requests',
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
            'Too Many Requests\n\nUser has sent too many requests in a given amount of time.\n',
        },
      },
      security: [{ Bearer: [] }],
      summary: 'Gets bulk upload results',
      tags: ['Bulk jobs'],
    }),
    validator(
      'param',
      z.object({
        jobId: z
          .string()
          .regex(/^BULK-[0-9a-f]{8}-[0-9a-f]{4}-4[0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/)
          .meta({ description: 'Bulk upload job ID' }),
      }),
    ),
    validator(
      'query',
      z.object({
        projectId: z
          .string()
          .min(1)
          .max(50)
          .meta({
            description:
              'Project ID.\nAny HERE Tracking user must be a member of a Tracking project.\nThe project ID can be implicitly resolved if the user calling the API is a member of a single project.\nIf the user is a member of multiple projects, the `projectId` query parameter needs to be specified explicitly.\n',
          })
          .exactOptional(),
        pageToken: z.string().exactOptional(),
        limit: z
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
    '/bulkjobs/v4/deviceUploads/:jobId/status',
    describeRoute({
      description: 'Gets bulk upload status and progress\n',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(
                z.strictObject({
                  failed: z
                    .int()
                    .meta({
                      description:
                        'The number of devices for which all planned upload operations failed.',
                    }),
                  fileName: z
                    .string()
                    .min(1)
                    .max(50)
                    .meta({ description: 'The name of the upload file.' })
                    .exactOptional(),
                  partiallySucceeded: z
                    .int()
                    .meta({
                      description:
                        'The number of devices for which some upload operations succeeded.',
                    }),
                  pending: z
                    .int()
                    .meta({
                      description:
                        'The number of devices that are still waiting upload operations to be done.',
                    }),
                  progress: z
                    .number()
                    .min(0)
                    .max(100)
                    .meta({
                      description:
                        'The percentage of the job that was completed at the time of the request.',
                    }),
                  status: z
                    .enum([
                      'pending',
                      'ongoing',
                      'completed',
                      'failed',
                      'cancelled',
                      'acknowledged',
                    ])
                    .meta({ description: 'Status of the bulk upload.' }),
                  succeeded: z
                    .int()
                    .meta({
                      description:
                        'The number of devices for which all planned upload operations succeeded.',
                    }),
                  total: z
                    .int()
                    .meta({
                      description: 'The total number of devices to be uploaded in this job.',
                    }),
                  type: z
                    .enum(['create', 'delete'])
                    .meta({ description: 'Type of bulk job (either `create` or `delete`)' })
                    .exactOptional(),
                }),
              ),
            },
          },
          description: 'Successful\n',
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
        '429': {
          content: {
            'application/json': {
              example: {
                code: 429,
                error: 'Too Many Requests',
                id: '5771b3d4-95ae-4959-ac63-fbaa3d5d06ee-lds2',
                message: 'Too Many Requests',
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
            'Too Many Requests\n\nUser has sent too many requests in a given amount of time.\n',
        },
      },
      security: [{ Bearer: [] }],
      summary: 'Gets bulk upload status',
      tags: ['Bulk jobs'],
    }),
    validator(
      'param',
      z.object({
        jobId: z
          .string()
          .regex(/^BULK-[0-9a-f]{8}-[0-9a-f]{4}-4[0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/)
          .meta({ description: 'Bulk upload job ID' }),
      }),
    ),
    validator(
      'query',
      z.object({
        projectId: z
          .string()
          .min(1)
          .max(50)
          .meta({
            description:
              'Project ID.\nAny HERE Tracking user must be a member of a Tracking project.\nThe project ID can be implicitly resolved if the user calling the API is a member of a single project.\nIf the user is a member of multiple projects, the `projectId` query parameter needs to be specified explicitly.\n',
          })
          .exactOptional(),
      }),
    ),
    validator('header', z.object({ 'x-request-id': z.uuid().exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/bulkjobs/v4/health',
    describeRoute({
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
      tags: ['Bulk jobs'],
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/bulkjobs/v4/version',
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
      tags: ['Bulk jobs'],
    }),
    (c) => { throw new Error('Not implemented') },
  )
