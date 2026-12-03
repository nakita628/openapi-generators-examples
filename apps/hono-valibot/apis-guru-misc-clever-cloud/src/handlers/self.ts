import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'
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
  .put('/self', sValidator('json', WannabeUserSchema), (c) => { throw new Error('Not implemented') })
  .delete('/self', (c) => { throw new Error('Not implemented') })
  .get('/self/addons', (c) => { throw new Error('Not implemented') })
  .post('/self/addons', sValidator('json', WannabeAddonSchema), (c) => { throw new Error('Not implemented') })
  .post('/self/addons/preorders', sValidator('json', WannabeAddonSchema), (c) => { throw new Error('Not implemented') })
  .get('/self/addons/:addonId', sValidator('param', v.object({ addonId: v.string() })), (c) => { throw new Error('Not implemented') })
  .put(
    '/self/addons/:addonId',
    sValidator('param', v.object({ addonId: v.string() })),
    sValidator('json', WannabeAddonSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/self/addons/:addonId',
    sValidator('param', v.object({ addonId: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/self/addons/:addonId/applications',
    sValidator('param', v.object({ addonId: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/self/addons/:addonId/env',
    sValidator('param', v.object({ addonId: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/self/addons/:addonId/plan',
    sValidator('param', v.object({ addonId: v.string() })),
    sValidator('json', WannabePlanSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/self/addons/:addonId/sso',
    sValidator('param', v.object({ addonId: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/self/addons/:addonId/tags',
    sValidator('param', v.object({ addonId: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/self/addons/:addonId/tags/:tag',
    sValidator('param', v.object({ tag: v.string(), addonId: v.string() })),
    sValidator('json', BodySchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/self/addons/:addonId/tags/:tag',
    sValidator('param', v.object({ tag: v.string(), addonId: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/self/applications', (c) => { throw new Error('Not implemented') })
  .post('/self/applications', sValidator('json', WannabeApplicationSchema), (c) => { throw new Error('Not implemented') })
  .get('/self/applications/:appId', sValidator('param', v.object({ appId: v.string() })), (c) => { throw new Error('Not implemented') })
  .put(
    '/self/applications/:appId',
    sValidator('param', v.object({ appId: v.string() })),
    sValidator('json', WannabeApplicationSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/self/applications/:appId',
    sValidator('param', v.object({ appId: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/self/applications/:appId/addons',
    sValidator('param', v.object({ appId: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/self/applications/:appId/addons',
    sValidator('param', v.object({ appId: v.string() })),
    sValidator('json', BodySchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/self/applications/:appId/addons/env',
    sValidator('param', v.object({ appId: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/self/applications/:appId/addons/:addonId',
    sValidator('param', v.object({ appId: v.string(), addonId: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/self/applications/:appId/branch',
    sValidator('param', v.object({ appId: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/self/applications/:appId/branches',
    sValidator('param', v.object({ appId: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/self/applications/:appId/buildflavor',
    sValidator('param', v.object({ appId: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/self/applications/:appId/dependencies',
    sValidator('param', v.object({ appId: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/self/applications/:appId/dependencies/env',
    sValidator('param', v.object({ appId: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/self/applications/:appId/dependencies/:dependencyId',
    sValidator('param', v.object({ dependencyId: v.string(), appId: v.string() })),
    sValidator('json', WannabeApplicationSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/self/applications/:appId/dependencies/:dependencyId',
    sValidator('param', v.object({ dependencyId: v.string(), appId: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/self/applications/:appId/dependents',
    sValidator('param', v.object({ appId: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/self/applications/:appId/deployments',
    sValidator('param', v.object({ appId: v.string() })),
    sValidator(
      'query',
      v.partial(v.object({ limit: v.string(), offset: v.string(), action: v.string() })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/self/applications/:appId/deployments/:deploymentId',
    sValidator('param', v.object({ appId: v.string(), deploymentId: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/self/applications/:appId/deployments/:deploymentId/instances',
    sValidator('param', v.object({ appId: v.string(), deploymentId: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/self/applications/:appId/env',
    sValidator('param', v.object({ appId: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/self/applications/:appId/env',
    sValidator('param', v.object({ appId: v.string() })),
    sValidator('json', WannabeEnvSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/self/applications/:appId/env/:envName',
    sValidator('param', v.object({ appId: v.string(), envName: v.string() })),
    sValidator('json', WannabeEnvSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/self/applications/:appId/env/:envName',
    sValidator('param', v.object({ appId: v.string(), envName: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/self/applications/:appId/exposed_env',
    sValidator('param', v.object({ appId: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/self/applications/:appId/exposed_env',
    sValidator('param', v.object({ appId: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/self/applications/:appId/instances',
    sValidator('param', v.object({ appId: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/self/applications/:appId/instances',
    sValidator('param', v.object({ appId: v.string() })),
    sValidator('query', v.partial(v.object({ commit: v.string() }))),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/self/applications/:appId/instances',
    sValidator('param', v.object({ appId: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/self/applications/:appId/instances/:instanceId',
    sValidator('param', v.object({ instanceId: v.string(), appId: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/self/applications/:appId/tags',
    sValidator('param', v.object({ appId: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/self/applications/:appId/tags/:tag',
    sValidator('param', v.object({ appId: v.string(), tag: v.string() })),
    sValidator('json', BodySchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/self/applications/:appId/tags/:tag',
    sValidator('param', v.object({ appId: v.string(), tag: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/self/applications/:appId/vhosts',
    sValidator('param', v.object({ appId: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/self/applications/:appId/vhosts/favourite',
    sValidator('param', v.object({ appId: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/self/applications/:appId/vhosts/favourite',
    sValidator('param', v.object({ appId: v.string() })),
    sValidator('json', VhostSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/self/applications/:appId/vhosts/favourite',
    sValidator('param', v.object({ appId: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/self/applications/:appId/vhosts/:domain',
    sValidator('param', v.object({ appId: v.string(), domain: v.string() })),
    sValidator('json', VhostSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/self/applications/:appId/vhosts/:domain',
    sValidator('param', v.object({ appId: v.string(), domain: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .put('/self/avatar', sValidator('json', AvatarSchema), (c) => { throw new Error('Not implemented') })
  .put('/self/change_password', (c) => { throw new Error('Not implemented') })
  .get(
    '/self/cli_tokens',
    sValidator('query', v.partial(v.object({ cli_token: v.string() }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/self/confirmation_email', (c) => { throw new Error('Not implemented') })
  .get('/self/consumers', (c) => { throw new Error('Not implemented') })
  .post('/self/consumers', sValidator('json', WannabeConsumerSchema), (c) => { throw new Error('Not implemented') })
  .get('/self/consumers/:key', sValidator('param', v.object({ key: v.string() })), (c) => { throw new Error('Not implemented') })
  .put(
    '/self/consumers/:key',
    sValidator('param', v.object({ key: v.string() })),
    sValidator('json', WannabeConsumerSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete('/self/consumers/:key', sValidator('param', v.object({ key: v.string() })), (c) => { throw new Error('Not implemented') })
  .get('/self/consumers/:key/secret', sValidator('param', v.object({ key: v.string() })), (c) => { throw new Error('Not implemented') })
  .get(
    '/self/consumptions',
    sValidator(
      'query',
      v.partial(v.object({ appId: v.string(), from: v.string(), to: v.string() })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/self/credits', (c) => { throw new Error('Not implemented') })
  .get('/self/emails', (c) => { throw new Error('Not implemented') })
  .put(
    '/self/emails/:email',
    sValidator('param', v.object({ email: v.string() })),
    sValidator('json', BodySchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete('/self/emails/:email', sValidator('param', v.object({ email: v.string() })), (c) => { throw new Error('Not implemented') })
  .get('/self/id', (c) => { throw new Error('Not implemented') })
  .get('/self/instances', (c) => { throw new Error('Not implemented') })
  .get('/self/keys', (c) => { throw new Error('Not implemented') })
  .put(
    '/self/keys/:key',
    sValidator('param', v.object({ key: v.string() })),
    sValidator('json', BodySchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete('/self/keys/:key', sValidator('param', v.object({ key: v.string() })), (c) => { throw new Error('Not implemented') })
  .put('/self/mfa/:kind', sValidator('param', v.object({ kind: v.string() })), (c) => { throw new Error('Not implemented') })
  .post('/self/mfa/:kind', sValidator('param', v.object({ kind: v.string() })), (c) => { throw new Error('Not implemented') })
  .delete('/self/mfa/:kind', sValidator('param', v.object({ kind: v.string() })), (c) => { throw new Error('Not implemented') })
  .get(
    '/self/mfa/:kind/backupcodes',
    sValidator('param', v.object({ kind: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/self/mfa/:kind/confirmation',
    sValidator('param', v.object({ kind: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/self/payment-info', (c) => { throw new Error('Not implemented') })
  .get('/self/payments/billings', (c) => { throw new Error('Not implemented') })
  .post('/self/payments/billings', (c) => { throw new Error('Not implemented') })
  .get(
    '/self/payments/billings/:bid',
    sValidator('param', v.object({ bid: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/self/payments/billings/:bid',
    sValidator('param', v.object({ bid: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/self/payments/billings/:bid',
    sValidator('param', v.object({ bid: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/self/payments/billings/:bid.pdf',
    sValidator('param', v.object({ bid: v.string() })),
    sValidator('query', v.partial(v.object({ token: v.string() }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/self/payments/fullprice/:price',
    sValidator('param', v.object({ price: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/self/payments/methods', (c) => { throw new Error('Not implemented') })
  .post('/self/payments/methods', (c) => { throw new Error('Not implemented') })
  .get('/self/payments/methods/default', (c) => { throw new Error('Not implemented') })
  .put('/self/payments/methods/default', (c) => { throw new Error('Not implemented') })
  .delete(
    '/self/payments/methods/:mId',
    sValidator('param', v.object({ mId: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/self/payments/monthlyinvoice', (c) => { throw new Error('Not implemented') })
  .put('/self/payments/monthlyinvoice/maxcredit', (c) => { throw new Error('Not implemented') })
  .get('/self/payments/recurring', (c) => { throw new Error('Not implemented') })
  .delete('/self/payments/recurring', (c) => { throw new Error('Not implemented') })
  .get('/self/payments/tokens/stripe', (c) => { throw new Error('Not implemented') })
  .get('/self/tokens', (c) => { throw new Error('Not implemented') })
  .delete('/self/tokens', (c) => { throw new Error('Not implemented') })
  .delete('/self/tokens/:token', sValidator('param', v.object({ token: v.string() })), (c) => { throw new Error('Not implemented') })
  .get(
    '/self/validate_email',
    sValidator('query', v.partial(v.object({ validationKey: v.string() }))),
    (c) => { throw new Error('Not implemented') },
  )
