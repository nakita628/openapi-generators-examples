import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'

export const suggestHandler = new Hono().get(
  '/suggest/v1/:type',
  sValidator(
    'param',
    v.object({ type: v.picklist(['entity', 'category', 'publisher', 'dataset', 'question']) }),
  ),
  sValidator(
    'query',
    v.object({
      query: v.string(),
      limit: v.pipe(
        v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
            v.metadata({ type: 'number' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.finite(),
          ),
          '5',
        ),
        v.metadata({ default: 5 }),
      ),
      variable_id: v.optional(v.string()),
      app_token: v.optional(v.string()),
    }),
  ),
  sValidator('header', v.partial(v.object({ 'x-app-token': v.string() }))),
  (c) => { throw new Error('Not implemented') },
)
