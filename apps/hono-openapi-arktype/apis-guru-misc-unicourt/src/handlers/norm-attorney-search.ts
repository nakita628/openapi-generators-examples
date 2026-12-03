import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { type } from 'arktype'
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
      type({
        'q?': type('string')
          .narrow((data, ctx) => [...data].length >= 3 || ctx.mustBe('at least 3 characters'))
          .narrow((data, ctx) => [...data].length <= 2000 || ctx.mustBe('at most 2000 characters')),
        'pageNumber?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 1 & number.integer <= 1000'),
      }),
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
    validator(
      'param',
      type({
        normAttorneySearchId: type('string').narrow(
          (data, ctx) => [...data].length === 18 || ctx.mustBe('exactly 18 characters'),
        ),
      }),
    ),
    validator(
      'query',
      type({
        'pageNumber?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 1 & number.integer <= 1000'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
