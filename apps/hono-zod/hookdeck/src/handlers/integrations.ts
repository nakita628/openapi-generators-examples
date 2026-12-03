import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'
import {
  IntegrationProviderSchema,
  IntegrationFeatureSchema,
  HMACIntegrationConfigsSchema,
  APIKeyIntegrationConfigsSchema,
  HandledAPIKeyIntegrationConfigsSchema,
  HandledHMACConfigsSchema,
  BasicAuthIntegrationConfigsSchema,
  ShopifyIntegrationConfigsSchema,
  VercelLogDrainsIntegrationConfigsSchema,
} from '../components'

export const integrationsHandler = new Hono()
  .get(
    '/integrations',
    sValidator(
      'query',
      z.object({
        label: z.string().meta({ description: 'The integration label' }).exactOptional(),
        provider: IntegrationProviderSchema.exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/integrations',
    sValidator(
      'json',
      z.strictObject({
        label: z.string().meta({ description: 'Label of the integration' }).exactOptional(),
        configs: z
          .union([
            HMACIntegrationConfigsSchema,
            APIKeyIntegrationConfigsSchema,
            HandledAPIKeyIntegrationConfigsSchema,
            HandledHMACConfigsSchema,
            BasicAuthIntegrationConfigsSchema,
            ShopifyIntegrationConfigsSchema,
            VercelLogDrainsIntegrationConfigsSchema,
            z.strictObject({}),
          ])
          .meta({
            description:
              'Decrypted Key/Value object of the associated configuration for that provider',
          })
          .exactOptional(),
        provider: IntegrationProviderSchema.exactOptional(),
        features: z
          .array(IntegrationFeatureSchema)
          .meta({ description: 'List of features to enable (see features list above)' })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/integrations/:id',
    sValidator('param', z.object({ id: z.string().meta({ description: 'Integration ID' }) })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/integrations/:id',
    sValidator('param', z.object({ id: z.string().meta({ description: 'Integration ID' }) })),
    sValidator(
      'json',
      z.strictObject({
        label: z.string().meta({ description: 'Label of the integration' }).exactOptional(),
        configs: z
          .union([
            HMACIntegrationConfigsSchema,
            APIKeyIntegrationConfigsSchema,
            HandledAPIKeyIntegrationConfigsSchema,
            HandledHMACConfigsSchema,
            BasicAuthIntegrationConfigsSchema,
            ShopifyIntegrationConfigsSchema,
            VercelLogDrainsIntegrationConfigsSchema,
            z.strictObject({}),
          ])
          .meta({
            description:
              'Decrypted Key/Value object of the associated configuration for that provider',
          })
          .exactOptional(),
        provider: IntegrationProviderSchema.exactOptional(),
        features: z
          .array(IntegrationFeatureSchema)
          .meta({ description: 'List of features to enable (see features list above)' })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/integrations/:id',
    sValidator('param', z.object({ id: z.string().meta({ description: 'Integration ID' }) })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/integrations/:id/attach/:source_id',
    sValidator(
      'param',
      z.object({
        id: z.string().meta({ description: 'Integration ID' }),
        source_id: z.string().meta({ description: 'Source ID' }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/integrations/:id/detach/:source_id',
    sValidator(
      'param',
      z.object({
        id: z.string().meta({ description: 'Integration ID' }),
        source_id: z.string().meta({ description: 'Source ID' }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
