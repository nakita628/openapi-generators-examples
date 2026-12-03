import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'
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
      v.partial(
        v.object({
          label: v.pipe(v.string(), v.description('The integration label')),
          provider: IntegrationProviderSchema,
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/integrations',
    sValidator(
      'json',
      v.partial(
        v.strictObject({
          label: v.pipe(v.string(), v.description('Label of the integration')),
          configs: v.pipe(
            v.union([
              HMACIntegrationConfigsSchema,
              APIKeyIntegrationConfigsSchema,
              HandledAPIKeyIntegrationConfigsSchema,
              HandledHMACConfigsSchema,
              BasicAuthIntegrationConfigsSchema,
              ShopifyIntegrationConfigsSchema,
              VercelLogDrainsIntegrationConfigsSchema,
              v.partial(v.strictObject({})),
            ]),
            v.description(
              'Decrypted Key/Value object of the associated configuration for that provider',
            ),
          ),
          provider: IntegrationProviderSchema,
          features: v.pipe(
            v.array(IntegrationFeatureSchema),
            v.description('List of features to enable (see features list above)'),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/integrations/:id',
    sValidator('param', v.object({ id: v.pipe(v.string(), v.description('Integration ID')) })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/integrations/:id',
    sValidator('param', v.object({ id: v.pipe(v.string(), v.description('Integration ID')) })),
    sValidator(
      'json',
      v.partial(
        v.strictObject({
          label: v.pipe(v.string(), v.description('Label of the integration')),
          configs: v.pipe(
            v.union([
              HMACIntegrationConfigsSchema,
              APIKeyIntegrationConfigsSchema,
              HandledAPIKeyIntegrationConfigsSchema,
              HandledHMACConfigsSchema,
              BasicAuthIntegrationConfigsSchema,
              ShopifyIntegrationConfigsSchema,
              VercelLogDrainsIntegrationConfigsSchema,
              v.partial(v.strictObject({})),
            ]),
            v.description(
              'Decrypted Key/Value object of the associated configuration for that provider',
            ),
          ),
          provider: IntegrationProviderSchema,
          features: v.pipe(
            v.array(IntegrationFeatureSchema),
            v.description('List of features to enable (see features list above)'),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/integrations/:id',
    sValidator('param', v.object({ id: v.pipe(v.string(), v.description('Integration ID')) })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/integrations/:id/attach/:source_id',
    sValidator(
      'param',
      v.object({
        id: v.pipe(v.string(), v.description('Integration ID')),
        source_id: v.pipe(v.string(), v.description('Source ID')),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/integrations/:id/detach/:source_id',
    sValidator(
      'param',
      v.object({
        id: v.pipe(v.string(), v.description('Integration ID')),
        source_id: v.pipe(v.string(), v.description('Source ID')),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
