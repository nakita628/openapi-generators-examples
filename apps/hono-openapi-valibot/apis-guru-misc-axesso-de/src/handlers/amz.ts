import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'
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
          content: { 'application/json': { schema: resolver(BuyRecommendationResponseSchema) } },
          description: 'successful operation',
        },
        '400': { description: 'Bad Request - Missing parameter' },
        '404': { description: 'Not Found - Product not Found' },
        '406': { description: 'Not Acceptable - Wrong parameter' },
      },
      summary: 'request buy recommendations to a given product',
      tags: ['amz'],
    }),
    validator('query', v.object({ url: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/amz/amazon-lookup-product',
    describeRoute({
      description: '',
      operationId: 'requestProduct',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(ProductDetailsResponseSchema) } },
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
    validator('query', v.object({ url: v.string(), size: v.optional(v.string()) })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/amz/amazon-search-by-keyword',
    describeRoute({
      description: '',
      operationId: 'keywordSearch',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(KeywordSearchResponseSchema) } },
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
      v.object({
        keyword: v.string(),
        domainCode: v.string(),
        sortBy: v.optional(v.string(), 'relevanceblender'),
        numberOfProducts: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer' }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
            ),
            '20',
          ),
          v.metadata({ default: 20 }),
        ),
      }),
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
          content: { 'application/json': { schema: resolver(SortOptionResponseSchema) } },
          description: 'successful operation',
        },
      },
      summary: 'request available sort options to use in keyword search',
      tags: ['amz'],
    }),
    (c) => { throw new Error('Not implemented') },
  )
