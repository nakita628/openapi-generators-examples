import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'

export const redirectToHandler = new Hono()
  .get(
    '/redirect-to',
    sValidator(
      'query',
      v.object({
        url: v.string(),
        status_code: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/redirect-to',
    sValidator(
      'form',
      v.object({
        status_code: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        ),
        url: v.string(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/redirect-to',
    sValidator(
      'form',
      v.object({
        status_code: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        ),
        url: v.string(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete('/redirect-to', (c) => { throw new Error('Not implemented') })
  .patch('/redirect-to', (c) => { throw new Error('Not implemented') })
  .on('TRACE', '/redirect-to', (c) => { throw new Error('Not implemented') })
