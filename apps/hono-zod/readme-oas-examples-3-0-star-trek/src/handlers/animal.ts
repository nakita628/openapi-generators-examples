import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'

export const animalHandler = new Hono()
  .get(
    '/animal',
    sValidator('query', z.object({ uid: z.string(), apiKey: z.string().exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/animal/search',
    sValidator(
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
    sValidator(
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
    sValidator(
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
