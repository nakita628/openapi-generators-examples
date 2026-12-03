import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'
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
  .get('/self/addons/:addonId', sValidator('param', type({ addonId: 'string' })), (c) => { throw new Error('Not implemented') })
  .put(
    '/self/addons/:addonId',
    sValidator('param', type({ addonId: 'string' })),
    sValidator('json', WannabeAddonSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete('/self/addons/:addonId', sValidator('param', type({ addonId: 'string' })), (c) => { throw new Error('Not implemented') })
  .get(
    '/self/addons/:addonId/applications',
    sValidator('param', type({ addonId: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/self/addons/:addonId/env', sValidator('param', type({ addonId: 'string' })), (c) => { throw new Error('Not implemented') })
  .put(
    '/self/addons/:addonId/plan',
    sValidator('param', type({ addonId: 'string' })),
    sValidator('json', WannabePlanSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/self/addons/:addonId/sso', sValidator('param', type({ addonId: 'string' })), (c) => { throw new Error('Not implemented') })
  .get('/self/addons/:addonId/tags', sValidator('param', type({ addonId: 'string' })), (c) => { throw new Error('Not implemented') })
  .put(
    '/self/addons/:addonId/tags/:tag',
    sValidator('param', type({ tag: 'string', addonId: 'string' })),
    sValidator('json', BodySchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/self/addons/:addonId/tags/:tag',
    sValidator('param', type({ tag: 'string', addonId: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/self/applications', (c) => { throw new Error('Not implemented') })
  .post('/self/applications', sValidator('json', WannabeApplicationSchema), (c) => { throw new Error('Not implemented') })
  .get('/self/applications/:appId', sValidator('param', type({ appId: 'string' })), (c) => { throw new Error('Not implemented') })
  .put(
    '/self/applications/:appId',
    sValidator('param', type({ appId: 'string' })),
    sValidator('json', WannabeApplicationSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete('/self/applications/:appId', sValidator('param', type({ appId: 'string' })), (c) => { throw new Error('Not implemented') })
  .get(
    '/self/applications/:appId/addons',
    sValidator('param', type({ appId: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/self/applications/:appId/addons',
    sValidator('param', type({ appId: 'string' })),
    sValidator('json', BodySchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/self/applications/:appId/addons/env',
    sValidator('param', type({ appId: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/self/applications/:appId/addons/:addonId',
    sValidator('param', type({ appId: 'string', addonId: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/self/applications/:appId/branch',
    sValidator('param', type({ appId: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/self/applications/:appId/branches',
    sValidator('param', type({ appId: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/self/applications/:appId/buildflavor',
    sValidator('param', type({ appId: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/self/applications/:appId/dependencies',
    sValidator('param', type({ appId: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/self/applications/:appId/dependencies/env',
    sValidator('param', type({ appId: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/self/applications/:appId/dependencies/:dependencyId',
    sValidator('param', type({ dependencyId: 'string', appId: 'string' })),
    sValidator('json', WannabeApplicationSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/self/applications/:appId/dependencies/:dependencyId',
    sValidator('param', type({ dependencyId: 'string', appId: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/self/applications/:appId/dependents',
    sValidator('param', type({ appId: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/self/applications/:appId/deployments',
    sValidator('param', type({ appId: 'string' })),
    sValidator('query', type({ 'limit?': 'string', 'offset?': 'string', 'action?': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/self/applications/:appId/deployments/:deploymentId',
    sValidator('param', type({ appId: 'string', deploymentId: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/self/applications/:appId/deployments/:deploymentId/instances',
    sValidator('param', type({ appId: 'string', deploymentId: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/self/applications/:appId/env', sValidator('param', type({ appId: 'string' })), (c) => { throw new Error('Not implemented') })
  .put(
    '/self/applications/:appId/env',
    sValidator('param', type({ appId: 'string' })),
    sValidator('json', WannabeEnvSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/self/applications/:appId/env/:envName',
    sValidator('param', type({ appId: 'string', envName: 'string' })),
    sValidator('json', WannabeEnvSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/self/applications/:appId/env/:envName',
    sValidator('param', type({ appId: 'string', envName: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/self/applications/:appId/exposed_env',
    sValidator('param', type({ appId: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/self/applications/:appId/exposed_env',
    sValidator('param', type({ appId: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/self/applications/:appId/instances',
    sValidator('param', type({ appId: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/self/applications/:appId/instances',
    sValidator('param', type({ appId: 'string' })),
    sValidator('query', type({ 'commit?': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/self/applications/:appId/instances',
    sValidator('param', type({ appId: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/self/applications/:appId/instances/:instanceId',
    sValidator('param', type({ instanceId: 'string', appId: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/self/applications/:appId/tags', sValidator('param', type({ appId: 'string' })), (c) => { throw new Error('Not implemented') })
  .put(
    '/self/applications/:appId/tags/:tag',
    sValidator('param', type({ appId: 'string', tag: 'string' })),
    sValidator('json', BodySchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/self/applications/:appId/tags/:tag',
    sValidator('param', type({ appId: 'string', tag: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/self/applications/:appId/vhosts',
    sValidator('param', type({ appId: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/self/applications/:appId/vhosts/favourite',
    sValidator('param', type({ appId: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/self/applications/:appId/vhosts/favourite',
    sValidator('param', type({ appId: 'string' })),
    sValidator('json', VhostSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/self/applications/:appId/vhosts/favourite',
    sValidator('param', type({ appId: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/self/applications/:appId/vhosts/:domain',
    sValidator('param', type({ appId: 'string', domain: 'string' })),
    sValidator('json', VhostSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/self/applications/:appId/vhosts/:domain',
    sValidator('param', type({ appId: 'string', domain: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .put('/self/avatar', sValidator('json', AvatarSchema), (c) => { throw new Error('Not implemented') })
  .put('/self/change_password', (c) => { throw new Error('Not implemented') })
  .get('/self/cli_tokens', sValidator('query', type({ 'cli_token?': 'string' })), (c) => { throw new Error('Not implemented') })
  .get('/self/confirmation_email', (c) => { throw new Error('Not implemented') })
  .get('/self/consumers', (c) => { throw new Error('Not implemented') })
  .post('/self/consumers', sValidator('json', WannabeConsumerSchema), (c) => { throw new Error('Not implemented') })
  .get('/self/consumers/:key', sValidator('param', type({ key: 'string' })), (c) => { throw new Error('Not implemented') })
  .put(
    '/self/consumers/:key',
    sValidator('param', type({ key: 'string' })),
    sValidator('json', WannabeConsumerSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete('/self/consumers/:key', sValidator('param', type({ key: 'string' })), (c) => { throw new Error('Not implemented') })
  .get('/self/consumers/:key/secret', sValidator('param', type({ key: 'string' })), (c) => { throw new Error('Not implemented') })
  .get(
    '/self/consumptions',
    sValidator('query', type({ 'appId?': 'string', 'from?': 'string', 'to?': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/self/credits', (c) => { throw new Error('Not implemented') })
  .get('/self/emails', (c) => { throw new Error('Not implemented') })
  .put(
    '/self/emails/:email',
    sValidator('param', type({ email: 'string' })),
    sValidator('json', BodySchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete('/self/emails/:email', sValidator('param', type({ email: 'string' })), (c) => { throw new Error('Not implemented') })
  .get('/self/id', (c) => { throw new Error('Not implemented') })
  .get('/self/instances', (c) => { throw new Error('Not implemented') })
  .get('/self/keys', (c) => { throw new Error('Not implemented') })
  .put(
    '/self/keys/:key',
    sValidator('param', type({ key: 'string' })),
    sValidator('json', BodySchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete('/self/keys/:key', sValidator('param', type({ key: 'string' })), (c) => { throw new Error('Not implemented') })
  .put('/self/mfa/:kind', sValidator('param', type({ kind: 'string' })), (c) => { throw new Error('Not implemented') })
  .post('/self/mfa/:kind', sValidator('param', type({ kind: 'string' })), (c) => { throw new Error('Not implemented') })
  .delete('/self/mfa/:kind', sValidator('param', type({ kind: 'string' })), (c) => { throw new Error('Not implemented') })
  .get('/self/mfa/:kind/backupcodes', sValidator('param', type({ kind: 'string' })), (c) => { throw new Error('Not implemented') })
  .post('/self/mfa/:kind/confirmation', sValidator('param', type({ kind: 'string' })), (c) => { throw new Error('Not implemented') })
  .get('/self/payment-info', (c) => { throw new Error('Not implemented') })
  .get('/self/payments/billings', (c) => { throw new Error('Not implemented') })
  .post('/self/payments/billings', (c) => { throw new Error('Not implemented') })
  .get('/self/payments/billings/:bid', sValidator('param', type({ bid: 'string' })), (c) => { throw new Error('Not implemented') })
  .put('/self/payments/billings/:bid', sValidator('param', type({ bid: 'string' })), (c) => { throw new Error('Not implemented') })
  .delete('/self/payments/billings/:bid', sValidator('param', type({ bid: 'string' })), (c) => { throw new Error('Not implemented') })
  .get(
    '/self/payments/billings/:bid.pdf',
    sValidator('param', type({ bid: 'string' })),
    sValidator('query', type({ 'token?': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/self/payments/fullprice/:price', sValidator('param', type({ price: 'string' })), (c) => { throw new Error('Not implemented') })
  .get('/self/payments/methods', (c) => { throw new Error('Not implemented') })
  .post('/self/payments/methods', (c) => { throw new Error('Not implemented') })
  .get('/self/payments/methods/default', (c) => { throw new Error('Not implemented') })
  .put('/self/payments/methods/default', (c) => { throw new Error('Not implemented') })
  .delete('/self/payments/methods/:mId', sValidator('param', type({ mId: 'string' })), (c) => { throw new Error('Not implemented') })
  .get('/self/payments/monthlyinvoice', (c) => { throw new Error('Not implemented') })
  .put('/self/payments/monthlyinvoice/maxcredit', (c) => { throw new Error('Not implemented') })
  .get('/self/payments/recurring', (c) => { throw new Error('Not implemented') })
  .delete('/self/payments/recurring', (c) => { throw new Error('Not implemented') })
  .get('/self/payments/tokens/stripe', (c) => { throw new Error('Not implemented') })
  .get('/self/tokens', (c) => { throw new Error('Not implemented') })
  .delete('/self/tokens', (c) => { throw new Error('Not implemented') })
  .delete('/self/tokens/:token', sValidator('param', type({ token: 'string' })), (c) => { throw new Error('Not implemented') })
  .get('/self/validate_email', sValidator('query', type({ 'validationKey?': 'string' })), (c) => { throw new Error('Not implemented') })
