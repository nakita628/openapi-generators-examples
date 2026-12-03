import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'

export const actionHandler = new Hono()
  .post(
    '/action/gravity',
    sValidator(
      'query',
      type({
        'color?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/action/restartdns', (c) => { throw new Error('Not implemented') })
  .post('/action/flush/logs', (c) => { throw new Error('Not implemented') })
  .post('/action/flush/arp', (c) => { throw new Error('Not implemented') })
  .post('/action/flush/network', (c) => { throw new Error('Not implemented') })
