import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Schema } from 'effect'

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
              Schema.toStandardSchemaV1(
                Schema.Struct({
                  addressLine1: Schema.String.check(
                    Schema.makeFilter((input) => [...input].length >= 1, {
                      expected: 'a string of at least 1 character',
                    }),
                  ).annotate({ jsonSchemaExamples: ['Noida'] }),
                  addressLine2: Schema.String.annotate({ jsonSchemaExamples: [''] }),
                  branch: Schema.Array(
                    Schema.Struct({
                      badd1: Schema.String.check(
                        Schema.makeFilter((input) => [...input].length >= 1, {
                          expected: 'a string of at least 1 character',
                        }),
                      ).annotate({ jsonSchemaExamples: ['Bokaro'] }),
                      badd2: Schema.String.annotate({ jsonSchemaExamples: [''] }),
                      branchCode: Schema.String.check(
                        Schema.makeFilter((input) => [...input].length >= 1, {
                          expected: 'a string of at least 1 character',
                        }),
                      ).annotate({ jsonSchemaExamples: [1] }),
                      city: Schema.String.check(
                        Schema.makeFilter((input) => [...input].length >= 1, {
                          expected: 'a string of at least 1 character',
                        }),
                      ).annotate({ jsonSchemaExamples: ['Bokaro'] }),
                      pin: Schema.String.check(
                        Schema.makeFilter((input) => [...input].length >= 1, {
                          expected: 'a string of at least 1 character',
                        }),
                      ).annotate({ jsonSchemaExamples: [827012] }),
                      state: Schema.String.check(
                        Schema.makeFilter((input) => [...input].length >= 1, {
                          expected: 'a string of at least 1 character',
                        }),
                      ).annotate({ jsonSchemaExamples: ['JHARKHAND'] }),
                    }),
                  ).check(Schema.isMinLength(1), Schema.isUnique()),
                  city: Schema.String.check(
                    Schema.makeFilter((input) => [...input].length >= 1, {
                      expected: 'a string of at least 1 character',
                    }),
                  ).annotate({ jsonSchemaExamples: ['Bokaro'] }),
                  dataAsOn: Schema.String.check(
                    Schema.isPattern(
                      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                    ),
                  ),
                  directors: Schema.Array(
                    Schema.Struct({
                      name: Schema.String.check(
                        Schema.makeFilter((input) => [...input].length >= 1, {
                          expected: 'a string of at least 1 character',
                        }),
                      ).annotate({ jsonSchemaExamples: ["Mukund's IEC"] }),
                    }),
                  ).check(Schema.isMinLength(1), Schema.isUnique()),
                  entityName: Schema.String.check(
                    Schema.makeFilter((input) => [...input].length >= 1, {
                      expected: 'a string of at least 1 character',
                    }),
                  ).annotate({ jsonSchemaExamples: ["Mukund's IEC"] }),
                  exporterType: Schema.String.check(
                    Schema.makeFilter((input) => [...input].length >= 1, {
                      expected: 'a string of at least 1 character',
                    }),
                  ).annotate({ jsonSchemaExamples: [1] }),
                  iec: Schema.String.check(
                    Schema.makeFilter((input) => [...input].length >= 1, {
                      expected: 'a string of at least 1 character',
                    }),
                  ).annotate({ jsonSchemaExamples: ['CGRPK3746C'] }),
                  iecIssueDate: Schema.String.check(
                    Schema.makeFilter((input) => [...input].length >= 1, {
                      expected: 'a string of at least 1 character',
                    }),
                  ).annotate({ jsonSchemaExamples: [8062020] }),
                  iecModificationDate: Schema.String.annotate({ jsonSchemaExamples: [''] }),
                  iecStatus: Schema.String.check(
                    Schema.makeFilter((input) => [...input].length >= 0, {
                      expected: 'a string of at least 0 characters',
                    }),
                  ).annotate({ jsonSchemaExamples: [0] }),
                  natureOfConcern: Schema.String.check(
                    Schema.makeFilter((input) => [...input].length >= 1, {
                      expected: 'a string of at least 1 character',
                    }),
                  ).annotate({ jsonSchemaExamples: [1] }),
                  pan: Schema.String.check(
                    Schema.makeFilter((input) => [...input].length >= 1, {
                      expected: 'a string of at least 1 character',
                    }),
                  ).annotate({ jsonSchemaExamples: ['CGRPK3746CFT001'] }),
                  pin: Schema.String.check(
                    Schema.makeFilter((input) => [...input].length >= 1, {
                      expected: 'a string of at least 1 character',
                    }),
                  ).annotate({ jsonSchemaExamples: [827012] }),
                  state: Schema.String.check(
                    Schema.makeFilter((input) => [...input].length >= 1, {
                      expected: 'a string of at least 1 character',
                    }),
                  ).annotate({ jsonSchemaExamples: ['JHARKHAND'] }),
                }),
              ),
            ),
          },
        },
        description: 'successful operation',
      },
      '400': {
        content: {
          'application/json': {
            schema: resolver(
              Schema.toStandardSchemaV1(
                Schema.Struct({
                  error: Schema.optionalKey(
                    Schema.Literals(['invalid parameter', 'missing parameter']),
                  ),
                  errorDescription: Schema.optionalKey(
                    Schema.Literals(['Bad request', 'Please provide all mandatory parameters.']),
                  ),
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
              Schema.toStandardSchemaV1(
                Schema.Struct({
                  error: Schema.optionalKey(
                    Schema.Literals(['invalid_authentication', 'invalid_authorization']),
                  ),
                  errorDescription: Schema.optionalKey(
                    Schema.Literals([
                      'Authentication failed',
                      'You are not authorized to use this API',
                    ]),
                  ),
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
              Schema.toStandardSchemaV1(
                Schema.Struct({
                  error: Schema.optionalKey(Schema.Literals(['record_not_found', 'Url not found'])),
                  errorDescription: Schema.optionalKey(
                    Schema.Literals(['No record found', 'Your API url or path is incorrect.']),
                  ),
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
              Schema.toStandardSchemaV1(
                Schema.Struct({
                  error: Schema.optionalKey(Schema.Literal('internal_server_error')),
                  errorDescription: Schema.optionalKey(Schema.Literal('Internal server error')),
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
              Schema.toStandardSchemaV1(
                Schema.Struct({
                  error: Schema.optionalKey(Schema.Literal('bad gateway')),
                  errorDescription: Schema.optionalKey(
                    Schema.Literal('Publisher service returned an invalid response.'),
                  ),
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
              Schema.toStandardSchemaV1(
                Schema.Struct({
                  error: Schema.optionalKey(Schema.Literal('service_unavailable')),
                  errorDescription: Schema.optionalKey(
                    Schema.Literal('Publisher service is temporarily unavailable'),
                  ),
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
              Schema.toStandardSchemaV1(
                Schema.Struct({
                  error: Schema.optionalKey(Schema.Literal('gateway_timeout')),
                  errorDescription: Schema.optionalKey(
                    Schema.Literal('Publisher service did not respond in time'),
                  ),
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
  validator('param', Schema.toStandardSchemaV1(Schema.Struct({ iec: Schema.String }))),
  (c) => { throw new Error('Not implemented') },
)
