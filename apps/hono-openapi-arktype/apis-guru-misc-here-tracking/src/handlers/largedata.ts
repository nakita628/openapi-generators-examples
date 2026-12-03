import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { type } from 'arktype'

export const largedataHandler = new Hono()
  .post(
    '/largedata/v4',
    describeRoute({
      description:
        'Creates a new multipart large data upload.  Response contains `dataId`, which is the created large data object identifier.\n',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(
                type({
                  dataId: type('string')
                    .and(
                      /^DATA-[0-9a-f]{8}-[0-9a-f]{4}-4[0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/,
                    )
                    .describe('Large data object identifier'),
                }).describe('Response to data upload creation request'),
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
                type({
                  code: type('number.integer').describe('An HTTP status code'),
                  'details?': type('unknown').describe(
                    'An optional object containing more information about the error',
                  ),
                  error: type('string').describe('An HTTP error description'),
                  id: type('string.uuid').describe(
                    'An error ID that allows you to trace the error details',
                  ),
                  'message?': type('string').describe('Descriptive text that explains the error'),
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
                type({
                  code: type('number.integer').describe('An HTTP status code'),
                  'details?': type('unknown').describe(
                    'An optional object containing more information about the error',
                  ),
                  error: type('string').describe('An HTTP error description'),
                  id: type('string.uuid').describe(
                    'An error ID that allows you to trace the error details',
                  ),
                  'message?': type('string').describe('Descriptive text that explains the error'),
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
                type({
                  code: type('number.integer').describe('An HTTP status code'),
                  'details?': type('unknown').describe(
                    'An optional object containing more information about the error',
                  ),
                  error: type('string').describe('An HTTP error description'),
                  id: type('string.uuid').describe(
                    'An error ID that allows you to trace the error details',
                  ),
                  'message?': type('string').describe('Descriptive text that explains the error'),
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
                type({
                  code: type('number.integer').describe('An HTTP status code'),
                  'details?': type('unknown').describe(
                    'An optional object containing more information about the error',
                  ),
                  error: type('string').describe('An HTTP error description'),
                  id: type('string.uuid').describe(
                    'An error ID that allows you to trace the error details',
                  ),
                  'message?': type('string').describe('Descriptive text that explains the error'),
                }),
              ),
            },
          },
          description: 'Not Found\n\nThe specified resource was not found\n',
        },
      },
      security: [{ Bearer: [] }],
      summary: 'Creates a new data upload',
      tags: ['Largedata'],
    }),
    validator('header', type({ 'x-request-id?': 'string.uuid' })),
    validator(
      'json',
      type({
        'description?': type('string')
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 1000 || ctx.mustBe('at most 1000 characters'))
          .describe('Large data object description'),
        'name?': type('string')
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 50 || ctx.mustBe('at most 50 characters'))
          .describe('Large data object name'),
      }).describe('Data upload creation request'),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/largedata/v4/devices/:trackingId/metadata',
    describeRoute({
      description: 'Gets metadata listing for all large data objects for a given device.\n',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(
                type({
                  count: type('number.integer >= 0 & number.integer <= 100').describe(
                    'Number of items returned in the response',
                  ),
                  items: type(
                    type({
                      'completedAt?': type(
                        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                      ).describe('Time when data upload was completed'),
                      createdAt: type(
                        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                      ).describe('Time when data upload was created'),
                      dataId: type('string')
                        .and(
                          /^DATA-[0-9a-f]{8}-[0-9a-f]{4}-4[0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/,
                        )
                        .describe('Large data object identifier'),
                      'description?': type('string')
                        .narrow(
                          (data, ctx) =>
                            [...data].length >= 1 || ctx.mustBe('at least 1 character'),
                        )
                        .narrow(
                          (data, ctx) =>
                            [...data].length <= 1000 || ctx.mustBe('at most 1000 characters'),
                        )
                        .describe('Large data object description'),
                      'name?': type('string')
                        .narrow(
                          (data, ctx) =>
                            [...data].length >= 1 || ctx.mustBe('at least 1 character'),
                        )
                        .narrow(
                          (data, ctx) =>
                            [...data].length <= 50 || ctx.mustBe('at most 50 characters'),
                        )
                        .describe('Large data object name'),
                      numberOfParts: type('number.integer').describe('Number of parts'),
                      'size?': type('number.integer >= 0').describe(
                        'Total size of the data in bytes',
                      ),
                      status: type(
                        "'preparing' | 'pending' | 'ongoing' | 'completed' | 'failed'",
                      ).describe('State of the data upload'),
                      trackingId: type('string')
                        .narrow(
                          (data, ctx) =>
                            [...data].length >= 1 || ctx.mustBe('at least 1 character'),
                        )
                        .narrow(
                          (data, ctx) =>
                            [...data].length <= 50 || ctx.mustBe('at most 50 characters'),
                        )
                        .describe('ID of the device that produced this data'),
                    }).describe('Metadata for a large data object'),
                  ).array(),
                  limit: type('number.integer >= 1 & number.integer <= 100').describe(
                    'Maximum number of items as specified in request',
                  ),
                  'nextPageToken?': type('string').describe(
                    'Token to fetch the next page (if exists)',
                  ),
                  '+': 'reject',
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
                type({
                  code: type('number.integer').describe('An HTTP status code'),
                  'details?': type('unknown').describe(
                    'An optional object containing more information about the error',
                  ),
                  error: type('string').describe('An HTTP error description'),
                  id: type('string.uuid').describe(
                    'An error ID that allows you to trace the error details',
                  ),
                  'message?': type('string').describe('Descriptive text that explains the error'),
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
                type({
                  code: type('number.integer').describe('An HTTP status code'),
                  'details?': type('unknown').describe(
                    'An optional object containing more information about the error',
                  ),
                  error: type('string').describe('An HTTP error description'),
                  id: type('string.uuid').describe(
                    'An error ID that allows you to trace the error details',
                  ),
                  'message?': type('string').describe('Descriptive text that explains the error'),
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
                type({
                  code: type('number.integer').describe('An HTTP status code'),
                  'details?': type('unknown').describe(
                    'An optional object containing more information about the error',
                  ),
                  error: type('string').describe('An HTTP error description'),
                  id: type('string.uuid').describe(
                    'An error ID that allows you to trace the error details',
                  ),
                  'message?': type('string').describe('Descriptive text that explains the error'),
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
                type({
                  code: type('number.integer').describe('An HTTP status code'),
                  'details?': type('unknown').describe(
                    'An optional object containing more information about the error',
                  ),
                  error: type('string').describe('An HTTP error description'),
                  id: type('string.uuid').describe(
                    'An error ID that allows you to trace the error details',
                  ),
                  'message?': type('string').describe('Descriptive text that explains the error'),
                }),
              ),
            },
          },
          description: 'Not Found\n\nThe specified resource was not found\n',
        },
      },
      security: [{ Bearer: [] }],
      summary: 'Gets metadata listing for all large data for a device',
      tags: ['Largedata'],
    }),
    validator(
      'param',
      type({
        trackingId: type('string')
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 50 || ctx.mustBe('at most 50 characters'))
          .describe(
            'This is a unique ID associated with the device data in HERE Tracking. For physical devices the `trackingId` gets assigned to a device when the device is claimed by a user, and for virtual devices it is an external device ID along with the device project `appId`.',
          ),
      }),
    ),
    validator(
      'query',
      type({
        'pageToken?': 'string',
        'limit?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 1 & number.integer <= 100'),
      }),
    ),
    validator('header', type({ 'x-request-id?': 'string.uuid' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/largedata/v4/health',
    describeRoute({
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(type({ 'message?': type('string').describe('Health status') })),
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
      tags: ['Largedata'],
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/largedata/v4/version',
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
      tags: ['Largedata'],
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/largedata/v4/:dataId',
    describeRoute({
      description:
        'After all parts have been uploaded, this operation completes the upload.\n\nWhen the upload has been completed, it is no longer possible to upload\nnew parts to it but the uploaded data can be downloaded.\n\nThis request has an optional `abort` query\nparameter (the default value is `false`) for aborting the upload instead\nof successfully completing it. If the upload is aborted, all of its\nparts and data are removed from HERE Tracking.\n',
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
                type({
                  code: type('number.integer').describe('An HTTP status code'),
                  'details?': type('unknown').describe(
                    'An optional object containing more information about the error',
                  ),
                  error: type('string').describe('An HTTP error description'),
                  id: type('string.uuid').describe(
                    'An error ID that allows you to trace the error details',
                  ),
                  'message?': type('string').describe('Descriptive text that explains the error'),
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
                type({
                  code: type('number.integer').describe('An HTTP status code'),
                  'details?': type('unknown').describe(
                    'An optional object containing more information about the error',
                  ),
                  error: type('string').describe('An HTTP error description'),
                  id: type('string.uuid').describe(
                    'An error ID that allows you to trace the error details',
                  ),
                  'message?': type('string').describe('Descriptive text that explains the error'),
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
                type({
                  code: type('number.integer').describe('An HTTP status code'),
                  'details?': type('unknown').describe(
                    'An optional object containing more information about the error',
                  ),
                  error: type('string').describe('An HTTP error description'),
                  id: type('string.uuid').describe(
                    'An error ID that allows you to trace the error details',
                  ),
                  'message?': type('string').describe('Descriptive text that explains the error'),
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
                type({
                  code: type('number.integer').describe('An HTTP status code'),
                  'details?': type('unknown').describe(
                    'An optional object containing more information about the error',
                  ),
                  error: type('string').describe('An HTTP error description'),
                  id: type('string.uuid').describe(
                    'An error ID that allows you to trace the error details',
                  ),
                  'message?': type('string').describe('Descriptive text that explains the error'),
                }),
              ),
            },
          },
          description: 'Not Found\n\nThe specified resource was not found\n',
        },
      },
      security: [{ Bearer: [] }],
      summary: 'Completes data upload',
      tags: ['Largedata'],
    }),
    validator(
      'param',
      type({
        dataId: type('string')
          .and(/^DATA-[0-9a-f]{8}-[0-9a-f]{4}-4[0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/)
          .describe('Large data object identifier'),
      }),
    ),
    validator(
      'query',
      type({
        'abort?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i)
          .pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data))
          .describe('Flag telling if the data upload should be aborted'),
      }),
    ),
    validator('header', type({ 'x-request-id?': 'string.uuid' })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/largedata/v4/:dataId',
    describeRoute({
      description: 'Deletes large data object.\n',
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
                type({
                  code: type('number.integer').describe('An HTTP status code'),
                  'details?': type('unknown').describe(
                    'An optional object containing more information about the error',
                  ),
                  error: type('string').describe('An HTTP error description'),
                  id: type('string.uuid').describe(
                    'An error ID that allows you to trace the error details',
                  ),
                  'message?': type('string').describe('Descriptive text that explains the error'),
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
                type({
                  code: type('number.integer').describe('An HTTP status code'),
                  'details?': type('unknown').describe(
                    'An optional object containing more information about the error',
                  ),
                  error: type('string').describe('An HTTP error description'),
                  id: type('string.uuid').describe(
                    'An error ID that allows you to trace the error details',
                  ),
                  'message?': type('string').describe('Descriptive text that explains the error'),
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
                type({
                  code: type('number.integer').describe('An HTTP status code'),
                  'details?': type('unknown').describe(
                    'An optional object containing more information about the error',
                  ),
                  error: type('string').describe('An HTTP error description'),
                  id: type('string.uuid').describe(
                    'An error ID that allows you to trace the error details',
                  ),
                  'message?': type('string').describe('Descriptive text that explains the error'),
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
                type({
                  code: type('number.integer').describe('An HTTP status code'),
                  'details?': type('unknown').describe(
                    'An optional object containing more information about the error',
                  ),
                  error: type('string').describe('An HTTP error description'),
                  id: type('string.uuid').describe(
                    'An error ID that allows you to trace the error details',
                  ),
                  'message?': type('string').describe('Descriptive text that explains the error'),
                }),
              ),
            },
          },
          description: 'Not Found\n\nThe specified resource was not found\n',
        },
      },
      security: [{ Bearer: [] }],
      summary: 'Deletes large data',
      tags: ['Largedata'],
    }),
    validator(
      'param',
      type({
        dataId: type('string')
          .and(/^DATA-[0-9a-f]{8}-[0-9a-f]{4}-4[0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/)
          .describe('Large data object identifier'),
      }),
    ),
    validator('header', type({ 'x-request-id?': 'string.uuid' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/largedata/v4/:dataId/data',
    describeRoute({
      description:
        'Downloads a part of large data.\n\nThe data to be downloaded is identified with `dataId`. \n`offset` query paremeter specifies the first byte of the data,\nand `count` indicates how many bytes of the data is to be downloaded\nstarting from and including the `offset`. The default value for `offset`\nis zero and the for `count` it is the total size of the data.\n\nThe size of one downloaded data part must be between 1 byte and 10 MB.\n',
      responses: {
        '200': {
          content: { 'application/octet-stream': { schema: resolver(type('File')) } },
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
                type({
                  code: type('number.integer').describe('An HTTP status code'),
                  'details?': type('unknown').describe(
                    'An optional object containing more information about the error',
                  ),
                  error: type('string').describe('An HTTP error description'),
                  id: type('string.uuid').describe(
                    'An error ID that allows you to trace the error details',
                  ),
                  'message?': type('string').describe('Descriptive text that explains the error'),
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
                type({
                  code: type('number.integer').describe('An HTTP status code'),
                  'details?': type('unknown').describe(
                    'An optional object containing more information about the error',
                  ),
                  error: type('string').describe('An HTTP error description'),
                  id: type('string.uuid').describe(
                    'An error ID that allows you to trace the error details',
                  ),
                  'message?': type('string').describe('Descriptive text that explains the error'),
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
                type({
                  code: type('number.integer').describe('An HTTP status code'),
                  'details?': type('unknown').describe(
                    'An optional object containing more information about the error',
                  ),
                  error: type('string').describe('An HTTP error description'),
                  id: type('string.uuid').describe(
                    'An error ID that allows you to trace the error details',
                  ),
                  'message?': type('string').describe('Descriptive text that explains the error'),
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
                type({
                  code: type('number.integer').describe('An HTTP status code'),
                  'details?': type('unknown').describe(
                    'An optional object containing more information about the error',
                  ),
                  error: type('string').describe('An HTTP error description'),
                  id: type('string.uuid').describe(
                    'An error ID that allows you to trace the error details',
                  ),
                  'message?': type('string').describe('Descriptive text that explains the error'),
                }),
              ),
            },
          },
          description: 'Not Found\n\nThe specified resource was not found\n',
        },
      },
      security: [{ Bearer: [] }],
      summary: 'Gets large data object',
      tags: ['Largedata'],
    }),
    validator(
      'param',
      type({
        dataId: type('string')
          .and(/^DATA-[0-9a-f]{8}-[0-9a-f]{4}-4[0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/)
          .describe('Large data object identifier'),
      }),
    ),
    validator(
      'query',
      type({
        'offset?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 0')
          .describe('Byte offset to the data to be downloaded (inclusive, starts at zero)'),
        'count?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 1 & number.integer <= 10485760')
          .describe('Number of bytes of the data to download'),
      }),
    ),
    validator('header', type({ 'x-request-id?': 'string.uuid' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/largedata/v4/:dataId/metadata',
    describeRoute({
      description: 'Gets metadata for a large data object.\n',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(
                type({
                  'completedAt?': type(
                    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                  ).describe('Time when data upload was completed'),
                  createdAt: type(
                    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                  ).describe('Time when data upload was created'),
                  dataId: type('string')
                    .and(
                      /^DATA-[0-9a-f]{8}-[0-9a-f]{4}-4[0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/,
                    )
                    .describe('Large data object identifier'),
                  'description?': type('string')
                    .narrow(
                      (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
                    )
                    .narrow(
                      (data, ctx) =>
                        [...data].length <= 1000 || ctx.mustBe('at most 1000 characters'),
                    )
                    .describe('Large data object description'),
                  'name?': type('string')
                    .narrow(
                      (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
                    )
                    .narrow(
                      (data, ctx) => [...data].length <= 50 || ctx.mustBe('at most 50 characters'),
                    )
                    .describe('Large data object name'),
                  numberOfParts: type('number.integer').describe('Number of parts'),
                  'size?': type('number.integer >= 0').describe('Total size of the data in bytes'),
                  status: type(
                    "'preparing' | 'pending' | 'ongoing' | 'completed' | 'failed'",
                  ).describe('State of the data upload'),
                  trackingId: type('string')
                    .narrow(
                      (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
                    )
                    .narrow(
                      (data, ctx) => [...data].length <= 50 || ctx.mustBe('at most 50 characters'),
                    )
                    .describe('ID of the device that produced this data'),
                }).describe('Metadata for a large data object'),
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
                type({
                  code: type('number.integer').describe('An HTTP status code'),
                  'details?': type('unknown').describe(
                    'An optional object containing more information about the error',
                  ),
                  error: type('string').describe('An HTTP error description'),
                  id: type('string.uuid').describe(
                    'An error ID that allows you to trace the error details',
                  ),
                  'message?': type('string').describe('Descriptive text that explains the error'),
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
                type({
                  code: type('number.integer').describe('An HTTP status code'),
                  'details?': type('unknown').describe(
                    'An optional object containing more information about the error',
                  ),
                  error: type('string').describe('An HTTP error description'),
                  id: type('string.uuid').describe(
                    'An error ID that allows you to trace the error details',
                  ),
                  'message?': type('string').describe('Descriptive text that explains the error'),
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
                type({
                  code: type('number.integer').describe('An HTTP status code'),
                  'details?': type('unknown').describe(
                    'An optional object containing more information about the error',
                  ),
                  error: type('string').describe('An HTTP error description'),
                  id: type('string.uuid').describe(
                    'An error ID that allows you to trace the error details',
                  ),
                  'message?': type('string').describe('Descriptive text that explains the error'),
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
                type({
                  code: type('number.integer').describe('An HTTP status code'),
                  'details?': type('unknown').describe(
                    'An optional object containing more information about the error',
                  ),
                  error: type('string').describe('An HTTP error description'),
                  id: type('string.uuid').describe(
                    'An error ID that allows you to trace the error details',
                  ),
                  'message?': type('string').describe('Descriptive text that explains the error'),
                }),
              ),
            },
          },
          description: 'Not Found\n\nThe specified resource was not found\n',
        },
      },
      security: [{ Bearer: [] }],
      summary: 'Gets metadata for a large data object',
      tags: ['Largedata'],
    }),
    validator(
      'param',
      type({
        dataId: type('string')
          .and(/^DATA-[0-9a-f]{8}-[0-9a-f]{4}-4[0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/)
          .describe('Large data object identifier'),
      }),
    ),
    validator('header', type({ 'x-request-id?': 'string.uuid' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/largedata/v4/:dataId/parts',
    describeRoute({
      description: 'Gets information about uploaded parts for a large data object.\n',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(
                type({
                  count: type('number.integer >= 0 & number.integer <= 100').describe(
                    'Number of items returned in the response',
                  ),
                  items: type(
                    type({
                      'md5?': type('string')
                        .narrow(
                          (data, ctx) =>
                            [...data].length === 32 || ctx.mustBe('exactly 32 characters'),
                        )
                        .describe('MD5 digest of the data (hexadecimal representation)'),
                      'partNumber?': type('number.integer >= 1 & number.integer <= 10000').describe(
                        'Part number for a large data object',
                      ),
                      'size?': type('number.integer >= 0').describe('Part size in bytes'),
                      'status?': type("'pending' | 'ongoing' | 'completed' | 'failed'").describe(
                        'State of the data part upload',
                      ),
                    }).describe('Information about uploaded part'),
                  ).array(),
                  limit: type('number.integer >= 1 & number.integer <= 100').describe(
                    'Maximum number of items as specified in request',
                  ),
                  'nextPageToken?': type('string').describe(
                    'Token to fetch the next page (if exists)',
                  ),
                  '+': 'reject',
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
                type({
                  code: type('number.integer').describe('An HTTP status code'),
                  'details?': type('unknown').describe(
                    'An optional object containing more information about the error',
                  ),
                  error: type('string').describe('An HTTP error description'),
                  id: type('string.uuid').describe(
                    'An error ID that allows you to trace the error details',
                  ),
                  'message?': type('string').describe('Descriptive text that explains the error'),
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
                type({
                  code: type('number.integer').describe('An HTTP status code'),
                  'details?': type('unknown').describe(
                    'An optional object containing more information about the error',
                  ),
                  error: type('string').describe('An HTTP error description'),
                  id: type('string.uuid').describe(
                    'An error ID that allows you to trace the error details',
                  ),
                  'message?': type('string').describe('Descriptive text that explains the error'),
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
                type({
                  code: type('number.integer').describe('An HTTP status code'),
                  'details?': type('unknown').describe(
                    'An optional object containing more information about the error',
                  ),
                  error: type('string').describe('An HTTP error description'),
                  id: type('string.uuid').describe(
                    'An error ID that allows you to trace the error details',
                  ),
                  'message?': type('string').describe('Descriptive text that explains the error'),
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
                type({
                  code: type('number.integer').describe('An HTTP status code'),
                  'details?': type('unknown').describe(
                    'An optional object containing more information about the error',
                  ),
                  error: type('string').describe('An HTTP error description'),
                  id: type('string.uuid').describe(
                    'An error ID that allows you to trace the error details',
                  ),
                  'message?': type('string').describe('Descriptive text that explains the error'),
                }),
              ),
            },
          },
          description: 'Not Found\n\nThe specified resource was not found\n',
        },
      },
      security: [{ Bearer: [] }],
      summary: 'Gets parts information listing for a large data object',
      tags: ['Largedata'],
    }),
    validator(
      'param',
      type({
        dataId: type('string')
          .and(/^DATA-[0-9a-f]{8}-[0-9a-f]{4}-4[0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/)
          .describe('Large data object identifier'),
      }),
    ),
    validator(
      'query',
      type({
        'pageToken?': 'string',
        'limit?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 1 & number.integer <= 100'),
      }),
    ),
    validator('header', type({ 'x-request-id?': 'string.uuid' })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/largedata/v4/:dataId/parts/:partNumber',
    describeRoute({
      description:
        'Uploads a part of large data. The part is identified with `dataId` and a part number.\n\nPart upload has the following limits:\n* The part numbers must start from 1, be no greater than 10000 and be consecutive.\n* The size of one uploaded data part must be between 1 byte and 1 MB.\n* Parts re-uploaded with the same `partNumber` are overridden.\n* Only `application/octet-stream` Content-Type is supported.\n\nParts can be uploaded in any order, the `partNumber` determines their\nposition in the total data.\n\nThe optional `md5` query parameter can be used to provide the MD5\ndigest for the uploaded data part. If it is specified and does not match\nto the received data, HERE Tracking returns HTTP status 400.\n\nIf the data upload is still in ***preparing*** state, HERE Tracking\nreturns HTTP status 409.\n',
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
                type({
                  code: type('number.integer').describe('An HTTP status code'),
                  'details?': type('unknown').describe(
                    'An optional object containing more information about the error',
                  ),
                  error: type('string').describe('An HTTP error description'),
                  id: type('string.uuid').describe(
                    'An error ID that allows you to trace the error details',
                  ),
                  'message?': type('string').describe('Descriptive text that explains the error'),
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
                type({
                  code: type('number.integer').describe('An HTTP status code'),
                  'details?': type('unknown').describe(
                    'An optional object containing more information about the error',
                  ),
                  error: type('string').describe('An HTTP error description'),
                  id: type('string.uuid').describe(
                    'An error ID that allows you to trace the error details',
                  ),
                  'message?': type('string').describe('Descriptive text that explains the error'),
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
                type({
                  code: type('number.integer').describe('An HTTP status code'),
                  'details?': type('unknown').describe(
                    'An optional object containing more information about the error',
                  ),
                  error: type('string').describe('An HTTP error description'),
                  id: type('string.uuid').describe(
                    'An error ID that allows you to trace the error details',
                  ),
                  'message?': type('string').describe('Descriptive text that explains the error'),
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
                type({
                  code: type('number.integer').describe('An HTTP status code'),
                  'details?': type('unknown').describe(
                    'An optional object containing more information about the error',
                  ),
                  error: type('string').describe('An HTTP error description'),
                  id: type('string.uuid').describe(
                    'An error ID that allows you to trace the error details',
                  ),
                  'message?': type('string').describe('Descriptive text that explains the error'),
                }),
              ),
            },
          },
          description: 'Not Found\n\nThe specified resource was not found\n',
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
                type({
                  code: type('number.integer').describe('An HTTP status code'),
                  'details?': type('unknown').describe(
                    'An optional object containing more information about the error',
                  ),
                  error: type('string').describe('An HTTP error description'),
                  id: type('string.uuid').describe(
                    'An error ID that allows you to trace the error details',
                  ),
                  'message?': type('string').describe('Descriptive text that explains the error'),
                }),
              ),
            },
          },
          description: 'Conflict\n\nThe specified resource already exists\n',
        },
      },
      security: [{ Bearer: [] }],
      summary: 'Uploads a part of a large data',
      tags: ['Largedata'],
    }),
    validator(
      'param',
      type({
        dataId: type('string')
          .and(/^DATA-[0-9a-f]{8}-[0-9a-f]{4}-4[0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/)
          .describe('Large data object identifier'),
        partNumber: type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 1 & number.integer <= 10000')
          .describe('Part number for a large data object'),
      }),
    ),
    validator(
      'query',
      type({
        'md5?': type('string')
          .narrow((data, ctx) => [...data].length === 32 || ctx.mustBe('exactly 32 characters'))
          .describe('MD5 digest of the data (hexadecimal representation)'),
      }),
    ),
    validator('header', type({ 'x-request-id?': 'string.uuid' })),
    (c) => { throw new Error('Not implemented') },
  )
