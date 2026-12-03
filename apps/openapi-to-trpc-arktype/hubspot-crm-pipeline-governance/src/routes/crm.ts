import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import {
  PublicApprovalStageRuleRequestSchema,
  PublicGovernanceValidationRulesSchema,
  PublicObjectApprovalStatusSchema,
  PublicPipelineRulesSchema,
  PublicPipelineStagePermissionsSchema,
  PublicStagePermissionRequestSchema,
} from '../components'

const t = initTRPC.create()

export const crmRouter = t.router({
  getCrmPipelinesRules202609ObjectTypeIdPipelineId: t.procedure
    .input(type({ objectTypeId: 'string', pipelineId: 'string' }))
    .output(PublicPipelineRulesSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putCrmPipelinesRules202609ObjectTypeIdPipelineId: t.procedure
    .input(
      type({
        objectTypeId: 'string',
        pipelineId: 'string',
        'approvalStage?': PublicApprovalStageRuleRequestSchema,
        governanceValidationRules: PublicGovernanceValidationRulesSchema,
      }),
    )
    .output(PublicPipelineRulesSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteCrmPipelinesRules202609ObjectTypeIdPipelineId: t.procedure
    .input(type({ objectTypeId: 'string', pipelineId: 'string' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchCrmPipelinesRules202609ObjectTypeIdPipelineId: t.procedure
    .input(
      type({
        objectTypeId: 'string',
        pipelineId: 'string',
        'approvalStage?': type({}).describe(
          'A rule that defines the approval process for a specific pipeline stage. It is defined using the PublicApprovalStageRuleRequest schema.',
        ),
        'noBackwardsMovementRule?': type({}).describe(
          'A rule that prevents moving backwards in the pipeline stages. It is defined using the PublicSequenceValidationRule schema.',
        ),
        'noSkippingStagesRule?': type({}).describe(
          'A rule that prevents skipping stages in the pipeline. It is defined using the PublicSequenceValidationRule schema.',
        ),
        'objectCreationRule?': type({}).describe(
          'A rule that specifies conditions for object creation within the pipeline. It is defined using the PublicObjectCreationRule schema.',
        ),
      }),
    )
    .output(PublicPipelineRulesSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postCrmPipelinesRules202609ObjectTypeIdPipelineIdApprovalsStart: t.procedure
    .input(
      type({
        objectTypeId: 'string',
        pipelineId: 'string',
        objectId: type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          )
          .describe(
            'The unique identifier of the object for which the approval request is being created. It is an integer formatted as int64.',
          ),
      }),
    )
    .output(PublicObjectApprovalStatusSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getCrmPipelinesRules202609ObjectTypeIdPipelineIdApprovalsObjectId: t.procedure
    .input(
      type({
        objectId: type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        objectTypeId: 'string',
        pipelineId: 'string',
      }),
    )
    .output(PublicObjectApprovalStatusSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getCrmPipelinesRules202609ObjectTypeIdPipelineIdStageEditPermissions: t.procedure
    .input(type({ objectTypeId: 'string', pipelineId: 'string' }))
    .output(PublicPipelineStagePermissionsSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putCrmPipelinesRules202609ObjectTypeIdPipelineIdStageEditPermissions: t.procedure
    .input(
      type({
        objectTypeId: 'string',
        pipelineId: 'string',
        stages: type(PublicStagePermissionRequestSchema)
          .array()
          .describe(
            'An array of stage permission requests, each defined by the PublicStagePermissionRequest schema. This property specifies the permissions to be updated for each stage in the pipeline.',
          ),
      }),
    )
    .output(PublicPipelineStagePermissionsSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
