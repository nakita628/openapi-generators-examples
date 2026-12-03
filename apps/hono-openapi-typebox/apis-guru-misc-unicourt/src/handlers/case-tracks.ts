import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Type, Codec, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
import { Compile } from 'typebox/compile'
import { CaseTrackListResponseSchema, ExceptionSchema } from '../components'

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

export const caseTracksHandler = new Hono().get(
  '/caseTracks',
  describeRoute({
    description: 'Retrieve a list of all tracked cases.',
    operationId: 'getCaseTracks',
    responses: {
      '200': {
        content: {
          'application/json': {
            examples: {
              sampleResponse1: {
                value: {
                  caseTrackPreviewArray: [
                    {
                      caseAPI: 'https://enterpriseapi.unicourt.com/case/CASEhq2c3224900a48',
                      caseId: 'CASEhq2c3224900a48',
                      lastFetchDate: null,
                      lastFetchDateWithUpdates: null,
                      lastTrackedDetails: {
                        lastTrackDate: '2022-07-05T11:04:18+00:00',
                        lastTrackException: null,
                        object: 'LastTrackedDetails',
                        pacerOptions: null,
                      },
                      object: 'CaseTrackPreview',
                      pacerOptions: null,
                      schedule: { days: [], object: 'Schedule', type: 'daily' },
                    },
                  ],
                  nextPageAPI: null,
                  object: 'CaseTrackListResponse',
                  pageNumber: 1,
                  previousPageAPI: null,
                  totalCount: 1,
                  totalPages: 1,
                },
              },
            },
            schema: resolver(toStandardSchemaV1(CaseTrackListResponseSchema)),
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
                  details: 'Invalid request. Please check the `pageNumber`',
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
    summary: 'Get Case Track list.',
    tags: ['Case Tracking API'],
  }),
  validator(
    'query',
    toStandardSchemaV1(
      Type.Object({
        lastFetchDate: Type.Optional(
          Type.String({
            format: 'date-time',
            minLength: 25,
            maxLength: 25,
            examples: ['2022-03-08T10:17:56+00:00'],
          }),
        ),
        lastFetchDateWithUpdates: Type.Optional(
          Type.String({
            format: 'date-time',
            minLength: 25,
            maxLength: 25,
            examples: ['2022-03-08T10:17:56+00:00'],
          }),
        ),
        pageNumber: Type.Optional(
          Codec(
            Type.Refine(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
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
