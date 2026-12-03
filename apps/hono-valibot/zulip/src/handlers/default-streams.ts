import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'

export const defaultStreamsHandler = new Hono()
  .post(
    '/default_streams',
    sValidator(
      'form',
      v.object({
        stream_id: v.pipe(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
          v.description('The ID of the target channel.\n'),
          v.metadata({ examples: [10] }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/default_streams',
    sValidator(
      'form',
      v.object({
        stream_id: v.pipe(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
          v.description('The ID of the target channel.\n'),
          v.metadata({ examples: [10] }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
