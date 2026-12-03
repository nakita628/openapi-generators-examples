import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'
import { AgeUsdExchangeInfoSchema, ErgoPayResponseSchema, TokenPriceSchema } from '../components'

export const sigrsvHandler = new Hono()
  .get(
    '/sigrsv/exchange/',
    describeRoute({
      operationId: 'doSigmaRsvExchange',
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
      summary: 'Builds ErgoPayRequest for SigRSV exchange',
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
    '/sigrsv/exchange/:amount/info',
    describeRoute({
      operationId: 'calcSigmaRsvExchange',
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
      summary: 'Calculates SigRSV exchange',
      tags: ['ageUsd'],
    }),
    validator('param', z.object({ amount: z.coerce.bigint().pipe(z.int64()) })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/sigrsv/price',
    describeRoute({
      operationId: 'getSigmaRsvPrice',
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
      summary: 'Lists price and available volume for SigmaRSV',
      tags: ['ageUsd'],
    }),
    (c) => { throw new Error('Not implemented') },
  )
