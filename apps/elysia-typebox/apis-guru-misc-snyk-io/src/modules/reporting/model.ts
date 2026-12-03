import { t, type UnwrapSchema } from 'elysia'

export const ReportingModel = {
  GetIssueCountsQuery: t.Object({
    from: t.String(),
    to: t.String(),
    groupBy: t.Optional(
      t.UnionEnum(['severity', 'fixable', 'project,[severity|fixable]'], { default: undefined }),
    ),
  }),
  GetIssueCountsBody: t.Object(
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
  ),
  GetLatestIssueCountsQuery: t.Object({
    groupBy: t.Optional(
      t.UnionEnum(['severity', 'fixable', 'project,[severity|fixable]'], { default: undefined }),
    ),
  }),
  GetLatestIssueCountsBody: t.Object(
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
  ),
  GetProjectCountsQuery: t.Object({ from: t.String(), to: t.String() }),
  GetProjectCountsBody: t.Object(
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
  ),
  GetLatestProjectCountsBody: t.Object(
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
  ),
  GetTestCountsQuery: t.Object({
    from: t.String(),
    to: t.String(),
    groupBy: t.Optional(t.UnionEnum(['isPrivate', 'issuesPrevented'], { default: undefined })),
  }),
  GetTestCountsBody: t.Object(
    {
      filters: t.Optional(
        t.Object({
          isPrivate: t.Optional(
            t.Boolean({
              description:
                'If set to `true`, only include tests which were conducted against private projects, if set to `false` only include tests which were conducted against public projects',
            }),
          ),
          issuesPrevented: t.Optional(
            t.Boolean({
              description:
                'If set to `true`, only include tests which prevented issues from being introduced, if set to `false` only include tests which did not prevent issues from being introduced',
            }),
          ),
          orgs: t.Unknown(),
          projects: t.Optional(t.Unknown()),
        }),
      ),
    },
    { example: { filters: { isPrivate: false, issuesPrevented: false, orgs: [], projects: [] } } },
  ),
  GetListOfIssuesQuery: t.Object({
    from: t.String(),
    to: t.String(),
    page: t.Optional(t.Number()),
    perPage: t.Optional(t.Number()),
    sortBy: t.Optional(
      t.UnionEnum(
        [
          'severity',
          'issueTitle',
          'projectName',
          'isFixed',
          'isPatched',
          'isIgnored',
          'introducedDate',
          'isUpgradable',
          'isPatchable',
          'priorityScore',
        ],
        { default: undefined },
      ),
    ),
    order: t.Optional(t.String()),
    groupBy: t.Optional(t.Literal('issue')),
  }),
  GetListOfIssuesBody: t.Object(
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
            t.String({
              description: 'Search term to filter issue name by, or an exact CVE or CWE',
            }),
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
  ),
  GetListOfLatestIssuesQuery: t.Object({
    page: t.Optional(t.Number()),
    perPage: t.Optional(t.Number()),
    sortBy: t.Optional(
      t.UnionEnum(
        [
          'severity',
          'issueTitle',
          'projectName',
          'isFixed',
          'isPatched',
          'isIgnored',
          'introducedDate',
          'isUpgradable',
          'isPatchable',
          'priorityScore',
        ],
        { default: undefined },
      ),
    ),
    order: t.Optional(t.String()),
    groupBy: t.Optional(t.Literal('issue')),
  }),
  GetListOfLatestIssuesBody: t.Object(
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
            t.String({
              description: 'Search term to filter issue name by, or an exact CVE or CWE',
            }),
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
  ),
} as const

export type ReportingModel = {
  [k in keyof typeof ReportingModel]: UnwrapSchema<(typeof ReportingModel)[k]>
}
