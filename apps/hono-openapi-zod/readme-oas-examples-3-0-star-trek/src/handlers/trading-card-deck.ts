import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'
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
    validator('query', z.object({ uid: z.string(), apiKey: z.string().exactOptional() })),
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
      z.object({
        pageNumber: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .exactOptional(),
        pageSize: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .exactOptional(),
        apiKey: z.string().exactOptional(),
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
      z.object({
        pageNumber: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .exactOptional(),
        pageSize: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .exactOptional(),
        sort: z.string().exactOptional(),
        apiKey: z.string().exactOptional(),
      }),
    ),
    validator(
      'form',
      z.object({
        name: z.string().meta({ description: 'Trading card deck name' }).exactOptional(),
        tradingCardSetUid: z
          .string()
          .meta({ description: 'UID of trading card set' })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
