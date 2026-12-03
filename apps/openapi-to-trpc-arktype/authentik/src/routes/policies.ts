import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import {
  AppEnumSchema,
  CacheSchema,
  CountryCodeEnumSchema,
  DetailedCountrySchema,
  DummyPolicyRequestSchema,
  DummyPolicySchema,
  EventActionsSchema,
  EventMatcherPolicyRequestSchema,
  EventMatcherPolicySchema,
  ExpressionPolicyRequestSchema,
  ExpressionPolicySchema,
  GeoIPPolicyRequestSchema,
  GeoIPPolicySchema,
  ModelEnumSchema,
  PaginatedDummyPolicyListSchema,
  PaginatedEventMatcherPolicyListSchema,
  PaginatedExpressionPolicyListSchema,
  PaginatedGeoIPPolicyListSchema,
  PaginatedPasswordExpiryPolicyListSchema,
  PaginatedPasswordPolicyListSchema,
  PaginatedPolicyBindingListSchema,
  PaginatedPolicyListSchema,
  PaginatedReputationListSchema,
  PaginatedReputationPolicyListSchema,
  PaginatedUniquePasswordPolicyListSchema,
  PasswordExpiryPolicyRequestSchema,
  PasswordExpiryPolicySchema,
  PasswordPolicyRequestSchema,
  PasswordPolicySchema,
  PolicyBindingRequestSchema,
  PolicyBindingSchema,
  PolicySchema,
  PolicyTestResultSchema,
  ReputationPolicyRequestSchema,
  ReputationPolicySchema,
  ReputationSchema,
  TypeCreateSchema,
  UniquePasswordPolicyRequestSchema,
  UniquePasswordPolicySchema,
  UsedBySchema,
} from '../components'

const t = initTRPC.create()

