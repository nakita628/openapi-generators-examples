import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'
import { ElementBaseResponseSchema, ElementFullResponseSchema, ErrorSchema } from '../components'

export const elementHandler = new Hono()
  .get(
    '/element',
    describeRoute({
      tags: ['Element'],
      description: 'Retrival of a single element',
      responses: {
        '200': {
          description: 'OK',
          content: { 'application/json': { schema: resolver(ElementFullResponseSchema) } },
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
    '/element/search',
    describeRoute({
      tags: ['Element'],
      description: 'Pagination over elements',
      responses: {
        '200': {
          description: 'OK',
          content: { 'application/json': { schema: resolver(ElementBaseResponseSchema) } },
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
    '/element/search',
    describeRoute({
      tags: ['Element'],
      description: 'Searching elements',
      responses: {
        '200': {
          description: 'OK',
          content: { 'application/json': { schema: resolver(ElementBaseResponseSchema) } },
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
        name: z.string().meta({ description: 'Element name' }).exactOptional(),
        symbol: z.string().meta({ description: 'Element symbol' }).exactOptional(),
        transuranium: z
          .stringbool()
          .meta({ description: 'Whether it should be a transuranium' })
          .exactOptional(),
        gammaSeries: z
          .stringbool()
          .meta({ description: 'Whether it should belong to Gamma series' })
          .exactOptional(),
        hypersonicSeries: z
          .stringbool()
          .meta({ description: 'Whether it should belong to Hypersonic series' })
          .exactOptional(),
        megaSeries: z
          .stringbool()
          .meta({ description: 'Whether it should belong to Mega series' })
          .exactOptional(),
        omegaSeries: z
          .stringbool()
          .meta({ description: 'Whether it should belong to Omega series' })
          .exactOptional(),
        transonicSeries: z
          .stringbool()
          .meta({ description: 'Whether it should belong to Transonic series' })
          .exactOptional(),
        worldSeries: z
          .stringbool()
          .meta({ description: 'Whether it should belong to World series' })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
