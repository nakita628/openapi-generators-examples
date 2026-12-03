import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'

export const recordsHandler = new Hono()
  .get(
    '/records/:record_id.:format',
    sValidator(
      'param',
      v.object({
        record_id: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        format: v.picklist(['json', 'xml']),
      }),
    ),
    sValidator('query', v.partial(v.object({ fields: v.string() }))),
    sValidator('header', v.partial(v.object({ 'authentication-token': v.string() }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/records/:record_id/more_like_this.:format',
    sValidator(
      'param',
      v.object({
        record_id: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        format: v.picklist(['json', 'xml']),
      }),
    ),
    sValidator(
      'query',
      v.partial(v.object({ fields: v.string(), mlt_fields: v.string(), filtering: v.string() })),
    ),
    sValidator('header', v.partial(v.object({ 'authentication-token': v.string() }))),
    (c) => { throw new Error('Not implemented') },
  )
