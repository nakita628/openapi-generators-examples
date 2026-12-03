import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'

export const institutionHandler = new Hono().post(
  '/institution/hrfeed/upload',
  sValidator(
    'form',
    z.object({
      hrfeed: z
        .file()
        .meta({ description: 'You can find an example in the Hr Feed section' })
        .exactOptional(),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
