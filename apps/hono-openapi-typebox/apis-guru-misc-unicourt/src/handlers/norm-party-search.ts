import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Type, Codec, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
import { Compile } from 'typebox/compile'
import { ExceptionSchema, NormPartySearchResponseSchema } from '../components'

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
              schema: resolver(toStandardSchemaV1(NormPartySearchResponseSchema)),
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
              schema: resolver(toStandardSchemaV1(ExceptionSchema)),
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
              schema: resolver(toStandardSchemaV1(ExceptionSchema)),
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
      toStandardSchemaV1(
        Type.Object({
          q: Type.Optional(Type.String({ minLength: 3, maxLength: 2000 })),
          pageNumber: Type.Optional(
            Codec(
              Type.Refine(
                Type.Refine(
                  Type.Refine(
                    Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                    (value) => Number.isSafeInteger(Number(value)),
                    () => 'must be a safe integer',
                  ),
                  (value) => Number(value) >= 1,
                  () => 'must be >= 1',
                ),
                (value) => Number(value) <= 1000,
                () => 'must be <= 1000',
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
              schema: resolver(toStandardSchemaV1(NormPartySearchResponseSchema)),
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
              schema: resolver(toStandardSchemaV1(ExceptionSchema)),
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
              schema: resolver(toStandardSchemaV1(ExceptionSchema)),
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
              schema: resolver(toStandardSchemaV1(ExceptionSchema)),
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
      toStandardSchemaV1(
        Type.Object({ normPartySearchId: Type.String({ minLength: 18, maxLength: 18 }) }),
      ),
    ),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          pageNumber: Type.Optional(
            Codec(
              Type.Refine(
                Type.Refine(
                  Type.Refine(
                    Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                    (value) => Number.isSafeInteger(Number(value)),
                    () => 'must be a safe integer',
                  ),
                  (value) => Number(value) >= 1,
                  () => 'must be >= 1',
                ),
                (value) => Number(value) <= 1000,
                () => 'must be <= 1000',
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
