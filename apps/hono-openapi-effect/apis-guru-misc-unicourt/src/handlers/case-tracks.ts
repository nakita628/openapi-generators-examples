import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Schema, SchemaTransformation } from 'effect'
import { CaseTrackListResponseSchema, ExceptionSchema } from '../components'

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
            schema: resolver(Schema.toStandardSchemaV1(CaseTrackListResponseSchema)),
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
    summary: 'Get Case Track list.',
    tags: ['Case Tracking API'],
  }),
  validator(
    'query',
    Schema.toStandardSchemaV1(
      Schema.Struct({
        lastFetchDate: Schema.optionalKey(
          Schema.String.check(
            Schema.isPattern(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
            Schema.makeFilter((input) => [...input].length === 25, {
              expected: 'a string of 25 characters',
            }),
          ).annotate({ jsonSchemaExamples: ['2022-03-08T10:17:56+00:00'] }),
        ),
        lastFetchDateWithUpdates: Schema.optionalKey(
          Schema.String.check(
            Schema.isPattern(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
            Schema.makeFilter((input) => [...input].length === 25, {
              expected: 'a string of 25 characters',
            }),
          ).annotate({ jsonSchemaExamples: ['2022-03-08T10:17:56+00:00'] }),
        ),
        pageNumber: Schema.optionalKey(
          Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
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
            .annotate({ jsonSchemaExamples: [1] }),
        ),
      }),
    ),
  ),
  (c) => { throw new Error('Not implemented') },
)
