import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'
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
    validator('query', z.object({ url: z.string() })),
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
    validator('query', z.object({ url: z.string(), size: z.string().exactOptional() })),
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
      z.object({
        keyword: z.string(),
        domainCode: z.string(),
        sortBy: z.string().default('relevanceblender').exactOptional(),
        numberOfProducts: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .default(20)
          .exactOptional(),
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
