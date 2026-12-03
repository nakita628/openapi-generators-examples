import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'

export const queuesHandler = new Hono()
  .get('/queues', (c) => { throw new Error('Not implemented') })
  .post('/queues', (c) => { throw new Error('Not implemented') })
  .delete(
    '/queues/:queueName',
    sValidator('param', z.object({ queueName: z.string() })),
    sValidator('query', z.object({ confirm: z.stringbool().default(false).exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/queues/:queueName/config',
    sValidator('param', z.object({ queueName: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/queues/:queueName/config',
    sValidator('param', z.object({ queueName: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/queues/:queueName/data/:queueMessageId',
    sValidator('param', z.object({ queueName: z.string(), queueMessageId: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/queues/:queueName/messages',
    sValidator('param', z.object({ queueName: z.string() })),
    sValidator('query', z.object({ count: z.string().default('1').exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/queues/:queueName/messages',
    sValidator('param', z.object({ queueName: z.string() })),
    sValidator(
      'query',
      z.object({
        regions: z.string().exactOptional(),
        delay: z.string().exactOptional(),
        expiration: z.string().exactOptional(),
        contentType: z.string(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/queues/:queueName/messages/:queueMessageId',
    sValidator('param', z.object({ queueName: z.string(), queueMessageId: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
