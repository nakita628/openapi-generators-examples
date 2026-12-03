import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import {
  DescribeOrganizationConfigurationResponseSchema,
  EnableOrganizationAdminAccountResponseSchema,
  ListOrganizationAdminAccountsResponseSchema,
  UpdateOrganizationConfigurationResponseSchema,
} from '../components'

const t = initTRPC.create()

export const adminRouter = t.router({
  getAdminConfiguration: t.procedure
    .output(DescribeOrganizationConfigurationResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchAdminConfiguration: t.procedure
    .input(
      type({
        autoEnable: type('boolean').describe(
          'Specifies whether to enable Amazon Macie automatically for an account when the account is added to the organization in Organizations.',
        ),
      }),
    )
    .output(UpdateOrganizationConfigurationResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAdmin: t.procedure
    .input(
      type({ 'maxResults?': 'number.integer >= 1 & number.integer <= 25', 'nextToken?': 'string' }),
    )
    .output(ListOrganizationAdminAccountsResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAdmin: t.procedure
    .input(
      type({
        adminAccountId: type('string').describe(
          'The Amazon Web Services account ID for the account to designate as the delegated Amazon Macie administrator account for the organization.',
        ),
        'clientToken?': type('string').describe(
          'A unique, case-sensitive token that you provide to ensure the idempotency of the request.',
        ),
      }),
    )
    .output(EnableOrganizationAdminAccountResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
