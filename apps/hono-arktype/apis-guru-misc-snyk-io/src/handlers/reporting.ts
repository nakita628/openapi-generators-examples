import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'

export const reportingHandler = new Hono()
  .post(
    '/reporting/counts/issues',
    sValidator(
      'query',
      type({
        from: 'string',
        to: 'string',
        'groupBy?': "'severity' | 'fixable' | 'project,[severity|fixable]'",
      }),
    ),
    sValidator(
      'json',
      type({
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
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/reporting/counts/issues/latest',
    sValidator(
      'query',
      type({ 'groupBy?': "'severity' | 'fixable' | 'project,[severity|fixable]'" }),
    ),
    sValidator(
      'json',
      type({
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
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/reporting/counts/projects',
    sValidator('query', type({ from: 'string', to: 'string' })),
    sValidator(
      'json',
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
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/reporting/counts/projects/latest',
    sValidator(
      'json',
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
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/reporting/counts/tests',
    sValidator(
      'query',
      type({ from: 'string', to: 'string', 'groupBy?': "'isPrivate' | 'issuesPrevented'" }),
    ),
    sValidator(
      'json',
      type({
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
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/reporting/issues/',
    sValidator(
      'query',
      type({
        from: 'string',
        to: 'string',
        'page?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
            ? Number(data)
            : Number.NaN
          return Number.isFinite(value) ? value : ctx.error('a number')
        }),
        'perPage?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
            ? Number(data)
            : Number.NaN
          return Number.isFinite(value) ? value : ctx.error('a number')
        }),
        'sortBy?':
          "'severity' | 'issueTitle' | 'projectName' | 'isFixed' | 'isPatched' | 'isIgnored' | 'introducedDate' | 'isUpgradable' | 'isPatchable' | 'priorityScore'",
        'order?': 'string',
        'groupBy?': "'issue'",
      }),
    ),
    sValidator(
      'json',
      type({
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
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/reporting/issues/latest',
    sValidator(
      'query',
      type({
        'page?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
            ? Number(data)
            : Number.NaN
          return Number.isFinite(value) ? value : ctx.error('a number')
        }),
        'perPage?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
            ? Number(data)
            : Number.NaN
          return Number.isFinite(value) ? value : ctx.error('a number')
        }),
        'sortBy?':
          "'severity' | 'issueTitle' | 'projectName' | 'isFixed' | 'isPatched' | 'isIgnored' | 'introducedDate' | 'isUpgradable' | 'isPatchable' | 'priorityScore'",
        'order?': 'string',
        'groupBy?': "'issue'",
      }),
    ),
    sValidator(
      'json',
      type({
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
    ),
    (c) => { throw new Error('Not implemented') },
  )
