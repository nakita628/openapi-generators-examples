import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'
import {
  AppPatchSchema,
  AppPkcs12Schema,
  KeyPatchSchema,
  KeyPostSchema,
  NamespacePatchSchema,
  NamespacePostSchema,
  QueueSchema,
  RulePatchSchema,
  RulePostSchema,
} from '../components'

export const appsHandler = new Hono()
  .get('/apps/:app_id/keys', sValidator('param', type({ app_id: 'string' })), (c) => { throw new Error('Not implemented') })
  .post(
    '/apps/:app_id/keys',
    sValidator('param', type({ app_id: 'string' })),
    sValidator('json', KeyPostSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/apps/:app_id/keys/:key_id',
    sValidator('param', type({ app_id: 'string', key_id: 'string' })),
    sValidator('json', KeyPatchSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/apps/:app_id/keys/:key_id/revoke',
    sValidator('param', type({ app_id: 'string', key_id: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/apps/:app_id/namespaces', sValidator('param', type({ app_id: 'string' })), (c) => { throw new Error('Not implemented') })
  .post(
    '/apps/:app_id/namespaces',
    sValidator('param', type({ app_id: 'string' })),
    sValidator('json', NamespacePostSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/apps/:app_id/namespaces/:namespace_id',
    sValidator('param', type({ app_id: 'string', namespace_id: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/apps/:app_id/namespaces/:namespace_id',
    sValidator('param', type({ app_id: 'string', namespace_id: 'string' })),
    sValidator('json', NamespacePatchSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/apps/:app_id/queues', sValidator('param', type({ app_id: 'string' })), (c) => { throw new Error('Not implemented') })
  .post(
    '/apps/:app_id/queues',
    sValidator('param', type({ app_id: 'string' })),
    sValidator('json', QueueSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/apps/:app_id/queues/:queue_id',
    sValidator('param', type({ app_id: 'string', queue_id: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/apps/:app_id/rules', sValidator('param', type({ app_id: 'string' })), (c) => { throw new Error('Not implemented') })
  .post(
    '/apps/:app_id/rules',
    sValidator('param', type({ app_id: 'string' })),
    sValidator('json', RulePostSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/apps/:app_id/rules/:rule_id',
    sValidator('param', type({ app_id: 'string', rule_id: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/apps/:app_id/rules/:rule_id',
    sValidator('param', type({ app_id: 'string', rule_id: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/apps/:app_id/rules/:rule_id',
    sValidator('param', type({ app_id: 'string', rule_id: 'string' })),
    sValidator('json', RulePatchSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete('/apps/:id', sValidator('param', type({ id: 'string' })), (c) => { throw new Error('Not implemented') })
  .patch(
    '/apps/:id',
    sValidator('param', type({ id: 'string' })),
    sValidator('json', AppPatchSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/apps/:id/pkcs12',
    sValidator('param', type({ id: 'string' })),
    sValidator('form', AppPkcs12Schema),
    (c) => { throw new Error('Not implemented') },
  )
