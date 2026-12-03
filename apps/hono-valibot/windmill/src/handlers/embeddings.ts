import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'

export const embeddingsHandler = new Hono().get(
  '/embeddings/query_hub_scripts',
  sValidator(
    'query',
    v.object({
      text: v.string(),
      kind: v.optional(v.string()),
      limit: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
          v.metadata({ type: 'number' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.finite(),
        ),
      ),
      app: v.optional(v.string()),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
