import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'

export const shipmentReportsHandler = new Hono()
  .post(
    '/shipment-reports/v4',
    describeRoute({
      description:
        'This endpoint starts the shipment report generation. One can specify which shipments to include\nin the shipments report by using the filters in the request body. The response contains the generated\nshipment report ID `shipmentReportId`.\n\nAfter the shipment report generation has been requested, the status of the shipment report generation\ncan be checked by using the `/shipment-reports/v4/{shipmentReportId}/status` endpoint.\n',
      responses: {
        '202': {
          content: {
            'application/json': {
              schema: resolver(
                z.strictObject({
                  shipmentReportId: z
                    .string()
                    .regex(
                      /^SHPR-[0-9a-f]{8}-[0-9a-f]{4}-4[0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/,
                    )
                    .meta({ description: 'Shipment report ID' }),
                }),
              ),
            },
          },
          description:
            "Accepted\n\nThe shipment reports generation started successfully. Use the `shipmentReportId` for checking\nthe status of the generation, and once it's generated, it can be used for fetching the metrics.\n",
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
      summary: 'Starts shipment report generation',
      tags: ['Shipment Reports'],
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
      }),
    ),
    validator('header', z.object({ 'x-request-id': z.uuid().exactOptional() })),
    validator(
      'json',
      z.strictObject({
        endedAfter: z.iso
          .datetime({ offset: true })
          .meta({
            description:
              'Include successfully completed shipments of each shipment plan into the shipment report generation\nwhich ended after the provided date.\n',
          })
          .exactOptional(),
        endedBefore: z.iso
          .datetime({ offset: true })
          .meta({
            description:
              'Include successfully completed shipments of each shipment plan into the shipment report generation\nwhich ended before the provided date.\n',
          })
          .exactOptional(),
        shipmentPlanIds: z
          .array(
            z
              .string()
              .regex(/^SHPP-[0-9a-f]{8}-[0-9a-f]{4}-4[0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/)
              .meta({ description: 'Shipment plan ID' }),
          )
          .min(1)
          .max(100)
          .meta({
            description:
              'Provide array of shipment plan ids to include into the shipment report. If just a single shipment plan id is\ngiven, then the shipment report will include only metrics and shipments for the given shipment plan. If none\nis given, then the shipment report will include all shipment plans.\n',
          })
          .exactOptional(),
        startedAfter: z.iso
          .datetime({ offset: true })
          .meta({
            description:
              'Include successfully completed shipments of each shipment plan into the shipment report generation\nwhich started after the provided date.\n',
          })
          .exactOptional(),
        startedBefore: z.iso
          .datetime({ offset: true })
          .meta({
            description:
              'Include successfully completed shipments of each shipment plan into the shipment report generation\nwhich started before the provided date.\n',
          })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/shipment-reports/v4/health',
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
      tags: ['Shipment Reports'],
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/shipment-reports/v4/version',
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
      tags: ['Shipment Reports'],
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/shipment-reports/v4/:shipmentReportId/status',
    describeRoute({
      description:
        'Use the `shipmentReportId` as a path parameter for fetching the status of the generation of the\nshipment report.\n',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(
                z.strictObject({
                  error: z
                    .object({
                      code: z.int().meta({ description: 'An HTTP status code' }),
                      details: z
                        .any()
                        .meta({
                          description:
                            'An optional object containing more information about the error',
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
                    })
                    .exactOptional(),
                  status: z.enum(['completed', 'failed', 'ongoing', 'pending']),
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
      summary: 'Gets status of generation of the shipment report',
      tags: ['Shipment Reports'],
    }),
    validator(
      'param',
      z.object({
        shipmentReportId: z
          .string()
          .regex(/^SHPR-[0-9a-f]{8}-[0-9a-f]{4}-4[0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/)
          .meta({ description: 'Shipment report ID' }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/shipment-reports/v4/:shipmentReportId/summary',
    describeRoute({
      description:
        'After the shipment report generation is completed, use the\n`shipmentReportId` as a path parameter for fetching\nthe summary of the shipment report.\n\nThe summary contains general information about the locations, shipments, shipment plans,\nsegments, and segment plans which were used in the generation of the shipment report. It also includes the time\nwhen the shipment report generation started, and when it ended.\n',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(
                z.strictObject({
                  completedAt: z.iso
                    .datetime({ offset: true })
                    .meta({
                      description: 'When generation of the shipment report was completed.\n',
                    }),
                  createdAt: z.iso
                    .datetime({ offset: true })
                    .meta({ description: 'When generation of the shipment report was started.\n' }),
                  totalLocationCount: z
                    .int()
                    .meta({
                      description:
                        'Count of locations over all segment plans in the shipment report.\n',
                    }),
                  totalSegmentPlanCount: z
                    .int()
                    .meta({ description: 'Count of segment plans in the shipments report.\n' }),
                  totalSegmentsCount: z
                    .int()
                    .meta({
                      description:
                        'Count of segments over all segment plans in the shipment report.\n',
                    }),
                  totalShipmentPlanCount: z
                    .int()
                    .meta({ description: 'Count of shipment plans in the shipments report.\n' }),
                  totalShipmentsCount: z
                    .int()
                    .meta({
                      description:
                        'Count of shipments over all shipment plans in the shipment report.\n',
                    }),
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
      summary: 'Gets summary of the shipment report',
      tags: ['Shipment Reports'],
    }),
    validator(
      'param',
      z.object({
        shipmentReportId: z
          .string()
          .regex(/^SHPR-[0-9a-f]{8}-[0-9a-f]{4}-4[0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/)
          .meta({ description: 'Shipment report ID' }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/shipment-reports/v4/:shipmentReportId/:metric',
    describeRoute({
      description:
        'Get the shipment report metric by using the `shipmentReportId` and a `metric` parameters.\n\nShipment report metrics can be requested only after the shipment\nreport generation has been completed.\n',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(
                z.object({
                  count: z
                    .int()
                    .min(0)
                    .max(100)
                    .meta({ description: 'Number of items returned in the response' })
                    .exactOptional(),
                  items: z
                    .array(
                      z.object({
                        ids: z
                          .strictObject({
                            locationId: z
                              .string()
                              .regex(
                                /^LOC-[0-9a-f]{8}-[0-9a-f]{4}-4[0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/,
                              )
                              .meta({ description: 'Location ID' })
                              .exactOptional(),
                            segmentId: z
                              .string()
                              .regex(
                                /^SEG-[0-9a-f]{8}-[0-9a-f]{4}-4[0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/,
                              )
                              .meta({ description: 'Segment ID' })
                              .exactOptional(),
                            segmentPlanId: z
                              .string()
                              .regex(
                                /^SEGP-[0-9a-f]{8}-[0-9a-f]{4}-4[0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/,
                              )
                              .meta({ description: 'Segment plan ID' })
                              .exactOptional(),
                            shipmentId: z
                              .string()
                              .regex(
                                /^SHP-[0-9a-f]{8}-[0-9a-f]{4}-4[0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/,
                              )
                              .meta({ description: 'Shipment ID' })
                              .exactOptional(),
                            shipmentPlanId: z
                              .string()
                              .regex(
                                /^SHPP-[0-9a-f]{8}-[0-9a-f]{4}-4[0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/,
                              )
                              .meta({ description: 'Shipment plan ID' })
                              .exactOptional(),
                          })
                          .meta({
                            description:
                              'Combination of shipmentId, shipmentPlanId, segmentId, segmentPlanId or locationId based on\nthe given metric.\n',
                          })
                          .exactOptional(),
                        statistics: z
                          .strictObject({
                            avg: z
                              .number()
                              .meta({ description: 'Average value taken over metric values.\n' })
                              .exactOptional(),
                            val: z
                              .number()
                              .meta({ description: 'Value of a metric.\n' })
                              .exactOptional(),
                          })
                          .meta({ description: 'Calculated statistics of the given metric.\n' })
                          .exactOptional(),
                        statisticsCount: z
                          .int()
                          .meta({
                            description:
                              'How many inputs were used to calculate the given metric.\n',
                          })
                          .exactOptional(),
                      }),
                    )
                    .exactOptional(),
                  limit: z
                    .int()
                    .min(1)
                    .max(100)
                    .meta({ description: 'Maximum number of items as specified in request' })
                    .exactOptional(),
                  nextPageToken: z
                    .string()
                    .meta({ description: 'Token to fetch the next page (if exists)' })
                    .exactOptional(),
                  total: z
                    .int()
                    .min(0)
                    .meta({ description: 'Total number of items' })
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
      summary: 'Gets metrics of the shipment report',
      tags: ['Shipment Reports'],
    }),
    validator(
      'param',
      z.object({
        metric: z.enum([
          'shipmentPlanPunctualityAtOrigin',
          'shipmentPlanPunctualityAtDestination',
          'segmentPlanPunctualityAtOrigin',
          'segmentPlanPunctualityAtDestination',
          'shipmentPunctualityAtOrigin',
          'shipmentPunctualityAtDestination',
          'segmentPunctualityAtOrigin',
          'segmentPunctualityAtDestination',
          'locationDwelling',
        ]),
        shipmentReportId: z
          .string()
          .regex(/^SHPR-[0-9a-f]{8}-[0-9a-f]{4}-4[0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/)
          .meta({ description: 'Shipment report ID' }),
      }),
    ),
    validator(
      'query',
      z.object({
        pageToken: z.string().exactOptional(),
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1).max(100),
          )
          .default(100)
          .exactOptional(),
        sort: z
          .string()
          .regex(/^(avg|val):(asc|desc)$/)
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
