import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type, Codec } from 'typebox'

export const queuesHandler = new Hono()
  .get('/queues', (c) => { throw new Error('Not implemented') })
  .post('/queues', (c) => { throw new Error('Not implemented') })
  .delete(
    '/queues/:queueName',
    tbValidator('param', Type.Object({ queueName: Type.String() })),
    tbValidator(
      'query',
      Type.Object({
        confirm: Type.Optional(
          Codec(
            Type.String({
              pattern:
                '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
              default: 'false',
            }),
          )
            .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
            .Encode((value) => (value ? 'true' : 'false')),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/queues/:queueName/config',
    tbValidator('param', Type.Object({ queueName: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/queues/:queueName/config',
    tbValidator('param', Type.Object({ queueName: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/queues/:queueName/data/:queueMessageId',
    tbValidator('param', Type.Object({ queueName: Type.String(), queueMessageId: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/queues/:queueName/messages',
    tbValidator('param', Type.Object({ queueName: Type.String() })),
    tbValidator('query', Type.Object({ count: Type.Optional(Type.String({ default: '1' })) })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/queues/:queueName/messages',
    tbValidator('param', Type.Object({ queueName: Type.String() })),
    tbValidator(
      'query',
      Type.Object({
        regions: Type.Optional(Type.String()),
        delay: Type.Optional(Type.String()),
        expiration: Type.Optional(Type.String()),
        contentType: Type.String(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/queues/:queueName/messages/:queueMessageId',
    tbValidator('param', Type.Object({ queueName: Type.String(), queueMessageId: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
