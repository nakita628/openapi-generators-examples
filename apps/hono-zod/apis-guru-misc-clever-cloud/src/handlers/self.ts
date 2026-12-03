import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'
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
  .get('/self/addons/:addonId', sValidator('param', z.object({ addonId: z.string() })), (c) => { throw new Error('Not implemented') })
  .put(
    '/self/addons/:addonId',
    sValidator('param', z.object({ addonId: z.string() })),
    sValidator('json', WannabeAddonSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/self/addons/:addonId',
    sValidator('param', z.object({ addonId: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/self/addons/:addonId/applications',
    sValidator('param', z.object({ addonId: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/self/addons/:addonId/env',
    sValidator('param', z.object({ addonId: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/self/addons/:addonId/plan',
    sValidator('param', z.object({ addonId: z.string() })),
    sValidator('json', WannabePlanSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/self/addons/:addonId/sso',
    sValidator('param', z.object({ addonId: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/self/addons/:addonId/tags',
    sValidator('param', z.object({ addonId: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/self/addons/:addonId/tags/:tag',
    sValidator('param', z.object({ tag: z.string(), addonId: z.string() })),
    sValidator('json', BodySchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/self/addons/:addonId/tags/:tag',
    sValidator('param', z.object({ tag: z.string(), addonId: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/self/applications', (c) => { throw new Error('Not implemented') })
  .post('/self/applications', sValidator('json', WannabeApplicationSchema), (c) => { throw new Error('Not implemented') })
  .get('/self/applications/:appId', sValidator('param', z.object({ appId: z.string() })), (c) => { throw new Error('Not implemented') })
  .put(
    '/self/applications/:appId',
    sValidator('param', z.object({ appId: z.string() })),
    sValidator('json', WannabeApplicationSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/self/applications/:appId',
    sValidator('param', z.object({ appId: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/self/applications/:appId/addons',
    sValidator('param', z.object({ appId: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/self/applications/:appId/addons',
    sValidator('param', z.object({ appId: z.string() })),
    sValidator('json', BodySchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/self/applications/:appId/addons/env',
    sValidator('param', z.object({ appId: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/self/applications/:appId/addons/:addonId',
    sValidator('param', z.object({ appId: z.string(), addonId: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/self/applications/:appId/branch',
    sValidator('param', z.object({ appId: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/self/applications/:appId/branches',
    sValidator('param', z.object({ appId: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/self/applications/:appId/buildflavor',
    sValidator('param', z.object({ appId: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/self/applications/:appId/dependencies',
    sValidator('param', z.object({ appId: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/self/applications/:appId/dependencies/env',
    sValidator('param', z.object({ appId: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/self/applications/:appId/dependencies/:dependencyId',
    sValidator('param', z.object({ dependencyId: z.string(), appId: z.string() })),
    sValidator('json', WannabeApplicationSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/self/applications/:appId/dependencies/:dependencyId',
    sValidator('param', z.object({ dependencyId: z.string(), appId: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/self/applications/:appId/dependents',
    sValidator('param', z.object({ appId: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/self/applications/:appId/deployments',
    sValidator('param', z.object({ appId: z.string() })),
    sValidator(
      'query',
      z.object({
        limit: z.string().exactOptional(),
        offset: z.string().exactOptional(),
        action: z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/self/applications/:appId/deployments/:deploymentId',
    sValidator('param', z.object({ appId: z.string(), deploymentId: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/self/applications/:appId/deployments/:deploymentId/instances',
    sValidator('param', z.object({ appId: z.string(), deploymentId: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/self/applications/:appId/env',
    sValidator('param', z.object({ appId: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/self/applications/:appId/env',
    sValidator('param', z.object({ appId: z.string() })),
    sValidator('json', WannabeEnvSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/self/applications/:appId/env/:envName',
    sValidator('param', z.object({ appId: z.string(), envName: z.string() })),
    sValidator('json', WannabeEnvSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/self/applications/:appId/env/:envName',
    sValidator('param', z.object({ appId: z.string(), envName: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/self/applications/:appId/exposed_env',
    sValidator('param', z.object({ appId: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/self/applications/:appId/exposed_env',
    sValidator('param', z.object({ appId: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/self/applications/:appId/instances',
    sValidator('param', z.object({ appId: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/self/applications/:appId/instances',
    sValidator('param', z.object({ appId: z.string() })),
    sValidator('query', z.object({ commit: z.string().exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/self/applications/:appId/instances',
    sValidator('param', z.object({ appId: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/self/applications/:appId/instances/:instanceId',
    sValidator('param', z.object({ instanceId: z.string(), appId: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/self/applications/:appId/tags',
    sValidator('param', z.object({ appId: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/self/applications/:appId/tags/:tag',
    sValidator('param', z.object({ appId: z.string(), tag: z.string() })),
    sValidator('json', BodySchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/self/applications/:appId/tags/:tag',
    sValidator('param', z.object({ appId: z.string(), tag: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/self/applications/:appId/vhosts',
    sValidator('param', z.object({ appId: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/self/applications/:appId/vhosts/favourite',
    sValidator('param', z.object({ appId: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/self/applications/:appId/vhosts/favourite',
    sValidator('param', z.object({ appId: z.string() })),
    sValidator('json', VhostSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/self/applications/:appId/vhosts/favourite',
    sValidator('param', z.object({ appId: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/self/applications/:appId/vhosts/:domain',
    sValidator('param', z.object({ appId: z.string(), domain: z.string() })),
    sValidator('json', VhostSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/self/applications/:appId/vhosts/:domain',
    sValidator('param', z.object({ appId: z.string(), domain: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .put('/self/avatar', sValidator('json', AvatarSchema), (c) => { throw new Error('Not implemented') })
  .put('/self/change_password', (c) => { throw new Error('Not implemented') })
  .get(
    '/self/cli_tokens',
    sValidator('query', z.object({ cli_token: z.string().exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/self/confirmation_email', (c) => { throw new Error('Not implemented') })
  .get('/self/consumers', (c) => { throw new Error('Not implemented') })
  .post('/self/consumers', sValidator('json', WannabeConsumerSchema), (c) => { throw new Error('Not implemented') })
  .get('/self/consumers/:key', sValidator('param', z.object({ key: z.string() })), (c) => { throw new Error('Not implemented') })
  .put(
    '/self/consumers/:key',
    sValidator('param', z.object({ key: z.string() })),
    sValidator('json', WannabeConsumerSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete('/self/consumers/:key', sValidator('param', z.object({ key: z.string() })), (c) => { throw new Error('Not implemented') })
  .get('/self/consumers/:key/secret', sValidator('param', z.object({ key: z.string() })), (c) => { throw new Error('Not implemented') })
  .get(
    '/self/consumptions',
    sValidator(
      'query',
      z.object({
        appId: z.string().exactOptional(),
        from: z.string().exactOptional(),
        to: z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/self/credits', (c) => { throw new Error('Not implemented') })
  .get('/self/emails', (c) => { throw new Error('Not implemented') })
  .put(
    '/self/emails/:email',
    sValidator('param', z.object({ email: z.string() })),
    sValidator('json', BodySchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete('/self/emails/:email', sValidator('param', z.object({ email: z.string() })), (c) => { throw new Error('Not implemented') })
  .get('/self/id', (c) => { throw new Error('Not implemented') })
  .get('/self/instances', (c) => { throw new Error('Not implemented') })
  .get('/self/keys', (c) => { throw new Error('Not implemented') })
  .put(
    '/self/keys/:key',
    sValidator('param', z.object({ key: z.string() })),
    sValidator('json', BodySchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete('/self/keys/:key', sValidator('param', z.object({ key: z.string() })), (c) => { throw new Error('Not implemented') })
  .put('/self/mfa/:kind', sValidator('param', z.object({ kind: z.string() })), (c) => { throw new Error('Not implemented') })
  .post('/self/mfa/:kind', sValidator('param', z.object({ kind: z.string() })), (c) => { throw new Error('Not implemented') })
  .delete('/self/mfa/:kind', sValidator('param', z.object({ kind: z.string() })), (c) => { throw new Error('Not implemented') })
  .get(
    '/self/mfa/:kind/backupcodes',
    sValidator('param', z.object({ kind: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/self/mfa/:kind/confirmation',
    sValidator('param', z.object({ kind: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/self/payment-info', (c) => { throw new Error('Not implemented') })
  .get('/self/payments/billings', (c) => { throw new Error('Not implemented') })
  .post('/self/payments/billings', (c) => { throw new Error('Not implemented') })
  .get(
    '/self/payments/billings/:bid',
    sValidator('param', z.object({ bid: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/self/payments/billings/:bid',
    sValidator('param', z.object({ bid: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/self/payments/billings/:bid',
    sValidator('param', z.object({ bid: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/self/payments/billings/:bid.pdf',
    sValidator('param', z.object({ bid: z.string() })),
    sValidator('query', z.object({ token: z.string().exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/self/payments/fullprice/:price',
    sValidator('param', z.object({ price: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/self/payments/methods', (c) => { throw new Error('Not implemented') })
  .post('/self/payments/methods', (c) => { throw new Error('Not implemented') })
  .get('/self/payments/methods/default', (c) => { throw new Error('Not implemented') })
  .put('/self/payments/methods/default', (c) => { throw new Error('Not implemented') })
  .delete(
    '/self/payments/methods/:mId',
    sValidator('param', z.object({ mId: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/self/payments/monthlyinvoice', (c) => { throw new Error('Not implemented') })
  .put('/self/payments/monthlyinvoice/maxcredit', (c) => { throw new Error('Not implemented') })
  .get('/self/payments/recurring', (c) => { throw new Error('Not implemented') })
  .delete('/self/payments/recurring', (c) => { throw new Error('Not implemented') })
  .get('/self/payments/tokens/stripe', (c) => { throw new Error('Not implemented') })
  .get('/self/tokens', (c) => { throw new Error('Not implemented') })
  .delete('/self/tokens', (c) => { throw new Error('Not implemented') })
  .delete('/self/tokens/:token', sValidator('param', z.object({ token: z.string() })), (c) => { throw new Error('Not implemented') })
  .get(
    '/self/validate_email',
    sValidator('query', z.object({ validationKey: z.string().exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
