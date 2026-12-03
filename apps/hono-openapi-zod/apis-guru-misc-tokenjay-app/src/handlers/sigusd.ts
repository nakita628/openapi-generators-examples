import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'
import { AgeUsdExchangeInfoSchema, ErgoPayResponseSchema, TokenPriceSchema } from '../components'

export const sigusdHandler = new Hono()
  .get(
    '/sigusd/exchange/',
    describeRoute({
      operationId: 'doSigmaUsdExchange',
      responses: {
        '200': {
          content: { '*/*': { schema: resolver(ErgoPayResponseSchema) } },
          description: 'OK',
        },
        '400': { content: { '*/*': { schema: resolver(z.string()) } }, description: 'Bad Request' },
        '401': {
          content: { '*/*': { schema: resolver(z.string()) } },
          description: 'Unauthorized',
        },
        '404': { content: { '*/*': { schema: resolver(z.string()) } }, description: 'Not Found' },
        '409': { content: { '*/*': { schema: resolver(z.string()) } }, description: 'Conflict' },
      },
      summary: 'Builds ErgoPayRequest for SigUSD exchange',
      tags: ['ageUsd'],
    }),
    validator(
      'query',
      z.object({
        amount: z.coerce.bigint().pipe(z.int64()),
        address: z.string(),
        checkRate: z.coerce.bigint().pipe(z.int64()).default(0n).exactOptional(),
        executionFee: z.coerce.bigint().pipe(z.int64()).default(0n).exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/sigusd/exchange/:amount/info',
    describeRoute({
      operationId: 'calcSigmaUsdExchange',
      responses: {
        '200': {
          content: { '*/*': { schema: resolver(AgeUsdExchangeInfoSchema) } },
          description: 'OK',
        },
        '400': { content: { '*/*': { schema: resolver(z.string()) } }, description: 'Bad Request' },
        '401': {
          content: { '*/*': { schema: resolver(z.string()) } },
          description: 'Unauthorized',
        },
        '404': { content: { '*/*': { schema: resolver(z.string()) } }, description: 'Not Found' },
        '409': { content: { '*/*': { schema: resolver(z.string()) } }, description: 'Conflict' },
      },
      summary: 'Calculates SigUSD exchange',
      tags: ['ageUsd'],
    }),
    validator('param', z.object({ amount: z.coerce.bigint().pipe(z.int64()) })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/sigusd/price',
    describeRoute({
      operationId: 'getSigmaUsdPrice',
      responses: {
        '200': { content: { '*/*': { schema: resolver(TokenPriceSchema) } }, description: 'OK' },
        '400': { content: { '*/*': { schema: resolver(z.string()) } }, description: 'Bad Request' },
        '401': {
          content: { '*/*': { schema: resolver(z.string()) } },
          description: 'Unauthorized',
        },
        '404': { content: { '*/*': { schema: resolver(z.string()) } }, description: 'Not Found' },
        '409': { content: { '*/*': { schema: resolver(z.string()) } }, description: 'Conflict' },
      },
      summary: 'Lists price and available volume for SigmaUSD',
      tags: ['ageUsd'],
    }),
    (c) => { throw new Error('Not implemented') },
  )
