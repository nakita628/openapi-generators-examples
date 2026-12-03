import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'

export const markStreamAsReadHandler = new Hono().post(
  '/mark_stream_as_read',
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
        v.description('The ID of the channel to access.\n'),
        v.metadata({ examples: [43] }),
      ),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
