import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import {
  IlmGetLifecycleLifecycleSchema,
  IlmMoveToStepStepKeySchema,
  TypesAcknowledgedResponseBaseSchema,
  TypesDurationSchema,
  TypesIndexNameSchema,
  TypesIndicesSchema,
  TypesLifecycleOperationModeSchema,
  TypesNameSchema,
} from '../components'

const t = initTRPC.create()

export const ilmRouter = t.router({
  getIlmPolicyPolicy: t.procedure
    .input(
      type({
        policy: TypesNameSchema,
        'master_timeout?': TypesDurationSchema,
        'timeout?': TypesDurationSchema,
      }),
    )
    .output(type({ '[string]': IlmGetLifecycleLifecycleSchema }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putIlmPolicyPolicy: t.procedure
    .input(
      type({
        policy: TypesNameSchema,
        'master_timeout?': TypesDurationSchema,
        'timeout?': TypesDurationSchema,
      }),
    )
    .output(TypesAcknowledgedResponseBaseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteIlmPolicyPolicy: t.procedure
    .input(
      type({
        policy: TypesNameSchema,
        'master_timeout?': TypesDurationSchema,
        'timeout?': TypesDurationSchema,
      }),
    )
    .output(TypesAcknowledgedResponseBaseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getIlmPolicy: t.procedure
    .input(type({ 'master_timeout?': TypesDurationSchema, 'timeout?': TypesDurationSchema }))
    .output(type({ '[string]': IlmGetLifecycleLifecycleSchema }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getIlmStatus: t.procedure
    .output(type({ operation_mode: TypesLifecycleOperationModeSchema }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postIlmMigrateToDataTiers: t.procedure
    .input(
      type({
        'dry_run?': 'boolean',
        'master_timeout?': TypesDurationSchema,
        'legacy_template_to_delete?': 'string',
        'node_attribute?': 'string',
      }),
    )
    .output(
      type({
        dry_run: 'boolean',
        removed_legacy_template: type('string').describe(
          'The name of the legacy index template that was deleted.\nThis information is missing if no legacy index templates were deleted.',
        ),
        migrated_ilm_policies: type('string[]').describe('The ILM policies that were updated.'),
        migrated_indices: TypesIndicesSchema.describe(
          'The indices that were migrated to tier preference routing.',
        ),
        migrated_legacy_templates: type('string[]').describe(
          'The legacy index templates that were updated to not contain custom routing settings for the provided data attribute.',
        ),
        migrated_composable_templates: type('string[]').describe(
          'The composable index templates that were updated to not contain custom routing settings for the provided data attribute.',
        ),
        migrated_component_templates: type('string[]').describe(
          'The component templates that were updated to not contain custom routing settings for the provided data attribute.',
        ),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postIlmMoveIndex: t.procedure
    .input(
      type({
        index: TypesIndexNameSchema,
        current_step: IlmMoveToStepStepKeySchema.describe(
          'The step that the index is expected to be in.',
        ),
        next_step: IlmMoveToStepStepKeySchema.describe('The step that you want to run.'),
      }),
    )
    .output(TypesAcknowledgedResponseBaseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postIlmStart: t.procedure
    .input(type({ 'master_timeout?': TypesDurationSchema, 'timeout?': TypesDurationSchema }))
    .output(TypesAcknowledgedResponseBaseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postIlmStop: t.procedure
    .input(type({ 'master_timeout?': TypesDurationSchema, 'timeout?': TypesDurationSchema }))
    .output(TypesAcknowledgedResponseBaseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
