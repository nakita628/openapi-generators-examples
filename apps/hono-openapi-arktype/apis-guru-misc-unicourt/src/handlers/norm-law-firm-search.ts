import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { type } from 'arktype'
import { ExceptionSchema, NormLawFirmSearchResponseSchema } from '../components'

export const normLawFirmSearchHandler = new Hono()
  .get(
    '/normLawFirmSearch',
    describeRoute({
      description:
        '### All query parameters supported for this API can be found in below schema section. Schema --> NormLawFirmSearchQueryObject\n',
      operationId: 'searchNormalizedLawFirms',
      responses: {
        '200': {
          content: {
            'application/json': {
              examples: {
                sampleSearchQuery: {
                  summary: 'sampleSearchQuery',
                  value: {
                    nextPageAPI: null,
                    normLawFirmSearchId: 'LSRCeCT9pC3maopkW7',
                    normLawFirmSearchResultArray: [
                      {
                        firstFetchDate: '2023-02-16T12:53:17+00:00',
                        lastFetchDate: '2023-02-16T12:53:17+00:00',
                        matchedObjectArray: [
                          {
                            highlightSnippet: '<b>NORGDiJQPjeed2mtvx</b>',
                            matchedObjectAPI:
                              'https://enterpriseapi.unicourt.com/normLawFirm/NORGDiJQPjeed2mtvx',
                            matchedObjectAttribute: 'normLawFirmId',
                            matchedObjectId: 'NORGDiJQPjeed2mtvx',
                            matchedObjectName: 'NormLawFirm',
                            object: 'MatchedObject',
                          },
                        ],
                        name: 'MIDLAND FUNDING L.L.C.',
                        normLawFirmDetailsAPI:
                          'https://enterpriseapi.unicourt.com/normLawFirm/NORGDiJQPjeed2mtvx',
                        normLawFirmId: 'NORGDiJQPjeed2mtvx',
                        object: 'NormLawFirmSearchResult',
                      },
                    ],
                    object: 'NormLawFirmSearchResponse',
                    pageNumber: 1,
                    previousPageAPI: null,
                    q: 'normLawFirmId%3A%22NORGDiJQPjeed2mtvx%22',
                    totalCount: 1,
                    totalPages: 1,
                  },
                },
              },
              schema: resolver(NormLawFirmSearchResponseSchema),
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
      summary: 'Law firm search.',
      tags: ['Law Firm Analytics API'],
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
    '/normLawFirmSearch/:normLawFirmSearchId',
    describeRoute({
      description:
        '### All query parameters supported for this API can be found in below schema section. Schema --> NormLawFirmSearchQueryObject\n',
      operationId: 'searchNormalizedLawFirmsById',
      responses: {
        '200': {
          content: {
            'application/json': {
              examples: {
                sampleSearchQuery: {
                  summary: 'sampleSearchQuery',
                  value: {
                    nextPageAPI: null,
                    normLawFirmSearchId: 'LSRCeCT9pC3maopkW7',
                    normLawFirmSearchResultArray: [
                      {
                        firstFetchDate: '2023-02-16T12:53:17+00:00',
                        lastFetchDate: '2023-02-16T12:53:17+00:00',
                        matchedObjectArray: [
                          {
                            highlightSnippet: '<b>NORGDiJQPjeed2mtvx</b>',
                            matchedObjectAPI:
                              'https://enterpriseapi.unicourt.com/normLawFirm/NORGDiJQPjeed2mtvx',
                            matchedObjectAttribute: 'normLawFirmId',
                            matchedObjectId: 'NORGDiJQPjeed2mtvx',
                            matchedObjectName: 'NormLawFirm',
                            object: 'MatchedObject',
                          },
                        ],
                        name: 'MIDLAND FUNDING L.L.C.',
                        normLawFirmDetailsAPI:
                          'https://enterpriseapi.unicourt.com/normLawFirm/NORGDiJQPjeed2mtvx',
                        normLawFirmId: 'NORGDiJQPjeed2mtvx',
                        object: 'NormLawFirmSearchResult',
                      },
                    ],
                    object: 'NormLawFirmSearchResponse',
                    pageNumber: 1,
                    previousPageAPI: null,
                    q: 'normLawFirmId%3A%22NORGDiJQPjeed2mtvx%22',
                    totalCount: 1,
                    totalPages: 1,
                  },
                },
              },
              schema: resolver(NormLawFirmSearchResponseSchema),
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
                    details: "normLawFirmSearchId resource you were looking for doesn't exist.",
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
      summary: 'Norm law firm search result for a given normLawFirmSearchId.',
      tags: ['Law Firm Analytics API'],
    }),
    validator(
      'param',
      type({
        normLawFirmSearchId: type('string').narrow(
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
