import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { Schema, SchemaTransformation } from 'effect'

export const reportingHandler = new Hono()
  .post(
    '/reporting/counts/issues',
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          from: Schema.String,
          to: Schema.String,
          groupBy: Schema.optionalKey(
            Schema.Literals(['severity', 'fixable', 'project,[severity|fixable]']),
          ),
        }),
      ),
    ),
    sValidator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          filters: Schema.optionalKey(
            Schema.Struct({
              fixable: Schema.optionalKey(
                Schema.Boolean.annotate({
                  description:
                    'If set to `true`, only include issues which are fixable, if set to `false`, only include issues which are not fixable. An issue is fixable if it is either upgradable, patchable or pinnable. Also see isUpgradable, isPatchable and isPinnable filters.',
                }),
              ),
              ignored: Schema.optionalKey(
                Schema.Boolean.annotate({
                  description:
                    'If set to `true`, only include issues which are ignored, if set to `false`, only include issues which are not ignored',
                }),
              ),
              isPatchable: Schema.optionalKey(
                Schema.Boolean.annotate({
                  description:
                    'If set to `true`, only include issues which are patchable, if set to `false`, only include issues which are not patchable',
                }),
              ),
              isPinnable: Schema.optionalKey(
                Schema.Boolean.annotate({
                  description:
                    'If set to `true`, only include issues which are pinnable, if set to `false`, only include issues which are not pinnable',
                }),
              ),
              isUpgradable: Schema.optionalKey(
                Schema.Boolean.annotate({
                  description:
                    'If set to `true`, only include issues which are upgradable, if set to `false`, only include issues which are not upgradable',
                }),
              ),
              languages: Schema.optionalKey(
                Schema.Array(Schema.Unknown).annotate({
                  description: 'The type of languages to filter the results by',
                }),
              ),
              orgs: Schema.Unknown.annotate({
                description: 'The list of org IDs to filter the results by',
              }),
              patched: Schema.optionalKey(
                Schema.Boolean.annotate({
                  description:
                    'If set to `true`, only include issues which are patched, if set to `false`, only include issues which are not patched',
                }),
              ),
              priorityScore: Schema.optionalKey(
                Schema.Struct({
                  max: Schema.optionalKey(Schema.Number),
                  min: Schema.optionalKey(Schema.Number),
                }).annotate({ description: 'The priority score ranging between 0-1000' }),
              ),
              projects: Schema.optionalKey(
                Schema.Unknown.annotate({
                  description:
                    'The list of project IDs to filter issues by, max projects allowed is 1000',
                }),
              ),
              severity: Schema.optionalKey(
                Schema.Array(Schema.Unknown).annotate({
                  description: 'The severity levels of issues to filter the results by',
                }),
              ),
              types: Schema.optionalKey(
                Schema.Array(Schema.Unknown).annotate({
                  description: 'The type of issues to filter the results by',
                }),
              ),
            }),
          ),
        }).annotate({
          jsonSchemaExamples: [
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
      Schema.toStandardSchemaV1(
        Schema.Struct({
          groupBy: Schema.optionalKey(
            Schema.Literals(['severity', 'fixable', 'project,[severity|fixable]']),
          ),
        }),
      ),
    ),
    sValidator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          filters: Schema.optionalKey(
            Schema.Struct({
              fixable: Schema.optionalKey(
                Schema.Boolean.annotate({
                  description:
                    'If set to `true`, only include issues which are fixable, if set to `false`, only include issues which are not fixable. An issue is fixable if it is either upgradable, patchable or pinnable. Also see isUpgradable, isPatchable and isPinnable filters.',
                }),
              ),
              ignored: Schema.optionalKey(
                Schema.Boolean.annotate({
                  description:
                    'If set to `true`, only include issues which are ignored, if set to `false`, only include issues which are not ignored',
                }),
              ),
              isPatchable: Schema.optionalKey(
                Schema.Boolean.annotate({
                  description:
                    'If set to `true`, only include issues which are patchable, if set to `false`, only include issues which are not patchable',
                }),
              ),
              isPinnable: Schema.optionalKey(
                Schema.Boolean.annotate({
                  description:
                    'If set to `true`, only include issues which are pinnable, if set to `false`, only include issues which are not pinnable',
                }),
              ),
              isUpgradable: Schema.optionalKey(
                Schema.Boolean.annotate({
                  description:
                    'If set to `true`, only include issues which are upgradable, if set to `false`, only include issues which are not upgradable',
                }),
              ),
              languages: Schema.optionalKey(
                Schema.Array(Schema.Unknown).annotate({
                  description: 'The type of languages to filter the results by',
                }),
              ),
              orgs: Schema.Unknown.annotate({
                description: 'The list of org IDs to filter the results by',
              }),
              patched: Schema.optionalKey(
                Schema.Boolean.annotate({
                  description:
                    'If set to `true`, only include issues which are patched, if set to `false`, only include issues which are not patched',
                }),
              ),
              priorityScore: Schema.optionalKey(
                Schema.Struct({
                  max: Schema.optionalKey(Schema.Number),
                  min: Schema.optionalKey(Schema.Number),
                }).annotate({ description: 'The priority score ranging between 0-1000' }),
              ),
              projects: Schema.optionalKey(
                Schema.Unknown.annotate({
                  description:
                    'The list of project IDs to filter issues by, max projects allowed is 1000',
                }),
              ),
              severity: Schema.optionalKey(
                Schema.Array(Schema.Unknown).annotate({
                  description: 'The severity levels of issues to filter the results by',
                }),
              ),
              types: Schema.optionalKey(
                Schema.Array(Schema.Unknown).annotate({
                  description: 'The type of issues to filter the results by',
                }),
              ),
            }),
          ),
        }).annotate({
          jsonSchemaExamples: [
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
    sValidator(
      'query',
      Schema.toStandardSchemaV1(Schema.Struct({ from: Schema.String, to: Schema.String })),
    ),
    sValidator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          filters: Schema.optionalKey(
            Schema.Struct({
              languages: Schema.optionalKey(
                Schema.Array(Schema.Unknown).annotate({
                  description: 'The type of languages to filter the results by',
                }),
              ),
              orgs: Schema.Unknown.annotate({
                description: 'The list of org IDs to filter the results by',
              }),
              projects: Schema.optionalKey(
                Schema.Unknown.annotate({
                  description:
                    'The list of project IDs to filter the results by, max projects allowed is 1000',
                }),
              ),
            }),
          ),
        }).annotate({
          jsonSchemaExamples: [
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
      Schema.toStandardSchemaV1(
        Schema.Struct({
          filters: Schema.optionalKey(
            Schema.Struct({
              languages: Schema.optionalKey(
                Schema.Array(Schema.Unknown).annotate({
                  description: 'The type of languages to filter the results by',
                }),
              ),
              orgs: Schema.Unknown.annotate({
                description: 'The list of org IDs to filter the results by',
              }),
              projects: Schema.optionalKey(
                Schema.Unknown.annotate({
                  description:
                    'The list of project IDs to filter the results by, max projects allowed is 1000',
                }),
              ),
            }),
          ),
        }).annotate({
          jsonSchemaExamples: [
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
      Schema.toStandardSchemaV1(
        Schema.Struct({
          from: Schema.String,
          to: Schema.String,
          groupBy: Schema.optionalKey(Schema.Literals(['isPrivate', 'issuesPrevented'])),
        }),
      ),
    ),
    sValidator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          filters: Schema.optionalKey(
            Schema.Struct({
              isPrivate: Schema.optionalKey(
                Schema.Boolean.annotate({
                  description:
                    'If set to `true`, only include tests which were conducted against private projects, if set to `false` only include tests which were conducted against public projects',
                }),
              ),
              issuesPrevented: Schema.optionalKey(
                Schema.Boolean.annotate({
                  description:
                    'If set to `true`, only include tests which prevented issues from being introduced, if set to `false` only include tests which did not prevent issues from being introduced',
                }),
              ),
              orgs: Schema.Unknown.annotate({
                description: 'The list of org IDs to filter the results by',
              }),
              projects: Schema.optionalKey(
                Schema.Unknown.annotate({
                  description:
                    'The list of project IDs to filter issues by, max projects allowed is 1000',
                }),
              ),
            }),
          ),
        }).annotate({
          jsonSchemaExamples: [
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
      Schema.toStandardSchemaV1(
        Schema.Struct({
          from: Schema.String,
          to: Schema.String,
          page: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
            ).pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            ),
          ),
          perPage: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
            ).pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            ),
          ),
          sortBy: Schema.optionalKey(
            Schema.Literals([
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
          order: Schema.optionalKey(Schema.String),
          groupBy: Schema.optionalKey(Schema.Literal('issue')),
        }),
      ),
    ),
    sValidator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          filters: Schema.optionalKey(
            Schema.Struct({
              exploitMaturity: Schema.optionalKey(
                Schema.Array(Schema.Unknown).annotate({
                  description: 'The exploit maturity levels of issues to filter the results by',
                }),
              ),
              fixable: Schema.optionalKey(
                Schema.Boolean.annotate({
                  description:
                    'If set to `true`, only include issues which are fixable, if set to `false`, only include issues which are not fixable. An issue is fixable if it is either upgradable, patchable or pinnable. Also see isUpgradable, isPatchable and isPinnable filters.',
                }),
              ),
              identifier: Schema.optionalKey(
                Schema.String.annotate({
                  description: 'Search term to filter issue name by, or an exact CVE or CWE',
                }),
              ),
              ignored: Schema.optionalKey(
                Schema.Boolean.annotate({
                  description:
                    'If set to `true`, only include issues which are ignored, if set to `false`, only include issues which are not ignored',
                }),
              ),
              isFixed: Schema.optionalKey(
                Schema.Boolean.annotate({
                  description:
                    'If set to `true`, only include issues which are fixed, if set to `false`, only include issues which are not fixed',
                }),
              ),
              isPatchable: Schema.optionalKey(
                Schema.Boolean.annotate({
                  description:
                    'If set to `true`, only include issues which are patchable, if set to `false`, only include issues which are not patchable',
                }),
              ),
              isPinnable: Schema.optionalKey(
                Schema.Boolean.annotate({
                  description:
                    'If set to `true`, only include issues which are pinnable, if set to `false`, only include issues which are not pinnable',
                }),
              ),
              isUpgradable: Schema.optionalKey(
                Schema.Boolean.annotate({
                  description:
                    'If set to `true`, only include issues which are upgradable, if set to `false`, only include issues which are not upgradable',
                }),
              ),
              issues: Schema.optionalKey(
                Schema.Unknown.annotate({
                  description: 'The list of issue IDs to filter issues by',
                }),
              ),
              languages: Schema.optionalKey(
                Schema.Array(Schema.Unknown).annotate({
                  description: 'The type of languages to filter the results by',
                }),
              ),
              orgs: Schema.Unknown.annotate({
                description: 'The list of org IDs to filter the results by',
              }),
              patched: Schema.optionalKey(
                Schema.Boolean.annotate({
                  description:
                    'If set to `true`, only include issues which are patched, if set to `false`, only include issues which are not patched',
                }),
              ),
              priorityScore: Schema.optionalKey(
                Schema.Struct({
                  max: Schema.optionalKey(Schema.Number),
                  min: Schema.optionalKey(Schema.Number),
                }).annotate({ description: 'The priority score ranging between 0-1000' }),
              ),
              projects: Schema.optionalKey(
                Schema.Unknown.annotate({
                  description:
                    'The list of project IDs to filter issues by, max projects allowed is 1000',
                }),
              ),
              severity: Schema.optionalKey(
                Schema.Array(Schema.Unknown).annotate({
                  description: 'The severity levels of issues to filter the results by',
                }),
              ),
              types: Schema.optionalKey(
                Schema.Array(Schema.Unknown).annotate({
                  description: 'The type of issues to filter the results by',
                }),
              ),
            }),
          ),
        }).annotate({
          jsonSchemaExamples: [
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
      Schema.toStandardSchemaV1(
        Schema.Struct({
          page: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
            ).pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            ),
          ),
          perPage: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
            ).pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            ),
          ),
          sortBy: Schema.optionalKey(
            Schema.Literals([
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
          order: Schema.optionalKey(Schema.String),
          groupBy: Schema.optionalKey(Schema.Literal('issue')),
        }),
      ),
    ),
    sValidator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          filters: Schema.optionalKey(
            Schema.Struct({
              exploitMaturity: Schema.optionalKey(
                Schema.Array(Schema.Unknown).annotate({
                  description: 'The exploit maturity levels of issues to filter the results by',
                }),
              ),
              fixable: Schema.optionalKey(
                Schema.Boolean.annotate({
                  description:
                    'If set to `true`, only include issues which are fixable, if set to `false`, only include issues which are not fixable. An issue is fixable if it is either upgradable, patchable or pinnable. Also see isUpgradable, isPatchable and isPinnable filters.',
                }),
              ),
              identifier: Schema.optionalKey(
                Schema.String.annotate({
                  description: 'Search term to filter issue name by, or an exact CVE or CWE',
                }),
              ),
              ignored: Schema.optionalKey(
                Schema.Boolean.annotate({
                  description:
                    'If set to `true`, only include issues which are ignored, if set to `false`, only include issues which are not ignored',
                }),
              ),
              isFixed: Schema.optionalKey(
                Schema.Boolean.annotate({
                  description:
                    'If set to `true`, only include issues which are fixed, if set to `false`, only include issues which are not fixed',
                }),
              ),
              isPatchable: Schema.optionalKey(
                Schema.Boolean.annotate({
                  description:
                    'If set to `true`, only include issues which are patchable, if set to `false`, only include issues which are not patchable',
                }),
              ),
              isPinnable: Schema.optionalKey(
                Schema.Boolean.annotate({
                  description:
                    'If set to `true`, only include issues which are pinnable, if set to `false`, only include issues which are not pinnable',
                }),
              ),
              isUpgradable: Schema.optionalKey(
                Schema.Boolean.annotate({
                  description:
                    'If set to `true`, only include issues which are upgradable, if set to `false`, only include issues which are not upgradable',
                }),
              ),
              issues: Schema.optionalKey(
                Schema.Unknown.annotate({
                  description: 'The list of issue IDs to filter issues by',
                }),
              ),
              languages: Schema.optionalKey(
                Schema.Array(Schema.Unknown).annotate({
                  description: 'The type of languages to filter the results by',
                }),
              ),
              orgs: Schema.Unknown.annotate({
                description: 'The list of org IDs to filter the results by',
              }),
              patched: Schema.optionalKey(
                Schema.Boolean.annotate({
                  description:
                    'If set to `true`, only include issues which are patched, if set to `false`, only include issues which are not patched',
                }),
              ),
              priorityScore: Schema.optionalKey(
                Schema.Struct({
                  max: Schema.optionalKey(Schema.Number),
                  min: Schema.optionalKey(Schema.Number),
                }).annotate({ description: 'The priority score ranging between 0-1000' }),
              ),
              projects: Schema.optionalKey(
                Schema.Unknown.annotate({
                  description:
                    'The list of project IDs to filter issues by, max projects allowed is 1000',
                }),
              ),
              severity: Schema.optionalKey(
                Schema.Array(Schema.Unknown).annotate({
                  description: 'The severity levels of issues to filter the results by',
                }),
              ),
              types: Schema.optionalKey(
                Schema.Array(Schema.Unknown).annotate({
                  description: 'The type of issues to filter the results by',
                }),
              ),
            }),
          ),
        }).annotate({
          jsonSchemaExamples: [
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
