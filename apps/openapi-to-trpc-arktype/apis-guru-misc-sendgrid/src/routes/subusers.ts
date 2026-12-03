import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import {
  CategoryStatsSchema,
  MonitorSchema,
  SubuserPostSchema,
  SubuserSchema,
  SubuserStatsSchema,
} from '../components'

const t = initTRPC.create()

export const subusersRouter = t.router({
  getSubusers: t.procedure
    .input(type({ 'username?': 'string', 'limit?': 'number.integer', 'offset?': 'number.integer' }))
    .output(type(SubuserSchema).array())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postSubusers: t.procedure
    .input(
      type({
        email: type('string.email').describe('The email address of the subuser.'),
        ips: type('string.ip.v4[]').describe(
          'The IP addresses that should be assigned to this subuser.',
        ),
        password: type('string').describe(
          'The password this subuser will use when logging into SendGrid.',
        ),
        username: type('string').describe('The username for this subuser.'),
      }),
    )
    .output(SubuserPostSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSubusersReputations: t.procedure
    .input(type({ 'usernames?': 'string' }))
    .output(
      type(
        type({
          reputation: type('number').describe('The sender reputation this subuser has attained.'),
          username: type('string').describe('The subuser that has this reputation.f'),
        }),
      ).array(),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSubusersStats: t.procedure
    .input(
      type({
        'limit?': 'number.integer',
        'offset?': 'number.integer',
        'aggregated_by?': "'day' | 'week' | 'month'",
        subusers: 'string',
        start_date: 'string',
        'end_date?': 'string',
      }),
    )
    .output(CategoryStatsSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSubusersStatsMonthly: t.procedure
    .input(
      type({
        date: 'string',
        'subuser?': 'string',
        'sort_by_metric?':
          "'blocks' | 'bounces' | 'clicks' | 'delivered' | 'opens' | 'requests' | 'unique_clicks' | 'unique_opens' | 'unsubscribes'",
        'sort_by_direction?': "'desc' | 'asc'",
        'limit?': 'number.integer',
        'offset?': 'number.integer',
      }),
    )
    .output(SubuserStatsSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSubusersStatsSums: t.procedure
    .input(
      type({
        'sort_by_direction?': "'desc' | 'asc'",
        start_date: 'string',
        'end_date?': 'string',
        'limit?': 'number.integer',
        'offset?': 'number.integer',
        'aggregated_by?': 'string',
        'sort_by_metric?': 'string',
      }),
    )
    .output(CategoryStatsSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteSubusersSubuserName: t.procedure
    .input(type({ subuser_name: 'string' }))
    .output(type({}))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchSubusersSubuserName: t.procedure
    .input(
      type({
        subuser_name: 'string',
        'disabled?': type('boolean').describe(
          'Whether or not this subuser is disabled. True means disabled, False means enabled.',
        ),
      }),
    )
    .output(type({}))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putSubusersSubuserNameIps: t.procedure
    .input(
      type({
        subuser_name: 'string',
        body: type('string.ip.v4[]').describe(
          'The IP addresses you would like to assign to the subuser.',
        ),
      }),
    )
    .output(
      type({
        'ips?': type('string.ip.v4[]').describe(
          'The IP addresses that are assigned to the subuser.',
        ),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSubusersSubuserNameMonitor: t.procedure
    .input(type({ subuser_name: 'string' }))
    .output(MonitorSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putSubusersSubuserNameMonitor: t.procedure
    .input(
      type({
        subuser_name: 'string',
        email: type('string.email').describe(
          'The email address to which Sendgrid should send emails for monitoring.',
        ),
        frequency: type('number').describe(
          'The frequency at which to forward monitoring emails. An email will be sent when your subuser sends this many (e.g., 1,000) emails.',
        ),
      }),
    )
    .output(MonitorSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postSubusersSubuserNameMonitor: t.procedure
    .input(
      type({
        subuser_name: 'string',
        email: type('string.email').describe(
          'The email address to which Sendgrid should send emails for monitoring.',
        ),
        frequency: type('number').describe(
          'The frequency at which to forward monitoring emails. An email will be sent when your subuser sends this many (e.g., 1,000) emails.',
        ),
      }),
    )
    .output(MonitorSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteSubusersSubuserNameMonitor: t.procedure
    .input(type({ subuser_name: 'string' }))
    .output(type({}))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSubusersSubuserNameStatsMonthly: t.procedure
    .input(
      type({
        subuser_name: 'string',
        date: 'string',
        'sort_by_metric?': 'string',
        'sort_by_direction?': "'desc' | 'asc'",
        'limit?': 'number.integer',
        'offset?': 'number.integer',
      }),
    )
    .output(SubuserStatsSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
