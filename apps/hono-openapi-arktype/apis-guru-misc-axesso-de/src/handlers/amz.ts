import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { type } from 'arktype'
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
    validator('query', type({ url: 'string' })),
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
    validator('query', type({ url: 'string', 'size?': 'string' })),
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
      type({
        keyword: 'string',
        domainCode: 'string',
        'sortBy?': 'string',
        'numberOfProducts?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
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
