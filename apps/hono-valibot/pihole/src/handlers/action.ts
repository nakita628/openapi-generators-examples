import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'

export const actionHandler = new Hono()
  .post(
    '/action/gravity',
    sValidator(
      'query',
      v.object({
        color: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
            'false',
          ),
          v.metadata({ examples: [true] }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/action/restartdns', (c) => { throw new Error('Not implemented') })
  .post('/action/flush/logs', (c) => { throw new Error('Not implemented') })
  .post('/action/flush/arp', (c) => { throw new Error('Not implemented') })
  .post('/action/flush/network', (c) => { throw new Error('Not implemented') })
