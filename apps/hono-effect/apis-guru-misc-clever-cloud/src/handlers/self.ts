import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { Schema } from 'effect'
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
  .put('/self', sValidator('json', Schema.toStandardSchemaV1(WannabeUserSchema)), (c) => { throw new Error('Not implemented') })
  .delete('/self', (c) => { throw new Error('Not implemented') })
  .get('/self/addons', (c) => { throw new Error('Not implemented') })
  .post(
    '/self/addons',
    sValidator('json', Schema.toStandardSchemaV1(WannabeAddonSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/self/addons/preorders',
    sValidator('json', Schema.toStandardSchemaV1(WannabeAddonSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/self/addons/:addonId',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ addonId: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/self/addons/:addonId',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ addonId: Schema.String }))),
    sValidator('json', Schema.toStandardSchemaV1(WannabeAddonSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/self/addons/:addonId',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ addonId: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/self/addons/:addonId/applications',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ addonId: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/self/addons/:addonId/env',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ addonId: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/self/addons/:addonId/plan',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ addonId: Schema.String }))),
    sValidator('json', Schema.toStandardSchemaV1(WannabePlanSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/self/addons/:addonId/sso',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ addonId: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/self/addons/:addonId/tags',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ addonId: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/self/addons/:addonId/tags/:tag',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ tag: Schema.String, addonId: Schema.String })),
    ),
    sValidator('json', Schema.toStandardSchemaV1(BodySchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/self/addons/:addonId/tags/:tag',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ tag: Schema.String, addonId: Schema.String })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/self/applications', (c) => { throw new Error('Not implemented') })
  .post(
    '/self/applications',
    sValidator('json', Schema.toStandardSchemaV1(WannabeApplicationSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/self/applications/:appId',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ appId: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/self/applications/:appId',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ appId: Schema.String }))),
    sValidator('json', Schema.toStandardSchemaV1(WannabeApplicationSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/self/applications/:appId',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ appId: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/self/applications/:appId/addons',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ appId: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/self/applications/:appId/addons',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ appId: Schema.String }))),
    sValidator('json', Schema.toStandardSchemaV1(BodySchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/self/applications/:appId/addons/env',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ appId: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/self/applications/:appId/addons/:addonId',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ appId: Schema.String, addonId: Schema.String })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/self/applications/:appId/branch',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ appId: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/self/applications/:appId/branches',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ appId: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/self/applications/:appId/buildflavor',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ appId: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/self/applications/:appId/dependencies',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ appId: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/self/applications/:appId/dependencies/env',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ appId: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/self/applications/:appId/dependencies/:dependencyId',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ dependencyId: Schema.String, appId: Schema.String }),
      ),
    ),
    sValidator('json', Schema.toStandardSchemaV1(WannabeApplicationSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/self/applications/:appId/dependencies/:dependencyId',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ dependencyId: Schema.String, appId: Schema.String }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/self/applications/:appId/dependents',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ appId: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/self/applications/:appId/deployments',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ appId: Schema.String }))),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          limit: Schema.optionalKey(Schema.String),
          offset: Schema.optionalKey(Schema.String),
          action: Schema.optionalKey(Schema.String),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/self/applications/:appId/deployments/:deploymentId',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ appId: Schema.String, deploymentId: Schema.String }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/self/applications/:appId/deployments/:deploymentId/instances',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ appId: Schema.String, deploymentId: Schema.String }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/self/applications/:appId/env',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ appId: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/self/applications/:appId/env',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ appId: Schema.String }))),
    sValidator('json', Schema.toStandardSchemaV1(WannabeEnvSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/self/applications/:appId/env/:envName',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ appId: Schema.String, envName: Schema.String })),
    ),
    sValidator('json', Schema.toStandardSchemaV1(WannabeEnvSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/self/applications/:appId/env/:envName',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ appId: Schema.String, envName: Schema.String })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/self/applications/:appId/exposed_env',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ appId: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/self/applications/:appId/exposed_env',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ appId: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/self/applications/:appId/instances',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ appId: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/self/applications/:appId/instances',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ appId: Schema.String }))),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(Schema.Struct({ commit: Schema.optionalKey(Schema.String) })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/self/applications/:appId/instances',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ appId: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/self/applications/:appId/instances/:instanceId',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ instanceId: Schema.String, appId: Schema.String })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/self/applications/:appId/tags',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ appId: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/self/applications/:appId/tags/:tag',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ appId: Schema.String, tag: Schema.String })),
    ),
    sValidator('json', Schema.toStandardSchemaV1(BodySchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/self/applications/:appId/tags/:tag',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ appId: Schema.String, tag: Schema.String })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/self/applications/:appId/vhosts',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ appId: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/self/applications/:appId/vhosts/favourite',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ appId: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/self/applications/:appId/vhosts/favourite',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ appId: Schema.String }))),
    sValidator('json', Schema.toStandardSchemaV1(VhostSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/self/applications/:appId/vhosts/favourite',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ appId: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/self/applications/:appId/vhosts/:domain',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ appId: Schema.String, domain: Schema.String })),
    ),
    sValidator('json', Schema.toStandardSchemaV1(VhostSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/self/applications/:appId/vhosts/:domain',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ appId: Schema.String, domain: Schema.String })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put('/self/avatar', sValidator('json', Schema.toStandardSchemaV1(AvatarSchema)), (c) => { throw new Error('Not implemented') })
  .put('/self/change_password', (c) => { throw new Error('Not implemented') })
  .get(
    '/self/cli_tokens',
    sValidator(
      'query',
      Schema.toStandardSchemaV1(Schema.Struct({ cli_token: Schema.optionalKey(Schema.String) })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/self/confirmation_email', (c) => { throw new Error('Not implemented') })
  .get('/self/consumers', (c) => { throw new Error('Not implemented') })
  .post(
    '/self/consumers',
    sValidator('json', Schema.toStandardSchemaV1(WannabeConsumerSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/self/consumers/:key',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ key: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/self/consumers/:key',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ key: Schema.String }))),
    sValidator('json', Schema.toStandardSchemaV1(WannabeConsumerSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/self/consumers/:key',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ key: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/self/consumers/:key/secret',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ key: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/self/consumptions',
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          appId: Schema.optionalKey(Schema.String),
          from: Schema.optionalKey(Schema.String),
          to: Schema.optionalKey(Schema.String),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/self/credits', (c) => { throw new Error('Not implemented') })
  .get('/self/emails', (c) => { throw new Error('Not implemented') })
  .put(
    '/self/emails/:email',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ email: Schema.String }))),
    sValidator('json', Schema.toStandardSchemaV1(BodySchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/self/emails/:email',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ email: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/self/id', (c) => { throw new Error('Not implemented') })
  .get('/self/instances', (c) => { throw new Error('Not implemented') })
  .get('/self/keys', (c) => { throw new Error('Not implemented') })
  .put(
    '/self/keys/:key',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ key: Schema.String }))),
    sValidator('json', Schema.toStandardSchemaV1(BodySchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/self/keys/:key',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ key: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/self/mfa/:kind',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ kind: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/self/mfa/:kind',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ kind: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/self/mfa/:kind',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ kind: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/self/mfa/:kind/backupcodes',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ kind: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/self/mfa/:kind/confirmation',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ kind: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/self/payment-info', (c) => { throw new Error('Not implemented') })
  .get('/self/payments/billings', (c) => { throw new Error('Not implemented') })
  .post('/self/payments/billings', (c) => { throw new Error('Not implemented') })
  .get(
    '/self/payments/billings/:bid',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ bid: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/self/payments/billings/:bid',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ bid: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/self/payments/billings/:bid',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ bid: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/self/payments/billings/:bid.pdf',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ bid: Schema.String }))),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(Schema.Struct({ token: Schema.optionalKey(Schema.String) })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/self/payments/fullprice/:price',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ price: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/self/payments/methods', (c) => { throw new Error('Not implemented') })
  .post('/self/payments/methods', (c) => { throw new Error('Not implemented') })
  .get('/self/payments/methods/default', (c) => { throw new Error('Not implemented') })
  .put('/self/payments/methods/default', (c) => { throw new Error('Not implemented') })
  .delete(
    '/self/payments/methods/:mId',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ mId: Schema.String }))),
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
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ token: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/self/validate_email',
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({ validationKey: Schema.optionalKey(Schema.String) }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
