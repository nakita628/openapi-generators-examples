import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import {
  AuditRecordResponseSchemaSchema,
  NotificationSubscribableSchema,
  NotificationSubscriptionSchema,
  NotificationSubscriptionWithContextSchema,
  PaginationSchema,
  TeamSchema,
  UserReferenceSchema,
} from '../components'

const t = initTRPC.create()

export const teamsRouter = t.router({
  getTeams: t.procedure
    .input(
      type({
        'limit?': 'number.integer',
        'offset?': 'number.integer',
        'total?': 'boolean',
        'query?': 'string',
      }),
    )
    .output(type(PaginationSchema).and(type({ teams: type(TeamSchema).array() })))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postTeams: t.procedure
    .input(type({ team: TeamSchema }))
    .output(type({ team: TeamSchema }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getTeamsId: t.procedure
    .input(type({ id: 'string', 'include[]?': "'privileges'" }))
    .output(type({ team: TeamSchema }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putTeamsId: t.procedure
    .input(type({ id: 'string', team: TeamSchema }))
    .output(type({ team: TeamSchema }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteTeamsId: t.procedure
    .input(type({ 'reassignment_team?': 'string', id: 'string' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getTeamsIdAuditRecords: t.procedure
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
  putTeamsIdEscalationPoliciesEscalationPolicyId: t.procedure
    .input(type({ id: 'string', escalation_policy_id: 'string' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteTeamsIdEscalationPoliciesEscalationPolicyId: t.procedure
    .input(type({ id: 'string', escalation_policy_id: 'string' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getTeamsIdMembers: t.procedure
    .input(
      type({
        'limit?': 'number.integer',
        'offset?': 'number.integer',
        'total?': 'boolean',
        id: 'string',
        'include[]?': "'users'",
      }),
    )
    .output(
      type(PaginationSchema).and(
        type({
          'members?': type(type({ 'user?': UserReferenceSchema, 'role?': 'string' })).array(),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getTeamsIdNotificationSubscriptions: t.procedure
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
  postTeamsIdNotificationSubscriptions: t.procedure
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
  postTeamsIdNotificationSubscriptionsUnsubscribe: t.procedure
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
  putTeamsIdUsersUserId: t.procedure
    .input(
      type({
        id: 'string',
        user_id: 'string',
        'role?': type("'observer' | 'responder' | 'manager'").describe(
          'The role of the user on the team.',
        ),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteTeamsIdUsersUserId: t.procedure
    .input(type({ id: 'string', user_id: 'string' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
