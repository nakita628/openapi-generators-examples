import { t, type UnwrapSchema } from 'elysia'

export const UserModel = {
  GetOrganizationNotificationSettingsParams: t.Object({ orgId: t.String() }),
  ModifyOrganizationNotificationSettingsParams: t.Object({ orgId: t.String() }),
  ModifyOrganizationNotificationSettingsBody: t.Object(
    {
      'new-issues-remediations': t.Optional(
        t.Object({
          enabled: t.Boolean({ description: 'Whether notifications should be sent' }),
          issueSeverity: t.UnionEnum(['all', 'high'], {
            description:
              'The severity levels of issues to send notifications for (only applicable for `new-remediations-vulnerabilities` notificationType)',
            default: undefined,
          }),
          issueType: t.UnionEnum(['all', 'vuln', 'license', 'none'], {
            description:
              'Filter the types of issue to include in notifications (only applicable for `new-remediations-vulnerabilities` notificationType)',
            default: undefined,
          }),
        }),
      ),
      'project-imported': t.Optional(
        t.Object({ enabled: t.Boolean({ description: 'Whether notifications should be sent' }) }),
      ),
      'test-limit': t.Optional(
        t.Object({ enabled: t.Boolean({ description: 'Whether notifications should be sent' }) }),
      ),
      'weekly-report': t.Optional(
        t.Object({ enabled: t.Boolean({ description: 'Whether notifications should be sent' }) }),
      ),
    },
    {
      example: {
        'new-issues-remediations': { enabled: true, issueSeverity: 'high', issueType: 'vuln' },
        'project-imported': { enabled: true },
        'test-limit': { enabled: true },
        'weekly-report': { enabled: true },
      },
    },
  ),
  GetProjectNotificationSettingsParams: t.Object({ orgId: t.String(), projectId: t.String() }),
  ModifyProjectNotificationSettingsParams: t.Object({ orgId: t.String(), projectId: t.String() }),
  ModifyProjectNotificationSettingsBody: t.Object(
    {
      'new-issues-remediations': t.Optional(
        t.Object({
          enabled: t.Boolean({ description: 'Whether notifications should be sent' }),
          issueSeverity: t.UnionEnum(['all', 'high'], {
            description:
              'The severity levels of issues to send notifications for (only applicable for `new-remediations-vulnerabilities` notificationType)',
            default: undefined,
          }),
          issueType: t.UnionEnum(['all', 'vuln', 'license', 'none'], {
            description:
              'Filter the types of issue to include in notifications (only applicable for `new-remediations-vulnerabilities` notificationType)',
            default: undefined,
          }),
        }),
      ),
    },
    {
      example: {
        'new-issues-remediations': { enabled: true, issueSeverity: 'high', issueType: 'vuln' },
      },
    },
  ),
  GetUserDetailsParams: t.Object({ userId: t.String() }),
} as const

export type UserModel = { [k in keyof typeof UserModel]: UnwrapSchema<(typeof UserModel)[k]> }
