import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { type } from 'arktype'
import {
  ErrorSchema,
  TradingCardDeckBaseResponseSchema,
  TradingCardDeckFullResponseSchema,
} from '../components'

export const tradingCardDeckHandler = new Hono()
  .get(
    '/tradingCardDeck',
    describeRoute({
      tags: ['TradingCardDeck'],
      description: 'Retrival of a single trading card deck',
      responses: {
        '200': {
          description: 'OK',
          content: { 'application/json': { schema: resolver(TradingCardDeckFullResponseSchema) } },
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
    '/tradingCardDeck/search',
    describeRoute({
      tags: ['TradingCardDeck'],
      description: 'Pagination over trading card decks',
      responses: {
        '200': {
          description: 'OK',
          content: { 'application/json': { schema: resolver(TradingCardDeckBaseResponseSchema) } },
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
    '/tradingCardDeck/search',
    describeRoute({
      tags: ['TradingCardDeck'],
      description: 'Searching trading card decks',
      responses: {
        '200': {
          description: 'OK',
          content: { 'application/json': { schema: resolver(TradingCardDeckBaseResponseSchema) } },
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
        'name?': type('string').describe('Trading card deck name'),
        'tradingCardSetUid?': type('string').describe('UID of trading card set'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
