import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'

export const queuesHandler = new Hono()
  .get('/queues', (c) => { throw new Error('Not implemented') })
  .post('/queues', (c) => { throw new Error('Not implemented') })
  .delete(
    '/queues/:queueName',
    sValidator('param', v.object({ queueName: v.string() })),
    sValidator(
      'query',
      v.object({
        confirm: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/queues/:queueName/config',
    sValidator('param', v.object({ queueName: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/queues/:queueName/config',
    sValidator('param', v.object({ queueName: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/queues/:queueName/data/:queueMessageId',
    sValidator('param', v.object({ queueName: v.string(), queueMessageId: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/queues/:queueName/messages',
    sValidator('param', v.object({ queueName: v.string() })),
    sValidator('query', v.object({ count: v.optional(v.string(), '1') })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/queues/:queueName/messages',
    sValidator('param', v.object({ queueName: v.string() })),
    sValidator(
      'query',
      v.object({
        regions: v.optional(v.string()),
        delay: v.optional(v.string()),
        expiration: v.optional(v.string()),
        contentType: v.string(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/queues/:queueName/messages/:queueMessageId',
    sValidator('param', v.object({ queueName: v.string(), queueMessageId: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
