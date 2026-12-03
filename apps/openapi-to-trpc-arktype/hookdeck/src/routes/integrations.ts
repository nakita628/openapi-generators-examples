import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import {
  APIKeyIntegrationConfigsSchema,
  AttachedIntegrationToSourceSchema,
  BasicAuthIntegrationConfigsSchema,
  DeletedIntegrationSchema,
  DetachedIntegrationFromSourceSchema,
  HMACIntegrationConfigsSchema,
  HandledAPIKeyIntegrationConfigsSchema,
  HandledHMACConfigsSchema,
  IntegrationFeatureSchema,
  IntegrationPaginatedResultSchema,
  IntegrationProviderSchema,
  IntegrationSchema,
  ShopifyIntegrationConfigsSchema,
  VercelLogDrainsIntegrationConfigsSchema,
} from '../components'

const t = initTRPC.create()

export const integrationsRouter = t.router({
  getIntegrations: t.procedure
    .input(
      type({
        'label?': type('string').describe('The integration label'),
        'provider?': IntegrationProviderSchema,
      }),
    )
    .output(IntegrationPaginatedResultSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postIntegrations: t.procedure
    .input(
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
    )
    .output(IntegrationSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getIntegrationsId: t.procedure
    .input(type({ id: type('string').describe('Integration ID') }))
    .output(IntegrationSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putIntegrationsId: t.procedure
    .input(
      type({
        id: type('string').describe('Integration ID'),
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
      }),
    )
    .output(IntegrationSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteIntegrationsId: t.procedure
    .input(type({ id: type('string').describe('Integration ID') }))
    .output(DeletedIntegrationSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putIntegrationsIdAttachSourceId: t.procedure
    .input(
      type({
        id: type('string').describe('Integration ID'),
        source_id: type('string').describe('Source ID'),
      }),
    )
    .output(AttachedIntegrationToSourceSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putIntegrationsIdDetachSourceId: t.procedure
    .input(
      type({
        id: type('string').describe('Integration ID'),
        source_id: type('string').describe('Source ID'),
      }),
    )
    .output(DetachedIntegrationFromSourceSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
