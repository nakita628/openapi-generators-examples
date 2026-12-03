import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'

export const markdownHandler = new Hono()
  .post(
    '/markdown',
    sValidator(
      'form',
      type({
        'text_emoticons?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        text_raw: 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/markdown/emoticons', (c) => { throw new Error('Not implemented') })
