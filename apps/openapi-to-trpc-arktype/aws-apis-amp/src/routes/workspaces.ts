import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import {
  CreateAlertManagerDefinitionResponseSchema,
  CreateLoggingConfigurationResponseSchema,
  CreateRuleGroupsNamespaceResponseSchema,
  CreateWorkspaceResponseSchema,
  DescribeAlertManagerDefinitionResponseSchema,
  DescribeLoggingConfigurationResponseSchema,
  DescribeRuleGroupsNamespaceResponseSchema,
  DescribeWorkspaceResponseSchema,
  ListRuleGroupsNamespacesResponseSchema,
  ListWorkspacesResponseSchema,
  PutAlertManagerDefinitionResponseSchema,
  PutRuleGroupsNamespaceResponseSchema,
  TagValueSchema,
  UpdateLoggingConfigurationResponseSchema,
} from '../components'

const t = initTRPC.create()

export const workspacesRouter = t.router({
  getWorkspacesWorkspaceIdAlertmanagerDefinition: t.procedure
    .input(
      type({
        workspaceId: type('string')
          .and(/[0-9A-Za-z][-.0-9A-Z_a-z]*/)
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 64 || ctx.mustBe('at most 64 characters'))
          .describe('A workspace ID.'),
      }),
    )
    .output(DescribeAlertManagerDefinitionResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putWorkspacesWorkspaceIdAlertmanagerDefinition: t.procedure
    .input(
      type({
        workspaceId: type('string')
          .and(/[0-9A-Za-z][-.0-9A-Z_a-z]*/)
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 64 || ctx.mustBe('at most 64 characters'))
          .describe('A workspace ID.'),
        'clientToken?': type('string')
          .and(/[!-~]+/)
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 64 || ctx.mustBe('at most 64 characters'))
          .describe('An identifier used to ensure the idempotency of a write request.'),
        data: type('string').describe('The alert manager definition data.'),
      }),
    )
    .output(PutAlertManagerDefinitionResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postWorkspacesWorkspaceIdAlertmanagerDefinition: t.procedure
    .input(
      type({
        workspaceId: type('string')
          .and(/[0-9A-Za-z][-.0-9A-Z_a-z]*/)
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 64 || ctx.mustBe('at most 64 characters'))
          .describe('A workspace ID.'),
        'clientToken?': type('string')
          .and(/[!-~]+/)
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 64 || ctx.mustBe('at most 64 characters'))
          .describe('An identifier used to ensure the idempotency of a write request.'),
        data: type('string').describe('The alert manager definition data.'),
      }),
    )
    .output(CreateAlertManagerDefinitionResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteWorkspacesWorkspaceIdAlertmanagerDefinition: t.procedure
    .input(
      type({
        'clientToken?': type('string')
          .and(/[!-~]+/)
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 64 || ctx.mustBe('at most 64 characters'))
          .describe('An identifier used to ensure the idempotency of a write request.'),
        workspaceId: type('string')
          .and(/[0-9A-Za-z][-.0-9A-Z_a-z]*/)
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 64 || ctx.mustBe('at most 64 characters'))
          .describe('A workspace ID.'),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getWorkspacesWorkspaceIdLogging: t.procedure
    .input(
      type({
        workspaceId: type('string')
          .and(/[0-9A-Za-z][-.0-9A-Z_a-z]*/)
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 64 || ctx.mustBe('at most 64 characters'))
          .describe('A workspace ID.'),
      }),
    )
    .output(DescribeLoggingConfigurationResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putWorkspacesWorkspaceIdLogging: t.procedure
    .input(
      type({
        workspaceId: type('string')
          .and(/[0-9A-Za-z][-.0-9A-Z_a-z]*/)
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 64 || ctx.mustBe('at most 64 characters'))
          .describe('A workspace ID.'),
        'clientToken?': type('string')
          .and(/[!-~]+/)
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 64 || ctx.mustBe('at most 64 characters'))
          .describe('An identifier used to ensure the idempotency of a write request.'),
        logGroupArn: type('string')
          .and(
            /^arn:aws[a-z0-9-]*:logs:[a-z0-9-]+:\d{12}:log-group:[A-Za-z0-9\.\-\_\#\/]{1,512}\:\*$/,
          )
          .describe('The ARN of the CW log group to which the vended log data will be published.'),
      }),
    )
    .output(UpdateLoggingConfigurationResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postWorkspacesWorkspaceIdLogging: t.procedure
    .input(
      type({
        workspaceId: type('string')
          .and(/[0-9A-Za-z][-.0-9A-Z_a-z]*/)
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 64 || ctx.mustBe('at most 64 characters'))
          .describe('A workspace ID.'),
        'clientToken?': type('string')
          .and(/[!-~]+/)
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 64 || ctx.mustBe('at most 64 characters'))
          .describe('An identifier used to ensure the idempotency of a write request.'),
        logGroupArn: type('string')
          .and(
            /^arn:aws[a-z0-9-]*:logs:[a-z0-9-]+:\d{12}:log-group:[A-Za-z0-9\.\-\_\#\/]{1,512}\:\*$/,
          )
          .describe('The ARN of the CW log group to which the vended log data will be published.'),
      }),
    )
    .output(CreateLoggingConfigurationResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteWorkspacesWorkspaceIdLogging: t.procedure
    .input(
      type({
        'clientToken?': type('string')
          .and(/[!-~]+/)
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 64 || ctx.mustBe('at most 64 characters'))
          .describe('An identifier used to ensure the idempotency of a write request.'),
        workspaceId: type('string')
          .and(/[0-9A-Za-z][-.0-9A-Z_a-z]*/)
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 64 || ctx.mustBe('at most 64 characters'))
          .describe('A workspace ID.'),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getWorkspacesWorkspaceIdRulegroupsnamespaces: t.procedure
    .input(
      type({
        'maxResults?': 'number.integer >= 1 & number.integer <= 1000',
        'name?': type('string')
          .and(/[0-9A-Za-z][-.0-9A-Z_a-z]*/)
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 64 || ctx.mustBe('at most 64 characters'))
          .describe('The namespace name that the rule group belong to.'),
        'nextToken?': type('string').describe(
          'A token used to access the next page in a paginated result set.',
        ),
        workspaceId: type('string')
          .and(/[0-9A-Za-z][-.0-9A-Z_a-z]*/)
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 64 || ctx.mustBe('at most 64 characters'))
          .describe('A workspace ID.'),
      }),
    )
    .output(ListRuleGroupsNamespacesResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postWorkspacesWorkspaceIdRulegroupsnamespaces: t.procedure
    .input(
      type({
        workspaceId: type('string')
          .and(/[0-9A-Za-z][-.0-9A-Z_a-z]*/)
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 64 || ctx.mustBe('at most 64 characters'))
          .describe('A workspace ID.'),
        'clientToken?': type('string')
          .and(/[!-~]+/)
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 64 || ctx.mustBe('at most 64 characters'))
          .describe('An identifier used to ensure the idempotency of a write request.'),
        data: type('string').describe('The rule groups namespace data.'),
        name: type('string')
          .and(/[0-9A-Za-z][-.0-9A-Z_a-z]*/)
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 64 || ctx.mustBe('at most 64 characters'))
          .describe('The namespace name that the rule group belong to.'),
        'tags?': type({ '[string]': TagValueSchema }).describe(
          'The list of tags assigned to the resource.',
        ),
      }),
    )
    .output(CreateRuleGroupsNamespaceResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getWorkspaces: t.procedure
    .input(
      type({
        'alias?': type('string')
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 100 || ctx.mustBe('at most 100 characters'))
          .describe('A user-assigned workspace alias.'),
        'maxResults?': 'number.integer >= 1 & number.integer <= 1000',
        'nextToken?': type('string').describe(
          'A token used to access the next page in a paginated result set.',
        ),
      }),
    )
    .output(ListWorkspacesResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postWorkspaces: t.procedure
    .input(
      type({
        'alias?': type('string')
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 100 || ctx.mustBe('at most 100 characters'))
          .describe('A user-assigned workspace alias.'),
        'clientToken?': type('string')
          .and(/[!-~]+/)
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 64 || ctx.mustBe('at most 64 characters'))
          .describe('An identifier used to ensure the idempotency of a write request.'),
        'tags?': type({ '[string]': TagValueSchema }).describe(
          'The list of tags assigned to the resource.',
        ),
      }),
    )
    .output(CreateWorkspaceResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getWorkspacesWorkspaceIdRulegroupsnamespacesName: t.procedure
    .input(
      type({
        name: type('string')
          .and(/[0-9A-Za-z][-.0-9A-Z_a-z]*/)
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 64 || ctx.mustBe('at most 64 characters'))
          .describe('The namespace name that the rule group belong to.'),
        workspaceId: type('string')
          .and(/[0-9A-Za-z][-.0-9A-Z_a-z]*/)
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 64 || ctx.mustBe('at most 64 characters'))
          .describe('A workspace ID.'),
      }),
    )
    .output(DescribeRuleGroupsNamespaceResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putWorkspacesWorkspaceIdRulegroupsnamespacesName: t.procedure
    .input(
      type({
        name: type('string')
          .and(/[0-9A-Za-z][-.0-9A-Z_a-z]*/)
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 64 || ctx.mustBe('at most 64 characters'))
          .describe('The namespace name that the rule group belong to.'),
        workspaceId: type('string')
          .and(/[0-9A-Za-z][-.0-9A-Z_a-z]*/)
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 64 || ctx.mustBe('at most 64 characters'))
          .describe('A workspace ID.'),
        'clientToken?': type('string')
          .and(/[!-~]+/)
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 64 || ctx.mustBe('at most 64 characters'))
          .describe('An identifier used to ensure the idempotency of a write request.'),
        data: type('string').describe('The rule groups namespace data.'),
      }),
    )
    .output(PutRuleGroupsNamespaceResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteWorkspacesWorkspaceIdRulegroupsnamespacesName: t.procedure
    .input(
      type({
        'clientToken?': type('string')
          .and(/[!-~]+/)
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 64 || ctx.mustBe('at most 64 characters'))
          .describe('An identifier used to ensure the idempotency of a write request.'),
        name: type('string')
          .and(/[0-9A-Za-z][-.0-9A-Z_a-z]*/)
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 64 || ctx.mustBe('at most 64 characters'))
          .describe('The namespace name that the rule group belong to.'),
        workspaceId: type('string')
          .and(/[0-9A-Za-z][-.0-9A-Z_a-z]*/)
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 64 || ctx.mustBe('at most 64 characters'))
          .describe('A workspace ID.'),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getWorkspacesWorkspaceId: t.procedure
    .input(
      type({
        workspaceId: type('string')
          .and(/[0-9A-Za-z][-.0-9A-Z_a-z]*/)
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 64 || ctx.mustBe('at most 64 characters'))
          .describe('A workspace ID.'),
      }),
    )
    .output(DescribeWorkspaceResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteWorkspacesWorkspaceId: t.procedure
    .input(
      type({
        'clientToken?': type('string')
          .and(/[!-~]+/)
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 64 || ctx.mustBe('at most 64 characters'))
          .describe('An identifier used to ensure the idempotency of a write request.'),
        workspaceId: type('string')
          .and(/[0-9A-Za-z][-.0-9A-Z_a-z]*/)
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 64 || ctx.mustBe('at most 64 characters'))
          .describe('A workspace ID.'),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postWorkspacesWorkspaceIdAlias: t.procedure
    .input(
      type({
        workspaceId: type('string')
          .and(/[0-9A-Za-z][-.0-9A-Z_a-z]*/)
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 64 || ctx.mustBe('at most 64 characters'))
          .describe('A workspace ID.'),
        'alias?': type('string')
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 100 || ctx.mustBe('at most 100 characters'))
          .describe('A user-assigned workspace alias.'),
        'clientToken?': type('string')
          .and(/[!-~]+/)
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 64 || ctx.mustBe('at most 64 characters'))
          .describe('An identifier used to ensure the idempotency of a write request.'),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
