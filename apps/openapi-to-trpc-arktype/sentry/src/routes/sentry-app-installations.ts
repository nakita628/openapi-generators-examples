import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'

const t = initTRPC.create()

export const sentryAppInstallationsRouter = t.router({
  postSentryAppInstallationsUuidExternalIssueActions: t.procedure
    .input(
      type({
        uuid: 'string',
        'expectedExternalIssueUrl?': type('string.url').narrow(
          (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
        ),
        groupId: type('string').describe('The numeric Sentry issue ID.'),
        action: type("'link' | 'create'").describe('The action to perform: `link` or `create`.'),
        uri: type('string').describe("The relative callback URI from the app's issue-link form."),
      }),
    )
    .output(
      type({
        id: type('string').describe('ID of the external issue link'),
        issueId: type('string').describe('ID of the Sentry issue'),
        serviceType: type('string').describe(
          'Slug of the custom integration that created the external issue',
        ),
        displayName: type('string').describe('Display name of the external issue, such as ABC-123'),
        webUrl: type('string').describe('URL of the external issue'),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSentryAppInstallationsUuidExternalRequests: t.procedure
    .input(
      type({
        uuid: 'string',
        uri: type('string').narrow(
          (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
        ),
        'projectId?': 'number.integer',
        'query?': type('string').narrow(
          (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
        ),
        'dependentData?': type('string').narrow(
          (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
        ),
      }),
    )
    .output(
      type({
        choices: type('string[][]').describe(
          'Select options returned by the installed app. Each choice is a `[value, label]` pair',
        ),
        'defaultValue?': type('string').describe(
          'Value of the option to select by default, if the app returned one',
        ),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postSentryAppInstallationsUuidExternalIssues: t.procedure
    .input(
      type({
        uuid: 'string',
        issueId: type('number.integer').describe(
          'The ID of the Sentry issue to link the external issue to.',
        ),
        webUrl: type('string').describe('The URL of the external service to link the issue to.'),
        project: type('string').describe("The external service's project."),
        identifier: type('string').describe('A unique identifier of the external issue.'),
      }),
    )
    .output(
      type({
        id: type('string').describe('ID of the external issue link'),
        issueId: type('string').describe('ID of the Sentry issue'),
        serviceType: type('string').describe(
          'Slug of the custom integration that created the external issue',
        ),
        displayName: type('string').describe('Display name of the external issue, such as ABC-123'),
        webUrl: type('string').describe('URL of the external issue'),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteSentryAppInstallationsUuidExternalIssuesExternalIssueId: t.procedure
    .input(type({ uuid: 'string', external_issue_id: 'string' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
