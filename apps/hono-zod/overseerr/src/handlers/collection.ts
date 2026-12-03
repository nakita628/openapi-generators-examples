import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'

export const collectionHandler = new Hono().get(
  '/collection/:collectionId',
  sValidator(
    'param',
    z.object({
      collectionId: z
        .preprocess(
          (val) =>
            typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
              ? Number(val)
              : val,
          z.number(),
        )
        .meta({ examples: [537982] }),
    }),
  ),
  sValidator(
    'query',
    z.object({
      language: z
        .string()
        .meta({ examples: ['en'] })
        .exactOptional(),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
