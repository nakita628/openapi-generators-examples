import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type } from 'typebox'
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
    tbValidator(
      'query',
      Type.Object({
        label: Type.Optional(Type.String({ description: 'The integration label' })),
        provider: Type.Optional(IntegrationProviderSchema),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/integrations',
    tbValidator(
      'json',
      Type.Object(
        {
          label: Type.Optional(Type.String({ description: 'Label of the integration' })),
          configs: Type.Optional(
            Type.Union(
              [
                HMACIntegrationConfigsSchema,
                APIKeyIntegrationConfigsSchema,
                HandledAPIKeyIntegrationConfigsSchema,
                HandledHMACConfigsSchema,
                BasicAuthIntegrationConfigsSchema,
                ShopifyIntegrationConfigsSchema,
                VercelLogDrainsIntegrationConfigsSchema,
                Type.Object({}, { additionalProperties: false }),
              ],
              {
                description:
                  'Decrypted Key/Value object of the associated configuration for that provider',
              },
            ),
          ),
          provider: Type.Optional(IntegrationProviderSchema),
          features: Type.Optional(
            Type.Array(IntegrationFeatureSchema, {
              description: 'List of features to enable (see features list above)',
            }),
          ),
        },
        { additionalProperties: false },
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/integrations/:id',
    tbValidator('param', Type.Object({ id: Type.String({ description: 'Integration ID' }) })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/integrations/:id',
    tbValidator('param', Type.Object({ id: Type.String({ description: 'Integration ID' }) })),
    tbValidator(
      'json',
      Type.Object(
        {
          label: Type.Optional(Type.String({ description: 'Label of the integration' })),
          configs: Type.Optional(
            Type.Union(
              [
                HMACIntegrationConfigsSchema,
                APIKeyIntegrationConfigsSchema,
                HandledAPIKeyIntegrationConfigsSchema,
                HandledHMACConfigsSchema,
                BasicAuthIntegrationConfigsSchema,
                ShopifyIntegrationConfigsSchema,
                VercelLogDrainsIntegrationConfigsSchema,
                Type.Object({}, { additionalProperties: false }),
              ],
              {
                description:
                  'Decrypted Key/Value object of the associated configuration for that provider',
              },
            ),
          ),
          provider: Type.Optional(IntegrationProviderSchema),
          features: Type.Optional(
            Type.Array(IntegrationFeatureSchema, {
              description: 'List of features to enable (see features list above)',
            }),
          ),
        },
        { additionalProperties: false },
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/integrations/:id',
    tbValidator('param', Type.Object({ id: Type.String({ description: 'Integration ID' }) })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/integrations/:id/attach/:source_id',
    tbValidator(
      'param',
      Type.Object({
        id: Type.String({ description: 'Integration ID' }),
        source_id: Type.String({ description: 'Source ID' }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/integrations/:id/detach/:source_id',
    tbValidator(
      'param',
      Type.Object({
        id: Type.String({ description: 'Integration ID' }),
        source_id: Type.String({ description: 'Source ID' }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
