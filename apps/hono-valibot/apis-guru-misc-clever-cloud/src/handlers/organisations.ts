import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'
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
  .get('/organisations', sValidator('query', v.partial(v.object({ user: v.string() }))), (c) => { throw new Error('Not implemented') })
  .post('/organisations', sValidator('json', WannabeOrganisationSchema), (c) => { throw new Error('Not implemented') })
  .get('/organisations/:id', sValidator('param', v.object({ id: v.string() })), (c) => { throw new Error('Not implemented') })
  .put(
    '/organisations/:id',
    sValidator('param', v.object({ id: v.string() })),
    sValidator('json', WannabeOrganisationSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete('/organisations/:id', sValidator('param', v.object({ id: v.string() })), (c) => { throw new Error('Not implemented') })
  .get(
    '/organisations/:id/addonproviders',
    sValidator('param', v.object({ id: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/organisations/:id/addonproviders',
    sValidator('param', v.object({ id: v.string() })),
    sValidator('json', WannabeAddonProviderSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/organisations/:id/addonproviders/:providerId',
    sValidator('param', v.object({ id: v.string(), providerId: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/organisations/:id/addonproviders/:providerId',
    sValidator('param', v.object({ id: v.string(), providerId: v.string() })),
    sValidator('json', WannabeAddonProviderSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/organisations/:id/addonproviders/:providerId',
    sValidator('param', v.object({ id: v.string(), providerId: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/organisations/:id/addonproviders/:providerId/features',
    sValidator('param', v.object({ id: v.string(), providerId: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/organisations/:id/addonproviders/:providerId/features',
    sValidator('param', v.object({ id: v.string(), providerId: v.string() })),
    sValidator('json', WannabeFeatureSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/organisations/:id/addonproviders/:providerId/features/:featureId',
    sValidator(
      'param',
      v.object({ id: v.string(), featureId: v.string(), providerId: v.string() }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/organisations/:id/addonproviders/:providerId/plans',
    sValidator('param', v.object({ id: v.string(), providerId: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/organisations/:id/addonproviders/:providerId/plans',
    sValidator('param', v.object({ id: v.string(), providerId: v.string() })),
    sValidator('json', WannabePlanSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/organisations/:id/addonproviders/:providerId/plans/:planId',
    sValidator('param', v.object({ id: v.string(), providerId: v.string(), planId: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/organisations/:id/addonproviders/:providerId/plans/:planId',
    sValidator('param', v.object({ id: v.string(), providerId: v.string(), planId: v.string() })),
    sValidator('json', WannabePlanSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/organisations/:id/addonproviders/:providerId/plans/:planId',
    sValidator('param', v.object({ id: v.string(), providerId: v.string(), planId: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/organisations/:id/addonproviders/:providerId/plans/:planId/features/:featureName',
    sValidator(
      'param',
      v.object({
        id: v.string(),
        featureName: v.string(),
        providerId: v.string(),
        planId: v.string(),
      }),
    ),
    sValidator('json', WannabePlanFeatureSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/organisations/:id/addonproviders/:providerId/plans/:planId/features/:featureName',
    sValidator(
      'param',
      v.object({
        id: v.string(),
        featureName: v.string(),
        providerId: v.string(),
        planId: v.string(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/organisations/:id/addonproviders/:providerId/sso',
    sValidator('param', v.object({ providerId: v.string(), id: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/organisations/:id/addonproviders/:providerId/tags',
    sValidator('param', v.object({ id: v.string(), providerId: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/organisations/:id/addonproviders/:providerId/testers',
    sValidator('param', v.object({ id: v.string(), providerId: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/organisations/:id/addons', sValidator('param', v.object({ id: v.string() })), (c) => { throw new Error('Not implemented') })
  .post(
    '/organisations/:id/addons',
    sValidator('param', v.object({ id: v.string() })),
    sValidator('json', WannabeAddonSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/organisations/:id/addons/preorders',
    sValidator('param', v.object({ id: v.string() })),
    sValidator('json', WannabeAddonSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/organisations/:id/addons/:addonId',
    sValidator('param', v.object({ id: v.string(), addonId: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/organisations/:id/addons/:addonId',
    sValidator('param', v.object({ id: v.string(), addonId: v.string() })),
    sValidator('json', WannabeAddonSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/organisations/:id/addons/:addonId',
    sValidator('param', v.object({ id: v.string(), addonId: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/organisations/:id/addons/:addonId/applications',
    sValidator('param', v.object({ id: v.string(), addonId: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/organisations/:id/addons/:addonId/env',
    sValidator('param', v.object({ id: v.string(), addonId: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/organisations/:id/addons/:addonId/instances',
    sValidator('param', v.object({ id: v.string(), addonId: v.string() })),
    sValidator('query', v.partial(v.object({ deploymentId: v.string(), withDeleted: v.string() }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/organisations/:id/addons/:addonId/instances/:instanceId',
    sValidator('param', v.object({ instanceId: v.string(), id: v.string(), addonId: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/organisations/:id/addons/:addonId/migrations',
    sValidator('param', v.object({ id: v.string(), addonId: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/organisations/:id/addons/:addonId/migrations',
    sValidator('param', v.object({ id: v.string(), addonId: v.string() })),
    sValidator(
      'json',
      v.partial(
        v.object({
          planId: v.pipe(
            v.string(),
            v.description('Id of the new plan. E.g. "plan_acddc485-79c2-4c6b-a617-c92a06c0cb0b"'),
          ),
          region: v.pipe(v.string(), v.description('New region. E.g. "EU", "US", "Par2"')),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/organisations/:id/addons/:addonId/migrations/:migrationId',
    sValidator('param', v.object({ migrationId: v.string(), id: v.string(), addonId: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/organisations/:id/addons/:addonId/sso',
    sValidator('param', v.object({ id: v.string(), addonId: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/organisations/:id/addons/:addonId/tags',
    sValidator('param', v.object({ id: v.string(), addonId: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/organisations/:id/addons/:addonId/tags/:tag',
    sValidator('param', v.object({ id: v.string(), tag: v.string(), addonId: v.string() })),
    sValidator('json', BodySchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/organisations/:id/addons/:addonId/tags/:tag',
    sValidator('param', v.object({ id: v.string(), tag: v.string(), addonId: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/organisations/:id/applications',
    sValidator('param', v.object({ id: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/organisations/:id/applications',
    sValidator('param', v.object({ id: v.string() })),
    sValidator('json', WannabeApplicationSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/organisations/:id/applications/:appId',
    sValidator('param', v.object({ id: v.string(), appId: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/organisations/:id/applications/:appId',
    sValidator('param', v.object({ id: v.string(), appId: v.string() })),
    sValidator('json', WannabeApplicationSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/organisations/:id/applications/:appId',
    sValidator('param', v.object({ id: v.string(), appId: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/organisations/:id/applications/:appId/addons',
    sValidator('param', v.object({ id: v.string(), appId: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/organisations/:id/applications/:appId/addons',
    sValidator('param', v.object({ id: v.string(), appId: v.string() })),
    sValidator('json', BodySchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/organisations/:id/applications/:appId/addons/env',
    sValidator('param', v.object({ id: v.string(), appId: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/organisations/:id/applications/:appId/addons/:addonId',
    sValidator('param', v.object({ id: v.string(), appId: v.string(), addonId: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/organisations/:id/applications/:appId/branch',
    sValidator('param', v.object({ appId: v.string(), id: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/organisations/:id/applications/:appId/branches',
    sValidator('param', v.object({ appId: v.string(), id: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/organisations/:id/applications/:appId/buildflavor',
    sValidator('param', v.object({ appId: v.string(), id: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/organisations/:id/applications/:appId/dependencies',
    sValidator('param', v.object({ appId: v.string(), id: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/organisations/:id/applications/:appId/dependencies/env',
    sValidator('param', v.object({ appId: v.string(), id: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/organisations/:id/applications/:appId/dependencies/:dependencyId',
    sValidator('param', v.object({ dependencyId: v.string(), appId: v.string(), id: v.string() })),
    sValidator('json', BodySchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/organisations/:id/applications/:appId/dependencies/:dependencyId',
    sValidator('param', v.object({ dependencyId: v.string(), appId: v.string(), id: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/organisations/:id/applications/:appId/dependents',
    sValidator('param', v.object({ appId: v.string(), id: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/organisations/:id/applications/:appId/deployments',
    sValidator('param', v.object({ id: v.string(), appId: v.string() })),
    sValidator(
      'query',
      v.partial(v.object({ limit: v.string(), offset: v.string(), action: v.string() })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/organisations/:id/applications/:appId/deployments/:deploymentId',
    sValidator('param', v.object({ appId: v.string(), deploymentId: v.string(), id: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/organisations/:id/applications/:appId/deployments/:deploymentId/instances',
    sValidator('param', v.object({ id: v.string(), appId: v.string(), deploymentId: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/organisations/:id/applications/:appId/env',
    sValidator('param', v.object({ id: v.string(), appId: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/organisations/:id/applications/:appId/env',
    sValidator('param', v.object({ id: v.string(), appId: v.string() })),
    sValidator('json', WannabeEnvSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/organisations/:id/applications/:appId/env/:envName',
    sValidator('param', v.object({ id: v.string(), appId: v.string(), envName: v.string() })),
    sValidator('json', WannabeEnvSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/organisations/:id/applications/:appId/env/:envName',
    sValidator('param', v.object({ id: v.string(), appId: v.string(), envName: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/organisations/:id/applications/:appId/exposed_env',
    sValidator('param', v.object({ appId: v.string(), id: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/organisations/:id/applications/:appId/exposed_env',
    sValidator('param', v.object({ appId: v.string(), id: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/organisations/:id/applications/:appId/instances',
    sValidator('param', v.object({ id: v.string(), appId: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/organisations/:id/applications/:appId/instances',
    sValidator('param', v.object({ id: v.string(), appId: v.string() })),
    sValidator('query', v.partial(v.object({ commit: v.string() }))),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/organisations/:id/applications/:appId/instances',
    sValidator('param', v.object({ id: v.string(), appId: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/organisations/:id/applications/:appId/instances/:instanceId',
    sValidator('param', v.object({ instanceId: v.string(), appId: v.string(), id: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/organisations/:id/applications/:appId/tags',
    sValidator('param', v.object({ id: v.string(), appId: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/organisations/:id/applications/:appId/tags/:tag',
    sValidator('param', v.object({ id: v.string(), appId: v.string(), tag: v.string() })),
    sValidator('json', BodySchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/organisations/:id/applications/:appId/tags/:tag',
    sValidator('param', v.object({ id: v.string(), appId: v.string(), tag: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/organisations/:id/applications/:appId/vhosts',
    sValidator('param', v.object({ id: v.string(), appId: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/organisations/:id/applications/:appId/vhosts/favourite',
    sValidator('param', v.object({ id: v.string(), appId: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/organisations/:id/applications/:appId/vhosts/favourite',
    sValidator('param', v.object({ id: v.string(), appId: v.string() })),
    sValidator('json', VhostSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/organisations/:id/applications/:appId/vhosts/favourite',
    sValidator('param', v.object({ id: v.string(), appId: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/organisations/:id/applications/:appId/vhosts/:domain',
    sValidator('param', v.object({ id: v.string(), appId: v.string(), domain: v.string() })),
    sValidator('json', VhostSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/organisations/:id/applications/:appId/vhosts/:domain',
    sValidator('param', v.object({ id: v.string(), appId: v.string(), domain: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .put('/organisations/:id/avatar', sValidator('param', v.object({ id: v.string() })), (c) => { throw new Error('Not implemented') })
  .get('/organisations/:id/consumers', sValidator('param', v.object({ id: v.string() })), (c) => { throw new Error('Not implemented') })
  .post(
    '/organisations/:id/consumers',
    sValidator('param', v.object({ id: v.string() })),
    sValidator('json', WannabeConsumerSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/organisations/:id/consumers/:key',
    sValidator('param', v.object({ id: v.string(), key: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/organisations/:id/consumers/:key',
    sValidator('param', v.object({ id: v.string(), key: v.string() })),
    sValidator('json', WannabeConsumerSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/organisations/:id/consumers/:key',
    sValidator('param', v.object({ id: v.string(), key: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/organisations/:id/consumers/:key/secret',
    sValidator('param', v.object({ id: v.string(), key: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/organisations/:id/consumptions',
    sValidator('param', v.object({ id: v.string() })),
    sValidator(
      'query',
      v.partial(v.object({ appId: v.string(), from: v.string(), to: v.string() })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/organisations/:id/credits', sValidator('param', v.object({ id: v.string() })), (c) => { throw new Error('Not implemented') })
  .get(
    '/organisations/:id/deployments',
    sValidator('param', v.object({ id: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/organisations/:id/instances', sValidator('param', v.object({ id: v.string() })), (c) => { throw new Error('Not implemented') })
  .get('/organisations/:id/members', sValidator('param', v.object({ id: v.string() })), (c) => { throw new Error('Not implemented') })
  .post(
    '/organisations/:id/members',
    sValidator('param', v.object({ id: v.string() })),
    sValidator('query', v.partial(v.object({ invitationKey: v.string() }))),
    sValidator('json', Schema2Schema),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/organisations/:id/members/:userId',
    sValidator('param', v.object({ id: v.string(), userId: v.string() })),
    sValidator('json', Schema2Schema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/organisations/:id/members/:userId',
    sValidator('param', v.object({ id: v.string(), userId: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/organisations/:id/payment-info',
    sValidator('param', v.object({ id: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/organisations/:id/payments/billings',
    sValidator('param', v.object({ id: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/organisations/:id/payments/billings',
    sValidator('param', v.object({ id: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/organisations/:id/payments/billings/unpaid',
    sValidator('param', v.object({ id: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/organisations/:id/payments/billings/:bid',
    sValidator('param', v.object({ id: v.string(), bid: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/organisations/:id/payments/billings/:bid',
    sValidator('param', v.object({ id: v.string(), bid: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/organisations/:id/payments/billings/:bid',
    sValidator('param', v.object({ id: v.string(), bid: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/organisations/:id/payments/billings/:bid.pdf',
    sValidator('param', v.object({ id: v.string(), bid: v.string() })),
    sValidator('query', v.partial(v.object({ token: v.string() }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/organisations/:id/payments/fullprice/:price',
    sValidator('param', v.object({ id: v.string(), price: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/organisations/:id/payments/methods',
    sValidator('param', v.object({ id: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/organisations/:id/payments/methods',
    sValidator('param', v.object({ id: v.string() })),
    sValidator('json', BodySchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/organisations/:id/payments/methods/default',
    sValidator('param', v.object({ id: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/organisations/:id/payments/methods/default',
    sValidator('param', v.object({ id: v.string() })),
    sValidator('json', PaymentDataSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/organisations/:id/payments/methods/:mId',
    sValidator('param', v.object({ mId: v.string(), id: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/organisations/:id/payments/monthlyinvoice',
    sValidator('param', v.object({ id: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/organisations/:id/payments/monthlyinvoice/maxcredit',
    sValidator('param', v.object({ id: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/organisations/:id/payments/recurring',
    sValidator('param', v.object({ id: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/organisations/:id/payments/recurring',
    sValidator('param', v.object({ id: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
