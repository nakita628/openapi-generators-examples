import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import {
  AuditRecordResponseSchemaSchema,
  EmailContactMethodSchema,
  HandoffNotificationRuleSchema,
  LicenseReferenceSchema,
  NotificationRuleSchema,
  NotificationSubscribableSchema,
  NotificationSubscriptionSchema,
  NotificationSubscriptionWithContextSchema,
  OAuthDelegationSchema,
  PaginationSchema,
  PhoneContactMethodSchema,
  PushContactMethodSchema,
  StatusUpdateNotificationRuleSchema,
  UserOAuthDelegationsSchema,
  UserSchema,
  UserSessionSchema,
  WhatsAppContactMethodSchema,
} from '../components'

const t = initTRPC.create()

export const usersRouter = t.router({
  getUsers: t.procedure
    .input(
      type({
        'query?': 'string',
        'team_ids[]?': type('string[]').narrow(
          (data: unknown[], ctx) => new Set(data).size === data.length,
        ),
        'limit?': 'number.integer',
        'offset?': 'number.integer',
        'total?': 'boolean',
        'include[]?': "'contact_methods' | 'notification_rules' | 'teams' | 'subdomains'",
      }),
    )
    .output(type(PaginationSchema).and(type({ users: type(UserSchema).array() })))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postUsers: t.procedure
    .input(
      type({
        user: type(UserSchema).and(
          type({
            'license?': type(type('unknown').describe('The License assigned to the User')).and(
              LicenseReferenceSchema,
            ),
          }),
        ),
      }),
    )
    .output(type({ user: UserSchema }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getUsersId: t.procedure
    .input(
      type({
        id: 'string',
        'include[]?':
          "'contact_methods' | 'notification_rules' | 'teams' | 'subdomains' | 'calendar_urls'",
      }),
    )
    .output(type({ user: UserSchema }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putUsersId: t.procedure
    .input(
      type({
        id: 'string',
        user: type(UserSchema).and(
          type({
            'license?': type(type('unknown').describe('The License assigned to the User')).and(
              LicenseReferenceSchema,
            ),
          }),
        ),
      }),
    )
    .output(type({ user: UserSchema }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteUsersId: t.procedure.input(type({ id: 'string' })).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getUsersIdAuditRecords: t.procedure
    .input(
      type({
        id: 'string',
        'limit?': 'number.integer',
        'cursor?': 'string',
        'since?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
        'until?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      }),
    )
    .output(AuditRecordResponseSchemaSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getUsersIdContactMethods: t.procedure
    .input(type({ id: 'string' }))
    .output(
      type({
        'contact_methods?': type(
          type(
            type(type(PhoneContactMethodSchema).or(PushContactMethodSchema)).or(
              EmailContactMethodSchema,
            ),
          ).or(WhatsAppContactMethodSchema),
        ).array(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postUsersIdContactMethods: t.procedure
    .input(
      type({
        id: 'string',
        contact_method: type(
          type(type(PhoneContactMethodSchema).or(PushContactMethodSchema)).or(
            EmailContactMethodSchema,
          ),
        ).or(WhatsAppContactMethodSchema),
      }),
    )
    .output(
      type({
        'contact_method?': type(type(PhoneContactMethodSchema).or(PushContactMethodSchema)).or(
          EmailContactMethodSchema,
        ),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getUsersIdContactMethodsContactMethodId: t.procedure
    .input(type({ id: 'string', contact_method_id: 'string' }))
    .output(
      type({
        'contact_method?': type(type(PhoneContactMethodSchema).or(PushContactMethodSchema)).or(
          EmailContactMethodSchema,
        ),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putUsersIdContactMethodsContactMethodId: t.procedure
    .input(
      type({
        id: 'string',
        contact_method_id: 'string',
        contact_method: type(
          type(type(PhoneContactMethodSchema).or(PushContactMethodSchema)).or(
            EmailContactMethodSchema,
          ),
        ).or(WhatsAppContactMethodSchema),
      }),
    )
    .output(
      type({
        'contact_method?': type(type(PhoneContactMethodSchema).or(PushContactMethodSchema)).or(
          EmailContactMethodSchema,
        ),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteUsersIdContactMethodsContactMethodId: t.procedure
    .input(type({ id: 'string', contact_method_id: 'string' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getUsersIdOauthDelegations: t.procedure
    .input(
      type({
        id: 'string',
        'delegation_type?': "'mobile' | 'web' | 'integration'",
        'status?': "'issued' | 'revoked'",
        'limit?': 'number.integer',
        'cursor?': 'string',
      }),
    )
    .output(UserOAuthDelegationsSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getUsersIdOauthDelegationsDelegationId: t.procedure
    .input(type({ id: 'string', delegation_id: 'string' }))
    .output(OAuthDelegationSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getUsersIdLicense: t.procedure
    .input(type({ id: 'string' }))
    .output(type({ license: 'unknown' }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getUsersIdNotificationRules: t.procedure
    .input(
      type({
        id: 'string',
        'include[]?': "'contact_methods'",
        'urgency?': "'high' | 'low' | 'all'",
      }),
    )
    .output(type({ notification_rules: type(NotificationRuleSchema).array() }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postUsersIdNotificationRules: t.procedure
    .input(type({ id: 'string', notification_rule: NotificationRuleSchema }))
    .output(type({ notification_rule: NotificationRuleSchema }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getUsersIdNotificationRulesNotificationRuleId: t.procedure
    .input(
      type({ id: 'string', notification_rule_id: 'string', 'include[]?': "'contact_methods'" }),
    )
    .output(type({ notification_rule: NotificationRuleSchema }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putUsersIdNotificationRulesNotificationRuleId: t.procedure
    .input(
      type({
        id: 'string',
        notification_rule_id: 'string',
        notification_rule: NotificationRuleSchema,
      }),
    )
    .output(type({ 'notification_rule?': NotificationRuleSchema }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteUsersIdNotificationRulesNotificationRuleId: t.procedure
    .input(type({ id: 'string', notification_rule_id: 'string' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getUsersIdNotificationSubscriptions: t.procedure
    .input(type({ id: 'string' }))
    .output(
      type(PaginationSchema).and(
        type({
          subscriptions: type(
            type({
              'subscription?': NotificationSubscriptionSchema,
              'subscribable_name?': type('string | null').describe('The name of the subscribable'),
            }),
          ).array(),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postUsersIdNotificationSubscriptions: t.procedure
    .input(
      type({
        id: 'string',
        subscribables: type(type(NotificationSubscribableSchema).array())
          .and(type('unknown[] >= 1'))
          .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
      }),
    )
    .output(type({ 'subscriptions?': type(NotificationSubscriptionWithContextSchema).array() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postUsersIdNotificationSubscriptionsUnsubscribe: t.procedure
    .input(
      type({
        id: 'string',
        subscribables: type(type(NotificationSubscribableSchema).array())
          .and(type('unknown[] >= 1'))
          .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
      }),
    )
    .output(
      type({ deleted_count: 'number', unauthorized_count: 'number', non_existent_count: 'number' }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getUsersIdOncallHandoffNotificationRules: t.procedure
    .input(type({ id: 'string' }))
    .output(
      type({ oncall_handoff_notification_rules: type(HandoffNotificationRuleSchema).array() }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postUsersIdOncallHandoffNotificationRules: t.procedure
    .input(type({ id: 'string', oncall_handoff_notification_rule: HandoffNotificationRuleSchema }))
    .output(type({ oncall_handoff_notification_rule: HandoffNotificationRuleSchema }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getUsersIdOncallHandoffNotificationRulesOncallHandoffNotificationRuleId: t.procedure
    .input(type({ id: 'string', oncall_handoff_notification_rule_id: 'string' }))
    .output(type({ oncall_handoff_notification_rule: HandoffNotificationRuleSchema }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putUsersIdOncallHandoffNotificationRulesOncallHandoffNotificationRuleId: t.procedure
    .input(
      type({
        id: 'string',
        oncall_handoff_notification_rule_id: 'string',
        oncall_handoff_notification_rule: HandoffNotificationRuleSchema,
      }),
    )
    .output(type({ 'oncall_handoff_notification_rule?': HandoffNotificationRuleSchema }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteUsersIdOncallHandoffNotificationRulesOncallHandoffNotificationRuleId: t.procedure
    .input(type({ id: 'string', oncall_handoff_notification_rule_id: 'string' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getUsersIdSessions: t.procedure
    .input(type({ id: 'string' }))
    .output(type({ user_sessions: type(UserSessionSchema).array() }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteUsersIdSessions: t.procedure.input(type({ id: 'string' })).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getUsersIdSessionsTypeSessionId: t.procedure
    .input(type({ id: 'string', type: 'string', session_id: 'string' }))
    .output(type({ user_session: UserSessionSchema }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteUsersIdSessionsTypeSessionId: t.procedure
    .input(type({ id: 'string', type: 'string', session_id: 'string' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getUsersIdStatusUpdateNotificationRules: t.procedure
    .input(type({ id: 'string', 'include[]?': "'contact_methods'" }))
    .output(
      type({ status_update_notification_rules: type(StatusUpdateNotificationRuleSchema).array() }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postUsersIdStatusUpdateNotificationRules: t.procedure
    .input(
      type({ id: 'string', status_update_notification_rule: StatusUpdateNotificationRuleSchema }),
    )
    .output(type({ status_update_notification_rule: StatusUpdateNotificationRuleSchema }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getUsersIdStatusUpdateNotificationRulesStatusUpdateNotificationRuleId: t.procedure
    .input(
      type({
        id: 'string',
        status_update_notification_rule_id: 'string',
        'include[]?': "'contact_methods'",
      }),
    )
    .output(type({ notification_rule: StatusUpdateNotificationRuleSchema }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putUsersIdStatusUpdateNotificationRulesStatusUpdateNotificationRuleId: t.procedure
    .input(
      type({
        id: 'string',
        status_update_notification_rule_id: 'string',
        status_update_notification_rule: StatusUpdateNotificationRuleSchema,
      }),
    )
    .output(type({ 'notification_rule?': StatusUpdateNotificationRuleSchema }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteUsersIdStatusUpdateNotificationRulesStatusUpdateNotificationRuleId: t.procedure
    .input(type({ id: 'string', status_update_notification_rule_id: 'string' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postUsersIdRegeneratePrivateUrlKey: t.procedure
    .input(type({ id: 'string' }))
    .output(
      type({
        private_url_key: type('string').describe(
          'The newly generated private URL key for calendar feed URLs.',
        ),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getUsersMe: t.procedure
    .input(
      type({
        'include[]?':
          "'contact_methods' | 'notification_rules' | 'teams' | 'subdomains' | 'calendar_urls'",
      }),
    )
    .output(type({ user: UserSchema }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
