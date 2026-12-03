import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import {
  AccountIdSchema,
  AccountSchema,
  BatchGetGraphMemberDatasourcesResponseSchema,
  CreateGraphResponseSchema,
  CreateMembersResponseSchema,
  DatasourcePackageSchema,
  DeleteMembersResponseSchema,
  GetMembersResponseSchema,
  ListDatasourcePackagesResponseSchema,
  ListMembersResponseSchema,
  TagValueSchema,
} from '../components'

const t = initTRPC.create()

export const graphRouter = t.router({
  postGraphDatasourcesGet: t.procedure
    .input(
      type({
        GraphArn: type('string')
          .and(/^arn:aws[-\w]{0,10}?:detective:[-\w]{2,20}?:\d{12}?:graph:[abcdef\d]{32}?$/)
          .describe('The ARN of the behavior graph.'),
        AccountIds: type(type(AccountIdSchema).array())
          .and(type('1 <= unknown[] <= 200'))
          .describe(
            'The list of Amazon Web Services accounts to get data source package information on.',
          ),
      }),
    )
    .output(BatchGetGraphMemberDatasourcesResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postGraph: t.procedure
    .input(
      type({
        'Tags?': type({ '[string]': TagValueSchema }).describe(
          'The tags to assign to the new behavior graph. You can add up to 50 tags. For each tag, you provide the tag key and the tag value. Each tag key can contain up to 128 characters. Each tag value can contain up to 256 characters.',
        ),
      }),
    )
    .output(CreateGraphResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postGraphMembers: t.procedure
    .input(
      type({
        GraphArn: type('string')
          .and(/^arn:aws[-\w]{0,10}?:detective:[-\w]{2,20}?:\d{12}?:graph:[abcdef\d]{32}?$/)
          .describe('The ARN of the behavior graph.'),
        'Message?': type('string')
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 1000 || ctx.mustBe('at most 1000 characters'))
          .describe(
            'Customized message text to include in the invitation email message to the invited member accounts.',
          ),
        'DisableEmailNotification?': type('boolean').describe(
          '<p>if set to <code>true</code>, then the invited accounts do not receive email notifications. By default, this is set to <code>false</code>, and the invited accounts receive email notifications.</p> <p>Organization accounts in the organization behavior graph do not receive email notifications.</p>',
        ),
        Accounts: type(type(AccountSchema).array())
          .and(type('1 <= unknown[] <= 50'))
          .describe(
            'The list of Amazon Web Services accounts to invite or to enable. You can invite or enable up to 50 accounts at a time. For each invited account, the account list contains the account identifier and the Amazon Web Services account root user email address. For organization accounts in the organization behavior graph, the email address is not required.',
          ),
      }),
    )
    .output(CreateMembersResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postGraphRemoval: t.procedure
    .input(
      type({
        GraphArn: type('string')
          .and(/^arn:aws[-\w]{0,10}?:detective:[-\w]{2,20}?:\d{12}?:graph:[abcdef\d]{32}?$/)
          .describe('The ARN of the behavior graph to disable.'),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postGraphMembersRemoval: t.procedure
    .input(
      type({
        GraphArn: type('string')
          .and(/^arn:aws[-\w]{0,10}?:detective:[-\w]{2,20}?:\d{12}?:graph:[abcdef\d]{32}?$/)
          .describe('The ARN of the behavior graph to remove members from.'),
        AccountIds: type(type(AccountIdSchema).array())
          .and(type('1 <= unknown[] <= 50'))
          .describe(
            'The list of Amazon Web Services account identifiers for the member accounts to remove from the behavior graph. You can remove up to 50 member accounts at a time.',
          ),
      }),
    )
    .output(DeleteMembersResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postGraphMembersGet: t.procedure
    .input(
      type({
        GraphArn: type('string')
          .and(/^arn:aws[-\w]{0,10}?:detective:[-\w]{2,20}?:\d{12}?:graph:[abcdef\d]{32}?$/)
          .describe('The ARN of the behavior graph for which to request the member details.'),
        AccountIds: type(type(AccountIdSchema).array())
          .and(type('1 <= unknown[] <= 50'))
          .describe(
            '<p>The list of Amazon Web Services account identifiers for the member account for which to return member details. You can request details for up to 50 member accounts at a time.</p> <p>You cannot use <code>GetMembers</code> to retrieve information about member accounts that were removed from the behavior graph.</p>',
          ),
      }),
    )
    .output(GetMembersResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postGraphDatasourcesList: t.procedure
    .input(
      type({
        'MaxResults?': 'string',
        'NextToken?': 'string',
        GraphArn: type('string')
          .and(/^arn:aws[-\w]{0,10}?:detective:[-\w]{2,20}?:\d{12}?:graph:[abcdef\d]{32}?$/)
          .describe('The ARN of the behavior graph.'),
      }),
    )
    .output(ListDatasourcePackagesResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postGraphMembersList: t.procedure
    .input(
      type({
        'MaxResults?': 'string',
        'NextToken?': 'string',
        GraphArn: type('string')
          .and(/^arn:aws[-\w]{0,10}?:detective:[-\w]{2,20}?:\d{12}?:graph:[abcdef\d]{32}?$/)
          .describe(
            'The ARN of the behavior graph for which to retrieve the list of member accounts.',
          ),
      }),
    )
    .output(ListMembersResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postGraphMemberMonitoringstate: t.procedure
    .input(
      type({
        GraphArn: type('string')
          .and(/^arn:aws[-\w]{0,10}?:detective:[-\w]{2,20}?:\d{12}?:graph:[abcdef\d]{32}?$/)
          .describe('The ARN of the behavior graph.'),
        AccountId: type('string')
          .and(/^[0-9]+$/)
          .narrow((data, ctx) => [...data].length === 12 || ctx.mustBe('exactly 12 characters'))
          .describe(
            '<p>The account ID of the member account to try to enable.</p> <p>The account must be an invited member account with a status of <code>ACCEPTED_BUT_DISABLED</code>. </p>',
          ),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postGraphDatasourcesUpdate: t.procedure
    .input(
      type({
        GraphArn: type('string')
          .and(/^arn:aws[-\w]{0,10}?:detective:[-\w]{2,20}?:\d{12}?:graph:[abcdef\d]{32}?$/)
          .describe('The ARN of the behavior graph.'),
        DatasourcePackages: type(type(DatasourcePackageSchema).array())
          .and(type('1 <= unknown[] <= 25'))
          .describe('The data source package start for the behavior graph.'),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
