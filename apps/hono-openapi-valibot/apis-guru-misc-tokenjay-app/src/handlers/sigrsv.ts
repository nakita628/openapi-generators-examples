import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'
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
        '400': { content: { '*/*': { schema: resolver(v.string()) } }, description: 'Bad Request' },
        '401': {
          content: { '*/*': { schema: resolver(v.string()) } },
          description: 'Unauthorized',
        },
        '404': { content: { '*/*': { schema: resolver(v.string()) } }, description: 'Not Found' },
        '409': { content: { '*/*': { schema: resolver(v.string()) } }, description: 'Conflict' },
      },
      summary: 'Builds ErgoPayRequest for SigRSV exchange',
      tags: ['ageUsd'],
    }),
    validator(
      'query',
      v.object({
        amount: v.pipe(
          v.string(),
          v.regex(/^-?\d+$/),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
        address: v.string(),
        checkRate: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?\d+$/),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
          ),
          '0',
        ),
        executionFee: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?\d+$/),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
          ),
          '0',
        ),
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
        '400': { content: { '*/*': { schema: resolver(v.string()) } }, description: 'Bad Request' },
        '401': {
          content: { '*/*': { schema: resolver(v.string()) } },
          description: 'Unauthorized',
        },
        '404': { content: { '*/*': { schema: resolver(v.string()) } }, description: 'Not Found' },
        '409': { content: { '*/*': { schema: resolver(v.string()) } }, description: 'Conflict' },
      },
      summary: 'Calculates SigRSV exchange',
      tags: ['ageUsd'],
    }),
    validator(
      'param',
      v.object({
        amount: v.pipe(
          v.string(),
          v.regex(/^-?\d+$/),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/sigrsv/price',
    describeRoute({
      operationId: 'getSigmaRsvPrice',
      responses: {
        '200': { content: { '*/*': { schema: resolver(TokenPriceSchema) } }, description: 'OK' },
        '400': { content: { '*/*': { schema: resolver(v.string()) } }, description: 'Bad Request' },
        '401': {
          content: { '*/*': { schema: resolver(v.string()) } },
          description: 'Unauthorized',
        },
        '404': { content: { '*/*': { schema: resolver(v.string()) } }, description: 'Not Found' },
        '409': { content: { '*/*': { schema: resolver(v.string()) } }, description: 'Conflict' },
      },
      summary: 'Lists price and available volume for SigmaRSV',
      tags: ['ageUsd'],
    }),
    (c) => { throw new Error('Not implemented') },
  )
