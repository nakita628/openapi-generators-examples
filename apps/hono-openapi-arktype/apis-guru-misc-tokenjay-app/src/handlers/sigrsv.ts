import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { type } from 'arktype'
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
        '400': {
          content: { '*/*': { schema: resolver(type('string')) } },
          description: 'Bad Request',
        },
        '401': {
          content: { '*/*': { schema: resolver(type('string')) } },
          description: 'Unauthorized',
        },
        '404': {
          content: { '*/*': { schema: resolver(type('string')) } },
          description: 'Not Found',
        },
        '409': {
          content: { '*/*': { schema: resolver(type('string')) } },
          description: 'Conflict',
        },
      },
      summary: 'Builds ErgoPayRequest for SigRSV exchange',
      tags: ['ageUsd'],
    }),
    validator(
      'query',
      type({
        amount: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        address: 'string',
        'checkRate?': type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        'executionFee?': type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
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
        '400': {
          content: { '*/*': { schema: resolver(type('string')) } },
          description: 'Bad Request',
        },
        '401': {
          content: { '*/*': { schema: resolver(type('string')) } },
          description: 'Unauthorized',
        },
        '404': {
          content: { '*/*': { schema: resolver(type('string')) } },
          description: 'Not Found',
        },
        '409': {
          content: { '*/*': { schema: resolver(type('string')) } },
          description: 'Conflict',
        },
      },
      summary: 'Calculates SigRSV exchange',
      tags: ['ageUsd'],
    }),
    validator(
      'param',
      type({
        amount: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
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
        '400': {
          content: { '*/*': { schema: resolver(type('string')) } },
          description: 'Bad Request',
        },
        '401': {
          content: { '*/*': { schema: resolver(type('string')) } },
          description: 'Unauthorized',
        },
        '404': {
          content: { '*/*': { schema: resolver(type('string')) } },
          description: 'Not Found',
        },
        '409': {
          content: { '*/*': { schema: resolver(type('string')) } },
          description: 'Conflict',
        },
      },
      summary: 'Lists price and available volume for SigmaRSV',
      tags: ['ageUsd'],
    }),
    (c) => { throw new Error('Not implemented') },
  )
