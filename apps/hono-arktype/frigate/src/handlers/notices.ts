import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'

export const noticesHandler = new Hono()
  .get(
    '/notices',
    sValidator(
      'query',
      type({
        'include_hidden?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/notices/stats', (c) => { throw new Error('Not implemented') })
  .get('/notices/muted_checks', (c) => { throw new Error('Not implemented') })
  .delete('/notices/hidden', (c) => { throw new Error('Not implemented') })
  .post(
    '/notices/:notice_id/acknowledge',
    sValidator('param', type({ notice_id: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/notices/:notice_id/mute', sValidator('param', type({ notice_id: 'string' })), (c) => { throw new Error('Not implemented') })
  .delete(
    '/notices/:notice_id/hidden',
    sValidator('param', type({ notice_id: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
