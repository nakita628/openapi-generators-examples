import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'
import { ErrorSchema, FoodBaseResponseSchema, FoodFullResponseSchema } from '../components'

export const foodHandler = new Hono()
  .get(
    '/food',
    describeRoute({
      tags: ['Food'],
      description: 'Retrival of a single food',
      responses: {
        '200': {
          description: 'OK',
          content: { 'application/json': { schema: resolver(FoodFullResponseSchema) } },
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
    '/food/search',
    describeRoute({
      tags: ['Food'],
      description: 'Pagination over foods',
      responses: {
        '200': {
          description: 'OK',
          content: { 'application/json': { schema: resolver(FoodBaseResponseSchema) } },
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
    '/food/search',
    describeRoute({
      tags: ['Food'],
      description: 'Searching foods',
      responses: {
        '200': {
          description: 'OK',
          content: { 'application/json': { schema: resolver(FoodBaseResponseSchema) } },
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
        name: z.string().meta({ description: 'Food name' }).exactOptional(),
        earthlyOrigin: z
          .stringbool()
          .meta({ description: 'Whether it should be of earthly origin' })
          .exactOptional(),
        dessert: z
          .stringbool()
          .meta({ description: 'Whether it should be a dessert' })
          .exactOptional(),
        fruit: z.stringbool().meta({ description: 'Whether it should be a fruit' }).exactOptional(),
        herbOrSpice: z
          .stringbool()
          .meta({ description: 'Whether it should be an herb or a spice' })
          .exactOptional(),
        sauce: z.stringbool().meta({ description: 'Whether it should be a sauce' }).exactOptional(),
        soup: z.stringbool().meta({ description: 'Whether it should be a soup' }).exactOptional(),
        beverage: z
          .stringbool()
          .meta({ description: 'Whether it should be a beverage' })
          .exactOptional(),
        alcoholicBeverage: z
          .stringbool()
          .meta({ description: 'Whether it should be an alcoholic beverage' })
          .exactOptional(),
        juice: z.stringbool().meta({ description: 'Whether it should be a juice' }).exactOptional(),
        tea: z.stringbool().meta({ description: 'Whether it should be a tea' }).exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
