import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { type } from 'arktype'

export const v1Handler = new Hono().get(
  '/v1/iec/:iec',
  describeRoute({
    description: 'Description of Importer-Exporter Code (IEC) Verification API.',
    operationId: 'Importer-Exporter Code Verification API',
    responses: {
      '200': {
        content: {
          'application/json': {
            schema: resolver(
              type({
                addressLine1: type('string').narrow(
                  (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
                ),
                addressLine2: 'string',
                branch: type(
                  type(
                    type({
                      badd1: type('string').narrow(
                        (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
                      ),
                      badd2: 'string',
                      branchCode: type('string').narrow(
                        (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
                      ),
                      city: type('string').narrow(
                        (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
                      ),
                      pin: type('string').narrow(
                        (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
                      ),
                      state: type('string').narrow(
                        (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
                      ),
                    }),
                  ).array(),
                )
                  .and(type('unknown[] >= 1'))
                  .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
                city: type('string').narrow(
                  (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
                ),
                dataAsOn: type(
                  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                ),
                directors: type(
                  type(
                    type({
                      name: type('string').narrow(
                        (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
                      ),
                    }),
                  ).array(),
                )
                  .and(type('unknown[] >= 1'))
                  .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
                entityName: type('string').narrow(
                  (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
                ),
                exporterType: type('string').narrow(
                  (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
                ),
                iec: type('string').narrow(
                  (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
                ),
                iecIssueDate: type('string').narrow(
                  (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
                ),
                iecModificationDate: 'string',
                iecStatus: type('string').narrow(
                  (data, ctx) => [...data].length >= 0 || ctx.mustBe('at least 0 characters'),
                ),
                natureOfConcern: type('string').narrow(
                  (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
                ),
                pan: type('string').narrow(
                  (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
                ),
                pin: type('string').narrow(
                  (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
                ),
                state: type('string').narrow(
                  (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
                ),
              }),
            ),
          },
        },
        description: 'successful operation',
      },
      '400': {
        content: {
          'application/json': {
            schema: resolver(
              type({
                'error?': "'invalid parameter' | 'missing parameter'",
                'errorDescription?': "'Bad request' | 'Please provide all mandatory parameters.'",
              }),
            ),
          },
        },
        description: 'Bad Request',
      },
      '401': {
        content: {
          'application/json': {
            schema: resolver(
              type({
                'error?': "'invalid_authentication' | 'invalid_authorization'",
                'errorDescription?':
                  "'Authentication failed' | 'You are not authorized to use this API'",
              }),
            ),
          },
        },
        description: 'Authentication failed',
      },
      '404': {
        content: {
          'application/json': {
            schema: resolver(
              type({
                'error?': "'record_not_found' | 'Url not found'",
                'errorDescription?': "'No record found' | 'Your API url or path is incorrect.'",
              }),
            ),
          },
        },
        description: 'Not Found',
      },
      '500': {
        content: {
          'application/json': {
            schema: resolver(
              type({
                'error?': "'internal_server_error'",
                'errorDescription?': "'Internal server error'",
              }),
            ),
          },
        },
        description: 'Internal Server Error',
      },
      '502': {
        content: {
          'application/json': {
            schema: resolver(
              type({
                'error?': "'bad gateway'",
                'errorDescription?': "'Publisher service returned an invalid response.'",
              }),
            ),
          },
        },
        description: 'Bad Gateway',
      },
      '503': {
        content: {
          'application/json': {
            schema: resolver(
              type({
                'error?': "'service_unavailable'",
                'errorDescription?': "'Publisher service is temporarily unavailable'",
              }),
            ),
          },
        },
        description: 'Service Unavailable',
      },
      '504': {
        content: {
          'application/json': {
            schema: resolver(
              type({
                'error?': "'gateway_timeout'",
                'errorDescription?': "'Publisher service did not respond in time'",
              }),
            ),
          },
        },
        description: 'Gateway Timeout',
      },
    },
    security: [{ api_key: [] }, { clientId: [] }],
    summary: 'Importer-Exporter Code (IEC) Verification API.',
    tags: ['APIs'],
  }),
  validator('param', type({ iec: 'string' })),
  (c) => { throw new Error('Not implemented') },
)
