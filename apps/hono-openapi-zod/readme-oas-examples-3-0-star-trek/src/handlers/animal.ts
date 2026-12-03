import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'
import { AnimalBaseResponseSchema, AnimalFullResponseSchema, ErrorSchema } from '../components'

export const animalHandler = new Hono()
  .get(
    '/animal',
    describeRoute({
      tags: ['Animal'],
      description: 'Retrival of a single animal',
      responses: {
        '200': {
          description: 'OK',
          content: { 'application/json': { schema: resolver(AnimalFullResponseSchema) } },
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
    '/animal/search',
    describeRoute({
      tags: ['Animal'],
      description: 'Pagination over animals',
      responses: {
        '200': {
          description: 'OK',
          content: { 'application/json': { schema: resolver(AnimalBaseResponseSchema) } },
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
    '/animal/search',
    describeRoute({
      tags: ['Animal'],
      description: 'Searching animals',
      responses: {
        '200': {
          description: 'OK',
          content: { 'application/json': { schema: resolver(AnimalBaseResponseSchema) } },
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
        name: z.string().meta({ description: 'Animal name' }).exactOptional(),
        earthAnimal: z
          .stringbool()
          .meta({ description: 'Whether it should be an earth animal' })
          .exactOptional(),
        earthInsect: z
          .stringbool()
          .meta({ description: 'Whether it should be an earth insect' })
          .exactOptional(),
        avian: z
          .stringbool()
          .meta({ description: 'Whether it should be an avian' })
          .exactOptional(),
        canine: z
          .stringbool()
          .meta({ description: 'Whether it should be a canine' })
          .exactOptional(),
        feline: z
          .stringbool()
          .meta({ description: 'Whether it should be a feline' })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
