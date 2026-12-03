import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'
import { ExceptionSchema, NormAttorneySearchResponseSchema } from '../components'

export const normAttorneySearchHandler = new Hono()
  .get(
    '/normAttorneySearch',
    describeRoute({
      description:
        '### All query parameters supported for this API can be found in below schema section. Schema --> NormAttorneySearchQueryObject\n',
      operationId: 'searchNormalizedAttorneys',
      responses: {
        '200': {
          content: {
            'application/json': {
              examples: {
                sampleSearchQuery: {
                  summary: 'sampleSearchQuery',
                  value: {
                    nextPageAPI: null,
                    normAttorneySearchId: 'ASRCJxUHYsgddr4Hc5',
                    normAttorneySearchResultArray: [
                      {
                        firstFetchDate: '2023-02-16T13:05:35+00:00',
                        hasAssociatedPublicData: true,
                        lastFetchDate: '2023-02-16T13:05:35+00:00',
                        matchedObjectArray: [
                          {
                            highlightSnippet: '<b>NATYhUvNaef3b2iP8D</b>',
                            matchedObjectAPI:
                              'https://enterpriseapi.unicourt.com/normAttorney/NATYhUvNaef3b2iP8D',
                            matchedObjectAttribute: 'normAttorneyId',
                            matchedObjectId: 'NATYhUvNaef3b2iP8D',
                            matchedObjectName: 'NormAttorney',
                            object: 'MatchedObject',
                          },
                        ],
                        name: 'JOHN TONY JOHN',
                        normAttorneyDetailsAPI:
                          'https://enterpriseapi.unicourt.com/normAttorney/NATYhUvNaef3b2iP8D',
                        normAttorneyId: 'NATYhUvNaef3b2iP8D',
                        object: 'NormAttorneySearchResult',
                      },
                    ],
                    object: 'NormAttorneySearchResponse',
                    pageNumber: 1,
                    previousPageAPI: null,
                    q: 'normAttorneyId%3A%22NATYhUvNaef3b2iP8D%22',
                    totalCount: 1,
                    totalPages: 1,
                  },
                },
              },
              schema: resolver(NormAttorneySearchResponseSchema),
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
      summary: 'Attorney search.',
      tags: ['Attorney Analytics API'],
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
    '/normAttorneySearch/:normAttorneySearchId',
    describeRoute({
      description:
        '### All query parameters supported for this API can be found in below schema section. Schema --> NormAttorneySearchQueryObject\n',
      operationId: 'searchNormalizedAttorneysById',
      responses: {
        '200': {
          content: {
            'application/json': {
              examples: {
                sampleSearchQuery: {
                  summary: 'sampleSearchQuery',
                  value: {
                    nextPageAPI: null,
                    normAttorneySearchId: 'ASRCJxUHYsgddr4Hc5',
                    normAttorneySearchResultArray: [
                      {
                        firstFetchDate: '2023-02-16T13:05:35+00:00',
                        hasAssociatedPublicData: true,
                        lastFetchDate: '2023-02-16T13:05:35+00:00',
                        matchedObjectArray: [
                          {
                            highlightSnippet: '<b>NATYhUvNaef3b2iP8D</b>',
                            matchedObjectAPI:
                              'https://enterpriseapi.unicourt.com/normAttorney/NATYhUvNaef3b2iP8D',
                            matchedObjectAttribute: 'normAttorneyId',
                            matchedObjectId: 'NATYhUvNaef3b2iP8D',
                            matchedObjectName: 'NormAttorney',
                            object: 'MatchedObject',
                          },
                        ],
                        name: 'JOHN TONY JOHN',
                        normAttorneyDetailsAPI:
                          'https://enterpriseapi.unicourt.com/normAttorney/NATYhUvNaef3b2iP8D',
                        normAttorneyId: 'NATYhUvNaef3b2iP8D',
                        object: 'NormAttorneySearchResult',
                      },
                    ],
                    object: 'NormAttorneySearchResponse',
                    pageNumber: 1,
                    previousPageAPI: null,
                    q: 'normAttorneyId%3A%22NATYhUvNaef3b2iP8D%22',
                    totalCount: 1,
                    totalPages: 1,
                  },
                },
              },
              schema: resolver(NormAttorneySearchResponseSchema),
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
                    details: "normAttorneySearchId resource you were looking for doesn't exist.",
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
      summary: 'Norm attorney search results for a given normAttorneySearchId.',
      tags: ['Attorney Analytics API'],
    }),
    validator('param', v.object({ normAttorneySearchId: v.pipe(v.string(), v.codePoints(18)) })),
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
