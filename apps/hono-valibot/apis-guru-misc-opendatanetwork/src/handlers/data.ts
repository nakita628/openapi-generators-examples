import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'

export const dataHandler = new Hono()
  .get(
    '/data/v1/availability/',
    sValidator('query', v.object({ entity_id: v.string(), app_token: v.optional(v.string()) })),
    sValidator('header', v.partial(v.object({ 'x-app-token': v.string() }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/data/v1/constraint/:variable',
    sValidator('param', v.object({ variable: v.string() })),
    sValidator(
      'query',
      v.object({
        entity_id: v.string(),
        constraint: v.string(),
        app_token: v.optional(v.string()),
      }),
    ),
    sValidator('header', v.partial(v.object({ 'x-app-token': v.string() }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/data/v1/map/new',
    sValidator(
      'query',
      v.object({
        variable: v.string(),
        entity_id: v.string(),
        constraint: v.optional(v.string()),
        app_token: v.optional(v.string()),
      }),
    ),
    sValidator('header', v.partial(v.object({ 'x-app-token': v.string() }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/data/v1/values',
    sValidator(
      'query',
      v.object({
        variable: v.string(),
        entity_id: v.optional(v.string()),
        forecast: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
            v.metadata({ type: 'number' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.finite(),
          ),
        ),
        describe: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        format: v.optional(v.literal('google')),
        app_token: v.optional(v.string()),
      }),
    ),
    sValidator('header', v.partial(v.object({ 'x-app-token': v.string() }))),
    (c) => { throw new Error('Not implemented') },
  )
