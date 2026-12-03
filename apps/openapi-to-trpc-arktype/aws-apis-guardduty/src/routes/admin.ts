import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import {
  DisableOrganizationAdminAccountResponseSchema,
  EnableOrganizationAdminAccountResponseSchema,
  ListOrganizationAdminAccountsResponseSchema,
} from '../components'

const t = initTRPC.create()

export const adminRouter = t.router({
  postAdminDisable: t.procedure
    .input(
      type({
        adminAccountId: type('string').describe(
          'The Amazon Web Services Account ID for the organizations account to be disabled as a GuardDuty delegated administrator.',
        ),
      }),
    )
    .output(DisableOrganizationAdminAccountResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAdminEnable: t.procedure
    .input(
      type({
        adminAccountId: type('string').describe(
          'The Amazon Web Services Account ID for the organization account to be enabled as a GuardDuty delegated administrator.',
        ),
      }),
    )
    .output(EnableOrganizationAdminAccountResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAdmin: t.procedure
    .input(
      type({
        'maxResults?': 'number.integer >= 1 & number.integer <= 50',
        'nextToken?': 'string',
        'MaxResults?': 'string',
        'NextToken?': 'string',
      }),
    )
    .output(ListOrganizationAdminAccountsResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
