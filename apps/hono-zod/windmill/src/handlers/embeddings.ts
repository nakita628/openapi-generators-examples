import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'

export const embeddingsHandler = new Hono().get(
  '/embeddings/query_hub_scripts',
  sValidator(
    'query',
    z.object({
      text: z.string(),
      kind: z.string().exactOptional(),
      limit: z
        .preprocess(
          (val) =>
            typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
              ? Number(val)
              : val,
          z.number(),
        )
        .exactOptional(),
      app: z.string().exactOptional(),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
