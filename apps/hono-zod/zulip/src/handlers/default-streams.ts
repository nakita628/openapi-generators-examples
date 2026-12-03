import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'

export const defaultStreamsHandler = new Hono()
  .post(
    '/default_streams',
    sValidator(
      'form',
      z.object({
        stream_id: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .meta({ description: 'The ID of the target channel.\n', examples: [10] }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/default_streams',
    sValidator(
      'form',
      z.object({
        stream_id: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .meta({ description: 'The ID of the target channel.\n', examples: [10] }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
