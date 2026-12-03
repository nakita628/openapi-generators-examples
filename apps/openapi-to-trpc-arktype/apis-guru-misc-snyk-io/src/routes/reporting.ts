import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'

const t = initTRPC.create()

export const reportingRouter = t.router({
  postReportingCountsIssues: t.procedure
    .input(
      type({
        from: 'string',
        to: 'string',
        'groupBy?': "'severity' | 'fixable' | 'project,[severity|fixable]'",
        'filters?': type({
          'fixable?': type('boolean').describe(
            'If set to `true`, only include issues which are fixable, if set to `false`, only include issues which are not fixable. An issue is fixable if it is either upgradable, patchable or pinnable. Also see isUpgradable, isPatchable and isPinnable filters.',
          ),
          'ignored?': type('boolean').describe(
            'If set to `true`, only include issues which are ignored, if set to `false`, only include issues which are not ignored',
          ),
          'isPatchable?': type('boolean').describe(
            'If set to `true`, only include issues which are patchable, if set to `false`, only include issues which are not patchable',
          ),
          'isPinnable?': type('boolean').describe(
            'If set to `true`, only include issues which are pinnable, if set to `false`, only include issues which are not pinnable',
          ),
          'isUpgradable?': type('boolean').describe(
            'If set to `true`, only include issues which are upgradable, if set to `false`, only include issues which are not upgradable',
          ),
          'languages?': type('unknown[]').describe(
            'The type of languages to filter the results by',
          ),
          orgs: type('unknown').describe('The list of org IDs to filter the results by'),
          'patched?': type('boolean').describe(
            'If set to `true`, only include issues which are patched, if set to `false`, only include issues which are not patched',
          ),
          'priorityScore?': type({ 'max?': 'number', 'min?': 'number' }).describe(
            'The priority score ranging between 0-1000',
          ),
          'projects?': type('unknown').describe(
            'The list of project IDs to filter issues by, max projects allowed is 1000',
          ),
          'severity?': type('unknown[]').describe(
            'The severity levels of issues to filter the results by',
          ),
          'types?': type('unknown[]').describe('The type of issues to filter the results by'),
        }),
      }),
    )
    .output(
      type({
        results: type(
          type({
            count: type('number').describe('The number of issues'),
            day: type('string').describe('The date in the format `YYYY-MM-DD`'),
            'fixable?': type({
              'false?': type('number').describe('The number of non-fixable issues'),
              'true?': type('number').describe('The number of fixable issues'),
            }),
            'severity?': type({
              'critical?': type('number').describe('The number of critical severity issues'),
              'high?': type('number').describe('The number of high severity issues'),
              'low?': type('number').describe('The number of low severity issues'),
              'medium?': type('number').describe('The number of medium severity issues'),
            }),
          }),
        )
          .array()
          .describe('A list of issue counts by day'),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postReportingCountsIssuesLatest: t.procedure
    .input(
      type({
        'groupBy?': "'severity' | 'fixable' | 'project,[severity|fixable]'",
        'filters?': type({
          'fixable?': type('boolean').describe(
            'If set to `true`, only include issues which are fixable, if set to `false`, only include issues which are not fixable. An issue is fixable if it is either upgradable, patchable or pinnable. Also see isUpgradable, isPatchable and isPinnable filters.',
          ),
          'ignored?': type('boolean').describe(
            'If set to `true`, only include issues which are ignored, if set to `false`, only include issues which are not ignored',
          ),
          'isPatchable?': type('boolean').describe(
            'If set to `true`, only include issues which are patchable, if set to `false`, only include issues which are not patchable',
          ),
          'isPinnable?': type('boolean').describe(
            'If set to `true`, only include issues which are pinnable, if set to `false`, only include issues which are not pinnable',
          ),
          'isUpgradable?': type('boolean').describe(
            'If set to `true`, only include issues which are upgradable, if set to `false`, only include issues which are not upgradable',
          ),
          'languages?': type('unknown[]').describe(
            'The type of languages to filter the results by',
          ),
          orgs: type('unknown').describe('The list of org IDs to filter the results by'),
          'patched?': type('boolean').describe(
            'If set to `true`, only include issues which are patched, if set to `false`, only include issues which are not patched',
          ),
          'priorityScore?': type({ 'max?': 'number', 'min?': 'number' }).describe(
            'The priority score ranging between 0-1000',
          ),
          'projects?': type('unknown').describe(
            'The list of project IDs to filter issues by, max projects allowed is 1000',
          ),
          'severity?': type('unknown[]').describe(
            'The severity levels of issues to filter the results by',
          ),
          'types?': type('unknown[]').describe('The type of issues to filter the results by'),
        }),
      }),
    )
    .output(
      type({
        results: type(
          type({
            count: type('number').describe('The number of issues'),
            day: type('string').describe('The date in the format `YYYY-MM-DD`'),
            'fixable?': type({
              'false?': type('number').describe('The number of non-fixable issues'),
              'true?': type('number').describe('The number of fixable issues'),
            }),
            'severity?': type({
              'critical?': type('number').describe('The number of critical severity issues'),
              'high?': type('number').describe('The number of high severity issues'),
              'low?': type('number').describe('The number of low severity issues'),
              'medium?': type('number').describe('The number of medium severity issues'),
            }),
          }),
        )
          .array()
          .describe('A list of issue counts by day'),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postReportingCountsProjects: t.procedure
    .input(
      type({
        from: 'string',
        to: 'string',
        'filters?': type({
          'languages?': type('unknown[]').describe(
            'The type of languages to filter the results by',
          ),
          orgs: type('unknown').describe('The list of org IDs to filter the results by'),
          'projects?': type('unknown').describe(
            'The list of project IDs to filter the results by, max projects allowed is 1000',
          ),
        }),
      }),
    )
    .output(
      type({
        results: type(
          type({
            count: type('number').describe('The number of projects'),
            day: type('string').describe('The date in the format `YYYY-MM-DD`'),
          }),
        )
          .array()
          .describe('A list of project counts by day'),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postReportingCountsProjectsLatest: t.procedure
    .input(
      type({
        'filters?': type({
          'languages?': type('unknown[]').describe(
            'The type of languages to filter the results by',
          ),
          orgs: type('unknown').describe('The list of org IDs to filter the results by'),
          'projects?': type('unknown').describe(
            'The list of project IDs to filter the results by, max projects allowed is 1000',
          ),
        }),
      }),
    )
    .output(
      type({
        results: type(
          type({
            count: type('number').describe('The number of projects'),
            day: type('string').describe('The date in the format `YYYY-MM-DD`'),
          }),
        )
          .array()
          .describe('A list of project counts by day'),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postReportingCountsTests: t.procedure
    .input(
      type({
        from: 'string',
        to: 'string',
        'groupBy?': "'isPrivate' | 'issuesPrevented'",
        'filters?': type({
          'isPrivate?': type('boolean').describe(
            'If set to `true`, only include tests which were conducted against private projects, if set to `false` only include tests which were conducted against public projects',
          ),
          'issuesPrevented?': type('boolean').describe(
            'If set to `true`, only include tests which prevented issues from being introduced, if set to `false` only include tests which did not prevent issues from being introduced',
          ),
          orgs: type('unknown').describe('The list of org IDs to filter the results by'),
          'projects?': type('unknown').describe(
            'The list of project IDs to filter issues by, max projects allowed is 1000',
          ),
        }),
      }),
    )
    .output(
      type({
        results: type(
          type({
            count: type('number').describe('The number of tests conducted'),
            'isPrivate?': type({
              'false?': type('number').describe(
                'The number of tests conducted against public projects',
              ),
              'true?': type('number').describe(
                'The number of tests conducted against private projects',
              ),
            }),
            'issuesPrevented?': type({
              'false?': type('number').describe(
                'The number of tests that did not prevent issues from being introduced',
              ),
              'true?': type('number').describe(
                'The number of tests that prevented issues from being introduced',
              ),
            }),
          }),
        )
          .array()
          .describe('A list of test counts'),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postReportingIssues: t.procedure
    .input(
      type({
        from: 'string',
        to: 'string',
        'page?': 'number',
        'perPage?': 'number',
        'sortBy?':
          "'severity' | 'issueTitle' | 'projectName' | 'isFixed' | 'isPatched' | 'isIgnored' | 'introducedDate' | 'isUpgradable' | 'isPatchable' | 'priorityScore'",
        'order?': 'string',
        'groupBy?': "'issue'",
        'filters?': type({
          'exploitMaturity?': type('unknown[]').describe(
            'The exploit maturity levels of issues to filter the results by',
          ),
          'fixable?': type('boolean').describe(
            'If set to `true`, only include issues which are fixable, if set to `false`, only include issues which are not fixable. An issue is fixable if it is either upgradable, patchable or pinnable. Also see isUpgradable, isPatchable and isPinnable filters.',
          ),
          'identifier?': type('string').describe(
            'Search term to filter issue name by, or an exact CVE or CWE',
          ),
          'ignored?': type('boolean').describe(
            'If set to `true`, only include issues which are ignored, if set to `false`, only include issues which are not ignored',
          ),
          'isFixed?': type('boolean').describe(
            'If set to `true`, only include issues which are fixed, if set to `false`, only include issues which are not fixed',
          ),
          'isPatchable?': type('boolean').describe(
            'If set to `true`, only include issues which are patchable, if set to `false`, only include issues which are not patchable',
          ),
          'isPinnable?': type('boolean').describe(
            'If set to `true`, only include issues which are pinnable, if set to `false`, only include issues which are not pinnable',
          ),
          'isUpgradable?': type('boolean').describe(
            'If set to `true`, only include issues which are upgradable, if set to `false`, only include issues which are not upgradable',
          ),
          'issues?': type('unknown').describe('The list of issue IDs to filter issues by'),
          'languages?': type('unknown[]').describe(
            'The type of languages to filter the results by',
          ),
          orgs: type('unknown').describe('The list of org IDs to filter the results by'),
          'patched?': type('boolean').describe(
            'If set to `true`, only include issues which are patched, if set to `false`, only include issues which are not patched',
          ),
          'priorityScore?': type({ 'max?': 'number', 'min?': 'number' }).describe(
            'The priority score ranging between 0-1000',
          ),
          'projects?': type('unknown').describe(
            'The list of project IDs to filter issues by, max projects allowed is 1000',
          ),
          'severity?': type('unknown[]').describe(
            'The severity levels of issues to filter the results by',
          ),
          'types?': type('unknown[]').describe('The type of issues to filter the results by'),
        }),
      }),
    )
    .output(
      type({
        results: type(
          type(
            type({
              projects: type('unknown[]').describe(
                'When `groupBy` is used, multiple projects may be returned per issue',
              ),
            }),
          ).or(
            type({
              project: type({
                id: type('string').describe('The identifier of the project'),
                name: type('string').describe('The name of the project'),
                packageManager: type('string').describe(
                  'The package manager for the project (e.g. npm, rubygems etc)',
                ),
                source: type('string').describe(
                  'The source of the project (e.g. github, heroku etc)',
                ),
                'targetFile?': type('string').describe(
                  'The file path to the dependency manifest or lock file (e.g. package.json, Gemfile.lock etc)',
                ),
                url: type('string').describe(
                  'URL to a page containing information about the project',
                ),
              }).describe('When no `groupBy` is used, a single project is returned per issue'),
            }),
          ),
        )
          .array()
          .describe('A list of issues'),
        total: type('number').describe('The total number of results found'),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postReportingIssuesLatest: t.procedure
    .input(
      type({
        'page?': 'number',
        'perPage?': 'number',
        'sortBy?':
          "'severity' | 'issueTitle' | 'projectName' | 'isFixed' | 'isPatched' | 'isIgnored' | 'introducedDate' | 'isUpgradable' | 'isPatchable' | 'priorityScore'",
        'order?': 'string',
        'groupBy?': "'issue'",
        'filters?': type({
          'exploitMaturity?': type('unknown[]').describe(
            'The exploit maturity levels of issues to filter the results by',
          ),
          'fixable?': type('boolean').describe(
            'If set to `true`, only include issues which are fixable, if set to `false`, only include issues which are not fixable. An issue is fixable if it is either upgradable, patchable or pinnable. Also see isUpgradable, isPatchable and isPinnable filters.',
          ),
          'identifier?': type('string').describe(
            'Search term to filter issue name by, or an exact CVE or CWE',
          ),
          'ignored?': type('boolean').describe(
            'If set to `true`, only include issues which are ignored, if set to `false`, only include issues which are not ignored',
          ),
          'isFixed?': type('boolean').describe(
            'If set to `true`, only include issues which are fixed, if set to `false`, only include issues which are not fixed',
          ),
          'isPatchable?': type('boolean').describe(
            'If set to `true`, only include issues which are patchable, if set to `false`, only include issues which are not patchable',
          ),
          'isPinnable?': type('boolean').describe(
            'If set to `true`, only include issues which are pinnable, if set to `false`, only include issues which are not pinnable',
          ),
          'isUpgradable?': type('boolean').describe(
            'If set to `true`, only include issues which are upgradable, if set to `false`, only include issues which are not upgradable',
          ),
          'issues?': type('unknown').describe('The list of issue IDs to filter issues by'),
          'languages?': type('unknown[]').describe(
            'The type of languages to filter the results by',
          ),
          orgs: type('unknown').describe('The list of org IDs to filter the results by'),
          'patched?': type('boolean').describe(
            'If set to `true`, only include issues which are patched, if set to `false`, only include issues which are not patched',
          ),
          'priorityScore?': type({ 'max?': 'number', 'min?': 'number' }).describe(
            'The priority score ranging between 0-1000',
          ),
          'projects?': type('unknown').describe(
            'The list of project IDs to filter issues by, max projects allowed is 1000',
          ),
          'severity?': type('unknown[]').describe(
            'The severity levels of issues to filter the results by',
          ),
          'types?': type('unknown[]').describe('The type of issues to filter the results by'),
        }),
      }),
    )
    .output(
      type({
        results: type(
          type(
            type({
              projects: type('unknown[]').describe(
                'When `groupBy` is used, multiple projects may be returned per issue',
              ),
            }),
          ).or(
            type({
              project: type({
                id: type('string').describe('The identifier of the project'),
                name: type('string').describe('The name of the project'),
                packageManager: type('string').describe(
                  'The package manager for the project (e.g. npm, rubygems etc)',
                ),
                source: type('string').describe(
                  'The source of the project (e.g. github, heroku etc)',
                ),
                'targetFile?': type('string').describe(
                  'The file path to the dependency manifest or lock file (e.g. package.json, Gemfile.lock etc)',
                ),
                url: type('string').describe(
                  'URL to a page containing information about the project',
                ),
              }).describe('When no `groupBy` is used, a single project is returned per issue'),
            }),
          ),
        )
          .array()
          .describe('A list of issues'),
        total: type('number').describe('The total number of results found'),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
