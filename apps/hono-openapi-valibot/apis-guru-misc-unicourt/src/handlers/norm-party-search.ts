import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'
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
    validator('param', v.object({ normPartySearchId: v.pipe(v.string(), v.codePoints(18)) })),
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
