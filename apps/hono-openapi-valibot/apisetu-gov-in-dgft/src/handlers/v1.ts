import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'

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
              v.object({
                addressLine1: v.pipe(
                  v.pipe(v.string(), v.minCodePoints(1)),
                  v.metadata({ examples: ['Noida'] }),
                ),
                addressLine2: v.pipe(v.string(), v.metadata({ examples: [''] })),
                branch: v.pipe(
                  v.array(
                    v.object({
                      badd1: v.pipe(
                        v.pipe(v.string(), v.minCodePoints(1)),
                        v.metadata({ examples: ['Bokaro'] }),
                      ),
                      badd2: v.pipe(v.string(), v.metadata({ examples: [''] })),
                      branchCode: v.pipe(
                        v.pipe(v.string(), v.minCodePoints(1)),
                        v.metadata({ examples: [1] }),
                      ),
                      city: v.pipe(
                        v.pipe(v.string(), v.minCodePoints(1)),
                        v.metadata({ examples: ['Bokaro'] }),
                      ),
                      pin: v.pipe(
                        v.pipe(v.string(), v.minCodePoints(1)),
                        v.metadata({ examples: [827012] }),
                      ),
                      state: v.pipe(
                        v.pipe(v.string(), v.minCodePoints(1)),
                        v.metadata({ examples: ['JHARKHAND'] }),
                      ),
                    }),
                  ),
                  v.minLength(1),
                  v.check((input) => new Set(input).size === input.length),
                ),
                city: v.pipe(
                  v.pipe(v.string(), v.minCodePoints(1)),
                  v.metadata({ examples: ['Bokaro'] }),
                ),
                dataAsOn: v.pipe(
                  v.string(),
                  v.regex(
                    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                  ),
                ),
                directors: v.pipe(
                  v.array(
                    v.object({
                      name: v.pipe(
                        v.pipe(v.string(), v.minCodePoints(1)),
                        v.metadata({ examples: ["Mukund's IEC"] }),
                      ),
                    }),
                  ),
                  v.minLength(1),
                  v.check((input) => new Set(input).size === input.length),
                ),
                entityName: v.pipe(
                  v.pipe(v.string(), v.minCodePoints(1)),
                  v.metadata({ examples: ["Mukund's IEC"] }),
                ),
                exporterType: v.pipe(
                  v.pipe(v.string(), v.minCodePoints(1)),
                  v.metadata({ examples: [1] }),
                ),
                iec: v.pipe(
                  v.pipe(v.string(), v.minCodePoints(1)),
                  v.metadata({ examples: ['CGRPK3746C'] }),
                ),
                iecIssueDate: v.pipe(
                  v.pipe(v.string(), v.minCodePoints(1)),
                  v.metadata({ examples: [8062020] }),
                ),
                iecModificationDate: v.pipe(v.string(), v.metadata({ examples: [''] })),
                iecStatus: v.pipe(
                  v.pipe(v.string(), v.minCodePoints(0)),
                  v.metadata({ examples: [0] }),
                ),
                natureOfConcern: v.pipe(
                  v.pipe(v.string(), v.minCodePoints(1)),
                  v.metadata({ examples: [1] }),
                ),
                pan: v.pipe(
                  v.pipe(v.string(), v.minCodePoints(1)),
                  v.metadata({ examples: ['CGRPK3746CFT001'] }),
                ),
                pin: v.pipe(
                  v.pipe(v.string(), v.minCodePoints(1)),
                  v.metadata({ examples: [827012] }),
                ),
                state: v.pipe(
                  v.pipe(v.string(), v.minCodePoints(1)),
                  v.metadata({ examples: ['JHARKHAND'] }),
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
              v.partial(
                v.object({
                  error: v.picklist(['invalid parameter', 'missing parameter']),
                  errorDescription: v.picklist([
                    'Bad request',
                    'Please provide all mandatory parameters.',
                  ]),
                }),
              ),
            ),
          },
        },
        description: 'Bad Request',
      },
      '401': {
        content: {
          'application/json': {
            schema: resolver(
              v.partial(
                v.object({
                  error: v.picklist(['invalid_authentication', 'invalid_authorization']),
                  errorDescription: v.picklist([
                    'Authentication failed',
                    'You are not authorized to use this API',
                  ]),
                }),
              ),
            ),
          },
        },
        description: 'Authentication failed',
      },
      '404': {
        content: {
          'application/json': {
            schema: resolver(
              v.partial(
                v.object({
                  error: v.picklist(['record_not_found', 'Url not found']),
                  errorDescription: v.picklist([
                    'No record found',
                    'Your API url or path is incorrect.',
                  ]),
                }),
              ),
            ),
          },
        },
        description: 'Not Found',
      },
      '500': {
        content: {
          'application/json': {
            schema: resolver(
              v.partial(
                v.object({
                  error: v.literal('internal_server_error'),
                  errorDescription: v.literal('Internal server error'),
                }),
              ),
            ),
          },
        },
        description: 'Internal Server Error',
      },
      '502': {
        content: {
          'application/json': {
            schema: resolver(
              v.partial(
                v.object({
                  error: v.literal('bad gateway'),
                  errorDescription: v.literal('Publisher service returned an invalid response.'),
                }),
              ),
            ),
          },
        },
        description: 'Bad Gateway',
      },
      '503': {
        content: {
          'application/json': {
            schema: resolver(
              v.partial(
                v.object({
                  error: v.literal('service_unavailable'),
                  errorDescription: v.literal('Publisher service is temporarily unavailable'),
                }),
              ),
            ),
          },
        },
        description: 'Service Unavailable',
      },
      '504': {
        content: {
          'application/json': {
            schema: resolver(
              v.partial(
                v.object({
                  error: v.literal('gateway_timeout'),
                  errorDescription: v.literal('Publisher service did not respond in time'),
                }),
              ),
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
  validator('param', v.object({ iec: v.string() })),
  (c) => { throw new Error('Not implemented') },
)
