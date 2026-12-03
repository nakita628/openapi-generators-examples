import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'

export const markdownHandler = new Hono()
  .post(
    '/markdown',
    sValidator(
      'form',
      z.object({
        text_emoticons: z.stringbool().default(false).exactOptional(),
        text_raw: z.string(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/markdown/emoticons', (c) => { throw new Error('Not implemented') })
