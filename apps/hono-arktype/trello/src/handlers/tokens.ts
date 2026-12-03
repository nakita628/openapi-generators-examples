import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'
import { TrelloIDSchema, MemberFieldsSchema, TokenFieldsSchema } from '../components'

export const tokensHandler = new Hono()
  .get(
    '/tokens/:token',
    sValidator('param', type({ token: 'string' })),
    sValidator(
      'query',
      type({
        'fields?': TokenFieldsSchema,
        'webhooks?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/tokens/:token/member',
    sValidator('param', type({ token: 'string' })),
    sValidator('query', type({ 'fields?': MemberFieldsSchema })),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/tokens/:token/webhooks', sValidator('param', type({ token: 'string' })), (c) => { throw new Error('Not implemented') })
  .post(
    '/tokens/:token/webhooks',
    sValidator('param', type({ token: 'string' })),
    sValidator(
      'query',
      type({ 'description?': 'string', callbackURL: 'string.url', idModel: TrelloIDSchema }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/tokens/:token/webhooks/:idWebhook',
    sValidator('param', type({ token: 'string', idWebhook: TrelloIDSchema })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/tokens/:token/webhooks/:idWebhook',
    sValidator('param', type({ token: 'string', idWebhook: TrelloIDSchema })),
    sValidator(
      'query',
      type({ 'description?': 'string', 'callbackURL?': 'string.url', 'idModel?': TrelloIDSchema }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/tokens/:token/webhooks/:idWebhook',
    sValidator('param', type({ token: 'string', idWebhook: TrelloIDSchema })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete('/tokens/:token/', sValidator('param', type({ token: 'string' })), (c) => { throw new Error('Not implemented') })
