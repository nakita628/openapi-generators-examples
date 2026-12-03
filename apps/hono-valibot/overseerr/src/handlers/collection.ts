import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'

export const collectionHandler = new Hono().get(
  '/collection/:collectionId',
  sValidator(
    'param',
    v.object({
      collectionId: v.pipe(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
          v.metadata({ type: 'number' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.finite(),
        ),
        v.metadata({ examples: [537982] }),
      ),
    }),
  ),
  sValidator(
    'query',
    v.partial(v.object({ language: v.pipe(v.string(), v.metadata({ examples: ['en'] })) })),
  ),
  (c) => { throw new Error('Not implemented') },
)
