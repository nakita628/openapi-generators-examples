import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'

export const entityHandler = new Hono()
  .get(
    '/entity/v1',
    sValidator(
      'query',
      v.partial(
        v.object({
          entity_id: v.string(),
          entity_name: v.string(),
          entity_type: v.string(),
          app_token: v.string(),
        }),
      ),
    ),
    sValidator('header', v.partial(v.object({ 'x-app-token': v.string() }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/entity/v1/:relation',
    sValidator('param', v.object({ relation: v.picklist(['parent', 'child', 'sibling', 'peer']) })),
    sValidator(
      'query',
      v.object({
        entity_id: v.string(),
        variable_id: v.optional(v.string()),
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
            '10',
          ),
          v.metadata({ default: 10 }),
        ),
        app_token: v.optional(v.string()),
      }),
    ),
    sValidator('header', v.partial(v.object({ 'x-app-token': v.string() }))),
    (c) => { throw new Error('Not implemented') },
  )
