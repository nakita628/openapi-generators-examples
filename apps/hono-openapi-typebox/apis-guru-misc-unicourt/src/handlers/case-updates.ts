import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Type, Codec, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
import { Compile } from 'typebox/compile'
import { CaseUpdateListResponseSchema, ExceptionSchema } from '../components'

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

export const caseUpdatesHandler = new Hono().get(
  '/caseUpdates',
  describeRoute({
    description: 'Retrieve case updates for the specified date.',
    operationId: 'getCaseUpdates',
    responses: {
      '200': {
        content: {
          'application/json': {
            examples: {
              sampleResponse: {
                value: {
                  caseUpdatePreviewArray: [
                    {
                      caseAPI: 'https://enterpriseapi.unicourt.com/case/CASEakfbd1817d7431',
                      caseId: 'CASEhzcde7525188dd',
                      exception: {
                        code: 'UN100',
                        details: 'This Case is no longer available as it is Sealed from the Court.',
                        message: 'SEALED',
                        object: 'Exception',
                      },
                      object: 'CaseUpdatePreview',
                      pacerOptions: null,
                      requestedDate: '2020-05-16T11:51:27+00:00',
                      status: 'FAILURE',
                    },
                    {
                      caseAPI: 'https://enterpriseapi.unicourt.com/case/CASEakfbd1817d7431',
                      caseId: 'CASEhq9d8b72d0800c',
                      exception: null,
                      object: 'CaseUpdatePreview',
                      pacerOptions: null,
                      requestedDate: '2020-05-16T11:51:27+00:00',
                      status: 'COMPLETE',
                    },
                  ],
                  nextPageAPI: null,
                  object: 'CaseUpdateListResponse',
                  pageNumber: 1,
                  previousPageAPI: null,
                  totalCount: 2,
                  totalPages: 1,
                },
              },
            },
            schema: resolver(toStandardSchemaV1(CaseUpdateListResponseSchema)),
          },
        },
        description: 'OK',
      },
      '400': {
        content: {
          'application/json': {
            examples: {
              sample400Response: {
                value: {
                  code: 'UN400',
                  details: 'Invalid request. Please check the `requestedDate`',
                  message: 'INVALID_INPUT',
                  object: 'Exception',
                },
              },
            },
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
    summary: 'Get Case Update  list for a requested Date.',
    tags: ['Case Update API'],
  }),
  validator(
    'query',
    toStandardSchemaV1(
      Type.Object({
        caseId: Type.Optional(Type.String({ minLength: 18, maxLength: 18 })),
        requestedDate: Type.Optional(
          Type.String({ format: 'date-time', minLength: 25, maxLength: 25 }),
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
