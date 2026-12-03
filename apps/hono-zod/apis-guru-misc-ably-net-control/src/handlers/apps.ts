import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'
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
  .get('/apps/:app_id/keys', sValidator('param', z.object({ app_id: z.string() })), (c) => { throw new Error('Not implemented') })
  .post(
    '/apps/:app_id/keys',
    sValidator('param', z.object({ app_id: z.string() })),
    sValidator('json', KeyPostSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/apps/:app_id/keys/:key_id',
    sValidator('param', z.object({ app_id: z.string(), key_id: z.string() })),
    sValidator('json', KeyPatchSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/apps/:app_id/keys/:key_id/revoke',
    sValidator('param', z.object({ app_id: z.string(), key_id: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/apps/:app_id/namespaces', sValidator('param', z.object({ app_id: z.string() })), (c) => { throw new Error('Not implemented') })
  .post(
    '/apps/:app_id/namespaces',
    sValidator('param', z.object({ app_id: z.string() })),
    sValidator('json', NamespacePostSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/apps/:app_id/namespaces/:namespace_id',
    sValidator('param', z.object({ app_id: z.string(), namespace_id: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/apps/:app_id/namespaces/:namespace_id',
    sValidator('param', z.object({ app_id: z.string(), namespace_id: z.string() })),
    sValidator('json', NamespacePatchSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/apps/:app_id/queues', sValidator('param', z.object({ app_id: z.string() })), (c) => { throw new Error('Not implemented') })
  .post(
    '/apps/:app_id/queues',
    sValidator('param', z.object({ app_id: z.string() })),
    sValidator('json', QueueSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/apps/:app_id/queues/:queue_id',
    sValidator('param', z.object({ app_id: z.string(), queue_id: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/apps/:app_id/rules', sValidator('param', z.object({ app_id: z.string() })), (c) => { throw new Error('Not implemented') })
  .post(
    '/apps/:app_id/rules',
    sValidator('param', z.object({ app_id: z.string() })),
    sValidator('json', RulePostSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/apps/:app_id/rules/:rule_id',
    sValidator('param', z.object({ app_id: z.string(), rule_id: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/apps/:app_id/rules/:rule_id',
    sValidator('param', z.object({ app_id: z.string(), rule_id: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/apps/:app_id/rules/:rule_id',
    sValidator('param', z.object({ app_id: z.string(), rule_id: z.string() })),
    sValidator('json', RulePatchSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete('/apps/:id', sValidator('param', z.object({ id: z.string() })), (c) => { throw new Error('Not implemented') })
  .patch(
    '/apps/:id',
    sValidator('param', z.object({ id: z.string() })),
    sValidator('json', AppPatchSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/apps/:id/pkcs12',
    sValidator('param', z.object({ id: z.string() })),
    sValidator('form', AppPkcs12Schema),
    (c) => { throw new Error('Not implemented') },
  )
