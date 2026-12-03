import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Type, Codec, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
import { Compile } from 'typebox/compile'
import { ExceptionSchema, NormAttorneySearchResponseSchema } from '../components'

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
              schema: resolver(toStandardSchemaV1(NormAttorneySearchResponseSchema)),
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
      summary: 'Attorney search.',
      tags: ['Attorney Analytics API'],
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
              schema: resolver(toStandardSchemaV1(NormAttorneySearchResponseSchema)),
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
                    details: "normAttorneySearchId resource you were looking for doesn't exist.",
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
      summary: 'Norm attorney search results for a given normAttorneySearchId.',
      tags: ['Attorney Analytics API'],
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({ normAttorneySearchId: Type.String({ minLength: 18, maxLength: 18 }) }),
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
