import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { type } from 'arktype'
import {
  ErrorSchema,
  TradingCardBaseResponseSchema,
  TradingCardFullResponseSchema,
} from '../components'

export const tradingCardHandler = new Hono()
  .get(
    '/tradingCard',
    describeRoute({
      tags: ['TradingCard'],
      description: 'Retrival of a single trading card',
      responses: {
        '200': {
          description: 'OK',
          content: { 'application/json': { schema: resolver(TradingCardFullResponseSchema) } },
        },
        default: {
          description: 'Unexpected error',
          content: { 'application/json': { schema: resolver(ErrorSchema) } },
        },
      },
    }),
    validator('query', type({ uid: 'string', 'apiKey?': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/tradingCard/search',
    describeRoute({
      tags: ['TradingCard'],
      description: 'Pagination over trading cards',
      responses: {
        '200': {
          description: 'OK',
          content: { 'application/json': { schema: resolver(TradingCardBaseResponseSchema) } },
        },
        default: {
          description: 'Unexpected error',
          content: { 'application/json': { schema: resolver(ErrorSchema) } },
        },
      },
    }),
    validator(
      'query',
      type({
        'pageNumber?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
        'pageSize?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
        'apiKey?': 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/tradingCard/search',
    describeRoute({
      tags: ['TradingCard'],
      description: 'Searching trading cards',
      responses: {
        '200': {
          description: 'OK',
          content: { 'application/json': { schema: resolver(TradingCardBaseResponseSchema) } },
        },
      },
    }),
    validator(
      'query',
      type({
        'pageNumber?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
        'pageSize?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
        'sort?': 'string',
        'apiKey?': 'string',
      }),
    ),
    validator(
      'form',
      type({
        'name?': type('string').describe('Trading card name'),
        'tradingCardDeckUid?': type('string').describe('UID of trading card deck'),
        'tradingCardSetUid?': type('string').describe('UID of trading card set'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
