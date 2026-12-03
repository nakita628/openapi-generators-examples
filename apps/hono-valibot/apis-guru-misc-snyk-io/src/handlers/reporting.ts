import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'

export const reportingHandler = new Hono()
  .post(
    '/reporting/counts/issues',
    sValidator(
      'query',
      v.object({
        from: v.string(),
        to: v.string(),
        groupBy: v.optional(v.picklist(['severity', 'fixable', 'project,[severity|fixable]'])),
      }),
    ),
    sValidator(
      'json',
      v.pipe(
        v.partial(
          v.object({
            filters: v.object({
              fixable: v.optional(
                v.pipe(
                  v.boolean(),
                  v.description(
                    'If set to `true`, only include issues which are fixable, if set to `false`, only include issues which are not fixable. An issue is fixable if it is either upgradable, patchable or pinnable. Also see isUpgradable, isPatchable and isPinnable filters.',
                  ),
                ),
              ),
              ignored: v.optional(
                v.pipe(
                  v.boolean(),
                  v.description(
                    'If set to `true`, only include issues which are ignored, if set to `false`, only include issues which are not ignored',
                  ),
                ),
              ),
              isPatchable: v.optional(
                v.pipe(
                  v.boolean(),
                  v.description(
                    'If set to `true`, only include issues which are patchable, if set to `false`, only include issues which are not patchable',
                  ),
                ),
              ),
              isPinnable: v.optional(
                v.pipe(
                  v.boolean(),
                  v.description(
                    'If set to `true`, only include issues which are pinnable, if set to `false`, only include issues which are not pinnable',
                  ),
                ),
              ),
              isUpgradable: v.optional(
                v.pipe(
                  v.boolean(),
                  v.description(
                    'If set to `true`, only include issues which are upgradable, if set to `false`, only include issues which are not upgradable',
                  ),
                ),
              ),
              languages: v.optional(
                v.pipe(
                  v.array(v.any()),
                  v.description('The type of languages to filter the results by'),
                ),
              ),
              orgs: v.pipe(v.any(), v.description('The list of org IDs to filter the results by')),
              patched: v.optional(
                v.pipe(
                  v.boolean(),
                  v.description(
                    'If set to `true`, only include issues which are patched, if set to `false`, only include issues which are not patched',
                  ),
                ),
              ),
              priorityScore: v.optional(
                v.pipe(
                  v.partial(v.object({ max: v.number(), min: v.number() })),
                  v.description('The priority score ranging between 0-1000'),
                ),
              ),
              projects: v.optional(
                v.pipe(
                  v.any(),
                  v.description(
                    'The list of project IDs to filter issues by, max projects allowed is 1000',
                  ),
                ),
              ),
              severity: v.optional(
                v.pipe(
                  v.array(v.any()),
                  v.description('The severity levels of issues to filter the results by'),
                ),
              ),
              types: v.optional(
                v.pipe(
                  v.array(v.any()),
                  v.description('The type of issues to filter the results by'),
                ),
              ),
            }),
          }),
        ),
        v.metadata({
          examples: [
            {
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
          ],
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/reporting/counts/issues/latest',
    sValidator(
      'query',
      v.partial(
        v.object({ groupBy: v.picklist(['severity', 'fixable', 'project,[severity|fixable]']) }),
      ),
    ),
    sValidator(
      'json',
      v.pipe(
        v.partial(
          v.object({
            filters: v.object({
              fixable: v.optional(
                v.pipe(
                  v.boolean(),
                  v.description(
                    'If set to `true`, only include issues which are fixable, if set to `false`, only include issues which are not fixable. An issue is fixable if it is either upgradable, patchable or pinnable. Also see isUpgradable, isPatchable and isPinnable filters.',
                  ),
                ),
              ),
              ignored: v.optional(
                v.pipe(
                  v.boolean(),
                  v.description(
                    'If set to `true`, only include issues which are ignored, if set to `false`, only include issues which are not ignored',
                  ),
                ),
              ),
              isPatchable: v.optional(
                v.pipe(
                  v.boolean(),
                  v.description(
                    'If set to `true`, only include issues which are patchable, if set to `false`, only include issues which are not patchable',
                  ),
                ),
              ),
              isPinnable: v.optional(
                v.pipe(
                  v.boolean(),
                  v.description(
                    'If set to `true`, only include issues which are pinnable, if set to `false`, only include issues which are not pinnable',
                  ),
                ),
              ),
              isUpgradable: v.optional(
                v.pipe(
                  v.boolean(),
                  v.description(
                    'If set to `true`, only include issues which are upgradable, if set to `false`, only include issues which are not upgradable',
                  ),
                ),
              ),
              languages: v.optional(
                v.pipe(
                  v.array(v.any()),
                  v.description('The type of languages to filter the results by'),
                ),
              ),
              orgs: v.pipe(v.any(), v.description('The list of org IDs to filter the results by')),
              patched: v.optional(
                v.pipe(
                  v.boolean(),
                  v.description(
                    'If set to `true`, only include issues which are patched, if set to `false`, only include issues which are not patched',
                  ),
                ),
              ),
              priorityScore: v.optional(
                v.pipe(
                  v.partial(v.object({ max: v.number(), min: v.number() })),
                  v.description('The priority score ranging between 0-1000'),
                ),
              ),
              projects: v.optional(
                v.pipe(
                  v.any(),
                  v.description(
                    'The list of project IDs to filter issues by, max projects allowed is 1000',
                  ),
                ),
              ),
              severity: v.optional(
                v.pipe(
                  v.array(v.any()),
                  v.description('The severity levels of issues to filter the results by'),
                ),
              ),
              types: v.optional(
                v.pipe(
                  v.array(v.any()),
                  v.description('The type of issues to filter the results by'),
                ),
              ),
            }),
          }),
        ),
        v.metadata({
          examples: [
            {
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
          ],
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/reporting/counts/projects',
    sValidator('query', v.object({ from: v.string(), to: v.string() })),
    sValidator(
      'json',
      v.pipe(
        v.partial(
          v.object({
            filters: v.object({
              languages: v.optional(
                v.pipe(
                  v.array(v.any()),
                  v.description('The type of languages to filter the results by'),
                ),
              ),
              orgs: v.pipe(v.any(), v.description('The list of org IDs to filter the results by')),
              projects: v.optional(
                v.pipe(
                  v.any(),
                  v.description(
                    'The list of project IDs to filter the results by, max projects allowed is 1000',
                  ),
                ),
              ),
            }),
          }),
        ),
        v.metadata({
          examples: [
            {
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
          ],
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/reporting/counts/projects/latest',
    sValidator(
      'json',
      v.pipe(
        v.partial(
          v.object({
            filters: v.object({
              languages: v.optional(
                v.pipe(
                  v.array(v.any()),
                  v.description('The type of languages to filter the results by'),
                ),
              ),
              orgs: v.pipe(v.any(), v.description('The list of org IDs to filter the results by')),
              projects: v.optional(
                v.pipe(
                  v.any(),
                  v.description(
                    'The list of project IDs to filter the results by, max projects allowed is 1000',
                  ),
                ),
              ),
            }),
          }),
        ),
        v.metadata({
          examples: [
            {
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
          ],
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/reporting/counts/tests',
    sValidator(
      'query',
      v.object({
        from: v.string(),
        to: v.string(),
        groupBy: v.optional(v.picklist(['isPrivate', 'issuesPrevented'])),
      }),
    ),
    sValidator(
      'json',
      v.pipe(
        v.partial(
          v.object({
            filters: v.object({
              isPrivate: v.optional(
                v.pipe(
                  v.boolean(),
                  v.description(
                    'If set to `true`, only include tests which were conducted against private projects, if set to `false` only include tests which were conducted against public projects',
                  ),
                ),
              ),
              issuesPrevented: v.optional(
                v.pipe(
                  v.boolean(),
                  v.description(
                    'If set to `true`, only include tests which prevented issues from being introduced, if set to `false` only include tests which did not prevent issues from being introduced',
                  ),
                ),
              ),
              orgs: v.pipe(v.any(), v.description('The list of org IDs to filter the results by')),
              projects: v.optional(
                v.pipe(
                  v.any(),
                  v.description(
                    'The list of project IDs to filter issues by, max projects allowed is 1000',
                  ),
                ),
              ),
            }),
          }),
        ),
        v.metadata({
          examples: [
            { filters: { isPrivate: false, issuesPrevented: false, orgs: [], projects: [] } },
          ],
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/reporting/issues/',
    sValidator(
      'query',
      v.object({
        from: v.string(),
        to: v.string(),
        page: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
            v.metadata({ type: 'number' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.finite(),
          ),
        ),
        perPage: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
            v.metadata({ type: 'number' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.finite(),
          ),
        ),
        sortBy: v.optional(
          v.picklist([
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
          ]),
        ),
        order: v.optional(v.string()),
        groupBy: v.optional(v.literal('issue')),
      }),
    ),
    sValidator(
      'json',
      v.pipe(
        v.partial(
          v.object({
            filters: v.object({
              exploitMaturity: v.optional(
                v.pipe(
                  v.array(v.any()),
                  v.description('The exploit maturity levels of issues to filter the results by'),
                ),
              ),
              fixable: v.optional(
                v.pipe(
                  v.boolean(),
                  v.description(
                    'If set to `true`, only include issues which are fixable, if set to `false`, only include issues which are not fixable. An issue is fixable if it is either upgradable, patchable or pinnable. Also see isUpgradable, isPatchable and isPinnable filters.',
                  ),
                ),
              ),
              identifier: v.optional(
                v.pipe(
                  v.string(),
                  v.description('Search term to filter issue name by, or an exact CVE or CWE'),
                ),
              ),
              ignored: v.optional(
                v.pipe(
                  v.boolean(),
                  v.description(
                    'If set to `true`, only include issues which are ignored, if set to `false`, only include issues which are not ignored',
                  ),
                ),
              ),
              isFixed: v.optional(
                v.pipe(
                  v.boolean(),
                  v.description(
                    'If set to `true`, only include issues which are fixed, if set to `false`, only include issues which are not fixed',
                  ),
                ),
              ),
              isPatchable: v.optional(
                v.pipe(
                  v.boolean(),
                  v.description(
                    'If set to `true`, only include issues which are patchable, if set to `false`, only include issues which are not patchable',
                  ),
                ),
              ),
              isPinnable: v.optional(
                v.pipe(
                  v.boolean(),
                  v.description(
                    'If set to `true`, only include issues which are pinnable, if set to `false`, only include issues which are not pinnable',
                  ),
                ),
              ),
              isUpgradable: v.optional(
                v.pipe(
                  v.boolean(),
                  v.description(
                    'If set to `true`, only include issues which are upgradable, if set to `false`, only include issues which are not upgradable',
                  ),
                ),
              ),
              issues: v.optional(
                v.pipe(v.any(), v.description('The list of issue IDs to filter issues by')),
              ),
              languages: v.optional(
                v.pipe(
                  v.array(v.any()),
                  v.description('The type of languages to filter the results by'),
                ),
              ),
              orgs: v.pipe(v.any(), v.description('The list of org IDs to filter the results by')),
              patched: v.optional(
                v.pipe(
                  v.boolean(),
                  v.description(
                    'If set to `true`, only include issues which are patched, if set to `false`, only include issues which are not patched',
                  ),
                ),
              ),
              priorityScore: v.optional(
                v.pipe(
                  v.partial(v.object({ max: v.number(), min: v.number() })),
                  v.description('The priority score ranging between 0-1000'),
                ),
              ),
              projects: v.optional(
                v.pipe(
                  v.any(),
                  v.description(
                    'The list of project IDs to filter issues by, max projects allowed is 1000',
                  ),
                ),
              ),
              severity: v.optional(
                v.pipe(
                  v.array(v.any()),
                  v.description('The severity levels of issues to filter the results by'),
                ),
              ),
              types: v.optional(
                v.pipe(
                  v.array(v.any()),
                  v.description('The type of issues to filter the results by'),
                ),
              ),
            }),
          }),
        ),
        v.metadata({
          examples: [
            {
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
          ],
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/reporting/issues/latest',
    sValidator(
      'query',
      v.partial(
        v.object({
          page: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
            v.metadata({ type: 'number' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.finite(),
          ),
          perPage: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
            v.metadata({ type: 'number' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.finite(),
          ),
          sortBy: v.picklist([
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
          ]),
          order: v.string(),
          groupBy: v.literal('issue'),
        }),
      ),
    ),
    sValidator(
      'json',
      v.pipe(
        v.partial(
          v.object({
            filters: v.object({
              exploitMaturity: v.optional(
                v.pipe(
                  v.array(v.any()),
                  v.description('The exploit maturity levels of issues to filter the results by'),
                ),
              ),
              fixable: v.optional(
                v.pipe(
                  v.boolean(),
                  v.description(
                    'If set to `true`, only include issues which are fixable, if set to `false`, only include issues which are not fixable. An issue is fixable if it is either upgradable, patchable or pinnable. Also see isUpgradable, isPatchable and isPinnable filters.',
                  ),
                ),
              ),
              identifier: v.optional(
                v.pipe(
                  v.string(),
                  v.description('Search term to filter issue name by, or an exact CVE or CWE'),
                ),
              ),
              ignored: v.optional(
                v.pipe(
                  v.boolean(),
                  v.description(
                    'If set to `true`, only include issues which are ignored, if set to `false`, only include issues which are not ignored',
                  ),
                ),
              ),
              isFixed: v.optional(
                v.pipe(
                  v.boolean(),
                  v.description(
                    'If set to `true`, only include issues which are fixed, if set to `false`, only include issues which are not fixed',
                  ),
                ),
              ),
              isPatchable: v.optional(
                v.pipe(
                  v.boolean(),
                  v.description(
                    'If set to `true`, only include issues which are patchable, if set to `false`, only include issues which are not patchable',
                  ),
                ),
              ),
              isPinnable: v.optional(
                v.pipe(
                  v.boolean(),
                  v.description(
                    'If set to `true`, only include issues which are pinnable, if set to `false`, only include issues which are not pinnable',
                  ),
                ),
              ),
              isUpgradable: v.optional(
                v.pipe(
                  v.boolean(),
                  v.description(
                    'If set to `true`, only include issues which are upgradable, if set to `false`, only include issues which are not upgradable',
                  ),
                ),
              ),
              issues: v.optional(
                v.pipe(v.any(), v.description('The list of issue IDs to filter issues by')),
              ),
              languages: v.optional(
                v.pipe(
                  v.array(v.any()),
                  v.description('The type of languages to filter the results by'),
                ),
              ),
              orgs: v.pipe(v.any(), v.description('The list of org IDs to filter the results by')),
              patched: v.optional(
                v.pipe(
                  v.boolean(),
                  v.description(
                    'If set to `true`, only include issues which are patched, if set to `false`, only include issues which are not patched',
                  ),
                ),
              ),
              priorityScore: v.optional(
                v.pipe(
                  v.partial(v.object({ max: v.number(), min: v.number() })),
                  v.description('The priority score ranging between 0-1000'),
                ),
              ),
              projects: v.optional(
                v.pipe(
                  v.any(),
                  v.description(
                    'The list of project IDs to filter issues by, max projects allowed is 1000',
                  ),
                ),
              ),
              severity: v.optional(
                v.pipe(
                  v.array(v.any()),
                  v.description('The severity levels of issues to filter the results by'),
                ),
              ),
              types: v.optional(
                v.pipe(
                  v.array(v.any()),
                  v.description('The type of issues to filter the results by'),
                ),
              ),
            }),
          }),
        ),
        v.metadata({
          examples: [
            {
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
          ],
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
