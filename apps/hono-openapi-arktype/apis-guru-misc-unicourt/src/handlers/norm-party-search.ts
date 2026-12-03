import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { type } from 'arktype'
import { ExceptionSchema, NormPartySearchResponseSchema } from '../components'

export const normPartySearchHandler = new Hono()
  .get(
    '/normPartySearch',
    describeRoute({
      description:
        '### All query parameters supported for this API can be found in below schema section. Schema --> NormPartySearchQueryObject\n',
      operationId: 'searchNormalizedParties',
      responses: {
        '200': {
          content: {
            'application/json': {
              examples: {
                sampleSearchQuery: {
                  summary: 'sampleSearchQuery',
                  value: {
                    nextPageAPI: null,
                    normPartySearchId: 'PSRCUoacNCGj9ezvqf',
                    normPartySearchResultArray: [
                      {
                        firstFetchDate: '2023-02-16T13:12:34+00:00',
                        lastFetchDate: '2023-02-16T13:12:34+00:00',
                        matchedObjectArray: [
                          {
                            highlightSnippet: '<b>NORGJWPpNLekV7dKTm</b>',
                            matchedObjectAPI:
                              'https://enterpriseapi.unicourt.com/normParty/NORGJWPpNLekV7dKTm',
                            matchedObjectAttribute: 'normPartyId',
                            matchedObjectId: 'NORGJWPpNLekV7dKTm',
                            matchedObjectName: 'NormParty',
                            object: 'MatchedObject',
                          },
                        ],
                        name: 'CAVALRY, L.L.C.',
                        normPartyDetailsAPI:
                          'https://enterpriseapi.unicourt.com/normParty/NORGJWPpNLekV7dKTm',
                        normPartyId: 'NORGJWPpNLekV7dKTm',
                        object: 'NormPartySearchResult',
                        partyClassificationType: 'BUSINESS',
                      },
                    ],
                    object: 'NormPartySearchResponse',
                    pageNumber: 1,
                    previousPageAPI: null,
                    q: 'normPartyId%3A%22NORGJWPpNLekV7dKTm%22',
                    totalCount: 1,
                    totalPages: 1,
                  },
                },
              },
              schema: resolver(NormPartySearchResponseSchema),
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
      summary: 'Party search.',
      tags: ['Party Analytics API'],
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
    '/normPartySearch/:normPartySearchId',
    describeRoute({
      description:
        '### All query parameters supported for this API can be found in below schema section. Schema --> NormPartySearchQueryObject\n',
      operationId: 'searchNormalizedPartiesById',
      responses: {
        '200': {
          content: {
            'application/json': {
              examples: {
                sampleSearchQuery: {
                  summary: 'sampleSearchQuery',
                  value: {
                    nextPageAPI: null,
                    normPartySearchId: 'PSRCUoacNCGj9ezvqf',
                    normPartySearchResultArray: [
                      {
                        firstFetchDate: '2023-02-16T13:12:34+00:00',
                        lastFetchDate: '2023-02-16T13:12:34+00:00',
                        matchedObjectArray: [
                          {
                            highlightSnippet: '<b>NORGJWPpNLekV7dKTm</b>',
                            matchedObjectAPI:
                              'https://enterpriseapi.unicourt.com/normParty/NORGJWPpNLekV7dKTm',
                            matchedObjectAttribute: 'normPartyId',
                            matchedObjectId: 'NORGJWPpNLekV7dKTm',
                            matchedObjectName: 'NormParty',
                            object: 'MatchedObject',
                          },
                        ],
                        name: 'CAVALRY, L.L.C.',
                        normPartyDetailsAPI:
                          'https://enterpriseapi.unicourt.com/normParty/NORGJWPpNLekV7dKTm',
                        normPartyId: 'NORGJWPpNLekV7dKTm',
                        object: 'NormPartySearchResult',
                        partyClassificationType: 'BUSINESS',
                      },
                    ],
                    object: 'NormPartySearchResponse',
                    pageNumber: 1,
                    previousPageAPI: null,
                    q: 'normPartyId%3A%22NORGJWPpNLekV7dKTm%22',
                    totalCount: 1,
                    totalPages: 1,
                  },
                },
              },
              schema: resolver(NormPartySearchResponseSchema),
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
                    details: "normPartySearchId resource you were looking for doesn't exist.",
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
      summary: 'Norm party search results for a given normPartySearchId.',
      tags: ['Party Analytics API'],
    }),
    validator(
      'param',
      type({
        normPartySearchId: type('string').narrow(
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
