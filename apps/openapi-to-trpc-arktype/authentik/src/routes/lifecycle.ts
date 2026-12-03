import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import {
  ActivityBasisEnumSchema,
  ContentTypeEnumSchema,
  LifecycleIterationRequestSchema,
  LifecycleIterationSchema,
  LifecycleRuleRequestSchema,
  LifecycleRuleSchema,
  OffboardingActionEnumSchema,
  OffboardingStatusEnumSchema,
  PaginatedLifecycleIterationListSchema,
  PaginatedLifecycleRuleListSchema,
  PaginatedUserExpirationRuleListSchema,
  PaginatedUserOffboardingListSchema,
  PolicyEngineModeSchema,
  ReviewRequestSchema,
  ReviewSchema,
  UsedBySchema,
  UserExpirationRulePreviewSchema,
  UserExpirationRuleRequestSchema,
  UserExpirationRuleSchema,
  UserOffboardingRequestSchema,
  UserOffboardingSchema,
  UserTypeEnumSchema,
} from '../components'

const t = initTRPC.create()

export const lifecycleRouter = t.router({
  postLifecycleIterations: t.procedure
    .input(LifecycleIterationRequestSchema)
    .output(LifecycleIterationSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getLifecycleIterationsLatestContentTypeObjectId: t.procedure
    .input(
      type({
        content_type: type('string').and(/^[^\/]+$/),
        object_id: type('string').and(/^[^\/]+$/),
        'ordering?': 'string',
        'search?': 'string',
        'user_is_reviewer?': 'boolean',
      }),
    )
    .output(type(LifecycleIterationSchema).array())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getLifecycleIterationsOpen: t.procedure
    .input(
      type({
        'ordering?': 'string',
        'page?': 'number.integer',
        'page_size?': 'number.integer',
        'search?': 'string',
        'user_is_reviewer?': 'boolean',
      }),
    )
    .output(PaginatedLifecycleIterationListSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postLifecycleReviews: t.procedure
    .input(ReviewRequestSchema)
    .output(ReviewSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getLifecycleRules: t.procedure
    .input(
      type({
        'content_type__model?': 'string',
        'ordering?': 'string',
        'page?': 'number.integer',
        'page_size?': 'number.integer',
        'search?': 'string',
      }),
    )
    .output(PaginatedLifecycleRuleListSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postLifecycleRules: t.procedure
    .input(LifecycleRuleRequestSchema)
    .output(LifecycleRuleSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getLifecycleRulesId: t.procedure
    .input(type({ id: 'string.uuid' }))
    .output(LifecycleRuleSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putLifecycleRulesId: t.procedure
    .input(
      type({
        id: 'string.uuid',
        name: type('string').narrow(
          (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
        ),
        content_type: ContentTypeEnumSchema,
        'object_id?': type(
          type('string').narrow(
            (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
          ),
        ).or('null'),
        'interval?': type('string').narrow(
          (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
        ),
        'grace_period?': type('string').narrow(
          (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
        ),
        'reviewer_groups?': 'string.uuid[]',
        'min_reviewers?': 'number.integer >= 0 & number.integer <= 32767',
        'min_reviewers_is_per_group?': 'boolean',
        reviewers: 'string.uuid[]',
        'notification_transports?': type('string.uuid[]').describe(
          'Select which transports should be used to notify the reviewers. If none are selected, the notification will only be shown in the authentik UI.',
        ),
      }),
    )
    .output(LifecycleRuleSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteLifecycleRulesId: t.procedure.input(type({ id: 'string.uuid' })).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  patchLifecycleRulesId: t.procedure
    .input(
      type({
        id: 'string.uuid',
        'name?': type('string').narrow(
          (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
        ),
        'content_type?': ContentTypeEnumSchema,
        'object_id?': type(
          type('string').narrow(
            (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
          ),
        ).or('null'),
        'interval?': type('string').narrow(
          (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
        ),
        'grace_period?': type('string').narrow(
          (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
        ),
        'reviewer_groups?': 'string.uuid[]',
        'min_reviewers?': 'number.integer >= 0 & number.integer <= 32767',
        'min_reviewers_is_per_group?': 'boolean',
        'reviewers?': 'string.uuid[]',
        'notification_transports?': type('string.uuid[]').describe(
          'Select which transports should be used to notify the reviewers. If none are selected, the notification will only be shown in the authentik UI.',
        ),
      }),
    )
    .output(LifecycleRuleSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getLifecycleUserExpirationRules: t.procedure
    .input(
      type({
        'action?': OffboardingActionEnumSchema,
        'enabled?': 'boolean',
        'group?': 'string.uuid',
        'ordering?': 'string',
        'page?': 'number.integer',
        'page_size?': 'number.integer',
        'pbm_uuid?': 'string.uuid',
        'search?': 'string',
      }),
    )
    .output(PaginatedUserExpirationRuleListSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postLifecycleUserExpirationRules: t.procedure
    .input(UserExpirationRuleRequestSchema)
    .output(UserExpirationRuleSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getLifecycleUserExpirationRulesId: t.procedure
    .input(type({ id: 'string.uuid' }))
    .output(UserExpirationRuleSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putLifecycleUserExpirationRulesId: t.procedure
    .input(
      type({
        id: 'string.uuid',
        'pk?': 'string.uuid',
        name: type('string').narrow(
          (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
        ),
        'enabled?': 'boolean',
        'activity_basis?': ActivityBasisEnumSchema.describe(
          'Measure inactivity from the last login or successful user activity.',
        ),
        'group?': type('string.uuid | null').describe(
          'Only expire members of this group (including descendant groups). Leave empty to apply to every user.',
        ),
        'user_types?': type(UserTypeEnumSchema)
          .array()
          .describe('Only expire users of these types. Service accounts are excluded by default.'),
        'inactivity_duration?': type('string')
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .describe('How long a user may be inactive before they are expired.'),
        'action?': OffboardingActionEnumSchema,
        'revoke_sessions?': 'boolean',
        'revoke_tokens?': 'boolean',
        'warn_before?': type('string | null').describe(
          'Schedule the offboarding and notify the user this long before they expire. Leave empty to expire users without warning.',
        ),
        'notification_transports?': type('string.uuid[]').describe(
          'Select which transports should be used to warn the user. If none are selected, the notification will only be shown in the authentik UI.',
        ),
        'exclude_superusers?': type('boolean').describe(
          'Never expire members of a superuser group.',
        ),
        'policy_engine_mode?': PolicyEngineModeSchema,
      }),
    )
    .output(UserExpirationRuleSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteLifecycleUserExpirationRulesId: t.procedure
    .input(type({ id: 'string.uuid' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchLifecycleUserExpirationRulesId: t.procedure
    .input(
      type({
        id: 'string.uuid',
        'pk?': 'string.uuid',
        'name?': type('string').narrow(
          (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
        ),
        'enabled?': 'boolean',
        'activity_basis?': ActivityBasisEnumSchema.describe(
          'Measure inactivity from the last login or successful user activity.',
        ),
        'group?': type('string.uuid | null').describe(
          'Only expire members of this group (including descendant groups). Leave empty to apply to every user.',
        ),
        'user_types?': type(UserTypeEnumSchema)
          .array()
          .describe('Only expire users of these types. Service accounts are excluded by default.'),
        'inactivity_duration?': type('string')
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .describe('How long a user may be inactive before they are expired.'),
        'action?': OffboardingActionEnumSchema,
        'revoke_sessions?': 'boolean',
        'revoke_tokens?': 'boolean',
        'warn_before?': type('string | null').describe(
          'Schedule the offboarding and notify the user this long before they expire. Leave empty to expire users without warning.',
        ),
        'notification_transports?': type('string.uuid[]').describe(
          'Select which transports should be used to warn the user. If none are selected, the notification will only be shown in the authentik UI.',
        ),
        'exclude_superusers?': type('boolean').describe(
          'Never expire members of a superuser group.',
        ),
        'policy_engine_mode?': PolicyEngineModeSchema,
      }),
    )
    .output(UserExpirationRuleSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getLifecycleUserExpirationRulesIdPreview: t.procedure
    .input(type({ id: 'string.uuid' }))
    .output(UserExpirationRulePreviewSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postLifecycleUserExpirationRulesIdPreview: t.procedure
    .input(
      type({
        id: 'string.uuid',
        'pk?': 'string.uuid',
        name: type('string').narrow(
          (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
        ),
        'enabled?': 'boolean',
        'activity_basis?': ActivityBasisEnumSchema.describe(
          'Measure inactivity from the last login or successful user activity.',
        ),
        'group?': type('string.uuid | null').describe(
          'Only expire members of this group (including descendant groups). Leave empty to apply to every user.',
        ),
        'user_types?': type(UserTypeEnumSchema)
          .array()
          .describe('Only expire users of these types. Service accounts are excluded by default.'),
        'inactivity_duration?': type('string')
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .describe('How long a user may be inactive before they are expired.'),
        'action?': OffboardingActionEnumSchema,
        'revoke_sessions?': 'boolean',
        'revoke_tokens?': 'boolean',
        'warn_before?': type('string | null').describe(
          'Schedule the offboarding and notify the user this long before they expire. Leave empty to expire users without warning.',
        ),
        'notification_transports?': type('string.uuid[]').describe(
          'Select which transports should be used to warn the user. If none are selected, the notification will only be shown in the authentik UI.',
        ),
        'exclude_superusers?': type('boolean').describe(
          'Never expire members of a superuser group.',
        ),
        'policy_engine_mode?': PolicyEngineModeSchema,
      }),
    )
    .output(UserExpirationRulePreviewSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getLifecycleUserExpirationRulesIdUsedBy: t.procedure
    .input(type({ id: 'string.uuid' }))
    .output(type(UsedBySchema).array())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getLifecycleUserOffboarding: t.procedure
    .input(
      type({
        'action?': OffboardingActionEnumSchema,
        'generated?': 'boolean',
        'ordering?': 'string',
        'page?': 'number.integer',
        'page_size?': 'number.integer',
        'rule?': 'string.uuid',
        'rule__isnull?': 'boolean',
        'search?': 'string',
        'status?': OffboardingStatusEnumSchema,
        'user__uuid?': 'string.uuid',
      }),
    )
    .output(PaginatedUserOffboardingListSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postLifecycleUserOffboarding: t.procedure
    .input(UserOffboardingRequestSchema)
    .output(UserOffboardingSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getLifecycleUserOffboardingId: t.procedure
    .input(type({ id: 'string.uuid' }))
    .output(UserOffboardingSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteLifecycleUserOffboardingId: t.procedure.input(type({ id: 'string.uuid' })).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
})
