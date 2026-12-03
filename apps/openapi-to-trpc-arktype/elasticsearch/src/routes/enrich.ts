import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import {
  EnrichExecutePolicyExecuteEnrichPolicyStatusSchema,
  EnrichStatsCacheStatsSchema,
  EnrichStatsCoordinatorStatsSchema,
  EnrichStatsExecutingPolicySchema,
  EnrichTypesPolicySchema,
  EnrichTypesSummarySchema,
  TypesAcknowledgedResponseBaseSchema,
  TypesDurationSchema,
  TypesNameSchema,
  TypesNamesSchema,
  TypesTaskIdSchema,
} from '../components'

const t = initTRPC.create()

export const enrichRouter = t.router({
  getEnrichPolicyName: t.procedure
    .input(type({ name: TypesNamesSchema, 'master_timeout?': TypesDurationSchema }))
    .output(type({ policies: type(EnrichTypesSummarySchema).array() }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putEnrichPolicyName: t.procedure
    .input(
      type({
        name: TypesNameSchema,
        'master_timeout?': TypesDurationSchema,
        'geo_match?': EnrichTypesPolicySchema.describe(
          'Matches enrich data to incoming documents based on a `geo_shape` query.',
        ),
        'match?': EnrichTypesPolicySchema.describe(
          'Matches enrich data to incoming documents based on a `term` query.',
        ),
        'range?': EnrichTypesPolicySchema.describe(
          'Matches a number, date, or IP address in incoming documents to a range in the enrich index based on a `term` query.',
        ),
      }),
    )
    .output(TypesAcknowledgedResponseBaseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteEnrichPolicyName: t.procedure
    .input(type({ name: TypesNameSchema, 'master_timeout?': TypesDurationSchema }))
    .output(TypesAcknowledgedResponseBaseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putEnrichPolicyNameExecute: t.procedure
    .input(
      type({
        name: TypesNameSchema,
        'master_timeout?': TypesDurationSchema,
        'wait_for_completion?': 'boolean',
      }),
    )
    .output(
      type({
        'status?': EnrichExecutePolicyExecuteEnrichPolicyStatusSchema,
        'task?': TypesTaskIdSchema,
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getEnrichPolicy: t.procedure
    .input(type({ 'master_timeout?': TypesDurationSchema }))
    .output(type({ policies: type(EnrichTypesSummarySchema).array() }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getEnrichStats: t.procedure
    .input(type({ 'master_timeout?': TypesDurationSchema }))
    .output(
      type({
        coordinator_stats: type(EnrichStatsCoordinatorStatsSchema)
          .array()
          .describe(
            'Objects containing information about each coordinating ingest node for configured enrich processors.',
          ),
        executing_policies: type(EnrichStatsExecutingPolicySchema)
          .array()
          .describe(
            'Objects containing information about each enrich policy that is currently executing.',
          ),
        'cache_stats?': type(EnrichStatsCacheStatsSchema)
          .array()
          .describe(
            'Objects containing information about the enrich cache stats on each ingest node.',
          ),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
