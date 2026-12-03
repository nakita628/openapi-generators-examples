import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'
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
  .get('/apps/:app_id/keys', sValidator('param', v.object({ app_id: v.string() })), (c) => { throw new Error('Not implemented') })
  .post(
    '/apps/:app_id/keys',
    sValidator('param', v.object({ app_id: v.string() })),
    sValidator('json', KeyPostSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/apps/:app_id/keys/:key_id',
    sValidator('param', v.object({ app_id: v.string(), key_id: v.string() })),
    sValidator('json', KeyPatchSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/apps/:app_id/keys/:key_id/revoke',
    sValidator('param', v.object({ app_id: v.string(), key_id: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/apps/:app_id/namespaces', sValidator('param', v.object({ app_id: v.string() })), (c) => { throw new Error('Not implemented') })
  .post(
    '/apps/:app_id/namespaces',
    sValidator('param', v.object({ app_id: v.string() })),
    sValidator('json', NamespacePostSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/apps/:app_id/namespaces/:namespace_id',
    sValidator('param', v.object({ app_id: v.string(), namespace_id: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/apps/:app_id/namespaces/:namespace_id',
    sValidator('param', v.object({ app_id: v.string(), namespace_id: v.string() })),
    sValidator('json', NamespacePatchSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/apps/:app_id/queues', sValidator('param', v.object({ app_id: v.string() })), (c) => { throw new Error('Not implemented') })
  .post(
    '/apps/:app_id/queues',
    sValidator('param', v.object({ app_id: v.string() })),
    sValidator('json', QueueSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/apps/:app_id/queues/:queue_id',
    sValidator('param', v.object({ app_id: v.string(), queue_id: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/apps/:app_id/rules', sValidator('param', v.object({ app_id: v.string() })), (c) => { throw new Error('Not implemented') })
  .post(
    '/apps/:app_id/rules',
    sValidator('param', v.object({ app_id: v.string() })),
    sValidator('json', RulePostSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/apps/:app_id/rules/:rule_id',
    sValidator('param', v.object({ app_id: v.string(), rule_id: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/apps/:app_id/rules/:rule_id',
    sValidator('param', v.object({ app_id: v.string(), rule_id: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/apps/:app_id/rules/:rule_id',
    sValidator('param', v.object({ app_id: v.string(), rule_id: v.string() })),
    sValidator('json', RulePatchSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete('/apps/:id', sValidator('param', v.object({ id: v.string() })), (c) => { throw new Error('Not implemented') })
  .patch(
    '/apps/:id',
    sValidator('param', v.object({ id: v.string() })),
    sValidator('json', AppPatchSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/apps/:id/pkcs12',
    sValidator('param', v.object({ id: v.string() })),
    sValidator('form', AppPkcs12Schema),
    (c) => { throw new Error('Not implemented') },
  )
