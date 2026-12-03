import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'
import {
  BodySchema,
  PaymentDataSchema,
  VhostSchema,
  WannabeAddonSchema,
  WannabeAddonProviderSchema,
  WannabeApplicationSchema,
  WannabeConsumerSchema,
  WannabeEnvSchema,
  WannabeFeatureSchema,
  WannabeOrganisationSchema,
  WannabePlanSchema,
  WannabePlanFeatureSchema,
  Schema2Schema,
} from '../components'

export const organisationsHandler = new Hono()
  .get('/organisations', sValidator('query', type({ 'user?': 'string' })), (c) => { throw new Error('Not implemented') })
  .post('/organisations', sValidator('json', WannabeOrganisationSchema), (c) => { throw new Error('Not implemented') })
  .get('/organisations/:id', sValidator('param', type({ id: 'string' })), (c) => { throw new Error('Not implemented') })
  .put(
    '/organisations/:id',
    sValidator('param', type({ id: 'string' })),
    sValidator('json', WannabeOrganisationSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete('/organisations/:id', sValidator('param', type({ id: 'string' })), (c) => { throw new Error('Not implemented') })
  .get('/organisations/:id/addonproviders', sValidator('param', type({ id: 'string' })), (c) => { throw new Error('Not implemented') })
  .post(
    '/organisations/:id/addonproviders',
    sValidator('param', type({ id: 'string' })),
    sValidator('json', WannabeAddonProviderSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/organisations/:id/addonproviders/:providerId',
    sValidator('param', type({ id: 'string', providerId: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/organisations/:id/addonproviders/:providerId',
    sValidator('param', type({ id: 'string', providerId: 'string' })),
    sValidator('json', WannabeAddonProviderSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/organisations/:id/addonproviders/:providerId',
    sValidator('param', type({ id: 'string', providerId: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/organisations/:id/addonproviders/:providerId/features',
    sValidator('param', type({ id: 'string', providerId: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/organisations/:id/addonproviders/:providerId/features',
    sValidator('param', type({ id: 'string', providerId: 'string' })),
    sValidator('json', WannabeFeatureSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/organisations/:id/addonproviders/:providerId/features/:featureId',
    sValidator('param', type({ id: 'string', featureId: 'string', providerId: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/organisations/:id/addonproviders/:providerId/plans',
    sValidator('param', type({ id: 'string', providerId: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/organisations/:id/addonproviders/:providerId/plans',
    sValidator('param', type({ id: 'string', providerId: 'string' })),
    sValidator('json', WannabePlanSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/organisations/:id/addonproviders/:providerId/plans/:planId',
    sValidator('param', type({ id: 'string', providerId: 'string', planId: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/organisations/:id/addonproviders/:providerId/plans/:planId',
    sValidator('param', type({ id: 'string', providerId: 'string', planId: 'string' })),
    sValidator('json', WannabePlanSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/organisations/:id/addonproviders/:providerId/plans/:planId',
    sValidator('param', type({ id: 'string', providerId: 'string', planId: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/organisations/:id/addonproviders/:providerId/plans/:planId/features/:featureName',
    sValidator(
      'param',
      type({ id: 'string', featureName: 'string', providerId: 'string', planId: 'string' }),
    ),
    sValidator('json', WannabePlanFeatureSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/organisations/:id/addonproviders/:providerId/plans/:planId/features/:featureName',
    sValidator(
      'param',
      type({ id: 'string', featureName: 'string', providerId: 'string', planId: 'string' }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/organisations/:id/addonproviders/:providerId/sso',
    sValidator('param', type({ providerId: 'string', id: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/organisations/:id/addonproviders/:providerId/tags',
    sValidator('param', type({ id: 'string', providerId: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/organisations/:id/addonproviders/:providerId/testers',
    sValidator('param', type({ id: 'string', providerId: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/organisations/:id/addons', sValidator('param', type({ id: 'string' })), (c) => { throw new Error('Not implemented') })
  .post(
    '/organisations/:id/addons',
    sValidator('param', type({ id: 'string' })),
    sValidator('json', WannabeAddonSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/organisations/:id/addons/preorders',
    sValidator('param', type({ id: 'string' })),
    sValidator('json', WannabeAddonSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/organisations/:id/addons/:addonId',
    sValidator('param', type({ id: 'string', addonId: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/organisations/:id/addons/:addonId',
    sValidator('param', type({ id: 'string', addonId: 'string' })),
    sValidator('json', WannabeAddonSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/organisations/:id/addons/:addonId',
    sValidator('param', type({ id: 'string', addonId: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/organisations/:id/addons/:addonId/applications',
    sValidator('param', type({ id: 'string', addonId: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/organisations/:id/addons/:addonId/env',
    sValidator('param', type({ id: 'string', addonId: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/organisations/:id/addons/:addonId/instances',
    sValidator('param', type({ id: 'string', addonId: 'string' })),
    sValidator('query', type({ 'deploymentId?': 'string', 'withDeleted?': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/organisations/:id/addons/:addonId/instances/:instanceId',
    sValidator('param', type({ instanceId: 'string', id: 'string', addonId: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/organisations/:id/addons/:addonId/migrations',
    sValidator('param', type({ id: 'string', addonId: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/organisations/:id/addons/:addonId/migrations',
    sValidator('param', type({ id: 'string', addonId: 'string' })),
    sValidator(
      'json',
      type({
        'planId?': type('string').describe(
          'Id of the new plan. E.g. "plan_acddc485-79c2-4c6b-a617-c92a06c0cb0b"',
        ),
        'region?': type('string').describe('New region. E.g. "EU", "US", "Par2"'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/organisations/:id/addons/:addonId/migrations/:migrationId',
    sValidator('param', type({ migrationId: 'string', id: 'string', addonId: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/organisations/:id/addons/:addonId/sso',
    sValidator('param', type({ id: 'string', addonId: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/organisations/:id/addons/:addonId/tags',
    sValidator('param', type({ id: 'string', addonId: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/organisations/:id/addons/:addonId/tags/:tag',
    sValidator('param', type({ id: 'string', tag: 'string', addonId: 'string' })),
    sValidator('json', BodySchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/organisations/:id/addons/:addonId/tags/:tag',
    sValidator('param', type({ id: 'string', tag: 'string', addonId: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/organisations/:id/applications', sValidator('param', type({ id: 'string' })), (c) => { throw new Error('Not implemented') })
  .post(
    '/organisations/:id/applications',
    sValidator('param', type({ id: 'string' })),
    sValidator('json', WannabeApplicationSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/organisations/:id/applications/:appId',
    sValidator('param', type({ id: 'string', appId: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/organisations/:id/applications/:appId',
    sValidator('param', type({ id: 'string', appId: 'string' })),
    sValidator('json', WannabeApplicationSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/organisations/:id/applications/:appId',
    sValidator('param', type({ id: 'string', appId: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/organisations/:id/applications/:appId/addons',
    sValidator('param', type({ id: 'string', appId: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/organisations/:id/applications/:appId/addons',
    sValidator('param', type({ id: 'string', appId: 'string' })),
    sValidator('json', BodySchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/organisations/:id/applications/:appId/addons/env',
    sValidator('param', type({ id: 'string', appId: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/organisations/:id/applications/:appId/addons/:addonId',
    sValidator('param', type({ id: 'string', appId: 'string', addonId: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/organisations/:id/applications/:appId/branch',
    sValidator('param', type({ appId: 'string', id: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/organisations/:id/applications/:appId/branches',
    sValidator('param', type({ appId: 'string', id: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/organisations/:id/applications/:appId/buildflavor',
    sValidator('param', type({ appId: 'string', id: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/organisations/:id/applications/:appId/dependencies',
    sValidator('param', type({ appId: 'string', id: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/organisations/:id/applications/:appId/dependencies/env',
    sValidator('param', type({ appId: 'string', id: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/organisations/:id/applications/:appId/dependencies/:dependencyId',
    sValidator('param', type({ dependencyId: 'string', appId: 'string', id: 'string' })),
    sValidator('json', BodySchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/organisations/:id/applications/:appId/dependencies/:dependencyId',
    sValidator('param', type({ dependencyId: 'string', appId: 'string', id: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/organisations/:id/applications/:appId/dependents',
    sValidator('param', type({ appId: 'string', id: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/organisations/:id/applications/:appId/deployments',
    sValidator('param', type({ id: 'string', appId: 'string' })),
    sValidator('query', type({ 'limit?': 'string', 'offset?': 'string', 'action?': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/organisations/:id/applications/:appId/deployments/:deploymentId',
    sValidator('param', type({ appId: 'string', deploymentId: 'string', id: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/organisations/:id/applications/:appId/deployments/:deploymentId/instances',
    sValidator('param', type({ id: 'string', appId: 'string', deploymentId: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/organisations/:id/applications/:appId/env',
    sValidator('param', type({ id: 'string', appId: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/organisations/:id/applications/:appId/env',
    sValidator('param', type({ id: 'string', appId: 'string' })),
    sValidator('json', WannabeEnvSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/organisations/:id/applications/:appId/env/:envName',
    sValidator('param', type({ id: 'string', appId: 'string', envName: 'string' })),
    sValidator('json', WannabeEnvSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/organisations/:id/applications/:appId/env/:envName',
    sValidator('param', type({ id: 'string', appId: 'string', envName: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/organisations/:id/applications/:appId/exposed_env',
    sValidator('param', type({ appId: 'string', id: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/organisations/:id/applications/:appId/exposed_env',
    sValidator('param', type({ appId: 'string', id: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/organisations/:id/applications/:appId/instances',
    sValidator('param', type({ id: 'string', appId: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/organisations/:id/applications/:appId/instances',
    sValidator('param', type({ id: 'string', appId: 'string' })),
    sValidator('query', type({ 'commit?': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/organisations/:id/applications/:appId/instances',
    sValidator('param', type({ id: 'string', appId: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/organisations/:id/applications/:appId/instances/:instanceId',
    sValidator('param', type({ instanceId: 'string', appId: 'string', id: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/organisations/:id/applications/:appId/tags',
    sValidator('param', type({ id: 'string', appId: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/organisations/:id/applications/:appId/tags/:tag',
    sValidator('param', type({ id: 'string', appId: 'string', tag: 'string' })),
    sValidator('json', BodySchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/organisations/:id/applications/:appId/tags/:tag',
    sValidator('param', type({ id: 'string', appId: 'string', tag: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/organisations/:id/applications/:appId/vhosts',
    sValidator('param', type({ id: 'string', appId: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/organisations/:id/applications/:appId/vhosts/favourite',
    sValidator('param', type({ id: 'string', appId: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/organisations/:id/applications/:appId/vhosts/favourite',
    sValidator('param', type({ id: 'string', appId: 'string' })),
    sValidator('json', VhostSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/organisations/:id/applications/:appId/vhosts/favourite',
    sValidator('param', type({ id: 'string', appId: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/organisations/:id/applications/:appId/vhosts/:domain',
    sValidator('param', type({ id: 'string', appId: 'string', domain: 'string' })),
    sValidator('json', VhostSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/organisations/:id/applications/:appId/vhosts/:domain',
    sValidator('param', type({ id: 'string', appId: 'string', domain: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .put('/organisations/:id/avatar', sValidator('param', type({ id: 'string' })), (c) => { throw new Error('Not implemented') })
  .get('/organisations/:id/consumers', sValidator('param', type({ id: 'string' })), (c) => { throw new Error('Not implemented') })
  .post(
    '/organisations/:id/consumers',
    sValidator('param', type({ id: 'string' })),
    sValidator('json', WannabeConsumerSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/organisations/:id/consumers/:key',
    sValidator('param', type({ id: 'string', key: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/organisations/:id/consumers/:key',
    sValidator('param', type({ id: 'string', key: 'string' })),
    sValidator('json', WannabeConsumerSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/organisations/:id/consumers/:key',
    sValidator('param', type({ id: 'string', key: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/organisations/:id/consumers/:key/secret',
    sValidator('param', type({ id: 'string', key: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/organisations/:id/consumptions',
    sValidator('param', type({ id: 'string' })),
    sValidator('query', type({ 'appId?': 'string', 'from?': 'string', 'to?': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/organisations/:id/credits', sValidator('param', type({ id: 'string' })), (c) => { throw new Error('Not implemented') })
  .get('/organisations/:id/deployments', sValidator('param', type({ id: 'string' })), (c) => { throw new Error('Not implemented') })
  .get('/organisations/:id/instances', sValidator('param', type({ id: 'string' })), (c) => { throw new Error('Not implemented') })
  .get('/organisations/:id/members', sValidator('param', type({ id: 'string' })), (c) => { throw new Error('Not implemented') })
  .post(
    '/organisations/:id/members',
    sValidator('param', type({ id: 'string' })),
    sValidator('query', type({ 'invitationKey?': 'string' })),
    sValidator('json', Schema2Schema),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/organisations/:id/members/:userId',
    sValidator('param', type({ id: 'string', userId: 'string' })),
    sValidator('json', Schema2Schema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/organisations/:id/members/:userId',
    sValidator('param', type({ id: 'string', userId: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/organisations/:id/payment-info', sValidator('param', type({ id: 'string' })), (c) => { throw new Error('Not implemented') })
  .get(
    '/organisations/:id/payments/billings',
    sValidator('param', type({ id: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/organisations/:id/payments/billings',
    sValidator('param', type({ id: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/organisations/:id/payments/billings/unpaid',
    sValidator('param', type({ id: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/organisations/:id/payments/billings/:bid',
    sValidator('param', type({ id: 'string', bid: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/organisations/:id/payments/billings/:bid',
    sValidator('param', type({ id: 'string', bid: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/organisations/:id/payments/billings/:bid',
    sValidator('param', type({ id: 'string', bid: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/organisations/:id/payments/billings/:bid.pdf',
    sValidator('param', type({ id: 'string', bid: 'string' })),
    sValidator('query', type({ 'token?': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/organisations/:id/payments/fullprice/:price',
    sValidator('param', type({ id: 'string', price: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/organisations/:id/payments/methods',
    sValidator('param', type({ id: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/organisations/:id/payments/methods',
    sValidator('param', type({ id: 'string' })),
    sValidator('json', BodySchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/organisations/:id/payments/methods/default',
    sValidator('param', type({ id: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/organisations/:id/payments/methods/default',
    sValidator('param', type({ id: 'string' })),
    sValidator('json', PaymentDataSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/organisations/:id/payments/methods/:mId',
    sValidator('param', type({ mId: 'string', id: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/organisations/:id/payments/monthlyinvoice',
    sValidator('param', type({ id: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/organisations/:id/payments/monthlyinvoice/maxcredit',
    sValidator('param', type({ id: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/organisations/:id/payments/recurring',
    sValidator('param', type({ id: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/organisations/:id/payments/recurring',
    sValidator('param', type({ id: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
