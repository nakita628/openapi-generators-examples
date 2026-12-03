import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Type, Codec, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
import { Compile } from 'typebox/compile'
import {
  BuyRecommendationResponseSchema,
  KeywordSearchResponseSchema,
  ProductDetailsResponseSchema,
  SortOptionResponseSchema,
} from '../components'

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

export const amzHandler = new Hono()
  .get(
    '/amz/amazon-lookup-buy-recommendations',
    describeRoute({
      description: '',
      operationId: 'requestBuyRecommendation',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(BuyRecommendationResponseSchema)),
            },
          },
          description: 'successful operation',
        },
        '400': { description: 'Bad Request - Missing parameter' },
        '404': { description: 'Not Found - Product not Found' },
        '406': { description: 'Not Acceptable - Wrong parameter' },
      },
      summary: 'request buy recommendations to a given product',
      tags: ['amz'],
    }),
    validator('query', toStandardSchemaV1(Type.Object({ url: Type.String() }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/amz/amazon-lookup-product',
    describeRoute({
      description: '',
      operationId: 'requestProduct',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(ProductDetailsResponseSchema)),
            },
          },
          description: 'successful operation',
        },
        '400': { description: 'Bad Request - Missing parameter' },
        '404': { description: 'Not Found - Product not Found' },
        '406': { description: 'Not Acceptable - Wrong parameter' },
      },
      security: [],
      summary: 'lookup product information',
      tags: ['amz'],
    }),
    validator(
      'query',
      toStandardSchemaV1(Type.Object({ url: Type.String(), size: Type.Optional(Type.String()) })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/amz/amazon-search-by-keyword',
    describeRoute({
      description: '',
      operationId: 'keywordSearch',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(KeywordSearchResponseSchema)),
            },
          },
          description: 'successful operation',
        },
        '400': { description: 'Bad Request - Missing parameter' },
        '404': { description: 'Not Found - Product not Found' },
      },
      security: [],
      summary: 'fetch results auf a keyword search on Amazon',
      tags: ['amz'],
    }),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          keyword: Type.String(),
          domainCode: Type.String(),
          sortBy: Type.Optional(Type.String({ default: 'relevanceblender' })),
          numberOfProducts: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '20' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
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
    '/amz/sort-options',
    describeRoute({
      description: '',
      operationId: 'sortOptions',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(SortOptionResponseSchema)) },
          },
          description: 'successful operation',
        },
      },
      summary: 'request available sort options to use in keyword search',
      tags: ['amz'],
    }),
    (c) => { throw new Error('Not implemented') },
  )
