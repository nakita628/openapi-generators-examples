import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Schema, SchemaTransformation } from 'effect'
import { ExceptionSchema, NormJudgeSearchResponseSchema } from '../components'

export const normJudgeSearchHandler = new Hono()
  .get(
    '/normJudgeSearch',
    describeRoute({
      description:
        '### All query parameters supported for this API can be found in below schema section. Schema --> NormJudgeSearchQueryObject\n',
      operationId: 'searchNormalizedJudges',
      responses: {
        '200': {
          content: {
            'application/json': {
              examples: {
                sampleSearchQuery: {
                  summary: 'sampleSearchQuery',
                  value: {
                    nextPageAPI: null,
                    normJudgeSearchId: 'JSRCNUSK3pLGe48QcU',
                    normJudgeSearchResultArray: [
                      {
                        firstFetchDate: '2023-02-16T12:56:17+00:00',
                        lastFetchDate: '2023-02-16T12:56:17+00:00',
                        matchedObjectArray: [
                          {
                            highlightSnippet: '<b>NJUD5STmDbUZGukfQm</b>',
                            matchedObjectAPI:
                              'https://enterpriseapi.unicourt.com/normJudge/NJUD5STmDbUZGukfQm',
                            matchedObjectAttribute: 'normJudgeId',
                            matchedObjectId: 'NJUD5STmDbUZGukfQm',
                            matchedObjectName: 'NormJudge',
                            object: 'MatchedObject',
                          },
                        ],
                        name: 'JOHN ACOSTA',
                        normJudgeDetailsAPI:
                          'https://enterpriseapi.unicourt.com/normJudge/NJUD5STmDbUZGukfQm',
                        normJudgeId: 'NJUD5STmDbUZGukfQm',
                        object: 'NormJudgeSearchResult',
                      },
                    ],
                    object: 'NormJudgeSearchResponse',
                    pageNumber: 1,
                    previousPageAPI: null,
                    q: 'normJudgeId%3A%22NJUD5STmDbUZGukfQm%22',
                    totalCount: 1,
                    totalPages: 1,
                  },
                },
              },
              schema: resolver(Schema.toStandardSchemaV1(NormJudgeSearchResponseSchema)),
            },
          },
          description: 'Success',
        },
        '400': {
          content: {
            'application/json': {
              examples: {
                sampleSearchInvalidInputQuery: {
                  $ref: '#/components/examples/SAMPLE_SEARCH_INVALID_INPUT_QUERY',
                },
              },
              schema: resolver(Schema.toStandardSchemaV1(ExceptionSchema)),
            },
          },
          description: 'Error',
        },
        '500': {
          content: {
            'application/json': {
              examples: {
                INTERNAL_SERVER_ERROR: { $ref: '#/components/examples/INTERNAL_SERVER_ERROR' },
              },
              schema: resolver(Schema.toStandardSchemaV1(ExceptionSchema)),
            },
          },
          description: 'Error',
        },
      },
      security: [{ bearerAuth: [] }],
      summary: 'Judge search.',
      tags: ['Judge Analytics API'],
    }),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          q: Schema.optionalKey(
            Schema.String.check(
              Schema.makeFilter((input) => [...input].length >= 3, {
                expected: 'a string of at least 3 characters',
              }),
              Schema.makeFilter((input) => [...input].length <= 2000, {
                expected: 'a string of at most 2000 characters',
              }),
            ),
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
              .check(
                Schema.isInt(),
                Schema.isGreaterThanOrEqualTo(1),
                Schema.isLessThanOrEqualTo(1000),
              )
              .annotate({ jsonSchemaExamples: [1] }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/normJudgeSearch/:normJudgeSearchId',
    describeRoute({
      description:
        '### All query parameters supported for this API can be found in below schema section. Schema --> NormJudgeSearchQueryObject\n',
      operationId: 'searchNormalizedJudgesById',
      responses: {
        '200': {
          content: {
            'application/json': {
              examples: {
                sampleSearchQuery: {
                  summary: 'sampleSearchQuery',
                  value: {
                    nextPageAPI: null,
                    normJudgeSearchId: 'JSRCNUSK3pLGe48QcU',
                    normJudgeSearchResultArray: [
                      {
                        firstFetchDate: '2023-02-16T12:56:17+00:00',
                        lastFetchDate: '2023-02-16T12:56:17+00:00',
                        matchedObjectArray: [
                          {
                            highlightSnippet: '<b>NJUD5STmDbUZGukfQm</b>',
                            matchedObjectAPI:
                              'https://enterpriseapi.unicourt.com/normJudge/NJUD5STmDbUZGukfQm',
                            matchedObjectAttribute: 'normJudgeId',
                            matchedObjectId: 'NJUD5STmDbUZGukfQm',
                            matchedObjectName: 'NormJudge',
                            object: 'MatchedObject',
                          },
                        ],
                        name: 'JOHN ACOSTA',
                        normJudgeDetailsAPI:
                          'https://enterpriseapi.unicourt.com/normJudge/NJUD5STmDbUZGukfQm',
                        normJudgeId: 'NJUD5STmDbUZGukfQm',
                        object: 'NormJudgeSearchResult',
                      },
                    ],
                    object: 'NormJudgeSearchResponse',
                    pageNumber: 1,
                    previousPageAPI: null,
                    q: 'normJudgeId%3A%22NJUD5STmDbUZGukfQm%22',
                    totalCount: 1,
                    totalPages: 1,
                  },
                },
              },
              schema: resolver(Schema.toStandardSchemaV1(NormJudgeSearchResponseSchema)),
            },
          },
          description: 'Success',
        },
        '400': {
          content: {
            'application/json': {
              examples: {
                sampleInvalidPageNumberParam: {
                  $ref: '#/components/examples/SAMPLE_SEARCH_INVALID_PAGE_NUMBER_PARAM',
                },
              },
              schema: resolver(Schema.toStandardSchemaV1(ExceptionSchema)),
            },
          },
          description: 'Error',
        },
        '404': {
          content: {
            'application/json': {
              examples: {
                sampleNotFoundResource: {
                  value: {
                    code: 'UN404',
                    details: "normJudgeSearchId resource you were looking for doesn't exist.",
                    message: 'RESOURCE_NOT_FOUND',
                    object: 'Exception',
                  },
                },
              },
              schema: resolver(Schema.toStandardSchemaV1(ExceptionSchema)),
            },
          },
          description: 'Returned if the resource is not found.',
        },
        '500': {
          content: {
            'application/json': {
              examples: {
                INTERNAL_SERVER_ERROR: { $ref: '#/components/examples/INTERNAL_SERVER_ERROR' },
              },
              schema: resolver(Schema.toStandardSchemaV1(ExceptionSchema)),
            },
          },
          description: 'Error',
        },
      },
      security: [{ bearerAuth: [] }],
      summary: 'Norm judge search results for a given normJudgeSearchId.',
      tags: ['Judge Analytics API'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          normJudgeSearchId: Schema.String.check(
            Schema.makeFilter((input) => [...input].length === 18, {
              expected: 'a string of 18 characters',
            }),
          ),
        }),
      ),
    ),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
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
              .check(
                Schema.isInt(),
                Schema.isGreaterThanOrEqualTo(1),
                Schema.isLessThanOrEqualTo(1000),
              )
              .annotate({ jsonSchemaExamples: [1] }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
