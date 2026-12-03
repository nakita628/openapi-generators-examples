import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'

export const characterHandler = new Hono()
  .get(
    '/character',
    sValidator('query', z.object({ uid: z.string(), apiKey: z.string().exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/character/search',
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
    '/character/search',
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
        name: z.string().meta({ description: 'Character name' }).exactOptional(),
        gender: z.string().meta({ description: 'Character gender' }).exactOptional(),
        deceased: z
          .stringbool()
          .meta({ description: 'Whether it should be a deceased character' })
          .exactOptional(),
        hologram: z
          .stringbool()
          .meta({ description: 'Whether it should be a hologram' })
          .exactOptional(),
        fictionalCharacter: z
          .stringbool()
          .meta({
            description: 'Whether it should be a fictional character (from universe point of view)',
          })
          .exactOptional(),
        mirror: z
          .stringbool()
          .meta({ description: 'Whether it should be a mirror universe character' })
          .exactOptional(),
        alternateReality: z
          .stringbool()
          .meta({ description: 'Whether it should be a alternate reality character' })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
