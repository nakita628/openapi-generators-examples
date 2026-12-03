import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type } from 'typebox'
import {
  AvatarSchema,
  BodySchema,
  VhostSchema,
  WannabeAddonSchema,
  WannabeApplicationSchema,
  WannabeConsumerSchema,
  WannabeEnvSchema,
  WannabePlanSchema,
  WannabeUserSchema,
} from '../components'

export const selfHandler = new Hono()
  .get('/self', (c) => { throw new Error('Not implemented') })
  .put('/self', tbValidator('json', WannabeUserSchema), (c) => { throw new Error('Not implemented') })
  .delete('/self', (c) => { throw new Error('Not implemented') })
  .get('/self/addons', (c) => { throw new Error('Not implemented') })
  .post('/self/addons', tbValidator('json', WannabeAddonSchema), (c) => { throw new Error('Not implemented') })
  .post('/self/addons/preorders', tbValidator('json', WannabeAddonSchema), (c) => { throw new Error('Not implemented') })
  .get(
    '/self/addons/:addonId',
    tbValidator('param', Type.Object({ addonId: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/self/addons/:addonId',
    tbValidator('param', Type.Object({ addonId: Type.String() })),
    tbValidator('json', WannabeAddonSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/self/addons/:addonId',
    tbValidator('param', Type.Object({ addonId: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/self/addons/:addonId/applications',
    tbValidator('param', Type.Object({ addonId: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/self/addons/:addonId/env',
    tbValidator('param', Type.Object({ addonId: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/self/addons/:addonId/plan',
    tbValidator('param', Type.Object({ addonId: Type.String() })),
    tbValidator('json', WannabePlanSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/self/addons/:addonId/sso',
    tbValidator('param', Type.Object({ addonId: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/self/addons/:addonId/tags',
    tbValidator('param', Type.Object({ addonId: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/self/addons/:addonId/tags/:tag',
    tbValidator('param', Type.Object({ tag: Type.String(), addonId: Type.String() })),
    tbValidator('json', BodySchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/self/addons/:addonId/tags/:tag',
    tbValidator('param', Type.Object({ tag: Type.String(), addonId: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/self/applications', (c) => { throw new Error('Not implemented') })
  .post('/self/applications', tbValidator('json', WannabeApplicationSchema), (c) => { throw new Error('Not implemented') })
  .get(
    '/self/applications/:appId',
    tbValidator('param', Type.Object({ appId: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/self/applications/:appId',
    tbValidator('param', Type.Object({ appId: Type.String() })),
    tbValidator('json', WannabeApplicationSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/self/applications/:appId',
    tbValidator('param', Type.Object({ appId: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/self/applications/:appId/addons',
    tbValidator('param', Type.Object({ appId: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/self/applications/:appId/addons',
    tbValidator('param', Type.Object({ appId: Type.String() })),
    tbValidator('json', BodySchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/self/applications/:appId/addons/env',
    tbValidator('param', Type.Object({ appId: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/self/applications/:appId/addons/:addonId',
    tbValidator('param', Type.Object({ appId: Type.String(), addonId: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/self/applications/:appId/branch',
    tbValidator('param', Type.Object({ appId: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/self/applications/:appId/branches',
    tbValidator('param', Type.Object({ appId: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/self/applications/:appId/buildflavor',
    tbValidator('param', Type.Object({ appId: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/self/applications/:appId/dependencies',
    tbValidator('param', Type.Object({ appId: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/self/applications/:appId/dependencies/env',
    tbValidator('param', Type.Object({ appId: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/self/applications/:appId/dependencies/:dependencyId',
    tbValidator('param', Type.Object({ dependencyId: Type.String(), appId: Type.String() })),
    tbValidator('json', WannabeApplicationSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/self/applications/:appId/dependencies/:dependencyId',
    tbValidator('param', Type.Object({ dependencyId: Type.String(), appId: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/self/applications/:appId/dependents',
    tbValidator('param', Type.Object({ appId: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/self/applications/:appId/deployments',
    tbValidator('param', Type.Object({ appId: Type.String() })),
    tbValidator(
      'query',
      Type.Object({
        limit: Type.Optional(Type.String()),
        offset: Type.Optional(Type.String()),
        action: Type.Optional(Type.String()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/self/applications/:appId/deployments/:deploymentId',
    tbValidator('param', Type.Object({ appId: Type.String(), deploymentId: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/self/applications/:appId/deployments/:deploymentId/instances',
    tbValidator('param', Type.Object({ appId: Type.String(), deploymentId: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/self/applications/:appId/env',
    tbValidator('param', Type.Object({ appId: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/self/applications/:appId/env',
    tbValidator('param', Type.Object({ appId: Type.String() })),
    tbValidator('json', WannabeEnvSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/self/applications/:appId/env/:envName',
    tbValidator('param', Type.Object({ appId: Type.String(), envName: Type.String() })),
    tbValidator('json', WannabeEnvSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/self/applications/:appId/env/:envName',
    tbValidator('param', Type.Object({ appId: Type.String(), envName: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/self/applications/:appId/exposed_env',
    tbValidator('param', Type.Object({ appId: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/self/applications/:appId/exposed_env',
    tbValidator('param', Type.Object({ appId: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/self/applications/:appId/instances',
    tbValidator('param', Type.Object({ appId: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/self/applications/:appId/instances',
    tbValidator('param', Type.Object({ appId: Type.String() })),
    tbValidator('query', Type.Object({ commit: Type.Optional(Type.String()) })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/self/applications/:appId/instances',
    tbValidator('param', Type.Object({ appId: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/self/applications/:appId/instances/:instanceId',
    tbValidator('param', Type.Object({ instanceId: Type.String(), appId: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/self/applications/:appId/tags',
    tbValidator('param', Type.Object({ appId: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/self/applications/:appId/tags/:tag',
    tbValidator('param', Type.Object({ appId: Type.String(), tag: Type.String() })),
    tbValidator('json', BodySchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/self/applications/:appId/tags/:tag',
    tbValidator('param', Type.Object({ appId: Type.String(), tag: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/self/applications/:appId/vhosts',
    tbValidator('param', Type.Object({ appId: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/self/applications/:appId/vhosts/favourite',
    tbValidator('param', Type.Object({ appId: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/self/applications/:appId/vhosts/favourite',
    tbValidator('param', Type.Object({ appId: Type.String() })),
    tbValidator('json', VhostSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/self/applications/:appId/vhosts/favourite',
    tbValidator('param', Type.Object({ appId: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/self/applications/:appId/vhosts/:domain',
    tbValidator('param', Type.Object({ appId: Type.String(), domain: Type.String() })),
    tbValidator('json', VhostSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/self/applications/:appId/vhosts/:domain',
    tbValidator('param', Type.Object({ appId: Type.String(), domain: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .put('/self/avatar', tbValidator('json', AvatarSchema), (c) => { throw new Error('Not implemented') })
  .put('/self/change_password', (c) => { throw new Error('Not implemented') })
  .get(
    '/self/cli_tokens',
    tbValidator('query', Type.Object({ cli_token: Type.Optional(Type.String()) })),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/self/confirmation_email', (c) => { throw new Error('Not implemented') })
  .get('/self/consumers', (c) => { throw new Error('Not implemented') })
  .post('/self/consumers', tbValidator('json', WannabeConsumerSchema), (c) => { throw new Error('Not implemented') })
  .get('/self/consumers/:key', tbValidator('param', Type.Object({ key: Type.String() })), (c) => { throw new Error('Not implemented') })
  .put(
    '/self/consumers/:key',
    tbValidator('param', Type.Object({ key: Type.String() })),
    tbValidator('json', WannabeConsumerSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/self/consumers/:key',
    tbValidator('param', Type.Object({ key: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/self/consumers/:key/secret',
    tbValidator('param', Type.Object({ key: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/self/consumptions',
    tbValidator(
      'query',
      Type.Object({
        appId: Type.Optional(Type.String()),
        from: Type.Optional(Type.String()),
        to: Type.Optional(Type.String()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/self/credits', (c) => { throw new Error('Not implemented') })
  .get('/self/emails', (c) => { throw new Error('Not implemented') })
  .put(
    '/self/emails/:email',
    tbValidator('param', Type.Object({ email: Type.String() })),
    tbValidator('json', BodySchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/self/emails/:email',
    tbValidator('param', Type.Object({ email: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/self/id', (c) => { throw new Error('Not implemented') })
  .get('/self/instances', (c) => { throw new Error('Not implemented') })
  .get('/self/keys', (c) => { throw new Error('Not implemented') })
  .put(
    '/self/keys/:key',
    tbValidator('param', Type.Object({ key: Type.String() })),
    tbValidator('json', BodySchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete('/self/keys/:key', tbValidator('param', Type.Object({ key: Type.String() })), (c) => { throw new Error('Not implemented') })
  .put('/self/mfa/:kind', tbValidator('param', Type.Object({ kind: Type.String() })), (c) => { throw new Error('Not implemented') })
  .post('/self/mfa/:kind', tbValidator('param', Type.Object({ kind: Type.String() })), (c) => { throw new Error('Not implemented') })
  .delete('/self/mfa/:kind', tbValidator('param', Type.Object({ kind: Type.String() })), (c) => { throw new Error('Not implemented') })
  .get(
    '/self/mfa/:kind/backupcodes',
    tbValidator('param', Type.Object({ kind: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/self/mfa/:kind/confirmation',
    tbValidator('param', Type.Object({ kind: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/self/payment-info', (c) => { throw new Error('Not implemented') })
  .get('/self/payments/billings', (c) => { throw new Error('Not implemented') })
  .post('/self/payments/billings', (c) => { throw new Error('Not implemented') })
  .get(
    '/self/payments/billings/:bid',
    tbValidator('param', Type.Object({ bid: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/self/payments/billings/:bid',
    tbValidator('param', Type.Object({ bid: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/self/payments/billings/:bid',
    tbValidator('param', Type.Object({ bid: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/self/payments/billings/:bid.pdf',
    tbValidator('param', Type.Object({ bid: Type.String() })),
    tbValidator('query', Type.Object({ token: Type.Optional(Type.String()) })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/self/payments/fullprice/:price',
    tbValidator('param', Type.Object({ price: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/self/payments/methods', (c) => { throw new Error('Not implemented') })
  .post('/self/payments/methods', (c) => { throw new Error('Not implemented') })
  .get('/self/payments/methods/default', (c) => { throw new Error('Not implemented') })
  .put('/self/payments/methods/default', (c) => { throw new Error('Not implemented') })
  .delete(
    '/self/payments/methods/:mId',
    tbValidator('param', Type.Object({ mId: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/self/payments/monthlyinvoice', (c) => { throw new Error('Not implemented') })
  .put('/self/payments/monthlyinvoice/maxcredit', (c) => { throw new Error('Not implemented') })
  .get('/self/payments/recurring', (c) => { throw new Error('Not implemented') })
  .delete('/self/payments/recurring', (c) => { throw new Error('Not implemented') })
  .get('/self/payments/tokens/stripe', (c) => { throw new Error('Not implemented') })
  .get('/self/tokens', (c) => { throw new Error('Not implemented') })
  .delete('/self/tokens', (c) => { throw new Error('Not implemented') })
  .delete(
    '/self/tokens/:token',
    tbValidator('param', Type.Object({ token: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/self/validate_email',
    tbValidator('query', Type.Object({ validationKey: Type.Optional(Type.String()) })),
    (c) => { throw new Error('Not implemented') },
  )
