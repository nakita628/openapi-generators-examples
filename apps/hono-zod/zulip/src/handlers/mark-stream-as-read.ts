import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'

export const markStreamAsReadHandler = new Hono().post(
  '/mark_stream_as_read',
  sValidator(
    'form',
    z.object({
      stream_id: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .meta({ description: 'The ID of the channel to access.\n', examples: [43] }),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
