import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'

export const sentencesHandler = new Hono()
  .get(
    '/sentences',
    sValidator(
      'query',
      v.object({
        limit: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', maximum: 100 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.maxValue(100),
            ),
            '1',
          ),
          v.metadata({ default: 1 }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/sentences/:id', sValidator('param', v.object({ id: v.string() })), (c) => { throw new Error('Not implemented') })
