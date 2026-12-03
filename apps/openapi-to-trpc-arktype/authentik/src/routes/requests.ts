import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import {
  AgentGrantRequestCreateRequestSchema,
  AgentGrantRequestCreatedSchema,
  GrantRequestCreateRequestSchema,
  GrantRequestSchema,
  LinkSchema,
  NotificationModeEnumSchema,
  PaginatedGrantRequestListSchema,
  PaginatedRequestRuleBindingListSchema,
  PaginatedRequestRuleChildBindingListSchema,
  PaginatedRequestRuleListSchema,
  PolicyEngineModeSchema,
  RequestRuleBindingRequestSchema,
  RequestRuleBindingSchema,
  RequestRuleChildBindingRequestSchema,
  RequestRuleChildBindingSchema,
  RequestRuleRequestSchema,
  RequestRuleSchema,
  RequestStatusSchema,
  UsedBySchema,
} from '../components'

const t = initTRPC.create()

export const requestsRouter = t.router({
  getRequestsGrantRequests: t.procedure
    .input(
      type({
        'agent_owner?': 'number.integer',
        'created_by?': 'number.integer',
        'ordering?': 'string',
        'page?': 'number.integer',
        'page_size?': 'number.integer',
        'search?': 'string',
        'status?': RequestStatusSchema,
      }),
    )
    .output(PaginatedGrantRequestListSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postRequestsGrantRequests: t.procedure
    .input(GrantRequestCreateRequestSchema)
    .output(LinkSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRequestsGrantRequestsUuid: t.procedure
    .input(type({ uuid: 'string.uuid' }))
    .output(GrantRequestSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteRequestsGrantRequestsUuid: t.procedure.input(type({ uuid: 'string.uuid' })).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  patchRequestsGrantRequestsUuidFulfill: t.procedure
    .input(
      type({
        uuid: 'string.uuid',
        'data?': type({ '[string]': 'unknown' }),
        'status?': RequestStatusSchema,
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteRequestsGrantRequestsUuidRevoke: t.procedure
    .input(type({ uuid: 'string.uuid' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postRequestsGrantRequestsAgent: t.procedure
    .input(AgentGrantRequestCreateRequestSchema)
    .output(AgentGrantRequestCreatedSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRequestsGrantRequestsPendingReview: t.procedure
    .input(
      type({
        'agent_owner?': 'number.integer',
        'created_by?': 'number.integer',
        'ordering?': 'string',
        'page?': 'number.integer',
        'page_size?': 'number.integer',
        'search?': 'string',
        'status?': RequestStatusSchema,
      }),
    )
    .output(PaginatedGrantRequestListSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRequestsRuleBindings: t.procedure
    .input(
      type({
        'ordering?': 'string',
        'page?': 'number.integer',
        'page_size?': 'number.integer',
        'rule?': 'string.uuid',
        'search?': 'string',
        'target?': 'string.uuid',
      }),
    )
    .output(PaginatedRequestRuleBindingListSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postRequestsRuleBindings: t.procedure
    .input(RequestRuleBindingRequestSchema)
    .output(RequestRuleBindingSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRequestsRuleBindingsUuid: t.procedure
    .input(type({ uuid: 'string.uuid' }))
    .output(RequestRuleBindingSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putRequestsRuleBindingsUuid: t.procedure
    .input(
      type({
        uuid: 'string.uuid',
        'policy_engine_mode?': PolicyEngineModeSchema,
        rule: 'string.uuid',
        target: 'string.uuid',
        'expiry_pending?': type('string')
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .describe(
            'How long a request against this binding stays pending before it automatically lapses if not approved or denied.',
          ),
        'expiry_granted_max?': type('string')
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .describe('The maximum duration a grant approved against this binding can last.'),
      }),
    )
    .output(RequestRuleBindingSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteRequestsRuleBindingsUuid: t.procedure.input(type({ uuid: 'string.uuid' })).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  patchRequestsRuleBindingsUuid: t.procedure
    .input(
      type({
        uuid: 'string.uuid',
        'policy_engine_mode?': PolicyEngineModeSchema,
        'rule?': 'string.uuid',
        'target?': 'string.uuid',
        'expiry_pending?': type('string')
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .describe(
            'How long a request against this binding stays pending before it automatically lapses if not approved or denied.',
          ),
        'expiry_granted_max?': type('string')
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .describe('The maximum duration a grant approved against this binding can last.'),
      }),
    )
    .output(RequestRuleBindingSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRequestsRuleBindingsUuidUsedBy: t.procedure
    .input(type({ uuid: 'string.uuid' }))
    .output(type(UsedBySchema).array())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRequestsRuleChildBindings: t.procedure
    .input(
      type({
        'binding?': 'string.uuid',
        'ordering?': 'string',
        'page?': 'number.integer',
        'page_size?': 'number.integer',
        'search?': 'string',
        'target?': 'string.uuid',
      }),
    )
    .output(PaginatedRequestRuleChildBindingListSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postRequestsRuleChildBindings: t.procedure
    .input(RequestRuleChildBindingRequestSchema)
    .output(RequestRuleChildBindingSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRequestsRuleChildBindingsUuid: t.procedure
    .input(type({ uuid: 'string.uuid' }))
    .output(RequestRuleChildBindingSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putRequestsRuleChildBindingsUuid: t.procedure
    .input(type({ uuid: 'string.uuid', binding: 'string.uuid', target: 'string.uuid' }))
    .output(RequestRuleChildBindingSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteRequestsRuleChildBindingsUuid: t.procedure
    .input(type({ uuid: 'string.uuid' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchRequestsRuleChildBindingsUuid: t.procedure
    .input(type({ uuid: 'string.uuid', 'binding?': 'string.uuid', 'target?': 'string.uuid' }))
    .output(RequestRuleChildBindingSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRequestsRuleChildBindingsUuidUsedBy: t.procedure
    .input(type({ uuid: 'string.uuid' }))
    .output(type(UsedBySchema).array())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRequestsRules: t.procedure
    .input(
      type({
        'name?': 'string',
        'ordering?': 'string',
        'page?': 'number.integer',
        'page_size?': 'number.integer',
        'pbm_uuid?': 'string.uuid',
        'request_flow__slug?': 'string',
        'search?': 'string',
      }),
    )
    .output(PaginatedRequestRuleListSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postRequestsRules: t.procedure
    .input(RequestRuleRequestSchema)
    .output(RequestRuleSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRequestsRulesUuid: t.procedure
    .input(type({ uuid: 'string.uuid' }))
    .output(RequestRuleSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putRequestsRulesUuid: t.procedure
    .input(
      type({
        uuid: 'string.uuid',
        'policy_engine_mode?': PolicyEngineModeSchema,
        name: type('string').narrow(
          (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
        ),
        'notification_transports?': 'string.uuid[]',
        'notification_mode?': NotificationModeEnumSchema,
        'min_reviewers?': 'number.integer >= 0 & number.integer <= 32767',
        'min_reviewers_is_per_group?': 'boolean',
        'request_flow?': 'string.uuid | null',
      }),
    )
    .output(RequestRuleSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteRequestsRulesUuid: t.procedure.input(type({ uuid: 'string.uuid' })).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  patchRequestsRulesUuid: t.procedure
    .input(
      type({
        uuid: 'string.uuid',
        'policy_engine_mode?': PolicyEngineModeSchema,
        'name?': type('string').narrow(
          (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
        ),
        'notification_transports?': 'string.uuid[]',
        'notification_mode?': NotificationModeEnumSchema,
        'min_reviewers?': 'number.integer >= 0 & number.integer <= 32767',
        'min_reviewers_is_per_group?': 'boolean',
        'request_flow?': 'string.uuid | null',
      }),
    )
    .output(RequestRuleSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRequestsRulesUuidUsedBy: t.procedure
    .input(type({ uuid: 'string.uuid' }))
    .output(type(UsedBySchema).array())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