export const policiesRouter = t.router({
  getPoliciesAll: t.procedure
    .input(
      type({
        'bindings__isnull?': 'boolean',
        'ordering?': 'string',
        'page?': 'number.integer',
        'page_size?': 'number.integer',
        'promptstage__isnull?': 'boolean',
        'search?': 'string',
      }),
    )
    .output(PaginatedPolicyListSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getPoliciesAllPolicyUuid: t.procedure
    .input(type({ policy_uuid: 'string.uuid' }))
    .output(PolicySchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deletePoliciesAllPolicyUuid: t.procedure
    .input(type({ policy_uuid: 'string.uuid' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postPoliciesAllPolicyUuidTest: t.procedure
    .input(
      type({
        policy_uuid: 'string.uuid',
        user: 'number.integer',
        'context?': type({ '[string]': 'unknown' }),
      }),
    )
    .output(PolicyTestResultSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getPoliciesAllPolicyUuidUsedBy: t.procedure
    .input(type({ policy_uuid: 'string.uuid' }))
    .output(type(UsedBySchema).array())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postPoliciesAllCacheClear: t.procedure.mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getPoliciesAllCacheInfo: t.procedure.output(CacheSchema).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getPoliciesAllTypes: t.procedure.output(type(TypeCreateSchema).array()).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getPoliciesBindings: t.procedure
    .input(
      type({
        'enabled?': 'boolean',
        'order?': 'number.integer',
        'ordering?': 'string',
        'page?': 'number.integer',
        'page_size?': 'number.integer',
        'policy?': 'string.uuid',
        'policy__isnull?': 'boolean',
        'search?': 'string',
        'target?': 'string.uuid',
        'target_in?': 'string.uuid[]',
        'timeout?': 'number.integer',
      }),
    )
    .output(PaginatedPolicyBindingListSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postPoliciesBindings: t.procedure
    .input(PolicyBindingRequestSchema)
    .output(PolicyBindingSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getPoliciesBindingsPolicyBindingUuid: t.procedure
    .input(type({ policy_binding_uuid: 'string.uuid' }))
    .output(PolicyBindingSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putPoliciesBindingsPolicyBindingUuid: t.procedure
    .input(
      type({
        policy_binding_uuid: 'string.uuid',
        'policy?': 'string.uuid | null',
        'group?': 'string.uuid | null',
        'user?': 'number.integer | null',
        target: 'string.uuid',
        'negate?': type('boolean').describe(
          'Negates the outcome of the policy. Messages are unaffected.',
        ),
        'enabled?': 'boolean',
        'dry_run?': type('boolean').describe('Execute the policy but ignore its result.'),
        order: 'number.integer >= -2147483648 & number.integer <= 2147483647',
        'timeout?': type('number.integer >= 0 & number.integer <= 2147483647').describe(
          'Timeout after which Policy execution is terminated.',
        ),
        'failure_result?': type('boolean').describe('Result if the Policy execution fails.'),
      }),
    )
    .output(PolicyBindingSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deletePoliciesBindingsPolicyBindingUuid: t.procedure
    .input(type({ policy_binding_uuid: 'string.uuid' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchPoliciesBindingsPolicyBindingUuid: t.procedure
    .input(
      type({
        policy_binding_uuid: 'string.uuid',
        'policy?': 'string.uuid | null',
        'group?': 'string.uuid | null',
        'user?': 'number.integer | null',
        'target?': 'string.uuid',
        'negate?': type('boolean').describe(
          'Negates the outcome of the policy. Messages are unaffected.',
        ),
        'enabled?': 'boolean',
        'dry_run?': type('boolean').describe('Execute the policy but ignore its result.'),
        'order?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
        'timeout?': type('number.integer >= 0 & number.integer <= 2147483647').describe(
          'Timeout after which Policy execution is terminated.',
        ),
        'failure_result?': type('boolean').describe('Result if the Policy execution fails.'),
      }),
    )
    .output(PolicyBindingSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getPoliciesBindingsPolicyBindingUuidUsedBy: t.procedure
    .input(type({ policy_binding_uuid: 'string.uuid' }))
    .output(type(UsedBySchema).array())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getPoliciesDummy: t.procedure
    .input(
      type({
        'created?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
        'execution_logging?': 'boolean',
        'last_updated?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
        'name?': 'string',
        'ordering?': 'string',
        'page?': 'number.integer',
        'page_size?': 'number.integer',
        'policy_uuid?': 'string.uuid',
        'result?': 'boolean',
        'search?': 'string',
        'wait_max?': 'number.integer',
        'wait_min?': 'number.integer',
      }),
    )
    .output(PaginatedDummyPolicyListSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postPoliciesDummy: t.procedure
    .input(DummyPolicyRequestSchema)
    .output(DummyPolicySchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getPoliciesDummyPolicyUuid: t.procedure
    .input(type({ policy_uuid: 'string.uuid' }))
    .output(DummyPolicySchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putPoliciesDummyPolicyUuid: t.procedure
    .input(
      type({
        policy_uuid: 'string.uuid',
        name: type('string').narrow(
          (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
        ),
        'execution_logging?': type('boolean').describe(
          'When this option is enabled, all executions of this policy will be logged. By default, only execution errors are logged.',
        ),
        'result?': 'boolean',
        'wait_min?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
        'wait_max?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
      }),
    )
    .output(DummyPolicySchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deletePoliciesDummyPolicyUuid: t.procedure
    .input(type({ policy_uuid: 'string.uuid' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchPoliciesDummyPolicyUuid: t.procedure
    .input(
      type({
        policy_uuid: 'string.uuid',
        'name?': type('string').narrow(
          (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
        ),
        'execution_logging?': type('boolean').describe(
          'When this option is enabled, all executions of this policy will be logged. By default, only execution errors are logged.',
        ),
        'result?': 'boolean',
        'wait_min?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
        'wait_max?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
      }),
    )
    .output(DummyPolicySchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getPoliciesDummyPolicyUuidUsedBy: t.procedure
    .input(type({ policy_uuid: 'string.uuid' }))
    .output(type(UsedBySchema).array())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getPoliciesEventMatcher: t.procedure
    .input(
      type({
        'action?': type(EventActionsSchema)
          .or('null')
          .describe(
            'Match created events with this action type. When left empty, all action types will be matched.\n\n',
          ),
        'app?': 'string',
        'client_ip?': 'string',
        'created?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
        'execution_logging?': 'boolean',
        'last_updated?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
        'model?': 'string',
        'name?': 'string',
        'ordering?': 'string',
        'page?': 'number.integer',
        'page_size?': 'number.integer',
        'policy_uuid?': 'string.uuid',
        'query?': 'string',
        'search?': 'string',
      }),
    )
    .output(PaginatedEventMatcherPolicyListSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postPoliciesEventMatcher: t.procedure
    .input(EventMatcherPolicyRequestSchema)
    .output(EventMatcherPolicySchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getPoliciesEventMatcherPolicyUuid: t.procedure
    .input(type({ policy_uuid: 'string.uuid' }))
    .output(EventMatcherPolicySchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putPoliciesEventMatcherPolicyUuid: t.procedure
    .input(
      type({
        policy_uuid: 'string.uuid',
        name: type('string').narrow(
          (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
        ),
        'execution_logging?': type('boolean').describe(
          'When this option is enabled, all executions of this policy will be logged. By default, only execution errors are logged.',
        ),
        'action?': type(EventActionsSchema)
          .or('null')
          .describe(
            'Match created events with this action type. When left empty, all action types will be matched.',
          ),
        'client_ip?': type(
          type('string').narrow(
            (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
          ),
        )
          .or('null')
          .describe(
            "Matches Event's Client IP (strict matching, for network matching use an Expression Policy)",
          ),
        'app?': type(AppEnumSchema)
          .or('null')
          .describe(
            'Match events created by selected application. When left empty, all applications are matched.',
          ),
        'model?': type(ModelEnumSchema)
          .or('null')
          .describe(
            "Match events created by selected model. When left empty, all models are matched. When an app is selected, all the application's models are matched.",
          ),
        'query?': type(
          type('string').narrow(
            (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
          ),
        ).or('null'),
      }),
    )
    .output(EventMatcherPolicySchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deletePoliciesEventMatcherPolicyUuid: t.procedure
    .input(type({ policy_uuid: 'string.uuid' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchPoliciesEventMatcherPolicyUuid: t.procedure
    .input(
      type({
        policy_uuid: 'string.uuid',
        'name?': type('string').narrow(
          (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
        ),
        'execution_logging?': type('boolean').describe(
          'When this option is enabled, all executions of this policy will be logged. By default, only execution errors are logged.',
        ),
        'action?': type(EventActionsSchema)
          .or('null')
          .describe(
            'Match created events with this action type. When left empty, all action types will be matched.',
          ),
        'client_ip?': type(
          type('string').narrow(
            (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
          ),
        )
          .or('null')
          .describe(
            "Matches Event's Client IP (strict matching, for network matching use an Expression Policy)",
          ),
        'app?': type(AppEnumSchema)
          .or('null')
          .describe(
            'Match events created by selected application. When left empty, all applications are matched.',
          ),
        'model?': type(ModelEnumSchema)
          .or('null')
          .describe(
            "Match events created by selected model. When left empty, all models are matched. When an app is selected, all the application's models are matched.",
          ),
        'query?': type(
          type('string').narrow(
            (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
          ),
        ).or('null'),
      }),
    )
    .output(EventMatcherPolicySchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getPoliciesEventMatcherPolicyUuidUsedBy: t.procedure
    .input(type({ policy_uuid: 'string.uuid' }))
    .output(type(UsedBySchema).array())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getPoliciesExpression: t.procedure
    .input(
      type({
        'created?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
        'execution_logging?': 'boolean',
        'expression?': 'string',
        'last_updated?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
        'name?': 'string',
        'ordering?': 'string',
        'page?': 'number.integer',
        'page_size?': 'number.integer',
        'policy_uuid?': 'string.uuid',
        'search?': 'string',
      }),
    )
    .output(PaginatedExpressionPolicyListSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postPoliciesExpression: t.procedure
    .input(ExpressionPolicyRequestSchema)
    .output(ExpressionPolicySchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getPoliciesExpressionPolicyUuid: t.procedure
    .input(type({ policy_uuid: 'string.uuid' }))
    .output(ExpressionPolicySchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putPoliciesExpressionPolicyUuid: t.procedure
    .input(
      type({
        policy_uuid: 'string.uuid',
        name: type('string').narrow(
          (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
        ),
        'execution_logging?': type('boolean').describe(
          'When this option is enabled, all executions of this policy will be logged. By default, only execution errors are logged.',
        ),
        expression: type('string').narrow(
          (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
        ),
      }),
    )
    .output(ExpressionPolicySchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deletePoliciesExpressionPolicyUuid: t.procedure
    .input(type({ policy_uuid: 'string.uuid' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchPoliciesExpressionPolicyUuid: t.procedure
    .input(
      type({
        policy_uuid: 'string.uuid',
        'name?': type('string').narrow(
          (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
        ),
        'execution_logging?': type('boolean').describe(
          'When this option is enabled, all executions of this policy will be logged. By default, only execution errors are logged.',
        ),
        'expression?': type('string').narrow(
          (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
        ),
      }),
    )
    .output(ExpressionPolicySchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getPoliciesExpressionPolicyUuidUsedBy: t.procedure
    .input(type({ policy_uuid: 'string.uuid' }))
    .output(type(UsedBySchema).array())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getPoliciesGeoip: t.procedure
    .input(
      type({
        'name?': 'string',
        'ordering?': 'string',
        'page?': 'number.integer',
        'page_size?': 'number.integer',
        'search?': 'string',
      }),
    )
    .output(PaginatedGeoIPPolicyListSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postPoliciesGeoip: t.procedure
    .input(GeoIPPolicyRequestSchema)
    .output(GeoIPPolicySchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getPoliciesGeoipPolicyUuid: t.procedure
    .input(type({ policy_uuid: 'string.uuid' }))
    .output(GeoIPPolicySchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putPoliciesGeoipPolicyUuid: t.procedure
    .input(
      type({
        policy_uuid: 'string.uuid',
        name: type('string').narrow(
          (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
        ),
        'execution_logging?': type('boolean').describe(
          'When this option is enabled, all executions of this policy will be logged. By default, only execution errors are logged.',
        ),
        'asns?': type('number.integer >= -2147483648 & number.integer <= 2147483647').array(),
        countries: type(type(CountryCodeEnumSchema).array()).and(type('unknown[] <= 249')),
        'check_history_distance?': 'boolean',
        'history_max_distance_km?': type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          )
          .narrow((data, ctx) => data >= 0n || ctx.mustBe('at least 0'))
          .narrow(
            (data, ctx) =>
              data <= 9223372036854775808n || ctx.mustBe('at most 9223372036854775808'),
          ),
        'distance_tolerance_km?': 'number.integer >= 0 & number.integer <= 2147483647',
        'history_login_count?': 'number.integer >= 0 & number.integer <= 2147483647',
        'check_impossible_travel?': 'boolean',
        'impossible_tolerance_km?': 'number.integer >= 0 & number.integer <= 2147483647',
      }),
    )
    .output(GeoIPPolicySchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deletePoliciesGeoipPolicyUuid: t.procedure
    .input(type({ policy_uuid: 'string.uuid' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchPoliciesGeoipPolicyUuid: t.procedure
    .input(
      type({
        policy_uuid: 'string.uuid',
        'name?': type('string').narrow(
          (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
        ),
        'execution_logging?': type('boolean').describe(
          'When this option is enabled, all executions of this policy will be logged. By default, only execution errors are logged.',
        ),
        'asns?': type('number.integer >= -2147483648 & number.integer <= 2147483647').array(),
        'countries?': type(type(CountryCodeEnumSchema).array()).and(type('unknown[] <= 249')),
        'check_history_distance?': 'boolean',
        'history_max_distance_km?': type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          )
          .narrow((data, ctx) => data >= 0n || ctx.mustBe('at least 0'))
          .narrow(
            (data, ctx) =>
              data <= 9223372036854775808n || ctx.mustBe('at most 9223372036854775808'),
          ),
        'distance_tolerance_km?': 'number.integer >= 0 & number.integer <= 2147483647',
        'history_login_count?': 'number.integer >= 0 & number.integer <= 2147483647',
        'check_impossible_travel?': 'boolean',
        'impossible_tolerance_km?': 'number.integer >= 0 & number.integer <= 2147483647',
      }),
    )
    .output(GeoIPPolicySchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getPoliciesGeoipPolicyUuidUsedBy: t.procedure
    .input(type({ policy_uuid: 'string.uuid' }))
    .output(type(UsedBySchema).array())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getPoliciesGeoipIso3166: t.procedure.output(type(DetailedCountrySchema).array()).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getPoliciesPassword: t.procedure
    .input(
      type({
        'amount_digits?': 'number.integer',
        'amount_lowercase?': 'number.integer',
        'amount_symbols?': 'number.integer',
        'amount_uppercase?': 'number.integer',
        'check_have_i_been_pwned?': 'boolean',
        'check_static_rules?': 'boolean',
        'check_zxcvbn?': 'boolean',
        'created?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
        'error_message?': 'string',
        'execution_logging?': 'boolean',
        'hibp_allowed_count?': 'number.integer',
        'last_updated?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
        'length_min?': 'number.integer',
        'name?': 'string',
        'ordering?': 'string',
        'page?': 'number.integer',
        'page_size?': 'number.integer',
        'password_field?': 'string',
        'policy_uuid?': 'string.uuid',
        'search?': 'string',
        'symbol_charset?': 'string',
        'zxcvbn_score_threshold?': 'number.integer',
      }),
    )
    .output(PaginatedPasswordPolicyListSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postPoliciesPassword: t.procedure
    .input(PasswordPolicyRequestSchema)
    .output(PasswordPolicySchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getPoliciesPasswordPolicyUuid: t.procedure
    .input(type({ policy_uuid: 'string.uuid' }))
    .output(PasswordPolicySchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putPoliciesPasswordPolicyUuid: t.procedure
    .input(
      type({
        policy_uuid: 'string.uuid',
        name: type('string').narrow(
          (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
        ),
        'execution_logging?': type('boolean').describe(
          'When this option is enabled, all executions of this policy will be logged. By default, only execution errors are logged.',
        ),
        'password_field?': type('string')
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .describe('Field key to check, field keys defined in Prompt stages are available.'),
        'amount_digits?': 'number.integer >= 0 & number.integer <= 2147483647',
        'amount_uppercase?': 'number.integer >= 0 & number.integer <= 2147483647',
        'amount_lowercase?': 'number.integer >= 0 & number.integer <= 2147483647',
        'amount_symbols?': 'number.integer >= 0 & number.integer <= 2147483647',
        'length_min?': 'number.integer >= 0 & number.integer <= 2147483647',
        'symbol_charset?': type('string').narrow(
          (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
        ),
        'error_message?': 'string',
        'check_static_rules?': 'boolean',
        'check_have_i_been_pwned?': 'boolean',
        'check_zxcvbn?': 'boolean',
        'hibp_allowed_count?': type('number.integer >= 0 & number.integer <= 2147483647').describe(
          'How many times the password hash is allowed to be on haveibeenpwned',
        ),
        'zxcvbn_score_threshold?': type(
          'number.integer >= 0 & number.integer <= 2147483647',
        ).describe('If the zxcvbn score is equal or less than this value, the policy will fail.'),
      }),
    )
    .output(PasswordPolicySchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deletePoliciesPasswordPolicyUuid: t.procedure
    .input(type({ policy_uuid: 'string.uuid' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchPoliciesPasswordPolicyUuid: t.procedure
    .input(
      type({
        policy_uuid: 'string.uuid',
        'name?': type('string').narrow(
          (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
        ),
        'execution_logging?': type('boolean').describe(
          'When this option is enabled, all executions of this policy will be logged. By default, only execution errors are logged.',
        ),
        'password_field?': type('string')
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .describe('Field key to check, field keys defined in Prompt stages are available.'),
        'amount_digits?': 'number.integer >= 0 & number.integer <= 2147483647',
        'amount_uppercase?': 'number.integer >= 0 & number.integer <= 2147483647',
        'amount_lowercase?': 'number.integer >= 0 & number.integer <= 2147483647',
        'amount_symbols?': 'number.integer >= 0 & number.integer <= 2147483647',
        'length_min?': 'number.integer >= 0 & number.integer <= 2147483647',
        'symbol_charset?': type('string').narrow(
          (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
        ),
        'error_message?': 'string',
        'check_static_rules?': 'boolean',
        'check_have_i_been_pwned?': 'boolean',
        'check_zxcvbn?': 'boolean',
        'hibp_allowed_count?': type('number.integer >= 0 & number.integer <= 2147483647').describe(
          'How many times the password hash is allowed to be on haveibeenpwned',
        ),
        'zxcvbn_score_threshold?': type(
          'number.integer >= 0 & number.integer <= 2147483647',
        ).describe('If the zxcvbn score is equal or less than this value, the policy will fail.'),
      }),
    )
    .output(PasswordPolicySchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getPoliciesPasswordPolicyUuidUsedBy: t.procedure
    .input(type({ policy_uuid: 'string.uuid' }))
    .output(type(UsedBySchema).array())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getPoliciesPasswordExpiry: t.procedure
    .input(
      type({
        'created?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
        'days?': 'number.integer',
        'deny_only?': 'boolean',
        'execution_logging?': 'boolean',
        'last_updated?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
        'name?': 'string',
        'ordering?': 'string',
        'page?': 'number.integer',
        'page_size?': 'number.integer',
        'policy_uuid?': 'string.uuid',
        'search?': 'string',
      }),
    )
    .output(PaginatedPasswordExpiryPolicyListSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postPoliciesPasswordExpiry: t.procedure
    .input(PasswordExpiryPolicyRequestSchema)
    .output(PasswordExpiryPolicySchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getPoliciesPasswordExpiryPolicyUuid: t.procedure
    .input(type({ policy_uuid: 'string.uuid' }))
    .output(PasswordExpiryPolicySchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putPoliciesPasswordExpiryPolicyUuid: t.procedure
    .input(
      type({
        policy_uuid: 'string.uuid',
        name: type('string').narrow(
          (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
        ),
        'execution_logging?': type('boolean').describe(
          'When this option is enabled, all executions of this policy will be logged. By default, only execution errors are logged.',
        ),
        days: 'number.integer >= -2147483648 & number.integer <= 2147483647',
        'deny_only?': 'boolean',
      }),
    )
    .output(PasswordExpiryPolicySchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deletePoliciesPasswordExpiryPolicyUuid: t.procedure
    .input(type({ policy_uuid: 'string.uuid' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchPoliciesPasswordExpiryPolicyUuid: t.procedure
    .input(
      type({
        policy_uuid: 'string.uuid',
        'name?': type('string').narrow(
          (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
        ),
        'execution_logging?': type('boolean').describe(
          'When this option is enabled, all executions of this policy will be logged. By default, only execution errors are logged.',
        ),
        'days?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
        'deny_only?': 'boolean',
      }),
    )
    .output(PasswordExpiryPolicySchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getPoliciesPasswordExpiryPolicyUuidUsedBy: t.procedure
    .input(type({ policy_uuid: 'string.uuid' }))
    .output(type(UsedBySchema).array())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getPoliciesReputation: t.procedure
    .input(
      type({
        'check_ip?': 'boolean',
        'check_username?': 'boolean',
        'created?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
        'execution_logging?': 'boolean',
        'last_updated?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
        'name?': 'string',
        'ordering?': 'string',
        'page?': 'number.integer',
        'page_size?': 'number.integer',
        'policy_uuid?': 'string.uuid',
        'search?': 'string',
        'threshold?': 'number.integer',
      }),
    )
    .output(PaginatedReputationPolicyListSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postPoliciesReputation: t.procedure
    .input(ReputationPolicyRequestSchema)
    .output(ReputationPolicySchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getPoliciesReputationPolicyUuid: t.procedure
    .input(type({ policy_uuid: 'string.uuid' }))
    .output(ReputationPolicySchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putPoliciesReputationPolicyUuid: t.procedure
    .input(
      type({
        policy_uuid: 'string.uuid',
        name: type('string').narrow(
          (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
        ),
        'execution_logging?': type('boolean').describe(
          'When this option is enabled, all executions of this policy will be logged. By default, only execution errors are logged.',
        ),
        'check_ip?': 'boolean',
        'check_username?': 'boolean',
        'threshold?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
      }),
    )
    .output(ReputationPolicySchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deletePoliciesReputationPolicyUuid: t.procedure
    .input(type({ policy_uuid: 'string.uuid' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchPoliciesReputationPolicyUuid: t.procedure
    .input(
      type({
        policy_uuid: 'string.uuid',
        'name?': type('string').narrow(
          (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
        ),
        'execution_logging?': type('boolean').describe(
          'When this option is enabled, all executions of this policy will be logged. By default, only execution errors are logged.',
        ),
        'check_ip?': 'boolean',
        'check_username?': 'boolean',
        'threshold?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
      }),
    )
    .output(ReputationPolicySchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getPoliciesReputationPolicyUuidUsedBy: t.procedure
    .input(type({ policy_uuid: 'string.uuid' }))
    .output(type(UsedBySchema).array())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getPoliciesReputationScores: t.procedure
    .input(
      type({
        'identifier?': 'string',
        'identifier_in?': 'string[]',
        'ip?': 'string',
        'ordering?': 'string',
        'page?': 'number.integer',
        'page_size?': 'number.integer',
        'score?': 'number.integer',
        'search?': 'string',
      }),
    )
    .output(PaginatedReputationListSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getPoliciesReputationScoresReputationUuid: t.procedure
    .input(type({ reputation_uuid: 'string.uuid' }))
    .output(ReputationSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deletePoliciesReputationScoresReputationUuid: t.procedure
    .input(type({ reputation_uuid: 'string.uuid' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getPoliciesReputationScoresReputationUuidUsedBy: t.procedure
    .input(type({ reputation_uuid: 'string.uuid' }))
    .output(type(UsedBySchema).array())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getPoliciesUniquePassword: t.procedure
    .input(
      type({
        'created?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
        'execution_logging?': 'boolean',
        'last_updated?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
        'name?': 'string',
        'num_historical_passwords?': 'number.integer',
        'ordering?': 'string',
        'page?': 'number.integer',
        'page_size?': 'number.integer',
        'password_field?': 'string',
        'policy_uuid?': 'string.uuid',
        'search?': 'string',
      }),
    )
    .output(PaginatedUniquePasswordPolicyListSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postPoliciesUniquePassword: t.procedure
    .input(UniquePasswordPolicyRequestSchema)
    .output(UniquePasswordPolicySchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getPoliciesUniquePasswordPolicyUuid: t.procedure
    .input(type({ policy_uuid: 'string.uuid' }))
    .output(UniquePasswordPolicySchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putPoliciesUniquePasswordPolicyUuid: t.procedure
    .input(
      type({
        policy_uuid: 'string.uuid',
        name: type('string').narrow(
          (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
        ),
        'execution_logging?': type('boolean').describe(
          'When this option is enabled, all executions of this policy will be logged. By default, only execution errors are logged.',
        ),
        'password_field?': type('string')
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .describe('Field key to check, field keys defined in Prompt stages are available.'),
        'num_historical_passwords?': type(
          'number.integer >= 0 & number.integer <= 2147483647',
        ).describe('Number of passwords to check against.'),
      }),
    )
    .output(UniquePasswordPolicySchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deletePoliciesUniquePasswordPolicyUuid: t.procedure
    .input(type({ policy_uuid: 'string.uuid' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchPoliciesUniquePasswordPolicyUuid: t.procedure
    .input(
      type({
        policy_uuid: 'string.uuid',
        'name?': type('string').narrow(
          (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
        ),
        'execution_logging?': type('boolean').describe(
          'When this option is enabled, all executions of this policy will be logged. By default, only execution errors are logged.',
        ),
        'password_field?': type('string')
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .describe('Field key to check, field keys defined in Prompt stages are available.'),
        'num_historical_passwords?': type(
          'number.integer >= 0 & number.integer <= 2147483647',
        ).describe('Number of passwords to check against.'),
      }),
    )
    .output(UniquePasswordPolicySchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getPoliciesUniquePasswordPolicyUuidUsedBy: t.procedure
    .input(type({ policy_uuid: 'string.uuid' }))
    .output(type(UsedBySchema).array())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
