import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'

export const markdownHandler = new Hono()
  .post(
    '/markdown',
    sValidator(
      'form',
      v.object({
        text_emoticons: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
        text_raw: v.string(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/markdown/emoticons', (c) => { throw new Error('Not implemented') })
