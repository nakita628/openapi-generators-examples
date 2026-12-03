import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Effect, Schema, SchemaTransformation } from 'effect'
import {
  BuyRecommendationResponseSchema,
  KeywordSearchResponseSchema,
  ProductDetailsResponseSchema,
  SortOptionResponseSchema,
} from '../components'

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
              schema: resolver(Schema.toStandardSchemaV1(BuyRecommendationResponseSchema)),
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
    validator('query', Schema.toStandardSchemaV1(Schema.Struct({ url: Schema.String }))),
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
              schema: resolver(Schema.toStandardSchemaV1(ProductDetailsResponseSchema)),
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
      Schema.toStandardSchemaV1(
        Schema.Struct({ url: Schema.String, size: Schema.optionalKey(Schema.String) }),
      ),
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
              schema: resolver(Schema.toStandardSchemaV1(KeywordSearchResponseSchema)),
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
      Schema.toStandardSchemaV1(
        Schema.Struct({
          keyword: Schema.String,
          domainCode: Schema.String,
          sortBy: Schema.String.pipe(
            Schema.withDecodingDefaultType(Effect.succeed('relevanceblender')),
          ),
          numberOfProducts: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt())
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(20))),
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
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(SortOptionResponseSchema)),
            },
          },
          description: 'successful operation',
        },
      },
      summary: 'request available sort options to use in keyword search',
      tags: ['amz'],
    }),
    (c) => { throw new Error('Not implemented') },
  )
