import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import { InviteuserSchema } from '../components'

const t = initTRPC.create()

export const organizationRouter = t.router({
  getOrganizationActivities: t.procedure
    .input(
      type({
        'startDate?': 'string',
        'endDate?': 'string',
        'email?': 'string',
        'limit?': type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          )
          .narrow((data, ctx) => data >= 1n || ctx.mustBe('at least 1'))
          .narrow((data, ctx) => data <= 100n || ctx.mustBe('at most 100')),
        'offset?': type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
      }),
    )
    .output(
      type({
        'logs?': type(
          type({
            action: type('string').describe('Type of activity in the account.'),
            date: type('string').describe('Time of the activity.'),
            user_agent: type('string').describe(
              'Browser details of the user who performed the activity.',
            ),
            user_email: type('string').describe(
              'Email address of the user who performed activity in the\naccount.',
            ),
            user_ip: type('string').describe(
              'IP address of the user who performed activity in the\naccount.',
            ),
          }),
        )
          .array()
          .describe('Get user activity logs'),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getOrganizationInvitedUsers: t.procedure
    .output(
      type({
        'users?': type(
          type({
            email: type('string').describe('Email address of the user.'),
            feature_access: type({
              'conversations?': type('string').describe('Conversations features accessiblity.'),
              'crm?': type('string').describe('CRM features accessiblity.'),
              'marketing?': type('string').describe('Marketing features accessiblity.'),
            }).describe('Feature accessiblity given to the user.'),
            is_owner: type('string').describe(
              'Flag for indicating is user owner of the organization.',
            ),
            status: type('string').describe('Status of the invited user.'),
          }),
        )
          .array()
          .describe('Get invited users list'),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putOrganizationUserInvitationRevokeEmail: t.procedure
    .input(type({ email: 'string' }))
    .output(
      type({
        'credit_notes?': type('string[]').describe('Credit note'),
        status: type('string').describe('Status of the API operation.'),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postOrganizationUserInvitationSend: t.procedure
    .input(InviteuserSchema)
    .output(
      type({
        'invoice_id?': type('string').describe('Invoice id'),
        status: type('string').describe('Status of the API operation.'),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putOrganizationUserInvitationActionEmail: t.procedure
    .input(type({ action: "'resend' | 'cancel'", email: 'string' }))
    .output(
      type({
        'credit_notes?': type('string[]').describe('Credit note'),
        status: type('string').describe('Status of the API operation.'),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postOrganizationUserUpdatePermissions: t.procedure
    .input(InviteuserSchema)
    .output(
      type({
        'credit_notes?': type('string[]').describe('Credit note'),
        'invoice_id?': type('string').describe('Invoice id'),
        status: type('string').describe('Status of the API operation.'),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getOrganizationUserEmailPermissions: t.procedure
    .input(type({ email: 'string' }))
    .output(
      type({
        email: type('string').describe('Email address of the user.'),
        privileges: type(type({ feature: 'string', permissions: 'string[]' }))
          .array()
          .describe('Granular feature permissions given to the user.'),
        status: type('string').describe('Status of the invited user.'),
      }).describe('Check user permission'),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
