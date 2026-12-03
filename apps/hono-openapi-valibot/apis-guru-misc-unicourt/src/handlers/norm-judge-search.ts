import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'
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
              schema: resolver(NormJudgeSearchResponseSchema),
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
              schema: resolver(ExceptionSchema),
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
              schema: resolver(ExceptionSchema),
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
      v.partial(
        v.object({
          q: v.pipe(v.string(), v.minCodePoints(3), v.maxCodePoints(2000)),
          pageNumber: v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', minimum: 1, maximum: 1000 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(1),
              v.maxValue(1000),
            ),
            v.metadata({ examples: [1] }),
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
              schema: resolver(NormJudgeSearchResponseSchema),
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
              schema: resolver(ExceptionSchema),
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
              schema: resolver(ExceptionSchema),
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
              schema: resolver(ExceptionSchema),
            },
          },
          description: 'Error',
        },
      },
      security: [{ bearerAuth: [] }],
      summary: 'Norm judge search results for a given normJudgeSearchId.',
      tags: ['Judge Analytics API'],
    }),
    validator('param', v.object({ normJudgeSearchId: v.pipe(v.string(), v.codePoints(18)) })),
    validator(
      'query',
      v.partial(
        v.object({
          pageNumber: v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', minimum: 1, maximum: 1000 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(1),
              v.maxValue(1000),
            ),
            v.metadata({ examples: [1] }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
