import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Type, Codec, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
import { Compile } from 'typebox/compile'
import {
  CaseExportCallbackSchema,
  CaseExportCallbackListResponseSchema,
  ExceptionSchema,
} from '../components'

const toStandardSchemaV1 = <T extends TSchema>(schema: T) => {
  const validator = Compile(schema)
  return Object.assign(validator, {
    '~standard': {
      version: 1 as const,
      vendor: 'typebox',
      validate: (value: unknown) =>
        validator.Check(value)
          ? { value: validator.Decode(value) }
          : {
              issues: validator.Errors(value).map((error) => ({
                message: error.message,
                path: error.instancePath
                  .split('/')
                  .slice(1)
                  .map((key) => key.replaceAll('~1', '/').replaceAll('~0', '~')),
              })),
            },
      types: undefined as
        | { readonly input: StaticEncode<T>; readonly output: StaticDecode<T> }
        | undefined,
    },
  })
}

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
              schema: resolver(toStandardSchemaV1(CaseExportCallbackListResponseSchema)),
            },
          },
          description: 'OK',
        },
        '400': {
          content: {
            'application/json': {
              examples: { sample400Callbacks: { $ref: '#/components/examples/Invalid_Date' } },
              schema: resolver(toStandardSchemaV1(ExceptionSchema)),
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
              schema: resolver(toStandardSchemaV1(ExceptionSchema)),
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
      toStandardSchemaV1(
        Type.Object({
          date: Type.Optional(
            Type.String({
              format: 'date-time',
              minLength: 25,
              maxLength: 25,
              examples: ['2022-03-08T10:17:56+00:00'],
            }),
          ),
          status: Type.Optional(
            Type.Union([
              Type.Literal('IN_PROGRESS'),
              Type.Literal('COMPLETE'),
              Type.Literal('FAILURE'),
            ]),
          ),
          pageNumber: Type.Optional(
            Codec(
              Type.Refine(
                Type.Refine(
                  Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '1' }),
                  (value) => Number.isSafeInteger(Number(value)),
                  () => 'must be a safe integer',
                ),
                (value) => Number(value) >= 1,
                () => 'must be >= 1',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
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
              schema: resolver(toStandardSchemaV1(CaseExportCallbackSchema)),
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
              schema: resolver(toStandardSchemaV1(ExceptionSchema)),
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
              schema: resolver(toStandardSchemaV1(CaseExportCallbackSchema)),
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
              schema: resolver(toStandardSchemaV1(ExceptionSchema)),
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
      toStandardSchemaV1(
        Type.Object({ caseExportCallbackId: Type.String({ minLength: 18, maxLength: 18 }) }),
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
              schema: resolver(toStandardSchemaV1(CaseExportCallbackSchema)),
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
              schema: resolver(toStandardSchemaV1(ExceptionSchema)),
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
              schema: resolver(toStandardSchemaV1(ExceptionSchema)),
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
      toStandardSchemaV1(Type.Object({ caseId: Type.String({ minLength: 18, maxLength: 18 }) })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
