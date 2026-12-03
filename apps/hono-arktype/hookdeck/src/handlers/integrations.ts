import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'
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
      type({
        'label?': type('string').describe('The integration label'),
        'provider?': IntegrationProviderSchema,
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/integrations',
    sValidator(
      'json',
      type({
        'label?': type('string').describe('Label of the integration'),
        'configs?': type(
          type(
            type(
              type(
                type(
                  type(type(HMACIntegrationConfigsSchema).or(APIKeyIntegrationConfigsSchema)).or(
                    HandledAPIKeyIntegrationConfigsSchema,
                  ),
                ).or(HandledHMACConfigsSchema),
              ).or(BasicAuthIntegrationConfigsSchema),
            ).or(ShopifyIntegrationConfigsSchema),
          ).or(VercelLogDrainsIntegrationConfigsSchema),
        )
          .or(type({ '+': 'reject' }))
          .describe('Decrypted Key/Value object of the associated configuration for that provider'),
        'provider?': IntegrationProviderSchema,
        'features?': type(IntegrationFeatureSchema)
          .array()
          .describe('List of features to enable (see features list above)'),
        '+': 'reject',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/integrations/:id',
    sValidator('param', type({ id: type('string').describe('Integration ID') })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/integrations/:id',
    sValidator('param', type({ id: type('string').describe('Integration ID') })),
    sValidator(
      'json',
      type({
        'label?': type('string').describe('Label of the integration'),
        'configs?': type(
          type(
            type(
              type(
                type(
                  type(type(HMACIntegrationConfigsSchema).or(APIKeyIntegrationConfigsSchema)).or(
                    HandledAPIKeyIntegrationConfigsSchema,
                  ),
                ).or(HandledHMACConfigsSchema),
              ).or(BasicAuthIntegrationConfigsSchema),
            ).or(ShopifyIntegrationConfigsSchema),
          ).or(VercelLogDrainsIntegrationConfigsSchema),
        )
          .or(type({ '+': 'reject' }))
          .describe('Decrypted Key/Value object of the associated configuration for that provider'),
        'provider?': IntegrationProviderSchema,
        'features?': type(IntegrationFeatureSchema)
          .array()
          .describe('List of features to enable (see features list above)'),
        '+': 'reject',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/integrations/:id',
    sValidator('param', type({ id: type('string').describe('Integration ID') })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/integrations/:id/attach/:source_id',
    sValidator(
      'param',
      type({
        id: type('string').describe('Integration ID'),
        source_id: type('string').describe('Source ID'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/integrations/:id/detach/:source_id',
    sValidator(
      'param',
      type({
        id: type('string').describe('Integration ID'),
        source_id: type('string').describe('Source ID'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
