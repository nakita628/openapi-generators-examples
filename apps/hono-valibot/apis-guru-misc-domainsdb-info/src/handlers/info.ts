import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'

export const infoHandler = new Hono()
  .get('/info/api', sValidator('query', v.partial(v.object({ api_key: v.string() }))), (c) => { throw new Error('Not implemented') })
  .get(
    '/info/stat/',
    sValidator(
      'query',
      v.object({
        page: v.optional(v.string()),
        limit: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer' }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
            ),
            '50',
          ),
          v.metadata({ default: 50 }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/info/stat/:zone',
    sValidator('param', v.object({ zone: v.string() })),
    sValidator(
      'query',
      v.object({
        page: v.optional(v.string()),
        limit: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer' }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
            ),
            '50',
          ),
          v.metadata({ default: 50 }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/info/tld/', (c) => { throw new Error('Not implemented') })
  .get(
    '/info/tld/:zone',
    sValidator('param', v.object({ zone: v.string() })),
    sValidator(
      'query',
      v.object({
        page: v.optional(v.string()),
        limit: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer' }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
            ),
            '50',
          ),
          v.metadata({ default: 50 }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
