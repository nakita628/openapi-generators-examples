import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import {
  DescribeOrganizationConfigurationResponseSchema,
  ListOrganizationAdminAccountsResponseSchema,
} from '../components'

const t = initTRPC.create()

export const orgsRouter = t.router({
  postOrgsDescribeOrganizationConfiguration: t.procedure
    .input(
      type({
        GraphArn: type('string')
          .and(/^arn:aws[-\w]{0,10}?:detective:[-\w]{2,20}?:\d{12}?:graph:[abcdef\d]{32}?$/)
          .describe('The ARN of the organization behavior graph.'),
      }),
    )
    .output(DescribeOrganizationConfigurationResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postOrgsDisableAdminAccount: t.procedure.mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postOrgsEnableAdminAccount: t.procedure
    .input(
      type({
        AccountId: type('string')
          .and(/^[0-9]+$/)
          .narrow((data, ctx) => [...data].length === 12 || ctx.mustBe('exactly 12 characters'))
          .describe(
            'The Amazon Web Services account identifier of the account to designate as the Detective administrator account for the organization.',
          ),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postOrgsAdminAccountslist: t.procedure
    .input(type({ 'MaxResults?': 'string', 'NextToken?': 'string' }))
    .output(ListOrganizationAdminAccountsResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postOrgsUpdateOrganizationConfiguration: t.procedure
    .input(
      type({
        GraphArn: type('string')
          .and(/^arn:aws[-\w]{0,10}?:detective:[-\w]{2,20}?:\d{12}?:graph:[abcdef\d]{32}?$/)
          .describe('The ARN of the organization behavior graph.'),
        'AutoEnable?': type('boolean').describe(
          'Indicates whether to automatically enable new organization accounts as member accounts in the organization behavior graph.',
        ),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
