import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'

export const accountCopyIndexHandler = new Hono().get(
  '/accountCopyIndex',
  sValidator(
    'query',
    v.object({
      sourceIndexName: v.string(),
      destinationAppID: v.string(),
      destinationApiKey: v.string(),
      destinationIndexName: v.string(),
      batchSize: v.pipe(
        v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
          '1000',
        ),
        v.metadata({ default: 1000 }),
      ),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
