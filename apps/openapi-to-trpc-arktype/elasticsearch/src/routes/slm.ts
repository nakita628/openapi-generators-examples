import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import {
  SlmTypesConfigurationSchema,
  SlmTypesRetentionSchema,
  SlmTypesSnapshotLifecycleSchema,
  SlmTypesSnapshotPolicyStatsSchema,
  TypesAcknowledgedResponseBaseSchema,
  TypesDurationSchema,
  TypesDurationValueUnitMillisSchema,
  TypesLifecycleOperationModeSchema,
  TypesNameSchema,
  TypesNamesSchema,
  WatcherTypesCronExpressionSchema,
} from '../components'

const t = initTRPC.create()

export const slmRouter = t.router({
  getSlmPolicyPolicyId: t.procedure
    .input(
      type({
        policy_id: TypesNamesSchema,
        'master_timeout?': TypesDurationSchema,
        'timeout?': TypesDurationSchema,
      }),
    )
    .output(type({ '[string]': SlmTypesSnapshotLifecycleSchema }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putSlmPolicyPolicyId: t.procedure
    .input(
      type({
        policy_id: TypesNameSchema,
        'master_timeout?': TypesDurationSchema,
        'timeout?': TypesDurationSchema,
        'config?': SlmTypesConfigurationSchema.describe(
          'Configuration for each snapshot created by the policy.',
        ),
        'name?': TypesNameSchema.describe(
          'Name automatically assigned to each snapshot created by the policy. Date math is supported. To prevent conflicting snapshot names, a UUID is automatically appended to each snapshot name.',
        ),
        'repository?': type('string').describe(
          'Repository used to store snapshots created by this policy. This repository must exist prior to the policy’s creation. You can create a repository using the snapshot repository API.',
        ),
        'retention?': SlmTypesRetentionSchema.describe(
          'Retention rules used to retain and delete snapshots created by the policy.',
        ),
        'schedule?': WatcherTypesCronExpressionSchema.describe(
          'Periodic or absolute schedule at which the policy creates snapshots. SLM applies schedule changes immediately.',
        ),
      }),
    )
    .output(TypesAcknowledgedResponseBaseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteSlmPolicyPolicyId: t.procedure
    .input(
      type({
        policy_id: TypesNameSchema,
        'master_timeout?': TypesDurationSchema,
        'timeout?': TypesDurationSchema,
      }),
    )
    .output(TypesAcknowledgedResponseBaseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putSlmPolicyPolicyIdExecute: t.procedure
    .input(
      type({
        policy_id: TypesNameSchema,
        'master_timeout?': TypesDurationSchema,
        'timeout?': TypesDurationSchema,
      }),
    )
    .output(type({ snapshot_name: TypesNameSchema }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postSlmExecuteRetention: t.procedure
    .input(type({ 'master_timeout?': TypesDurationSchema, 'timeout?': TypesDurationSchema }))
    .output(TypesAcknowledgedResponseBaseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSlmPolicy: t.procedure
    .input(type({ 'master_timeout?': TypesDurationSchema, 'timeout?': TypesDurationSchema }))
    .output(type({ '[string]': SlmTypesSnapshotLifecycleSchema }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSlmStats: t.procedure
    .input(type({ 'master_timeout?': TypesDurationSchema, 'timeout?': TypesDurationSchema }))
    .output(
      type({
        retention_deletion_time: TypesDurationSchema,
        retention_deletion_time_millis: TypesDurationValueUnitMillisSchema,
        retention_failed: 'number',
        retention_runs: 'number',
        retention_timed_out: 'number',
        total_snapshots_deleted: 'number',
        total_snapshot_deletion_failures: 'number',
        total_snapshots_failed: 'number',
        total_snapshots_taken: 'number',
        policy_stats: type(SlmTypesSnapshotPolicyStatsSchema).array(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSlmStatus: t.procedure
    .input(type({ 'master_timeout?': TypesDurationSchema, 'timeout?': TypesDurationSchema }))
    .output(type({ operation_mode: TypesLifecycleOperationModeSchema }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postSlmStart: t.procedure
    .input(type({ 'master_timeout?': TypesDurationSchema, 'timeout?': TypesDurationSchema }))
    .output(TypesAcknowledgedResponseBaseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postSlmStop: t.procedure
    .input(type({ 'master_timeout?': TypesDurationSchema, 'timeout?': TypesDurationSchema }))
    .output(TypesAcknowledgedResponseBaseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
