import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'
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
    validator('query', z.object({ uid: z.string(), apiKey: z.string().exactOptional() })),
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
        name: z.string().meta({ description: 'Trading card name' }).exactOptional(),
        tradingCardDeckUid: z
          .string()
          .meta({ description: 'UID of trading card deck' })
          .exactOptional(),
        tradingCardSetUid: z
          .string()
          .meta({ description: 'UID of trading card set' })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
