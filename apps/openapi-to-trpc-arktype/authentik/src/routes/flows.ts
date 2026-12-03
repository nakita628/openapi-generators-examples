import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import {
  AuthenticationEnumSchema,
  CacheSchema,
  ChallengeTypesSchema,
  DeniedActionEnumSchema,
  FlowChallengeResponseRequestSchema,
  FlowDesignationEnumSchema,
  FlowDiagramSchema,
  FlowInspectionSchema,
  FlowLayoutEnumSchema,
  FlowRequestSchema,
  FlowSchema,
  FlowStageBindingRequestSchema,
  FlowStageBindingSchema,
  InvalidResponseActionEnumSchema,
  LinkSchema,
  PaginatedFlowListSchema,
  PaginatedFlowStageBindingListSchema,
  PolicyEngineModeSchema,
  UsedBySchema,
} from '../components'

const t = initTRPC.create()

export const flowsRouter = t.router({
  getFlowsBindings: t.procedure
    .input(
      type({
        'evaluate_on_plan?': 'boolean',
        'fsb_uuid?': 'string.uuid',
        'invalid_response_action?': InvalidResponseActionEnumSchema.describe(
          'Configure how the flow executor should handle an invalid response to a challenge. RETRY returns the error message and a similar challenge to the executor. RESTART restarts the flow from the beginning, and RESTART_WITH_CONTEXT restarts the flow while keeping the current context.\n\n',
        ),
        'order?': 'number.integer',
        'ordering?': 'string',
        'page?': 'number.integer',
        'page_size?': 'number.integer',
        'pbm_uuid?': 'string.uuid',
        'policies?': 'string.uuid[]',
        'policy_engine_mode?': PolicyEngineModeSchema,
        're_evaluate_policies?': 'boolean',
        'search?': 'string',
        'stage?': 'string.uuid',
        'target?': 'string.uuid',
      }),
    )
    .output(PaginatedFlowStageBindingListSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postFlowsBindings: t.procedure
    .input(FlowStageBindingRequestSchema)
    .output(FlowStageBindingSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getFlowsBindingsFsbUuid: t.procedure
    .input(type({ fsb_uuid: 'string.uuid' }))
    .output(FlowStageBindingSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putFlowsBindingsFsbUuid: t.procedure
    .input(
      type({
        fsb_uuid: 'string.uuid',
        target: 'string.uuid',
        stage: 'string.uuid',
        'evaluate_on_plan?': type('boolean').describe(
          'Evaluate policies during the Flow planning process.',
        ),
        're_evaluate_policies?': type('boolean').describe(
          'Evaluate policies when the Stage is presented to the user.',
        ),
        order: 'number.integer >= -2147483648 & number.integer <= 2147483647',
        'policy_engine_mode?': PolicyEngineModeSchema,
        'invalid_response_action?': InvalidResponseActionEnumSchema.describe(
          'Configure how the flow executor should handle an invalid response to a challenge. RETRY returns the error message and a similar challenge to the executor. RESTART restarts the flow from the beginning, and RESTART_WITH_CONTEXT restarts the flow while keeping the current context.',
        ),
      }),
    )
    .output(FlowStageBindingSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteFlowsBindingsFsbUuid: t.procedure.input(type({ fsb_uuid: 'string.uuid' })).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  patchFlowsBindingsFsbUuid: t.procedure
    .input(
      type({
        fsb_uuid: 'string.uuid',
        'target?': 'string.uuid',
        'stage?': 'string.uuid',
        'evaluate_on_plan?': type('boolean').describe(
          'Evaluate policies during the Flow planning process.',
        ),
        're_evaluate_policies?': type('boolean').describe(
          'Evaluate policies when the Stage is presented to the user.',
        ),
        'order?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
        'policy_engine_mode?': PolicyEngineModeSchema,
        'invalid_response_action?': InvalidResponseActionEnumSchema.describe(
          'Configure how the flow executor should handle an invalid response to a challenge. RETRY returns the error message and a similar challenge to the executor. RESTART restarts the flow from the beginning, and RESTART_WITH_CONTEXT restarts the flow while keeping the current context.',
        ),
      }),
    )
    .output(FlowStageBindingSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getFlowsBindingsFsbUuidUsedBy: t.procedure
    .input(type({ fsb_uuid: 'string.uuid' }))
    .output(type(UsedBySchema).array())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getFlowsExecutorFlowSlug: t.procedure
    .input(type({ flow_slug: 'string', query: 'string' }))
    .output(ChallengeTypesSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postFlowsExecutorFlowSlug: t.procedure
    .input(type({ flow_slug: 'string', query: 'string', body: FlowChallengeResponseRequestSchema }))
    .output(ChallengeTypesSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getFlowsInspectorFlowSlug: t.procedure
    .input(type({ flow_slug: 'string' }))
    .output(FlowInspectionSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getFlowsInstances: t.procedure
    .input(
      type({
        'denied_action?': DeniedActionEnumSchema.describe(
          'Configure what should happen when a flow denies access to a user.\n\n',
        ),
        'designation?': FlowDesignationEnumSchema.describe(
          'Decides what this Flow is used for. For example, the Authentication flow is redirect to when an un-authenticated user visits authentik.\n\n',
        ),
        'flow_uuid?': 'string.uuid',
        'name?': 'string',
        'ordering?': 'string',
        'page?': 'number.integer',
        'page_size?': 'number.integer',
        'search?': 'string',
        'slug?': 'string',
      }),
    )
    .output(PaginatedFlowListSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postFlowsInstances: t.procedure
    .input(FlowRequestSchema)
    .output(FlowSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getFlowsInstancesSlug: t.procedure
    .input(type({ slug: type('string').describe('Visible in the URL.') }))
    .output(FlowSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putFlowsInstancesSlug: t.procedure
    .input(
      type({
        slug: type('string').describe('Visible in the URL.'),
        name: type('string').narrow(
          (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
        ),
        title: type('string')
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .describe('Shown as the Title in Flow pages.'),
        designation: FlowDesignationEnumSchema.describe(
          'Decides what this Flow is used for. For example, the Authentication flow is redirect to when an un-authenticated user visits authentik.',
        ),
        'background?': type('string').describe('Background shown during execution'),
        'policy_engine_mode?': PolicyEngineModeSchema,
        'compatibility_mode?': type('boolean').describe(
          'Enable compatibility mode, increases compatibility with password managers on mobile devices.',
        ),
        'layout?': FlowLayoutEnumSchema,
        'denied_action?': DeniedActionEnumSchema.describe(
          'Configure what should happen when a flow denies access to a user.',
        ),
        'authentication?': AuthenticationEnumSchema.describe(
          'Required level of authentication and authorization to access a flow.',
        ),
      }),
    )
    .output(FlowSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteFlowsInstancesSlug: t.procedure
    .input(type({ slug: type('string').describe('Visible in the URL.') }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchFlowsInstancesSlug: t.procedure
    .input(
      type({
        slug: type('string').describe('Visible in the URL.'),
        'name?': type('string').narrow(
          (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
        ),
        'title?': type('string')
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .describe('Shown as the Title in Flow pages.'),
        'designation?': FlowDesignationEnumSchema.describe(
          'Decides what this Flow is used for. For example, the Authentication flow is redirect to when an un-authenticated user visits authentik.',
        ),
        'background?': type('string').describe('Background shown during execution'),
        'policy_engine_mode?': PolicyEngineModeSchema,
        'compatibility_mode?': type('boolean').describe(
          'Enable compatibility mode, increases compatibility with password managers on mobile devices.',
        ),
        'layout?': FlowLayoutEnumSchema,
        'denied_action?': DeniedActionEnumSchema.describe(
          'Configure what should happen when a flow denies access to a user.',
        ),
        'authentication?': AuthenticationEnumSchema.describe(
          'Required level of authentication and authorization to access a flow.',
        ),
      }),
    )
    .output(FlowSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getFlowsInstancesSlugDiagram: t.procedure
    .input(type({ slug: type('string').describe('Visible in the URL.') }))
    .output(FlowDiagramSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getFlowsInstancesSlugExecute: t.procedure
    .input(type({ slug: type('string').describe('Visible in the URL.') }))
    .output(LinkSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getFlowsInstancesSlugExport: t.procedure
    .input(type({ slug: type('string').describe('Visible in the URL.') }))
    .output(type('File'))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getFlowsInstancesSlugUsedBy: t.procedure
    .input(type({ slug: type('string').describe('Visible in the URL.') }))
    .output(type(UsedBySchema).array())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postFlowsInstancesCacheClear: t.procedure.mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getFlowsInstancesCacheInfo: t.procedure.output(CacheSchema).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
})
