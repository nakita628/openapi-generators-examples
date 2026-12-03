import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type } from 'typebox'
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
  .get(
    '/apps/:app_id/keys',
    tbValidator('param', Type.Object({ app_id: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/apps/:app_id/keys',
    tbValidator('param', Type.Object({ app_id: Type.String() })),
    tbValidator('json', KeyPostSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/apps/:app_id/keys/:key_id',
    tbValidator('param', Type.Object({ app_id: Type.String(), key_id: Type.String() })),
    tbValidator('json', KeyPatchSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/apps/:app_id/keys/:key_id/revoke',
    tbValidator('param', Type.Object({ app_id: Type.String(), key_id: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/apps/:app_id/namespaces',
    tbValidator('param', Type.Object({ app_id: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/apps/:app_id/namespaces',
    tbValidator('param', Type.Object({ app_id: Type.String() })),
    tbValidator('json', NamespacePostSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/apps/:app_id/namespaces/:namespace_id',
    tbValidator('param', Type.Object({ app_id: Type.String(), namespace_id: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/apps/:app_id/namespaces/:namespace_id',
    tbValidator('param', Type.Object({ app_id: Type.String(), namespace_id: Type.String() })),
    tbValidator('json', NamespacePatchSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/apps/:app_id/queues',
    tbValidator('param', Type.Object({ app_id: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/apps/:app_id/queues',
    tbValidator('param', Type.Object({ app_id: Type.String() })),
    tbValidator('json', QueueSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/apps/:app_id/queues/:queue_id',
    tbValidator('param', Type.Object({ app_id: Type.String(), queue_id: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/apps/:app_id/rules',
    tbValidator('param', Type.Object({ app_id: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/apps/:app_id/rules',
    tbValidator('param', Type.Object({ app_id: Type.String() })),
    tbValidator('json', RulePostSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/apps/:app_id/rules/:rule_id',
    tbValidator('param', Type.Object({ app_id: Type.String(), rule_id: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/apps/:app_id/rules/:rule_id',
    tbValidator('param', Type.Object({ app_id: Type.String(), rule_id: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/apps/:app_id/rules/:rule_id',
    tbValidator('param', Type.Object({ app_id: Type.String(), rule_id: Type.String() })),
    tbValidator('json', RulePatchSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete('/apps/:id', tbValidator('param', Type.Object({ id: Type.String() })), (c) => { throw new Error('Not implemented') })
  .patch(
    '/apps/:id',
    tbValidator('param', Type.Object({ id: Type.String() })),
    tbValidator('json', AppPatchSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/apps/:id/pkcs12',
    tbValidator('param', Type.Object({ id: Type.String() })),
    tbValidator('form', AppPkcs12Schema),
    (c) => { throw new Error('Not implemented') },
  )
