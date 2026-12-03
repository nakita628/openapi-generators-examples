import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'

export const mobilesdkHandler = new Hono().get(
  '/mobilesdk/stage/track/get_track/v1',
  sValidator(
    'query',
    z.object({
      trackToken: z
        .string()
        .meta({ examples: [''] })
        .exactOptional(),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
