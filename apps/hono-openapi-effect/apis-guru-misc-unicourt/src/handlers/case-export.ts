import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Effect, Schema, SchemaTransformation } from 'effect'
import {
  CaseExportCallbackSchema,
  CaseExportCallbackListResponseSchema,
  ExceptionSchema,
} from '../components'

export const caseExportHandler = new Hono()
  .get(
    '/caseExport/callbacks',
    describeRoute({
      description: 'Retrieve callbacks according to the specified criteria.',
      operationId: 'getCaseExportCallbacks',
      responses: {
        '200': {
          content: {
            'application/json': {
              examples: {
                sampleCallbacks: {
                  value: {
                    callbackArray: [
                      {
                        callbackGeneratedDate: '2022-06-20T17:07:28+00:00',
                        caseExportCallbackAPI:
                          'https://enterpriseapi.unicourt.com/caseExport/callbacks/CBCEbOH62b0a94fc93',
                        caseExportCallbackId: 'CBCEbOH62b0a94fc93',
                        caseId: 'CASEhq2c32o4900a48',
                        exception: {
                          code: 'UN404',
                          details: 'Requested caseId is invalid.',
                          message: 'RESOURCE_NOT_FOUND',
                          object: 'Exception',
                        },
                        file: null,
                        object: 'CaseExportCallback',
                        status: 'FAILURE',
                      },
                      {
                        callbackGeneratedDate: '2022-06-20T17:07:29+00:00',
                        caseExportCallbackAPI:
                          'https://enterpriseapi.unicourt.com/caseExport/callbacks/CBCEZryz62b0a948o4',
                        caseExportCallbackId: 'CBCEZryz62b0a948o4',
                        caseId: 'CASEhq2c3224900a48',
                        exception: null,
                        file: {
                          expiryDate: '2022-06-27T17:07:29+00:00',
                          fileUrl:
                            'https://ctf.unicourt.com/p1653419993/CASEhq2c3224900a48.zip?Expires=1677597883&Key-Pair-Id=K1K4HTY1FAWDYU&Signature=IPLU9PP24AR0y6SZ46nlv8JQzwgEBh~i9QCYvoXl7PLwgiWiw959YBBmAscVEZdplb63gelMlbOjnUmh~nC8Jp7HrUu0ILo0Cjeu99YdHuHg-aYwcEXCnN5UUn66DS3X5qfyP9RJ8AbWVD9kVZar3DWPCDBiaectnbYNRWXqvjnwbKXgLv7vAqual27OcaL09pmyMwXbf5gZWnzDmlaHUAJLZIOhJd8mwEVL~StSS5-UOvnTQUMO5~by0GoCqNch4y5jo--OgNy61PheGw1oCIjBK7lLLO7La66GKoVBv~vvp1RM~-x3zLuPbxFo9OnMM6Fzu0ioOC25OT~58JlLiQ__',
                          name: 'case/production/p1653419993/CASEhq2c3224900a48.zip',
                          object: 'ExportFile',
                        },
                        object: 'CaseExportCallback',
                        status: 'COMPLETE',
                      },
                    ],
                    nextPageAPI: null,
                    object: 'CaseExportCallbackListResponse',
                    pageNumber: 1,
                    previousPageAPI: null,
                    totalCount: 2,
                    totalPages: 1,
                  },
                },
              },
              schema: resolver(Schema.toStandardSchemaV1(CaseExportCallbackListResponseSchema)),
            },
          },
          description: 'OK',
        },
        '400': {
          content: {
            'application/json': {
              examples: { sample400Callbacks: { $ref: '#/components/examples/Invalid_Date' } },
              schema: resolver(Schema.toStandardSchemaV1(ExceptionSchema)),
            },
          },
          description: 'Bad Request',
        },
        '500': {
          content: {
            'application/json': {
              examples: {
                Internal_Server_Error: {
                  value: {
                    code: 'UN500',
                    details: 'Something went wrong. Please retry again later.',
                    message: 'INTERNAL_SERVER_ERROR',
                    object: 'Exception',
                  },
                },
              },
              schema: resolver(Schema.toStandardSchemaV1(ExceptionSchema)),
            },
          },
          description: 'Internal Server Error',
        },
      },
      security: [{ bearerAuth: [] }],
      summary: 'Get Case Export Callback list for a requested Date.',
      tags: ['Case Export API'],
    }),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          date: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
              Schema.makeFilter((input) => [...input].length === 25, {
                expected: 'a string of 25 characters',
              }),
            ).annotate({ jsonSchemaExamples: ['2022-03-08T10:17:56+00:00'] }),
          ),
          status: Schema.optionalKey(Schema.Literals(['IN_PROGRESS', 'COMPLETE', 'FAILURE'])),
          pageNumber: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(1))
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(1)))
            .annotate({ jsonSchemaExamples: [1] }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/caseExport/callbacks/:caseExportCallbackId',
    describeRoute({
      description: 'Retrieve the specified case export callback object.',
      operationId: 'getCaseExportCallbackById',
      responses: {
        '200': {
          content: {
            'application/json': {
              examples: {
                sampleCallbacks: {
                  value: {
                    callbackGeneratedDate: '2023-02-21T15:24:43+00:00',
                    caseExportCallbackAPI:
                      'https://enterpriseapi.unicourt.com/caseExport/callbacks/CBCEG63f4e233eXqD1',
                    caseExportCallbackId: 'CBCEG63f4e233eXqD1',
                    caseId: 'CASEhq2c3224900a48',
                    exception: null,
                    file: {
                      expiryDate: '2023-02-28T15:24:43+00:00',
                      fileUrl:
                        'https://ctf.unicourt.com/p1653419993/CASEhq2c3224900a48.zip?Expires=1677597883&Key-Pair-Id=K1K4HTY1FAWDYU&Signature=IPLU9PP24AR0y6SZ46nlv8JQzwgEBh~i9QCYvoXl7PLwgiWiw959YBBmAscVEZdplb63gelMlbOjnUmh~nC8Jp7HrUu0ILo0Cjeu99YdHuHg-aYwcEXCnN5UUn66DS3X5qfyP9RJ8AbWVD9kVZar3DWPCDBiaectnbYNRWXqvjnwbKXgLv7vAqual27OcaL09pmyMwXbf5gZWnzDmlaHUAJLZIOhJd8mwEVL~StSS5-UOvnTQUMO5~by0GoCqNch4y5jo--OgNy61PheGw1oCIjBK7lLLO7La66GKoVBv~vvp1RM~-x3zLuPbxFo9OnMM6Fzu0ioOC25OT~58JlLiQ__',
                      name: 'case/production/p1653419993/CASEhq2c3224900a48.zip',
                      object: 'ExportFile',
                    },
                    object: 'CaseExportCallback',
                    status: 'COMPLETE',
                  },
                },
                sampleCallbacks1: {
                  value: {
                    callbackGeneratedDate: '2023-02-21T15:25:42+00:00',
                    caseExportCallbackAPI:
                      'https://enterpriseapi.unicourt.com/caseExport/callbacks/CBCEYo63f4e276CDr2',
                    caseExportCallbackId: 'CBCEYo63f4e276CDr2',
                    caseId: 'CASEhq2c32o4900a48',
                    exception: {
                      code: 'UN404',
                      details: 'Requested caseId is invalid.',
                      message: 'RESOURCE_NOT_FOUND',
                      object: 'Exception',
                    },
                    file: null,
                    object: 'CaseExportCallback',
                    status: 'FAILURE',
                  },
                },
                sampleCallbacks2: {
                  value: {
                    callbackGeneratedDate: '2023-02-21T15:28:37+00:00',
                    caseExportCallbackAPI:
                      'https://enterpriseapi.unicourt.com/caseExport/callbacks/CBCELmF63f4e325zd3',
                    caseExportCallbackId: 'CBCELmF63f4e325zd3',
                    caseId: 'CASEhq2c3224900a48',
                    exception: {
                      code: 'UN203',
                      details:
                        'You have reached 100 caseExports per day. Please contact support to increase this limit.',
                      message: 'LIMIT_REACHED',
                      object: 'Exception',
                    },
                    file: null,
                    object: 'CaseExportCallback',
                    status: 'FAILURE',
                  },
                },
              },
              schema: resolver(Schema.toStandardSchemaV1(CaseExportCallbackSchema)),
            },
          },
          description: 'OK',
        },
        '404': {
          content: {
            'application/json': {
              examples: {
                sample404Callbacks: {
                  value: {
                    code: 'UN404',
                    details: 'Invalid request. Please check the `caseExportCallbackId`.',
                    message: 'RESOURCE_NOT_FOUND',
                    object: 'Exception',
                  },
                },
              },
              schema: resolver(Schema.toStandardSchemaV1(ExceptionSchema)),
            },
          },
          description: 'Not Found',
        },
        '451': {
          content: {
            'application/json': {
              examples: {
                sample451Callbacks: {
                  value: {
                    callbackGeneratedDate: '2023-02-21T15:26:48+00:00',
                    caseExportCallbackAPI:
                      'https://enterpriseapi.unicourt.com/caseExport/callbacks/CBCEX5KDm63f4e2b85',
                    caseExportCallbackId: 'CBCEX5KDm63f4e2b85',
                    caseId: 'CASEhzcde7525188dd',
                    exception: {
                      code: 'UN100',
                      details: 'This Case is no longer available as it is Sealed from the Court.',
                      message: 'SEALED',
                      object: 'Exception',
                    },
                    file: null,
                    object: 'CaseExportCallback',
                    status: 'FAILURE',
                  },
                },
              },
              schema: resolver(Schema.toStandardSchemaV1(CaseExportCallbackSchema)),
            },
          },
          description: 'Sealed Case',
        },
        '500': {
          content: {
            'application/json': {
              examples: {
                Internal_Server_Error: {
                  value: {
                    code: 'UN500',
                    details: 'Something went wrong. Please retry again later.',
                    message: 'INTERNAL_SERVER_ERROR',
                    object: 'Exception',
                  },
                },
              },
              schema: resolver(Schema.toStandardSchemaV1(ExceptionSchema)),
            },
          },
          description: 'Internal Server Error',
        },
      },
      security: [{ bearerAuth: [] }],
      summary: 'Get Case Export Callback for a requested Case Export Callback Id.',
      tags: ['Case Export API'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          caseExportCallbackId: Schema.String.check(
            Schema.makeFilter((input) => [...input].length === 18, {
              expected: 'a string of 18 characters',
            }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/caseExport/:caseId',
    describeRoute({
      description: 'Retrieve information about the specified case export.',
      operationId: 'exportCase',
      responses: {
        '200': {
          content: {
            'application/json': {
              examples: {
                sampleCallbacks: {
                  value: {
                    callbackGeneratedDate: null,
                    caseExportCallbackAPI:
                      'https://enterpriseapi.unicourt.com/caseExport/callbacks/CBCEM628f754dAMNH1',
                    caseExportCallbackId: 'CBCEM628f754dAMNH1',
                    caseId: 'CASEhq2c3224900a48',
                    exception: null,
                    file: null,
                    object: 'CaseExportCallback',
                    status: 'IN_PROGRESS',
                  },
                },
              },
              schema: resolver(Schema.toStandardSchemaV1(CaseExportCallbackSchema)),
            },
          },
          description: 'The request is recieved.',
        },
        '404': {
          content: {
            'application/json': {
              examples: {
                sample404Callbacks: {
                  value: {
                    code: 'UN404',
                    details: 'Invalid request. Please check the `caseId`.',
                    message: 'RESOURCE_NOT_FOUND',
                    object: 'Exception',
                  },
                },
              },
              schema: resolver(Schema.toStandardSchemaV1(ExceptionSchema)),
            },
          },
          description: 'Not Found',
        },
        '500': {
          content: {
            'application/json': {
              examples: {
                Internal_Server_Error: {
                  value: {
                    code: 'UN500',
                    details: 'Something went wrong. Please retry again later.',
                    message: 'INTERNAL_SERVER_ERROR',
                    object: 'Exception',
                  },
                },
              },
              schema: resolver(Schema.toStandardSchemaV1(ExceptionSchema)),
            },
          },
          description: 'Internal Server Error',
        },
      },
      security: [{ bearerAuth: [] }],
      summary: 'Gets case exported for a requested Case ID.',
      tags: ['Case Export API'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          caseId: Schema.String.check(
            Schema.makeFilter((input) => [...input].length === 18, {
              expected: 'a string of 18 characters',
            }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
