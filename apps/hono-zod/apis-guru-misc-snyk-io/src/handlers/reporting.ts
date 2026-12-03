import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'

export const reportingHandler = new Hono()
  .post(
    '/reporting/counts/issues',
    sValidator(
      'query',
      z.object({
        from: z.string(),
        to: z.string(),
        groupBy: z.enum(['severity', 'fixable', 'project,[severity|fixable]']).exactOptional(),
      }),
    ),
    sValidator(
      'json',
      z
        .object({
          filters: z
            .object({
              fixable: z
                .boolean()
                .meta({
                  description:
                    'If set to `true`, only include issues which are fixable, if set to `false`, only include issues which are not fixable. An issue is fixable if it is either upgradable, patchable or pinnable. Also see isUpgradable, isPatchable and isPinnable filters.',
                })
                .exactOptional(),
              ignored: z
                .boolean()
                .meta({
                  description:
                    'If set to `true`, only include issues which are ignored, if set to `false`, only include issues which are not ignored',
                })
                .exactOptional(),
              isPatchable: z
                .boolean()
                .meta({
                  description:
                    'If set to `true`, only include issues which are patchable, if set to `false`, only include issues which are not patchable',
                })
                .exactOptional(),
              isPinnable: z
                .boolean()
                .meta({
                  description:
                    'If set to `true`, only include issues which are pinnable, if set to `false`, only include issues which are not pinnable',
                })
                .exactOptional(),
              isUpgradable: z
                .boolean()
                .meta({
                  description:
                    'If set to `true`, only include issues which are upgradable, if set to `false`, only include issues which are not upgradable',
                })
                .exactOptional(),
              languages: z
                .array(z.any())
                .meta({ description: 'The type of languages to filter the results by' })
                .exactOptional(),
              orgs: z.any().meta({ description: 'The list of org IDs to filter the results by' }),
              patched: z
                .boolean()
                .meta({
                  description:
                    'If set to `true`, only include issues which are patched, if set to `false`, only include issues which are not patched',
                })
                .exactOptional(),
              priorityScore: z
                .object({ max: z.number().exactOptional(), min: z.number().exactOptional() })
                .meta({ description: 'The priority score ranging between 0-1000' })
                .exactOptional(),
              projects: z
                .any()
                .meta({
                  description:
                    'The list of project IDs to filter issues by, max projects allowed is 1000',
                })
                .exactOptional(),
              severity: z
                .array(z.any())
                .meta({ description: 'The severity levels of issues to filter the results by' })
                .exactOptional(),
              types: z
                .array(z.any())
                .meta({ description: 'The type of issues to filter the results by' })
                .exactOptional(),
            })
            .exactOptional(),
        })
        .meta({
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
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/reporting/counts/issues/latest',
    sValidator(
      'query',
      z.object({
        groupBy: z.enum(['severity', 'fixable', 'project,[severity|fixable]']).exactOptional(),
      }),
    ),
    sValidator(
      'json',
      z
        .object({
          filters: z
            .object({
              fixable: z
                .boolean()
                .meta({
                  description:
                    'If set to `true`, only include issues which are fixable, if set to `false`, only include issues which are not fixable. An issue is fixable if it is either upgradable, patchable or pinnable. Also see isUpgradable, isPatchable and isPinnable filters.',
                })
                .exactOptional(),
              ignored: z
                .boolean()
                .meta({
                  description:
                    'If set to `true`, only include issues which are ignored, if set to `false`, only include issues which are not ignored',
                })
                .exactOptional(),
              isPatchable: z
                .boolean()
                .meta({
                  description:
                    'If set to `true`, only include issues which are patchable, if set to `false`, only include issues which are not patchable',
                })
                .exactOptional(),
              isPinnable: z
                .boolean()
                .meta({
                  description:
                    'If set to `true`, only include issues which are pinnable, if set to `false`, only include issues which are not pinnable',
                })
                .exactOptional(),
              isUpgradable: z
                .boolean()
                .meta({
                  description:
                    'If set to `true`, only include issues which are upgradable, if set to `false`, only include issues which are not upgradable',
                })
                .exactOptional(),
              languages: z
                .array(z.any())
                .meta({ description: 'The type of languages to filter the results by' })
                .exactOptional(),
              orgs: z.any().meta({ description: 'The list of org IDs to filter the results by' }),
              patched: z
                .boolean()
                .meta({
                  description:
                    'If set to `true`, only include issues which are patched, if set to `false`, only include issues which are not patched',
                })
                .exactOptional(),
              priorityScore: z
                .object({ max: z.number().exactOptional(), min: z.number().exactOptional() })
                .meta({ description: 'The priority score ranging between 0-1000' })
                .exactOptional(),
              projects: z
                .any()
                .meta({
                  description:
                    'The list of project IDs to filter issues by, max projects allowed is 1000',
                })
                .exactOptional(),
              severity: z
                .array(z.any())
                .meta({ description: 'The severity levels of issues to filter the results by' })
                .exactOptional(),
              types: z
                .array(z.any())
                .meta({ description: 'The type of issues to filter the results by' })
                .exactOptional(),
            })
            .exactOptional(),
        })
        .meta({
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
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/reporting/counts/projects',
    sValidator('query', z.object({ from: z.string(), to: z.string() })),
    sValidator(
      'json',
      z
        .object({
          filters: z
            .object({
              languages: z
                .array(z.any())
                .meta({ description: 'The type of languages to filter the results by' })
                .exactOptional(),
              orgs: z.any().meta({ description: 'The list of org IDs to filter the results by' }),
              projects: z
                .any()
                .meta({
                  description:
                    'The list of project IDs to filter the results by, max projects allowed is 1000',
                })
                .exactOptional(),
            })
            .exactOptional(),
        })
        .meta({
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
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/reporting/counts/projects/latest',
    sValidator(
      'json',
      z
        .object({
          filters: z
            .object({
              languages: z
                .array(z.any())
                .meta({ description: 'The type of languages to filter the results by' })
                .exactOptional(),
              orgs: z.any().meta({ description: 'The list of org IDs to filter the results by' }),
              projects: z
                .any()
                .meta({
                  description:
                    'The list of project IDs to filter the results by, max projects allowed is 1000',
                })
                .exactOptional(),
            })
            .exactOptional(),
        })
        .meta({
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
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/reporting/counts/tests',
    sValidator(
      'query',
      z.object({
        from: z.string(),
        to: z.string(),
        groupBy: z.enum(['isPrivate', 'issuesPrevented']).exactOptional(),
      }),
    ),
    sValidator(
      'json',
      z
        .object({
          filters: z
            .object({
              isPrivate: z
                .boolean()
                .meta({
                  description:
                    'If set to `true`, only include tests which were conducted against private projects, if set to `false` only include tests which were conducted against public projects',
                })
                .exactOptional(),
              issuesPrevented: z
                .boolean()
                .meta({
                  description:
                    'If set to `true`, only include tests which prevented issues from being introduced, if set to `false` only include tests which did not prevent issues from being introduced',
                })
                .exactOptional(),
              orgs: z.any().meta({ description: 'The list of org IDs to filter the results by' }),
              projects: z
                .any()
                .meta({
                  description:
                    'The list of project IDs to filter issues by, max projects allowed is 1000',
                })
                .exactOptional(),
            })
            .exactOptional(),
        })
        .meta({
          examples: [
            { filters: { isPrivate: false, issuesPrevented: false, orgs: [], projects: [] } },
          ],
        }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/reporting/issues/',
    sValidator(
      'query',
      z.object({
        from: z.string(),
        to: z.string(),
        page: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.number(),
          )
          .exactOptional(),
        perPage: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.number(),
          )
          .exactOptional(),
        sortBy: z
          .enum([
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
          ])
          .exactOptional(),
        order: z.string().exactOptional(),
        groupBy: z.literal('issue').exactOptional(),
      }),
    ),
    sValidator(
      'json',
      z
        .object({
          filters: z
            .object({
              exploitMaturity: z
                .array(z.any())
                .meta({
                  description: 'The exploit maturity levels of issues to filter the results by',
                })
                .exactOptional(),
              fixable: z
                .boolean()
                .meta({
                  description:
                    'If set to `true`, only include issues which are fixable, if set to `false`, only include issues which are not fixable. An issue is fixable if it is either upgradable, patchable or pinnable. Also see isUpgradable, isPatchable and isPinnable filters.',
                })
                .exactOptional(),
              identifier: z
                .string()
                .meta({
                  description: 'Search term to filter issue name by, or an exact CVE or CWE',
                })
                .exactOptional(),
              ignored: z
                .boolean()
                .meta({
                  description:
                    'If set to `true`, only include issues which are ignored, if set to `false`, only include issues which are not ignored',
                })
                .exactOptional(),
              isFixed: z
                .boolean()
                .meta({
                  description:
                    'If set to `true`, only include issues which are fixed, if set to `false`, only include issues which are not fixed',
                })
                .exactOptional(),
              isPatchable: z
                .boolean()
                .meta({
                  description:
                    'If set to `true`, only include issues which are patchable, if set to `false`, only include issues which are not patchable',
                })
                .exactOptional(),
              isPinnable: z
                .boolean()
                .meta({
                  description:
                    'If set to `true`, only include issues which are pinnable, if set to `false`, only include issues which are not pinnable',
                })
                .exactOptional(),
              isUpgradable: z
                .boolean()
                .meta({
                  description:
                    'If set to `true`, only include issues which are upgradable, if set to `false`, only include issues which are not upgradable',
                })
                .exactOptional(),
              issues: z
                .any()
                .meta({ description: 'The list of issue IDs to filter issues by' })
                .exactOptional(),
              languages: z
                .array(z.any())
                .meta({ description: 'The type of languages to filter the results by' })
                .exactOptional(),
              orgs: z.any().meta({ description: 'The list of org IDs to filter the results by' }),
              patched: z
                .boolean()
                .meta({
                  description:
                    'If set to `true`, only include issues which are patched, if set to `false`, only include issues which are not patched',
                })
                .exactOptional(),
              priorityScore: z
                .object({ max: z.number().exactOptional(), min: z.number().exactOptional() })
                .meta({ description: 'The priority score ranging between 0-1000' })
                .exactOptional(),
              projects: z
                .any()
                .meta({
                  description:
                    'The list of project IDs to filter issues by, max projects allowed is 1000',
                })
                .exactOptional(),
              severity: z
                .array(z.any())
                .meta({ description: 'The severity levels of issues to filter the results by' })
                .exactOptional(),
              types: z
                .array(z.any())
                .meta({ description: 'The type of issues to filter the results by' })
                .exactOptional(),
            })
            .exactOptional(),
        })
        .meta({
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
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/reporting/issues/latest',
    sValidator(
      'query',
      z.object({
        page: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.number(),
          )
          .exactOptional(),
        perPage: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.number(),
          )
          .exactOptional(),
        sortBy: z
          .enum([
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
          ])
          .exactOptional(),
        order: z.string().exactOptional(),
        groupBy: z.literal('issue').exactOptional(),
      }),
    ),
    sValidator(
      'json',
      z
        .object({
          filters: z
            .object({
              exploitMaturity: z
                .array(z.any())
                .meta({
                  description: 'The exploit maturity levels of issues to filter the results by',
                })
                .exactOptional(),
              fixable: z
                .boolean()
                .meta({
                  description:
                    'If set to `true`, only include issues which are fixable, if set to `false`, only include issues which are not fixable. An issue is fixable if it is either upgradable, patchable or pinnable. Also see isUpgradable, isPatchable and isPinnable filters.',
                })
                .exactOptional(),
              identifier: z
                .string()
                .meta({
                  description: 'Search term to filter issue name by, or an exact CVE or CWE',
                })
                .exactOptional(),
              ignored: z
                .boolean()
                .meta({
                  description:
                    'If set to `true`, only include issues which are ignored, if set to `false`, only include issues which are not ignored',
                })
                .exactOptional(),
              isFixed: z
                .boolean()
                .meta({
                  description:
                    'If set to `true`, only include issues which are fixed, if set to `false`, only include issues which are not fixed',
                })
                .exactOptional(),
              isPatchable: z
                .boolean()
                .meta({
                  description:
                    'If set to `true`, only include issues which are patchable, if set to `false`, only include issues which are not patchable',
                })
                .exactOptional(),
              isPinnable: z
                .boolean()
                .meta({
                  description:
                    'If set to `true`, only include issues which are pinnable, if set to `false`, only include issues which are not pinnable',
                })
                .exactOptional(),
              isUpgradable: z
                .boolean()
                .meta({
                  description:
                    'If set to `true`, only include issues which are upgradable, if set to `false`, only include issues which are not upgradable',
                })
                .exactOptional(),
              issues: z
                .any()
                .meta({ description: 'The list of issue IDs to filter issues by' })
                .exactOptional(),
              languages: z
                .array(z.any())
                .meta({ description: 'The type of languages to filter the results by' })
                .exactOptional(),
              orgs: z.any().meta({ description: 'The list of org IDs to filter the results by' }),
              patched: z
                .boolean()
                .meta({
                  description:
                    'If set to `true`, only include issues which are patched, if set to `false`, only include issues which are not patched',
                })
                .exactOptional(),
              priorityScore: z
                .object({ max: z.number().exactOptional(), min: z.number().exactOptional() })
                .meta({ description: 'The priority score ranging between 0-1000' })
                .exactOptional(),
              projects: z
                .any()
                .meta({
                  description:
                    'The list of project IDs to filter issues by, max projects allowed is 1000',
                })
                .exactOptional(),
              severity: z
                .array(z.any())
                .meta({ description: 'The severity levels of issues to filter the results by' })
                .exactOptional(),
              types: z
                .array(z.any())
                .meta({ description: 'The type of issues to filter the results by' })
                .exactOptional(),
            })
            .exactOptional(),
        })
        .meta({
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
    (c) => { throw new Error('Not implemented') },
  )
