import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import {
  FolderReferenceSchema,
  IntegrationMappingBoxItemSlackSchema,
  IntegrationMappingSchema,
  IntegrationMappingSlackCreateRequestSchema,
  IntegrationMappingSlackOptionsSchema,
  IntegrationMappingTeamsCreateRequestSchema,
  IntegrationMappingTeamsSchema,
  IntegrationMappingsSchema,
  IntegrationMappingsTeamsSchema,
} from '../components'

const t = initTRPC.create()

export const integrationMappingsRouter = t.router({
  getIntegrationMappingsSlack: t.procedure
    .input(
      type({
        'marker?': 'string',
        'limit?': type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          )
          .narrow((data, ctx) => data <= 1000n || ctx.mustBe('at most 1000')),
        'partner_item_type?': "'channel'",
        'partner_item_id?': 'string',
        'box_item_id?': 'string',
        'box_item_type?': "'folder'",
        'is_manually_created?': 'boolean',
      }),
    )
    .output(IntegrationMappingsSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postIntegrationMappingsSlack: t.procedure
    .input(IntegrationMappingSlackCreateRequestSchema)
    .output(IntegrationMappingSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putIntegrationMappingsSlackIntegrationMappingId: t.procedure
    .input(
      type({
        integration_mapping_id: 'string',
        'box_item?': IntegrationMappingBoxItemSlackSchema,
        'options?': IntegrationMappingSlackOptionsSchema,
      }),
    )
    .output(IntegrationMappingSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteIntegrationMappingsSlackIntegrationMappingId: t.procedure
    .input(type({ integration_mapping_id: 'string' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getIntegrationMappingsTeams: t.procedure
    .input(
      type({
        'partner_item_type?': "'channel' | 'team'",
        'partner_item_id?': 'string',
        'box_item_id?': 'string',
        'box_item_type?': "'folder'",
      }),
    )
    .output(IntegrationMappingsTeamsSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postIntegrationMappingsTeams: t.procedure
    .input(IntegrationMappingTeamsCreateRequestSchema)
    .output(IntegrationMappingTeamsSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putIntegrationMappingsTeamsIntegrationMappingId: t.procedure
    .input(
      type({
        integration_mapping_id: 'string',
        'box_item?': type(FolderReferenceSchema).and(
          type('unknown').describe(
            'The Box folder, to which the object from the partner app domain is mapped.',
          ),
        ),
      }),
    )
    .output(IntegrationMappingTeamsSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteIntegrationMappingsTeamsIntegrationMappingId: t.procedure
    .input(type({ integration_mapping_id: 'string' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
