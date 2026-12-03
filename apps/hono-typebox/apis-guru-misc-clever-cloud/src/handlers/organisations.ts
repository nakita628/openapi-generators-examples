import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type } from 'typebox'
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
    tbValidator('query', Type.Object({ user: Type.Optional(Type.String()) })),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/organisations', tbValidator('json', WannabeOrganisationSchema), (c) => { throw new Error('Not implemented') })
  .get('/organisations/:id', tbValidator('param', Type.Object({ id: Type.String() })), (c) => { throw new Error('Not implemented') })
  .put(
    '/organisations/:id',
    tbValidator('param', Type.Object({ id: Type.String() })),
    tbValidator('json', WannabeOrganisationSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete('/organisations/:id', tbValidator('param', Type.Object({ id: Type.String() })), (c) => { throw new Error('Not implemented') })
  .get(
    '/organisations/:id/addonproviders',
    tbValidator('param', Type.Object({ id: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/organisations/:id/addonproviders',
    tbValidator('param', Type.Object({ id: Type.String() })),
    tbValidator('json', WannabeAddonProviderSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/organisations/:id/addonproviders/:providerId',
    tbValidator('param', Type.Object({ id: Type.String(), providerId: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/organisations/:id/addonproviders/:providerId',
    tbValidator('param', Type.Object({ id: Type.String(), providerId: Type.String() })),
    tbValidator('json', WannabeAddonProviderSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/organisations/:id/addonproviders/:providerId',
    tbValidator('param', Type.Object({ id: Type.String(), providerId: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/organisations/:id/addonproviders/:providerId/features',
    tbValidator('param', Type.Object({ id: Type.String(), providerId: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/organisations/:id/addonproviders/:providerId/features',
    tbValidator('param', Type.Object({ id: Type.String(), providerId: Type.String() })),
    tbValidator('json', WannabeFeatureSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/organisations/:id/addonproviders/:providerId/features/:featureId',
    tbValidator(
      'param',
      Type.Object({ id: Type.String(), featureId: Type.String(), providerId: Type.String() }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/organisations/:id/addonproviders/:providerId/plans',
    tbValidator('param', Type.Object({ id: Type.String(), providerId: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/organisations/:id/addonproviders/:providerId/plans',
    tbValidator('param', Type.Object({ id: Type.String(), providerId: Type.String() })),
    tbValidator('json', WannabePlanSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/organisations/:id/addonproviders/:providerId/plans/:planId',
    tbValidator(
      'param',
      Type.Object({ id: Type.String(), providerId: Type.String(), planId: Type.String() }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/organisations/:id/addonproviders/:providerId/plans/:planId',
    tbValidator(
      'param',
      Type.Object({ id: Type.String(), providerId: Type.String(), planId: Type.String() }),
    ),
    tbValidator('json', WannabePlanSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/organisations/:id/addonproviders/:providerId/plans/:planId',
    tbValidator(
      'param',
      Type.Object({ id: Type.String(), providerId: Type.String(), planId: Type.String() }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/organisations/:id/addonproviders/:providerId/plans/:planId/features/:featureName',
    tbValidator(
      'param',
      Type.Object({
        id: Type.String(),
        featureName: Type.String(),
        providerId: Type.String(),
        planId: Type.String(),
      }),
    ),
    tbValidator('json', WannabePlanFeatureSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/organisations/:id/addonproviders/:providerId/plans/:planId/features/:featureName',
    tbValidator(
      'param',
      Type.Object({
        id: Type.String(),
        featureName: Type.String(),
        providerId: Type.String(),
        planId: Type.String(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/organisations/:id/addonproviders/:providerId/sso',
    tbValidator('param', Type.Object({ providerId: Type.String(), id: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/organisations/:id/addonproviders/:providerId/tags',
    tbValidator('param', Type.Object({ id: Type.String(), providerId: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/organisations/:id/addonproviders/:providerId/testers',
    tbValidator('param', Type.Object({ id: Type.String(), providerId: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/organisations/:id/addons',
    tbValidator('param', Type.Object({ id: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/organisations/:id/addons',
    tbValidator('param', Type.Object({ id: Type.String() })),
    tbValidator('json', WannabeAddonSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/organisations/:id/addons/preorders',
    tbValidator('param', Type.Object({ id: Type.String() })),
    tbValidator('json', WannabeAddonSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/organisations/:id/addons/:addonId',
    tbValidator('param', Type.Object({ id: Type.String(), addonId: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/organisations/:id/addons/:addonId',
    tbValidator('param', Type.Object({ id: Type.String(), addonId: Type.String() })),
    tbValidator('json', WannabeAddonSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/organisations/:id/addons/:addonId',
    tbValidator('param', Type.Object({ id: Type.String(), addonId: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/organisations/:id/addons/:addonId/applications',
    tbValidator('param', Type.Object({ id: Type.String(), addonId: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/organisations/:id/addons/:addonId/env',
    tbValidator('param', Type.Object({ id: Type.String(), addonId: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/organisations/:id/addons/:addonId/instances',
    tbValidator('param', Type.Object({ id: Type.String(), addonId: Type.String() })),
    tbValidator(
      'query',
      Type.Object({
        deploymentId: Type.Optional(Type.String()),
        withDeleted: Type.Optional(Type.String()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/organisations/:id/addons/:addonId/instances/:instanceId',
    tbValidator(
      'param',
      Type.Object({ instanceId: Type.String(), id: Type.String(), addonId: Type.String() }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/organisations/:id/addons/:addonId/migrations',
    tbValidator('param', Type.Object({ id: Type.String(), addonId: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/organisations/:id/addons/:addonId/migrations',
    tbValidator('param', Type.Object({ id: Type.String(), addonId: Type.String() })),
    tbValidator(
      'json',
      Type.Object({
        planId: Type.Optional(
          Type.String({
            description: 'Id of the new plan. E.g. "plan_acddc485-79c2-4c6b-a617-c92a06c0cb0b"',
          }),
        ),
        region: Type.Optional(Type.String({ description: 'New region. E.g. "EU", "US", "Par2"' })),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/organisations/:id/addons/:addonId/migrations/:migrationId',
    tbValidator(
      'param',
      Type.Object({ migrationId: Type.String(), id: Type.String(), addonId: Type.String() }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/organisations/:id/addons/:addonId/sso',
    tbValidator('param', Type.Object({ id: Type.String(), addonId: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/organisations/:id/addons/:addonId/tags',
    tbValidator('param', Type.Object({ id: Type.String(), addonId: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/organisations/:id/addons/:addonId/tags/:tag',
    tbValidator(
      'param',
      Type.Object({ id: Type.String(), tag: Type.String(), addonId: Type.String() }),
    ),
    tbValidator('json', BodySchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/organisations/:id/addons/:addonId/tags/:tag',
    tbValidator(
      'param',
      Type.Object({ id: Type.String(), tag: Type.String(), addonId: Type.String() }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/organisations/:id/applications',
    tbValidator('param', Type.Object({ id: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/organisations/:id/applications',
    tbValidator('param', Type.Object({ id: Type.String() })),
    tbValidator('json', WannabeApplicationSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/organisations/:id/applications/:appId',
    tbValidator('param', Type.Object({ id: Type.String(), appId: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/organisations/:id/applications/:appId',
    tbValidator('param', Type.Object({ id: Type.String(), appId: Type.String() })),
    tbValidator('json', WannabeApplicationSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/organisations/:id/applications/:appId',
    tbValidator('param', Type.Object({ id: Type.String(), appId: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/organisations/:id/applications/:appId/addons',
    tbValidator('param', Type.Object({ id: Type.String(), appId: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/organisations/:id/applications/:appId/addons',
    tbValidator('param', Type.Object({ id: Type.String(), appId: Type.String() })),
    tbValidator('json', BodySchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/organisations/:id/applications/:appId/addons/env',
    tbValidator('param', Type.Object({ id: Type.String(), appId: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/organisations/:id/applications/:appId/addons/:addonId',
    tbValidator(
      'param',
      Type.Object({ id: Type.String(), appId: Type.String(), addonId: Type.String() }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/organisations/:id/applications/:appId/branch',
    tbValidator('param', Type.Object({ appId: Type.String(), id: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/organisations/:id/applications/:appId/branches',
    tbValidator('param', Type.Object({ appId: Type.String(), id: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/organisations/:id/applications/:appId/buildflavor',
    tbValidator('param', Type.Object({ appId: Type.String(), id: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/organisations/:id/applications/:appId/dependencies',
    tbValidator('param', Type.Object({ appId: Type.String(), id: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/organisations/:id/applications/:appId/dependencies/env',
    tbValidator('param', Type.Object({ appId: Type.String(), id: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/organisations/:id/applications/:appId/dependencies/:dependencyId',
    tbValidator(
      'param',
      Type.Object({ dependencyId: Type.String(), appId: Type.String(), id: Type.String() }),
    ),
    tbValidator('json', BodySchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/organisations/:id/applications/:appId/dependencies/:dependencyId',
    tbValidator(
      'param',
      Type.Object({ dependencyId: Type.String(), appId: Type.String(), id: Type.String() }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/organisations/:id/applications/:appId/dependents',
    tbValidator('param', Type.Object({ appId: Type.String(), id: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/organisations/:id/applications/:appId/deployments',
    tbValidator('param', Type.Object({ id: Type.String(), appId: Type.String() })),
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
    '/organisations/:id/applications/:appId/deployments/:deploymentId',
    tbValidator(
      'param',
      Type.Object({ appId: Type.String(), deploymentId: Type.String(), id: Type.String() }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/organisations/:id/applications/:appId/deployments/:deploymentId/instances',
    tbValidator(
      'param',
      Type.Object({ id: Type.String(), appId: Type.String(), deploymentId: Type.String() }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/organisations/:id/applications/:appId/env',
    tbValidator('param', Type.Object({ id: Type.String(), appId: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/organisations/:id/applications/:appId/env',
    tbValidator('param', Type.Object({ id: Type.String(), appId: Type.String() })),
    tbValidator('json', WannabeEnvSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/organisations/:id/applications/:appId/env/:envName',
    tbValidator(
      'param',
      Type.Object({ id: Type.String(), appId: Type.String(), envName: Type.String() }),
    ),
    tbValidator('json', WannabeEnvSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/organisations/:id/applications/:appId/env/:envName',
    tbValidator(
      'param',
      Type.Object({ id: Type.String(), appId: Type.String(), envName: Type.String() }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/organisations/:id/applications/:appId/exposed_env',
    tbValidator('param', Type.Object({ appId: Type.String(), id: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/organisations/:id/applications/:appId/exposed_env',
    tbValidator('param', Type.Object({ appId: Type.String(), id: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/organisations/:id/applications/:appId/instances',
    tbValidator('param', Type.Object({ id: Type.String(), appId: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/organisations/:id/applications/:appId/instances',
    tbValidator('param', Type.Object({ id: Type.String(), appId: Type.String() })),
    tbValidator('query', Type.Object({ commit: Type.Optional(Type.String()) })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/organisations/:id/applications/:appId/instances',
    tbValidator('param', Type.Object({ id: Type.String(), appId: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/organisations/:id/applications/:appId/instances/:instanceId',
    tbValidator(
      'param',
      Type.Object({ instanceId: Type.String(), appId: Type.String(), id: Type.String() }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/organisations/:id/applications/:appId/tags',
    tbValidator('param', Type.Object({ id: Type.String(), appId: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/organisations/:id/applications/:appId/tags/:tag',
    tbValidator(
      'param',
      Type.Object({ id: Type.String(), appId: Type.String(), tag: Type.String() }),
    ),
    tbValidator('json', BodySchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/organisations/:id/applications/:appId/tags/:tag',
    tbValidator(
      'param',
      Type.Object({ id: Type.String(), appId: Type.String(), tag: Type.String() }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/organisations/:id/applications/:appId/vhosts',
    tbValidator('param', Type.Object({ id: Type.String(), appId: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/organisations/:id/applications/:appId/vhosts/favourite',
    tbValidator('param', Type.Object({ id: Type.String(), appId: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/organisations/:id/applications/:appId/vhosts/favourite',
    tbValidator('param', Type.Object({ id: Type.String(), appId: Type.String() })),
    tbValidator('json', VhostSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/organisations/:id/applications/:appId/vhosts/favourite',
    tbValidator('param', Type.Object({ id: Type.String(), appId: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/organisations/:id/applications/:appId/vhosts/:domain',
    tbValidator(
      'param',
      Type.Object({ id: Type.String(), appId: Type.String(), domain: Type.String() }),
    ),
    tbValidator('json', VhostSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/organisations/:id/applications/:appId/vhosts/:domain',
    tbValidator(
      'param',
      Type.Object({ id: Type.String(), appId: Type.String(), domain: Type.String() }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/organisations/:id/avatar',
    tbValidator('param', Type.Object({ id: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/organisations/:id/consumers',
    tbValidator('param', Type.Object({ id: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/organisations/:id/consumers',
    tbValidator('param', Type.Object({ id: Type.String() })),
    tbValidator('json', WannabeConsumerSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/organisations/:id/consumers/:key',
    tbValidator('param', Type.Object({ id: Type.String(), key: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/organisations/:id/consumers/:key',
    tbValidator('param', Type.Object({ id: Type.String(), key: Type.String() })),
    tbValidator('json', WannabeConsumerSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/organisations/:id/consumers/:key',
    tbValidator('param', Type.Object({ id: Type.String(), key: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/organisations/:id/consumers/:key/secret',
    tbValidator('param', Type.Object({ id: Type.String(), key: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/organisations/:id/consumptions',
    tbValidator('param', Type.Object({ id: Type.String() })),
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
  .get(
    '/organisations/:id/credits',
    tbValidator('param', Type.Object({ id: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/organisations/:id/deployments',
    tbValidator('param', Type.Object({ id: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/organisations/:id/instances',
    tbValidator('param', Type.Object({ id: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/organisations/:id/members',
    tbValidator('param', Type.Object({ id: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/organisations/:id/members',
    tbValidator('param', Type.Object({ id: Type.String() })),
    tbValidator('query', Type.Object({ invitationKey: Type.Optional(Type.String()) })),
    tbValidator('json', Schema2Schema),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/organisations/:id/members/:userId',
    tbValidator('param', Type.Object({ id: Type.String(), userId: Type.String() })),
    tbValidator('json', Schema2Schema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/organisations/:id/members/:userId',
    tbValidator('param', Type.Object({ id: Type.String(), userId: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/organisations/:id/payment-info',
    tbValidator('param', Type.Object({ id: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/organisations/:id/payments/billings',
    tbValidator('param', Type.Object({ id: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/organisations/:id/payments/billings',
    tbValidator('param', Type.Object({ id: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/organisations/:id/payments/billings/unpaid',
    tbValidator('param', Type.Object({ id: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/organisations/:id/payments/billings/:bid',
    tbValidator('param', Type.Object({ id: Type.String(), bid: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/organisations/:id/payments/billings/:bid',
    tbValidator('param', Type.Object({ id: Type.String(), bid: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/organisations/:id/payments/billings/:bid',
    tbValidator('param', Type.Object({ id: Type.String(), bid: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/organisations/:id/payments/billings/:bid.pdf',
    tbValidator('param', Type.Object({ id: Type.String(), bid: Type.String() })),
    tbValidator('query', Type.Object({ token: Type.Optional(Type.String()) })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/organisations/:id/payments/fullprice/:price',
    tbValidator('param', Type.Object({ id: Type.String(), price: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/organisations/:id/payments/methods',
    tbValidator('param', Type.Object({ id: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/organisations/:id/payments/methods',
    tbValidator('param', Type.Object({ id: Type.String() })),
    tbValidator('json', BodySchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/organisations/:id/payments/methods/default',
    tbValidator('param', Type.Object({ id: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/organisations/:id/payments/methods/default',
    tbValidator('param', Type.Object({ id: Type.String() })),
    tbValidator('json', PaymentDataSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/organisations/:id/payments/methods/:mId',
    tbValidator('param', Type.Object({ mId: Type.String(), id: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/organisations/:id/payments/monthlyinvoice',
    tbValidator('param', Type.Object({ id: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/organisations/:id/payments/monthlyinvoice/maxcredit',
    tbValidator('param', Type.Object({ id: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/organisations/:id/payments/recurring',
    tbValidator('param', Type.Object({ id: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/organisations/:id/payments/recurring',
    tbValidator('param', Type.Object({ id: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
