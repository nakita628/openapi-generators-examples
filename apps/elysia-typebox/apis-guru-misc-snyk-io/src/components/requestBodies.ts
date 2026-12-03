import { t } from 'elysia'

export const AddATagToAProjectBodyRequestBodySchema = t.Object(
  {
    key: t.Optional(
      t.String({ description: 'Alphanumeric including - and _ with a limit of 30 characters' }),
    ),
    value: t.Optional(
      t.String({ description: 'Alphanumeric including - and _ with a limit of 50 characters' }),
    ),
  },
  { example: { key: 'example-tag-key', value: 'example-tag-value' } },
)

export const GetLatestIssueCountsBodyRequestBodySchema = t.Object(
  {
    filters: t.Optional(
      t.Object({
        fixable: t.Optional(
          t.Boolean({
            description:
              'If set to `true`, only include issues which are fixable, if set to `false`, only include issues which are not fixable. An issue is fixable if it is either upgradable, patchable or pinnable. Also see isUpgradable, isPatchable and isPinnable filters.',
          }),
        ),
        ignored: t.Optional(
          t.Boolean({
            description:
              'If set to `true`, only include issues which are ignored, if set to `false`, only include issues which are not ignored',
          }),
        ),
        isPatchable: t.Optional(
          t.Boolean({
            description:
              'If set to `true`, only include issues which are patchable, if set to `false`, only include issues which are not patchable',
          }),
        ),
        isPinnable: t.Optional(
          t.Boolean({
            description:
              'If set to `true`, only include issues which are pinnable, if set to `false`, only include issues which are not pinnable',
          }),
        ),
        isUpgradable: t.Optional(
          t.Boolean({
            description:
              'If set to `true`, only include issues which are upgradable, if set to `false`, only include issues which are not upgradable',
          }),
        ),
        languages: t.Optional(
          t.Array(t.Unknown(), { description: 'The type of languages to filter the results by' }),
        ),
        orgs: t.Unknown(),
        patched: t.Optional(
          t.Boolean({
            description:
              'If set to `true`, only include issues which are patched, if set to `false`, only include issues which are not patched',
          }),
        ),
        priorityScore: t.Optional(
          t.Object(
            { max: t.Optional(t.Number()), min: t.Optional(t.Number()) },
            { description: 'The priority score ranging between 0-1000' },
          ),
        ),
        projects: t.Optional(t.Unknown()),
        severity: t.Optional(
          t.Array(t.Unknown(), {
            description: 'The severity levels of issues to filter the results by',
          }),
        ),
        types: t.Optional(
          t.Array(t.Unknown(), { description: 'The type of issues to filter the results by' }),
        ),
      }),
    ),
  },
  {
    example: {
      filters: {
        fixable: false,
        ignored: false,
        isPatchable: false,
        isPinnable: false,
        isUpgradable: false,
        languages: [
          'node',
          'javascript',
          'ruby',
          'java',
          'scala',
          'python',
          'golang',
          'php',
          'dotnet',
          'swift-objective-c',
          'elixir',
          'docker',
          'linux',
          'dockerfile',
          'terraform',
          'kubernetes',
          'helm',
          'cloudformation',
        ],
        orgs: [],
        patched: false,
        priorityScore: { max: 1000, min: 0 },
        projects: [],
        severity: ['critical', 'high', 'medium', 'low'],
        types: ['vuln', 'license', 'configuration'],
      },
    },
  },
)

export const GetLatestProjectCountsBodyRequestBodySchema = t.Object(
  {
    filters: t.Optional(
      t.Object({
        languages: t.Optional(
          t.Array(t.Unknown(), { description: 'The type of languages to filter the results by' }),
        ),
        orgs: t.Unknown(),
        projects: t.Optional(t.Unknown()),
      }),
    ),
  },
  {
    example: {
      filters: {
        languages: [
          'node',
          'javascript',
          'ruby',
          'java',
          'scala',
          'python',
          'golang',
          'php',
          'dotnet',
          'swift-objective-c',
          'elixir',
          'docker',
          'linux',
          'dockerfile',
          'terraform',
          'kubernetes',
          'helm',
          'cloudformation',
        ],
        orgs: [],
        projects: [],
      },
    },
  },
)

