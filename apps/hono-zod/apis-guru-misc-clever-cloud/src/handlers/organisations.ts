import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'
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
  .get(
    '/organisations',
    sValidator('query', z.object({ user: z.string().exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/organisations', sValidator('json', WannabeOrganisationSchema), (c) => { throw new Error('Not implemented') })
  .get('/organisations/:id', sValidator('param', z.object({ id: z.string() })), (c) => { throw new Error('Not implemented') })
  .put(
    '/organisations/:id',
    sValidator('param', z.object({ id: z.string() })),
    sValidator('json', WannabeOrganisationSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete('/organisations/:id', sValidator('param', z.object({ id: z.string() })), (c) => { throw new Error('Not implemented') })
  .get(
    '/organisations/:id/addonproviders',
    sValidator('param', z.object({ id: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/organisations/:id/addonproviders',
    sValidator('param', z.object({ id: z.string() })),
    sValidator('json', WannabeAddonProviderSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/organisations/:id/addonproviders/:providerId',
    sValidator('param', z.object({ id: z.string(), providerId: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/organisations/:id/addonproviders/:providerId',
    sValidator('param', z.object({ id: z.string(), providerId: z.string() })),
    sValidator('json', WannabeAddonProviderSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/organisations/:id/addonproviders/:providerId',
    sValidator('param', z.object({ id: z.string(), providerId: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/organisations/:id/addonproviders/:providerId/features',
    sValidator('param', z.object({ id: z.string(), providerId: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/organisations/:id/addonproviders/:providerId/features',
    sValidator('param', z.object({ id: z.string(), providerId: z.string() })),
    sValidator('json', WannabeFeatureSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/organisations/:id/addonproviders/:providerId/features/:featureId',
    sValidator(
      'param',
      z.object({ id: z.string(), featureId: z.string(), providerId: z.string() }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/organisations/:id/addonproviders/:providerId/plans',
    sValidator('param', z.object({ id: z.string(), providerId: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/organisations/:id/addonproviders/:providerId/plans',
    sValidator('param', z.object({ id: z.string(), providerId: z.string() })),
    sValidator('json', WannabePlanSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/organisations/:id/addonproviders/:providerId/plans/:planId',
    sValidator('param', z.object({ id: z.string(), providerId: z.string(), planId: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/organisations/:id/addonproviders/:providerId/plans/:planId',
    sValidator('param', z.object({ id: z.string(), providerId: z.string(), planId: z.string() })),
    sValidator('json', WannabePlanSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/organisations/:id/addonproviders/:providerId/plans/:planId',
    sValidator('param', z.object({ id: z.string(), providerId: z.string(), planId: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/organisations/:id/addonproviders/:providerId/plans/:planId/features/:featureName',
    sValidator(
      'param',
      z.object({
        id: z.string(),
        featureName: z.string(),
        providerId: z.string(),
        planId: z.string(),
      }),
    ),
    sValidator('json', WannabePlanFeatureSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/organisations/:id/addonproviders/:providerId/plans/:planId/features/:featureName',
    sValidator(
      'param',
      z.object({
        id: z.string(),
        featureName: z.string(),
        providerId: z.string(),
        planId: z.string(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/organisations/:id/addonproviders/:providerId/sso',
    sValidator('param', z.object({ providerId: z.string(), id: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/organisations/:id/addonproviders/:providerId/tags',
    sValidator('param', z.object({ id: z.string(), providerId: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/organisations/:id/addonproviders/:providerId/testers',
    sValidator('param', z.object({ id: z.string(), providerId: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/organisations/:id/addons', sValidator('param', z.object({ id: z.string() })), (c) => { throw new Error('Not implemented') })
  .post(
    '/organisations/:id/addons',
    sValidator('param', z.object({ id: z.string() })),
    sValidator('json', WannabeAddonSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/organisations/:id/addons/preorders',
    sValidator('param', z.object({ id: z.string() })),
    sValidator('json', WannabeAddonSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/organisations/:id/addons/:addonId',
    sValidator('param', z.object({ id: z.string(), addonId: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/organisations/:id/addons/:addonId',
    sValidator('param', z.object({ id: z.string(), addonId: z.string() })),
    sValidator('json', WannabeAddonSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/organisations/:id/addons/:addonId',
    sValidator('param', z.object({ id: z.string(), addonId: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/organisations/:id/addons/:addonId/applications',
    sValidator('param', z.object({ id: z.string(), addonId: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/organisations/:id/addons/:addonId/env',
    sValidator('param', z.object({ id: z.string(), addonId: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/organisations/:id/addons/:addonId/instances',
    sValidator('param', z.object({ id: z.string(), addonId: z.string() })),
    sValidator(
      'query',
      z.object({
        deploymentId: z.string().exactOptional(),
        withDeleted: z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/organisations/:id/addons/:addonId/instances/:instanceId',
    sValidator('param', z.object({ instanceId: z.string(), id: z.string(), addonId: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/organisations/:id/addons/:addonId/migrations',
    sValidator('param', z.object({ id: z.string(), addonId: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/organisations/:id/addons/:addonId/migrations',
    sValidator('param', z.object({ id: z.string(), addonId: z.string() })),
    sValidator(
      'json',
      z.object({
        planId: z
          .string()
          .meta({
            description: 'Id of the new plan. E.g. "plan_acddc485-79c2-4c6b-a617-c92a06c0cb0b"',
          })
          .exactOptional(),
        region: z
          .string()
          .meta({ description: 'New region. E.g. "EU", "US", "Par2"' })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/organisations/:id/addons/:addonId/migrations/:migrationId',
    sValidator('param', z.object({ migrationId: z.string(), id: z.string(), addonId: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/organisations/:id/addons/:addonId/sso',
    sValidator('param', z.object({ id: z.string(), addonId: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/organisations/:id/addons/:addonId/tags',
    sValidator('param', z.object({ id: z.string(), addonId: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/organisations/:id/addons/:addonId/tags/:tag',
    sValidator('param', z.object({ id: z.string(), tag: z.string(), addonId: z.string() })),
    sValidator('json', BodySchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/organisations/:id/addons/:addonId/tags/:tag',
    sValidator('param', z.object({ id: z.string(), tag: z.string(), addonId: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/organisations/:id/applications',
    sValidator('param', z.object({ id: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/organisations/:id/applications',
    sValidator('param', z.object({ id: z.string() })),
    sValidator('json', WannabeApplicationSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/organisations/:id/applications/:appId',
    sValidator('param', z.object({ id: z.string(), appId: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/organisations/:id/applications/:appId',
    sValidator('param', z.object({ id: z.string(), appId: z.string() })),
    sValidator('json', WannabeApplicationSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/organisations/:id/applications/:appId',
    sValidator('param', z.object({ id: z.string(), appId: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/organisations/:id/applications/:appId/addons',
    sValidator('param', z.object({ id: z.string(), appId: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/organisations/:id/applications/:appId/addons',
    sValidator('param', z.object({ id: z.string(), appId: z.string() })),
    sValidator('json', BodySchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/organisations/:id/applications/:appId/addons/env',
    sValidator('param', z.object({ id: z.string(), appId: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/organisations/:id/applications/:appId/addons/:addonId',
    sValidator('param', z.object({ id: z.string(), appId: z.string(), addonId: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/organisations/:id/applications/:appId/branch',
    sValidator('param', z.object({ appId: z.string(), id: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/organisations/:id/applications/:appId/branches',
    sValidator('param', z.object({ appId: z.string(), id: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/organisations/:id/applications/:appId/buildflavor',
    sValidator('param', z.object({ appId: z.string(), id: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/organisations/:id/applications/:appId/dependencies',
    sValidator('param', z.object({ appId: z.string(), id: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/organisations/:id/applications/:appId/dependencies/env',
    sValidator('param', z.object({ appId: z.string(), id: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/organisations/:id/applications/:appId/dependencies/:dependencyId',
    sValidator('param', z.object({ dependencyId: z.string(), appId: z.string(), id: z.string() })),
    sValidator('json', BodySchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/organisations/:id/applications/:appId/dependencies/:dependencyId',
    sValidator('param', z.object({ dependencyId: z.string(), appId: z.string(), id: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/organisations/:id/applications/:appId/dependents',
    sValidator('param', z.object({ appId: z.string(), id: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/organisations/:id/applications/:appId/deployments',
    sValidator('param', z.object({ id: z.string(), appId: z.string() })),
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
    '/organisations/:id/applications/:appId/deployments/:deploymentId',
    sValidator('param', z.object({ appId: z.string(), deploymentId: z.string(), id: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/organisations/:id/applications/:appId/deployments/:deploymentId/instances',
    sValidator('param', z.object({ id: z.string(), appId: z.string(), deploymentId: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/organisations/:id/applications/:appId/env',
    sValidator('param', z.object({ id: z.string(), appId: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/organisations/:id/applications/:appId/env',
    sValidator('param', z.object({ id: z.string(), appId: z.string() })),
    sValidator('json', WannabeEnvSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/organisations/:id/applications/:appId/env/:envName',
    sValidator('param', z.object({ id: z.string(), appId: z.string(), envName: z.string() })),
    sValidator('json', WannabeEnvSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/organisations/:id/applications/:appId/env/:envName',
    sValidator('param', z.object({ id: z.string(), appId: z.string(), envName: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/organisations/:id/applications/:appId/exposed_env',
    sValidator('param', z.object({ appId: z.string(), id: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/organisations/:id/applications/:appId/exposed_env',
    sValidator('param', z.object({ appId: z.string(), id: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/organisations/:id/applications/:appId/instances',
    sValidator('param', z.object({ id: z.string(), appId: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/organisations/:id/applications/:appId/instances',
    sValidator('param', z.object({ id: z.string(), appId: z.string() })),
    sValidator('query', z.object({ commit: z.string().exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/organisations/:id/applications/:appId/instances',
    sValidator('param', z.object({ id: z.string(), appId: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/organisations/:id/applications/:appId/instances/:instanceId',
    sValidator('param', z.object({ instanceId: z.string(), appId: z.string(), id: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/organisations/:id/applications/:appId/tags',
    sValidator('param', z.object({ id: z.string(), appId: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/organisations/:id/applications/:appId/tags/:tag',
    sValidator('param', z.object({ id: z.string(), appId: z.string(), tag: z.string() })),
    sValidator('json', BodySchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/organisations/:id/applications/:appId/tags/:tag',
    sValidator('param', z.object({ id: z.string(), appId: z.string(), tag: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/organisations/:id/applications/:appId/vhosts',
    sValidator('param', z.object({ id: z.string(), appId: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/organisations/:id/applications/:appId/vhosts/favourite',
    sValidator('param', z.object({ id: z.string(), appId: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/organisations/:id/applications/:appId/vhosts/favourite',
    sValidator('param', z.object({ id: z.string(), appId: z.string() })),
    sValidator('json', VhostSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/organisations/:id/applications/:appId/vhosts/favourite',
    sValidator('param', z.object({ id: z.string(), appId: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/organisations/:id/applications/:appId/vhosts/:domain',
    sValidator('param', z.object({ id: z.string(), appId: z.string(), domain: z.string() })),
    sValidator('json', VhostSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/organisations/:id/applications/:appId/vhosts/:domain',
    sValidator('param', z.object({ id: z.string(), appId: z.string(), domain: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .put('/organisations/:id/avatar', sValidator('param', z.object({ id: z.string() })), (c) => { throw new Error('Not implemented') })
  .get('/organisations/:id/consumers', sValidator('param', z.object({ id: z.string() })), (c) => { throw new Error('Not implemented') })
  .post(
    '/organisations/:id/consumers',
    sValidator('param', z.object({ id: z.string() })),
    sValidator('json', WannabeConsumerSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/organisations/:id/consumers/:key',
    sValidator('param', z.object({ id: z.string(), key: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/organisations/:id/consumers/:key',
    sValidator('param', z.object({ id: z.string(), key: z.string() })),
    sValidator('json', WannabeConsumerSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/organisations/:id/consumers/:key',
    sValidator('param', z.object({ id: z.string(), key: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/organisations/:id/consumers/:key/secret',
    sValidator('param', z.object({ id: z.string(), key: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/organisations/:id/consumptions',
    sValidator('param', z.object({ id: z.string() })),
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
  .get('/organisations/:id/credits', sValidator('param', z.object({ id: z.string() })), (c) => { throw new Error('Not implemented') })
  .get(
    '/organisations/:id/deployments',
    sValidator('param', z.object({ id: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/organisations/:id/instances', sValidator('param', z.object({ id: z.string() })), (c) => { throw new Error('Not implemented') })
  .get('/organisations/:id/members', sValidator('param', z.object({ id: z.string() })), (c) => { throw new Error('Not implemented') })
  .post(
    '/organisations/:id/members',
    sValidator('param', z.object({ id: z.string() })),
    sValidator('query', z.object({ invitationKey: z.string().exactOptional() })),
    sValidator('json', Schema2Schema),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/organisations/:id/members/:userId',
    sValidator('param', z.object({ id: z.string(), userId: z.string() })),
    sValidator('json', Schema2Schema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/organisations/:id/members/:userId',
    sValidator('param', z.object({ id: z.string(), userId: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/organisations/:id/payment-info',
    sValidator('param', z.object({ id: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/organisations/:id/payments/billings',
    sValidator('param', z.object({ id: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/organisations/:id/payments/billings',
    sValidator('param', z.object({ id: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/organisations/:id/payments/billings/unpaid',
    sValidator('param', z.object({ id: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/organisations/:id/payments/billings/:bid',
    sValidator('param', z.object({ id: z.string(), bid: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/organisations/:id/payments/billings/:bid',
    sValidator('param', z.object({ id: z.string(), bid: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/organisations/:id/payments/billings/:bid',
    sValidator('param', z.object({ id: z.string(), bid: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/organisations/:id/payments/billings/:bid.pdf',
    sValidator('param', z.object({ id: z.string(), bid: z.string() })),
    sValidator('query', z.object({ token: z.string().exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/organisations/:id/payments/fullprice/:price',
    sValidator('param', z.object({ id: z.string(), price: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/organisations/:id/payments/methods',
    sValidator('param', z.object({ id: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/organisations/:id/payments/methods',
    sValidator('param', z.object({ id: z.string() })),
    sValidator('json', BodySchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/organisations/:id/payments/methods/default',
    sValidator('param', z.object({ id: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/organisations/:id/payments/methods/default',
    sValidator('param', z.object({ id: z.string() })),
    sValidator('json', PaymentDataSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/organisations/:id/payments/methods/:mId',
    sValidator('param', z.object({ mId: z.string(), id: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/organisations/:id/payments/monthlyinvoice',
    sValidator('param', z.object({ id: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/organisations/:id/payments/monthlyinvoice/maxcredit',
    sValidator('param', z.object({ id: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/organisations/:id/payments/recurring',
    sValidator('param', z.object({ id: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/organisations/:id/payments/recurring',
    sValidator('param', z.object({ id: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
