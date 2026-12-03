import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'

export const sensorsHandler = new Hono()
  .get(
    '/sensors/v3',
    describeRoute({
      description: 'Gets all sensor rules definitions.',
      responses: {
        '200': {
          content: {
            'application/json': {
              example: {
                count: 2,
                data: [
                  {
                    id: 'f4c26630-5d26-4cd1-a57e-g7834e72cb99',
                    range: { begin: -20, end: 30 },
                    type: 'temperature',
                  },
                  {
                    id: 'j7c24430-5f26-4kd1-c58e-g7126e72ab33',
                    range: { begin: 30, end: 80 },
                    type: 'pressure',
                  },
                ],
                pageToken: '024ggjjea253d79fc',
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
                          z
                            .object({
                              description: z.string().exactOptional(),
                              id: z.uuid().meta({ description: 'Must be a valid UUIDv4.\n' }),
                              name: z.string().exactOptional(),
                              range: z
                                .object({
                                  begin: z
                                    .number()
                                    .meta({ description: 'The lower threshold value.' }),
                                  end: z
                                    .number()
                                    .meta({ description: 'The upper threshold value.' }),
                                })
                                .exactOptional(),
                              threshold: z
                                .object({
                                  value: z.number().meta({ description: 'Threshold value' }),
                                })
                                .exactOptional(),
                              type: z
                                .enum([
                                  'attach',
                                  'battery',
                                  'humidity',
                                  'pressure',
                                  'tamper',
                                  'temperature',
                                  'acceleration',
                                ])
                                .meta({ description: 'The sensor type.' }),
                            })
                            .meta({
                              description: 'Response body contains a single sensor rule object',
                            }),
                        )
                        .exactOptional(),
                    }),
                  )
                  .meta({
                    description:
                      'Response body contains an array of sensor rule objects, `count` indicates the number of returned sensor rules,\nand `pageToken` is the next page token if available.\n\nIf no sensor rules are found, an object with an empty data array is returned.\n',
                  }),
              ),
            },
          },
          description:
            'Response body contains an array of sensor rule objects, `count` indicates the number of returned sensor rules,\nand `pageToken` is the next page token if available.\n\nIf no sensor rules are found, an object with an empty data array is returned.\n',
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
      },
      security: [{ Bearer: [] }],
      summary: 'Gets all sensor rules',
      tags: ['Sensors'],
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
  .post(
    '/sensors/v3',
    describeRoute({
      description:
        'Creates a sensor rule of the specified rule type.\nAfter the sensor rule has been created, it needs to be associated to a device to get activated.\n\nFor a sensor rule of the battery, humidity, pressure and temperature type, a `range` parameter needs \nto be specified, defining both upper and lower thresholds for the sensor readings. \nWhen the device ingests data, the reported sensor reading is compared to the defined range \nand in case in or out of range transition has taken place, an event gets triggered.\n\nFor a sensor rule of the acceleration type, a `threshold` parameter needs \nto be specified, defining the acceleration threshold value.\nEvery time the device reports its accelerometer sensor reading being above the threshold, \nan event gets triggered.\n\nFor a sensor rule of the attach and tamper types, no additional parameters\nneed to be specified.\nThe attach sensor detects whether the device is attached to some object (for example to an \nasset).\nThe tamper sensor detects whether the device cover is open or closed. When the cover is open,\nthe device is considered to be tampered with.\nEvery time the device reports getting attached, detached, tampered with or left with the \ncover closed (that is, not tampered with), an event gets triggered.\n\nWhen a sensor rule has been successfully created, the response body will contain the created rule ID.\n',
      responses: {
        '201': {
          content: {
            'application/json': {
              schema: resolver(
                z.object({
                  id: z.uuid().meta({ description: 'Must be a valid UUIDv4.\n' }),
                  message: z
                    .string()
                    .meta({
                      description: 'Set to `created` if the sensor rule creation was successful.',
                    })
                    .exactOptional(),
                }),
              ),
            },
          },
          description: 'Created\n\nThe sensor rule was successfully created.\n',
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
      },
      security: [{ Bearer: [] }],
      summary: 'Creates a sensor rule',
      tags: ['Sensors'],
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
      z.xor([
        z.strictObject({
          description: z
            .string()
            .max(1000)
            .meta({ description: 'Sensor rule description' })
            .exactOptional(),
          name: z.string().max(50).meta({ description: 'Sensor rule name' }).exactOptional(),
          range: z.strictObject({
            begin: z
              .number()
              .min(0)
              .max(100)
              .meta({
                description:
                  'A minimum battery sensor alarm threshold value. Must be less than end.',
              }),
            end: z
              .number()
              .min(0)
              .max(100)
              .meta({
                description:
                  'A maximum battery sensor alarm threshold value. Must be greater than begin.',
              }),
          }),
          type: z.literal('battery').meta({ description: 'The sensor type.' }),
        }),
        z.strictObject({
          description: z
            .string()
            .max(1000)
            .meta({ description: 'Sensor rule description' })
            .exactOptional(),
          name: z.string().max(50).meta({ description: 'Sensor rule name' }).exactOptional(),
          range: z.strictObject({
            begin: z
              .number()
              .min(0)
              .max(100)
              .meta({
                description:
                  'A minimum humidity sensor alarm threshold value. Must be less than end.',
              }),
            end: z
              .number()
              .min(0)
              .max(100)
              .meta({
                description:
                  'A maximum humidity sensor alarm threshold value. Must be greater than begin.',
              }),
          }),
          type: z.literal('humidity').meta({ description: 'The sensor type.' }),
        }),
        z.strictObject({
          description: z
            .string()
            .max(1000)
            .meta({ description: 'Sensor rule description' })
            .exactOptional(),
          name: z.string().max(50).meta({ description: 'Sensor rule name' }).exactOptional(),
          range: z.strictObject({
            begin: z
              .number()
              .min(300)
              .max(1500)
              .meta({
                description:
                  'A minimum pressure sensor alarm threshold value. Must be less than end.',
              }),
            end: z
              .number()
              .min(300)
              .max(1500)
              .meta({
                description:
                  'A maximum pressure sensor alarm threshold value. Must be greater than begin.',
              }),
          }),
          type: z.literal('pressure').meta({ description: 'The sensor type.' }),
        }),
        z.strictObject({
          description: z
            .string()
            .max(1000)
            .meta({ description: 'Sensor rule description' })
            .exactOptional(),
          name: z.string().max(50).meta({ description: 'Sensor rule name' }).exactOptional(),
          range: z.strictObject({
            begin: z
              .number()
              .min(-70)
              .max(100)
              .meta({
                description:
                  'A minimum temperature sensor alarm threshold value. Must be less than end.',
              }),
            end: z
              .number()
              .min(-70)
              .max(100)
              .meta({
                description:
                  'A maximum temperature sensor alarm threshold value. Must be greater than begin.',
              }),
          }),
          type: z.literal('temperature').meta({ description: 'The sensor type.' }),
        }),
        z.strictObject({
          description: z
            .string()
            .max(1000)
            .meta({ description: 'Sensor rule description' })
            .exactOptional(),
          name: z.string().max(50).meta({ description: 'Sensor rule name' }).exactOptional(),
          type: z.enum(['attach', 'tamper']).meta({ description: 'The sensor type.' }),
        }),
        z.strictObject({
          description: z
            .string()
            .max(1000)
            .meta({ description: 'Sensor rule description' })
            .exactOptional(),
          name: z.string().max(50).meta({ description: 'Sensor rule name' }).exactOptional(),
          threshold: z.strictObject({
            value: z
              .number()
              .min(2)
              .max(100)
              .meta({ description: 'An acceleration sensor alarm threshold value.' }),
          }),
          type: z.literal('acceleration').meta({ description: 'The sensor type.' }),
        }),
      ]),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/sensors/v3',
    describeRoute({
      description:
        'Deletes all sensor rules of a project.\n\nNote that one needs to supply an HTTP header `x-confirm` with the value `true` to force the deletion. \nIf the header is not provided, the request will fail.\n',
      responses: {
        '204': {
          description: 'Successful (no content)\n\nAll sensor rules were successfully deleted.\n',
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
      },
      security: [{ Bearer: [] }],
      summary: 'Deletes all sensor rules',
      tags: ['Sensors'],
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
    validator(
      'header',
      z.object({ 'x-request-id': z.uuid().exactOptional(), 'x-confirm': z.literal('true') }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/sensors/v3/health',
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
      tags: ['Sensors'],
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/sensors/v3/version',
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
      tags: ['Sensors'],
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/sensors/v3/:sensorRuleId',
    describeRoute({
      description: 'Gets details of a single sensor rule identified by the `sensorRuleId`.\n',
      responses: {
        '200': {
          content: {
            'application/json': {
              example: {
                id: 'f4c26630-5d26-4cd1-a57e-g7834e72cb99',
                range: { begin: -20, end: 30 },
                type: 'temperature',
              },
              schema: resolver(
                z
                  .object({
                    description: z.string().exactOptional(),
                    id: z.uuid().meta({ description: 'Must be a valid UUIDv4.\n' }),
                    name: z.string().exactOptional(),
                    range: z
                      .object({
                        begin: z.number().meta({ description: 'The lower threshold value.' }),
                        end: z.number().meta({ description: 'The upper threshold value.' }),
                      })
                      .exactOptional(),
                    threshold: z
                      .object({ value: z.number().meta({ description: 'Threshold value' }) })
                      .exactOptional(),
                    type: z
                      .enum([
                        'attach',
                        'battery',
                        'humidity',
                        'pressure',
                        'tamper',
                        'temperature',
                        'acceleration',
                      ])
                      .meta({ description: 'The sensor type.' }),
                  })
                  .meta({ description: 'Response body contains a single sensor rule object' }),
              ),
            },
          },
          description: 'Response body contains a single sensor rule object.\n',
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
                message: 'The sensor rule ID was not found.',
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
          description: 'The sensor rule ID was not found',
        },
      },
      security: [{ Bearer: [] }],
      summary: 'Gets a single sensor rule',
      tags: ['Sensors'],
    }),
    validator(
      'param',
      z.object({ sensorRuleId: z.uuid().meta({ description: 'Must be a valid UUIDv4.\n' }) }),
    ),
    validator('header', z.object({ 'x-request-id': z.uuid().exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/sensors/v3/:sensorRuleId',
    describeRoute({
      description:
        'Updates the sensor rule `sensorRuleId` name, description and range or threshold.\nThe sensor rule type cannot be updated.\nIf some of the these properties are not provided in the request body, their values\nwill be set to null.\nIf the sensor rule has been updated successfully, the response will contain the updated rule details.\n',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(
                z.intersection(
                  z.object({
                    message: z
                      .string()
                      .meta({
                        description:
                          'The message text is "updated" if the sensor rule update was successful.',
                      })
                      .exactOptional(),
                  }),
                  z
                    .object({
                      description: z.string().exactOptional(),
                      id: z.uuid().meta({ description: 'Must be a valid UUIDv4.\n' }),
                      name: z.string().exactOptional(),
                      range: z
                        .object({
                          begin: z.number().meta({ description: 'The lower threshold value.' }),
                          end: z.number().meta({ description: 'The upper threshold value.' }),
                        })
                        .exactOptional(),
                      threshold: z
                        .object({ value: z.number().meta({ description: 'Threshold value' }) })
                        .exactOptional(),
                      type: z
                        .enum([
                          'attach',
                          'battery',
                          'humidity',
                          'pressure',
                          'tamper',
                          'temperature',
                          'acceleration',
                        ])
                        .meta({ description: 'The sensor type.' }),
                    })
                    .meta({ description: 'Response body contains a single sensor rule object' }),
                ),
              ),
            },
          },
          description: 'Successful\n\nThe sensor rule was updated.\n',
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
                message: 'The sensor rule ID was not found.',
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
          description: 'The sensor rule ID was not found',
        },
      },
      security: [{ Bearer: [] }],
      summary: 'Updates a single sensor rule',
      tags: ['Sensors'],
    }),
    validator(
      'param',
      z.object({ sensorRuleId: z.uuid().meta({ description: 'Must be a valid UUIDv4.\n' }) }),
    ),
    validator('header', z.object({ 'x-request-id': z.uuid().exactOptional() })),
    validator(
      'json',
      z.xor([
        z.strictObject({
          description: z
            .string()
            .max(1000)
            .meta({ description: 'Sensor rule description' })
            .exactOptional(),
          name: z.string().max(50).meta({ description: 'Sensor rule name' }).exactOptional(),
          range: z.strictObject({
            begin: z
              .number()
              .min(0)
              .max(100)
              .meta({
                description:
                  'A minimum battery sensor alarm threshold value. Must be less than end.',
              }),
            end: z
              .number()
              .min(0)
              .max(100)
              .meta({
                description:
                  'A maximum battery sensor alarm threshold value. Must be greater than begin.',
              }),
          }),
          type: z.literal('battery').meta({ description: 'The sensor type.' }),
        }),
        z.strictObject({
          description: z
            .string()
            .max(1000)
            .meta({ description: 'Sensor rule description' })
            .exactOptional(),
          name: z.string().max(50).meta({ description: 'Sensor rule name' }).exactOptional(),
          range: z.strictObject({
            begin: z
              .number()
              .min(0)
              .max(100)
              .meta({
                description:
                  'A minimum humidity sensor alarm threshold value. Must be less than end.',
              }),
            end: z
              .number()
              .min(0)
              .max(100)
              .meta({
                description:
                  'A maximum humidity sensor alarm threshold value. Must be greater than begin.',
              }),
          }),
          type: z.literal('humidity').meta({ description: 'The sensor type.' }),
        }),
        z.strictObject({
          description: z
            .string()
            .max(1000)
            .meta({ description: 'Sensor rule description' })
            .exactOptional(),
          name: z.string().max(50).meta({ description: 'Sensor rule name' }).exactOptional(),
          range: z.strictObject({
            begin: z
              .number()
              .min(300)
              .max(1500)
              .meta({
                description:
                  'A minimum pressure sensor alarm threshold value. Must be less than end.',
              }),
            end: z
              .number()
              .min(300)
              .max(1500)
              .meta({
                description:
                  'A maximum pressure sensor alarm threshold value. Must be greater than begin.',
              }),
          }),
          type: z.literal('pressure').meta({ description: 'The sensor type.' }),
        }),
        z.strictObject({
          description: z
            .string()
            .max(1000)
            .meta({ description: 'Sensor rule description' })
            .exactOptional(),
          name: z.string().max(50).meta({ description: 'Sensor rule name' }).exactOptional(),
          range: z.strictObject({
            begin: z
              .number()
              .min(-70)
              .max(100)
              .meta({
                description:
                  'A minimum temperature sensor alarm threshold value. Must be less than end.',
              }),
            end: z
              .number()
              .min(-70)
              .max(100)
              .meta({
                description:
                  'A maximum temperature sensor alarm threshold value. Must be greater than begin.',
              }),
          }),
          type: z.literal('temperature').meta({ description: 'The sensor type.' }),
        }),
        z.strictObject({
          description: z
            .string()
            .max(1000)
            .meta({ description: 'Sensor rule description' })
            .exactOptional(),
          name: z.string().max(50).meta({ description: 'Sensor rule name' }).exactOptional(),
          type: z.enum(['attach', 'tamper']).meta({ description: 'The sensor type.' }),
        }),
        z.strictObject({
          description: z
            .string()
            .max(1000)
            .meta({ description: 'Sensor rule description' })
            .exactOptional(),
          name: z.string().max(50).meta({ description: 'Sensor rule name' }).exactOptional(),
          threshold: z.strictObject({
            value: z
              .number()
              .min(2)
              .max(100)
              .meta({ description: 'An acceleration sensor alarm threshold value.' }),
          }),
          type: z.literal('acceleration').meta({ description: 'The sensor type.' }),
        }),
      ]),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/sensors/v3/:sensorRuleId',
    describeRoute({
      description: 'Deletes a sensor rule identified by the `sensorRuleId`.\n',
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
                message: 'The sensor rule ID was not found.',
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
          description: 'The sensor rule ID was not found',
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
          description: 'Conflict\n\nThe specified resource already exists\n',
        },
      },
      security: [{ Bearer: [] }],
      summary: 'Deletes a sensor rule',
      tags: ['Sensors'],
    }),
    validator(
      'param',
      z.object({ sensorRuleId: z.uuid().meta({ description: 'Must be a valid UUIDv4.\n' }) }),
    ),
    validator('header', z.object({ 'x-request-id': z.uuid().exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
