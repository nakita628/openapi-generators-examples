import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'

const t = initTRPC.create()

export const userRouter = t.router({
  getUserMe: t.procedure
    .output(
      type({
        'email?': type('string').describe('The email of the user.'),
        'id?': type('string').describe('The id of the user.'),
        'orgs?': type('unknown').describe('The organizations that the user belongs to.'),
        'username?': type('string').describe('The username of the user.'),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getUserMeNotificationSettingsOrgOrgId: t.procedure
    .input(type({ orgId: 'string' }))
    .output(
      type({
        'new-issues-remediations?': type({
          enabled: type('boolean').describe('Whether notifications should be sent'),
          'inherited?': type('boolean').describe(
            'Whether the setting was found on the requested context directly or inherited from a parent',
          ),
          issueSeverity: type("'all' | 'high'").describe(
            'The severity levels of issues to send notifications for (only applicable for `new-remediations-vulnerabilities` notificationType)',
          ),
          issueType: type("'all' | 'vuln' | 'license' | 'none'").describe(
            'Filter the types of issue to include in notifications (only applicable for `new-remediations-vulnerabilities` notificationType)',
          ),
        }),
        'project-imported?': type({
          enabled: type('boolean').describe('Whether notifications should be sent'),
          'inherited?': type('boolean').describe(
            'Whether the setting was found on the requested context directly or inherited from a parent',
          ),
        }),
        'test-limit?': type({
          enabled: type('boolean').describe('Whether notifications should be sent'),
          'inherited?': type('boolean').describe(
            'Whether the setting was found on the requested context directly or inherited from a parent',
          ),
        }),
        'weekly-report?': type({
          enabled: type('boolean').describe('Whether notifications should be sent'),
          'inherited?': type('boolean').describe(
            'Whether the setting was found on the requested context directly or inherited from a parent',
          ),
        }),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putUserMeNotificationSettingsOrgOrgId: t.procedure
    .input(
      type({
        orgId: 'string',
        'new-issues-remediations?': type({
          enabled: type('boolean').describe('Whether notifications should be sent'),
          issueSeverity: type("'all' | 'high'").describe(
            'The severity levels of issues to send notifications for (only applicable for `new-remediations-vulnerabilities` notificationType)',
          ),
          issueType: type("'all' | 'vuln' | 'license' | 'none'").describe(
            'Filter the types of issue to include in notifications (only applicable for `new-remediations-vulnerabilities` notificationType)',
          ),
        }),
        'project-imported?': type({
          enabled: type('boolean').describe('Whether notifications should be sent'),
        }),
        'test-limit?': type({
          enabled: type('boolean').describe('Whether notifications should be sent'),
        }),
        'weekly-report?': type({
          enabled: type('boolean').describe('Whether notifications should be sent'),
        }),
      }),
    )
    .output(
      type({
        'new-issues-remediations?': type({
          enabled: type('boolean').describe('Whether notifications should be sent'),
          'inherited?': type('boolean').describe(
            'Whether the setting was found on the requested context directly or inherited from a parent',
          ),
          issueSeverity: type("'all' | 'high'").describe(
            'The severity levels of issues to send notifications for (only applicable for `new-remediations-vulnerabilities` notificationType)',
          ),
          issueType: type("'all' | 'vuln' | 'license' | 'none'").describe(
            'Filter the types of issue to include in notifications (only applicable for `new-remediations-vulnerabilities` notificationType)',
          ),
        }),
        'project-imported?': type({
          enabled: type('boolean').describe('Whether notifications should be sent'),
          'inherited?': type('boolean').describe(
            'Whether the setting was found on the requested context directly or inherited from a parent',
          ),
        }),
        'test-limit?': type({
          enabled: type('boolean').describe('Whether notifications should be sent'),
          'inherited?': type('boolean').describe(
            'Whether the setting was found on the requested context directly or inherited from a parent',
          ),
        }),
        'weekly-report?': type({
          enabled: type('boolean').describe('Whether notifications should be sent'),
          'inherited?': type('boolean').describe(
            'Whether the setting was found on the requested context directly or inherited from a parent',
          ),
        }),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getUserMeNotificationSettingsOrgOrgIdProjectProjectId: t.procedure
    .input(type({ orgId: 'string', projectId: 'string' }))
    .output(
      type({
        'new-issues-remediations?': type({
          enabled: type('boolean').describe('Whether notifications should be sent'),
          'inherited?': type('boolean').describe(
            'Whether the setting was found on the requested context directly or inherited from a parent',
          ),
          issueSeverity: type("'all' | 'high'").describe(
            'The severity levels of issues to send notifications for (only applicable for `new-remediations-vulnerabilities` notificationType)',
          ),
          issueType: type("'all' | 'vuln' | 'license' | 'none'").describe(
            'Filter the types of issue to include in notifications (only applicable for `new-remediations-vulnerabilities` notificationType)',
          ),
        }),
        'project-imported?': type({
          enabled: type('boolean').describe('Whether notifications should be sent'),
          'inherited?': type('boolean').describe(
            'Whether the setting was found on the requested context directly or inherited from a parent',
          ),
        }),
        'test-limit?': type({
          enabled: type('boolean').describe('Whether notifications should be sent'),
          'inherited?': type('boolean').describe(
            'Whether the setting was found on the requested context directly or inherited from a parent',
          ),
        }),
        'weekly-report?': type({
          enabled: type('boolean').describe('Whether notifications should be sent'),
          'inherited?': type('boolean').describe(
            'Whether the setting was found on the requested context directly or inherited from a parent',
          ),
        }),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putUserMeNotificationSettingsOrgOrgIdProjectProjectId: t.procedure
    .input(
      type({
        orgId: 'string',
        projectId: 'string',
        'new-issues-remediations?': type({
          enabled: type('boolean').describe('Whether notifications should be sent'),
          issueSeverity: type("'all' | 'high'").describe(
            'The severity levels of issues to send notifications for (only applicable for `new-remediations-vulnerabilities` notificationType)',
          ),
          issueType: type("'all' | 'vuln' | 'license' | 'none'").describe(
            'Filter the types of issue to include in notifications (only applicable for `new-remediations-vulnerabilities` notificationType)',
          ),
        }),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getUserUserId: t.procedure
    .input(type({ userId: 'string' }))
    .output(
      type({
        'email?': type('string').describe('The email of the user.'),
        'id?': type('string').describe('The id of the user.'),
        'name?': type('string').describe('The name of the user.'),
        'username?': type('string').describe('The username of the user.'),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
