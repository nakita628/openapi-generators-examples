import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'

export const requestHandler = new Hono()
  .get('/request/:jobId', sValidator('param', v.object({ jobId: v.string() })), (c) => { throw new Error('Not implemented') })
  .post(
    '/request/:match_id',
    sValidator(
      'param',
      v.object({
        match_id: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
