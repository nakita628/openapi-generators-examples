import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'

export const queuesHandler = new Hono()
  .get('/queues', (c) => { throw new Error('Not implemented') })
  .post('/queues', (c) => { throw new Error('Not implemented') })
  .delete(
    '/queues/:queueName',
    sValidator('param', type({ queueName: 'string' })),
    sValidator(
      'query',
      type({
        'confirm?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/queues/:queueName/config', sValidator('param', type({ queueName: 'string' })), (c) => { throw new Error('Not implemented') })
  .put('/queues/:queueName/config', sValidator('param', type({ queueName: 'string' })), (c) => { throw new Error('Not implemented') })
  .get(
    '/queues/:queueName/data/:queueMessageId',
    sValidator('param', type({ queueName: 'string', queueMessageId: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/queues/:queueName/messages',
    sValidator('param', type({ queueName: 'string' })),
    sValidator('query', type({ 'count?': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/queues/:queueName/messages',
    sValidator('param', type({ queueName: 'string' })),
    sValidator(
      'query',
      type({
        'regions?': 'string',
        'delay?': 'string',
        'expiration?': 'string',
        contentType: 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/queues/:queueName/messages/:queueMessageId',
    sValidator('param', type({ queueName: 'string', queueMessageId: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
