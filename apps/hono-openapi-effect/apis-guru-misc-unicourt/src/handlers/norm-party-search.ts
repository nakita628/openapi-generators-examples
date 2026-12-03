import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Schema, SchemaTransformation } from 'effect'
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
              schema: resolver(Schema.toStandardSchemaV1(NormPartySearchResponseSchema)),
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
      summary: 'Party search.',
      tags: ['Party Analytics API'],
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
              schema: resolver(Schema.toStandardSchemaV1(NormPartySearchResponseSchema)),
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
                    details: "normPartySearchId resource you were looking for doesn't exist.",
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
      summary: 'Norm party search results for a given normPartySearchId.',
      tags: ['Party Analytics API'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          normPartySearchId: Schema.String.check(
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