export const GetListOfLatestIssuesBodyRequestBodySchema = t.Object(
  {
    filters: t.Optional(
      t.Object({
        exploitMaturity: t.Optional(
          t.Array(t.Unknown(), {
            description: 'The exploit maturity levels of issues to filter the results by',
          }),
        ),
        fixable: t.Optional(
          t.Boolean({
            description:
              'If set to `true`, only include issues which are fixable, if set to `false`, only include issues which are not fixable. An issue is fixable if it is either upgradable, patchable or pinnable. Also see isUpgradable, isPatchable and isPinnable filters.',
          }),
        ),
        identifier: t.Optional(
          t.String({ description: 'Search term to filter issue name by, or an exact CVE or CWE' }),
        ),
        ignored: t.Optional(
          t.Boolean({
            description:
              'If set to `true`, only include issues which are ignored, if set to `false`, only include issues which are not ignored',
          }),
        ),
        isFixed: t.Optional(
          t.Boolean({
            description:
              'If set to `true`, only include issues which are fixed, if set to `false`, only include issues which are not fixed',
          }),
        ),
        isPatchable: t.Optional(
          t.Boolean({
            description:
              'If set to `true`, only include issues which are patchable, if set to `false`, only include issues which are not patchable',
          }),
        ),
        isPinnable: t.Optional(
          t.Boolean({
            description:
              'If set to `true`, only include issues which are pinnable, if set to `false`, only include issues which are not pinnable',
          }),
        ),
        isUpgradable: t.Optional(
          t.Boolean({
            description:
              'If set to `true`, only include issues which are upgradable, if set to `false`, only include issues which are not upgradable',
          }),
        ),
        issues: t.Optional(t.Unknown()),
        languages: t.Optional(
          t.Array(t.Unknown(), { description: 'The type of languages to filter the results by' }),
        ),
        orgs: t.Unknown(),
        patched: t.Optional(
          t.Boolean({
            description:
              'If set to `true`, only include issues which are patched, if set to `false`, only include issues which are not patched',
          }),
        ),
        priorityScore: t.Optional(
          t.Object(
            { max: t.Optional(t.Number()), min: t.Optional(t.Number()) },
            { description: 'The priority score ranging between 0-1000' },
          ),
        ),
        projects: t.Optional(t.Unknown()),
        severity: t.Optional(
          t.Array(t.Unknown(), {
            description: 'The severity levels of issues to filter the results by',
          }),
        ),
        types: t.Optional(
          t.Array(t.Unknown(), { description: 'The type of issues to filter the results by' }),
        ),
      }),
    ),
  },
  {
    example: {
      filters: {
        exploitMaturity: ['mature', 'proof-of-concept', 'no-known-exploit', 'no-data'],
        fixable: false,
        identifier: '',
        ignored: false,
        isFixed: false,
        isPatchable: false,
        isPinnable: false,
        isUpgradable: false,
        issues: [],
        languages: [
          'node',
          'javascript',
          'ruby',
          'java',
          'scala',
          'python',
          'golang',
          'php',
          'dotnet',
          'swift-objective-c',
          'elixir',
          'docker',
          'linux',
          'dockerfile',
          'terraform',
          'kubernetes',
          'helm',
          'cloudformation',
          'arm',
        ],
        orgs: [],
        patched: false,
        priorityScore: { max: 1000, min: 0 },
        projects: [],
        severity: ['critical', 'high', 'medium', 'low'],
        types: ['vuln', 'license', 'configuration'],
      },
    },
  },
)

export const ListAllAggregatedIssuesBodyRequestBodySchema = t.Object(
  {
    filters: t.Optional(
      t.Object({
        exploitMaturity: t.Optional(
          t.Array(t.Unknown(), {
            description:
              'The exploit maturity levels of issues to filter the results by (Non-IaC projects only)',
          }),
        ),
        ignored: t.Optional(
          t.Boolean({
            description:
              'If set to `true`, only include issues which are ignored, if set to `false`, only include issues which are not ignored',
          }),
        ),
        patched: t.Optional(
          t.Boolean({
            description:
              'If set to `true`, only include issues which are patched, if set to `false`, only include issues which are not patched (Non-IaC projects only)',
          }),
        ),
        priority: t.Optional(
          t.Object(
            {
              score: t.Optional(
                t.Object(
                  { max: t.Optional(t.Number()), min: t.Optional(t.Number()) },
                  { description: 'Include issues where the priority score is between min and max' },
                ),
              ),
            },
            { description: 'The priority to filter the issues by (Non-IaC projects only)' },
          ),
        ),
        severities: t.Optional(
          t.Array(t.Unknown(), {
            description: 'The severity levels of issues to filter the results by',
          }),
        ),
        types: t.Optional(
          t.Array(t.Unknown(), {
            description: 'The type of issues to filter the results by (Non-IaC projects only)',
          }),
        ),
      }),
    ),
    includeDescription: t.Optional(
      t.Boolean({
        description:
          "If set to `true`, Include issue's description, if set to `false` (by default), it won't (Non-IaC projects only)",
      }),
    ),
    includeIntroducedThrough: t.Optional(
      t.Boolean({
        description:
          "If set to `true`, Include issue's introducedThrough, if set to `false` (by default), it won't. It's for container only projects (Non-IaC projects only)",
      }),
    ),
  },
  { example: { includeDescription: false, includeIntroducedThrough: false } },
)

export const ModifyOrganizationNotificationSettingsBodyRequestBodySchema = t.Object(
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
)
