import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Type, Codec, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
import { Compile } from 'typebox/compile'

const toStandardSchemaV1 = <T extends TSchema>(schema: T) => {
  const validator = Compile(schema)
  return Object.assign(validator, {
    '~standard': {
      version: 1 as const,
      vendor: 'typebox',
      validate: (value: unknown) =>
        validator.Check(value)
          ? { value: validator.Decode(value) }
          : {
              issues: validator.Errors(value).map((error) => ({
                message: error.message,
                path: error.instancePath
                  .split('/')
                  .slice(1)
                  .map((key) => key.replaceAll('~1', '/').replaceAll('~0', '~')),
              })),
            },
      types: undefined as
        | { readonly input: StaticEncode<T>; readonly output: StaticDecode<T> }
        | undefined,
    },
  })
}

export const reportingHandler = new Hono()
  .post(
    '/reporting/counts/issues',
    describeRoute({
      description: '',
      operationId: 'Get issue counts',
      responses: {
        '200': {
          content: {
            'application/json; charset=utf-8': {
              examples: {
                response: {
                  value: {
                    results: [
                      {
                        count: 0,
                        day: '2017-07-01',
                        severity: { critical: 0, high: 0, low: 0, medium: 0 },
                      },
                      {
                        count: 0,
                        day: '2017-07-02',
                        severity: { critical: 0, high: 0, low: 0, medium: 0 },
                      },
                      {
                        count: 0,
                        day: '2017-07-03',
                        severity: { critical: 0, high: 0, low: 0, medium: 0 },
                      },
                    ],
                  },
                },
              },
              schema: resolver(
                toStandardSchemaV1(
                  Type.Object({
                    results: Type.Array(
                      Type.Object({
                        count: Type.Number({ description: 'The number of issues' }),
                        day: Type.String({ description: 'The date in the format `YYYY-MM-DD`' }),
                        fixable: Type.Optional(
                          Type.Object({
                            false: Type.Optional(
                              Type.Number({ description: 'The number of non-fixable issues' }),
                            ),
                            true: Type.Optional(
                              Type.Number({ description: 'The number of fixable issues' }),
                            ),
                          }),
                        ),
                        severity: Type.Optional(
                          Type.Object({
                            critical: Type.Optional(
                              Type.Number({
                                description: 'The number of critical severity issues',
                              }),
                            ),
                            high: Type.Optional(
                              Type.Number({ description: 'The number of high severity issues' }),
                            ),
                            low: Type.Optional(
                              Type.Number({ description: 'The number of low severity issues' }),
                            ),
                            medium: Type.Optional(
                              Type.Number({ description: 'The number of medium severity issues' }),
                            ),
                          }),
                        ),
                      }),
                      { description: 'A list of issue counts by day' },
                    ),
                  }),
                ),
              ),
            },
          },
          description: 'OK',
          headers: {},
        },
        '400': {
          content: {
            'application/json; charset=utf-8': {
              examples: {
                response: {
                  value: {
                    code: 400,
                    error: {
                      innerErrors: [
                        'invalid type filters.types is an invalid type unsupported-type',
                      ],
                      name: 'ValidationError',
                    },
                    ok: false,
                  },
                },
              },
              schema: resolver(
                toStandardSchemaV1(
                  Type.Object({
                    code: Type.Number({ description: 'The error response code' }),
                    error: Type.Object({
                      innerErrors: Type.Optional(
                        Type.Array(Type.Any(), {
                          description: 'A list of additional reasons why the error occurred',
                        }),
                      ),
                      name: Type.String({ description: 'A descriptive message of the error' }),
                    }),
                    ok: Type.Boolean(),
                  }),
                ),
              ),
            },
          },
          description: 'Bad Request',
          headers: {},
        },
      },
      summary: 'Get issue counts',
      tags: ['Reporting API'],
    }),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          from: Type.String(),
          to: Type.String(),
          groupBy: Type.Optional(
            Type.Union([
              Type.Literal('severity'),
              Type.Literal('fixable'),
              Type.Literal('project,[severity|fixable]'),
            ]),
          ),
        }),
      ),
    ),
    validator(
      'json',
      toStandardSchemaV1(
        Type.Object(
          {
            filters: Type.Optional(
              Type.Object({
                fixable: Type.Optional(
                  Type.Boolean({
                    description:
                      'If set to `true`, only include issues which are fixable, if set to `false`, only include issues which are not fixable. An issue is fixable if it is either upgradable, patchable or pinnable. Also see isUpgradable, isPatchable and isPinnable filters.',
                  }),
                ),
                ignored: Type.Optional(
                  Type.Boolean({
                    description:
                      'If set to `true`, only include issues which are ignored, if set to `false`, only include issues which are not ignored',
                  }),
                ),
                isPatchable: Type.Optional(
                  Type.Boolean({
                    description:
                      'If set to `true`, only include issues which are patchable, if set to `false`, only include issues which are not patchable',
                  }),
                ),
                isPinnable: Type.Optional(
                  Type.Boolean({
                    description:
                      'If set to `true`, only include issues which are pinnable, if set to `false`, only include issues which are not pinnable',
                  }),
                ),
                isUpgradable: Type.Optional(
                  Type.Boolean({
                    description:
                      'If set to `true`, only include issues which are upgradable, if set to `false`, only include issues which are not upgradable',
                  }),
                ),
                languages: Type.Optional(
                  Type.Array(Type.Any(), {
                    description: 'The type of languages to filter the results by',
                  }),
                ),
                orgs: Type.Any({ description: 'The list of org IDs to filter the results by' }),
                patched: Type.Optional(
                  Type.Boolean({
                    description:
                      'If set to `true`, only include issues which are patched, if set to `false`, only include issues which are not patched',
                  }),
                ),
                priorityScore: Type.Optional(
                  Type.Object(
                    { max: Type.Optional(Type.Number()), min: Type.Optional(Type.Number()) },
                    { description: 'The priority score ranging between 0-1000' },
                  ),
                ),
                projects: Type.Optional(
                  Type.Any({
                    description:
                      'The list of project IDs to filter issues by, max projects allowed is 1000',
                  }),
                ),
                severity: Type.Optional(
                  Type.Array(Type.Any(), {
                    description: 'The severity levels of issues to filter the results by',
                  }),
                ),
                types: Type.Optional(
                  Type.Array(Type.Any(), {
                    description: 'The type of issues to filter the results by',
                  }),
                ),
              }),
            ),
          },
          {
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
          },
        ),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/reporting/counts/issues/latest',
    describeRoute({
      description: '',
      operationId: 'Get latest issue counts',
      responses: {
        '200': {
          content: {
            'application/json; charset=utf-8': {
              schema: resolver(
                toStandardSchemaV1(
                  Type.Object({
                    results: Type.Array(
                      Type.Object({
                        count: Type.Number({ description: 'The number of issues' }),
                        day: Type.String({ description: 'The date in the format `YYYY-MM-DD`' }),
                        fixable: Type.Optional(
                          Type.Object({
                            false: Type.Optional(
                              Type.Number({ description: 'The number of non-fixable issues' }),
                            ),
                            true: Type.Optional(
                              Type.Number({ description: 'The number of fixable issues' }),
                            ),
                          }),
                        ),
                        severity: Type.Optional(
                          Type.Object({
                            critical: Type.Optional(
                              Type.Number({
                                description: 'The number of critical severity issues',
                              }),
                            ),
                            high: Type.Optional(
                              Type.Number({ description: 'The number of high severity issues' }),
                            ),
                            low: Type.Optional(
                              Type.Number({ description: 'The number of low severity issues' }),
                            ),
                            medium: Type.Optional(
                              Type.Number({ description: 'The number of medium severity issues' }),
                            ),
                          }),
                        ),
                      }),
                      { description: 'A list of issue counts by day' },
                    ),
                  }),
                ),
              ),
            },
          },
          description: 'OK',
          headers: {},
        },
        '400': {
          content: {
            'application/json; charset=utf-8': {
              examples: {
                response: {
                  value: {
                    code: 400,
                    error: {
                      innerErrors: [
                        'invalid type filters.types is an invalid type unsupported-type',
                      ],
                      name: 'ValidationError',
                    },
                    ok: false,
                  },
                },
              },
              schema: resolver(
                toStandardSchemaV1(
                  Type.Object({
                    code: Type.Number({ description: 'The error response code' }),
                    error: Type.Object({
                      innerErrors: Type.Optional(
                        Type.Array(Type.Any(), {
                          description: 'A list of additional reasons why the error occurred',
                        }),
                      ),
                      name: Type.String({ description: 'A descriptive message of the error' }),
                    }),
                    ok: Type.Boolean(),
                  }),
                ),
              ),
            },
          },
          description: 'Bad Request',
          headers: {},
        },
      },
      summary: 'Get latest issue counts',
      tags: ['Reporting API'],
    }),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          groupBy: Type.Optional(
            Type.Union([
              Type.Literal('severity'),
              Type.Literal('fixable'),
              Type.Literal('project,[severity|fixable]'),
            ]),
          ),
        }),
      ),
    ),
    validator(
      'json',
      toStandardSchemaV1(
        Type.Object(
          {
            filters: Type.Optional(
              Type.Object({
                fixable: Type.Optional(
                  Type.Boolean({
                    description:
                      'If set to `true`, only include issues which are fixable, if set to `false`, only include issues which are not fixable. An issue is fixable if it is either upgradable, patchable or pinnable. Also see isUpgradable, isPatchable and isPinnable filters.',
                  }),
                ),
                ignored: Type.Optional(
                  Type.Boolean({
                    description:
                      'If set to `true`, only include issues which are ignored, if set to `false`, only include issues which are not ignored',
                  }),
                ),
                isPatchable: Type.Optional(
                  Type.Boolean({
                    description:
                      'If set to `true`, only include issues which are patchable, if set to `false`, only include issues which are not patchable',
                  }),
                ),
                isPinnable: Type.Optional(
                  Type.Boolean({
                    description:
                      'If set to `true`, only include issues which are pinnable, if set to `false`, only include issues which are not pinnable',
                  }),
                ),
                isUpgradable: Type.Optional(
                  Type.Boolean({
                    description:
                      'If set to `true`, only include issues which are upgradable, if set to `false`, only include issues which are not upgradable',
                  }),
                ),
                languages: Type.Optional(
                  Type.Array(Type.Any(), {
                    description: 'The type of languages to filter the results by',
                  }),
                ),
                orgs: Type.Any({ description: 'The list of org IDs to filter the results by' }),
                patched: Type.Optional(
                  Type.Boolean({
                    description:
                      'If set to `true`, only include issues which are patched, if set to `false`, only include issues which are not patched',
                  }),
                ),
                priorityScore: Type.Optional(
                  Type.Object(
                    { max: Type.Optional(Type.Number()), min: Type.Optional(Type.Number()) },
                    { description: 'The priority score ranging between 0-1000' },
                  ),
                ),
                projects: Type.Optional(
                  Type.Any({
                    description:
                      'The list of project IDs to filter issues by, max projects allowed is 1000',
                  }),
                ),
                severity: Type.Optional(
                  Type.Array(Type.Any(), {
                    description: 'The severity levels of issues to filter the results by',
                  }),
                ),
                types: Type.Optional(
                  Type.Array(Type.Any(), {
                    description: 'The type of issues to filter the results by',
                  }),
                ),
              }),
            ),
          },
          {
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
          },
        ),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/reporting/counts/projects',
    describeRoute({
      description: '',
      operationId: 'Get project counts',
      responses: {
        '200': {
          content: {
            'application/json; charset=utf-8': {
              examples: {
                response: {
                  value: {
                    results: [
                      { count: 0, day: '2017-07-01' },
                      { count: 0, day: '2017-07-02' },
                      { count: 0, day: '2017-07-03' },
                    ],
                  },
                },
              },
              schema: resolver(
                toStandardSchemaV1(
                  Type.Object({
                    results: Type.Array(
                      Type.Object({
                        count: Type.Number({ description: 'The number of projects' }),
                        day: Type.String({ description: 'The date in the format `YYYY-MM-DD`' }),
                      }),
                      { description: 'A list of project counts by day' },
                    ),
                  }),
                ),
              ),
            },
          },
          description: 'OK',
          headers: {},
        },
        '400': {
          content: {
            'application/json; charset=utf-8': {
              examples: {
                response: {
                  value: {
                    code: 400,
                    error: {
                      innerErrors: [
                        'invalid type filters.projects is an invalid project unsupported-project',
                      ],
                      name: 'ValidationError',
                    },
                    ok: false,
                  },
                },
              },
              schema: resolver(
                toStandardSchemaV1(
                  Type.Object({
                    code: Type.Number({ description: 'The error response code' }),
                    error: Type.Object({
                      innerErrors: Type.Optional(
                        Type.Array(Type.Any(), {
                          description: 'A list of additional reasons why the error occurred',
                        }),
                      ),
                      name: Type.String({ description: 'A descriptive message of the error' }),
                    }),
                    ok: Type.Boolean(),
                  }),
                ),
              ),
            },
          },
          description: 'Bad Request',
          headers: {},
        },
      },
      summary: 'Get project counts',
      tags: ['Reporting API'],
    }),
    validator('query', toStandardSchemaV1(Type.Object({ from: Type.String(), to: Type.String() }))),
    validator(
      'json',
      toStandardSchemaV1(
        Type.Object(
          {
            filters: Type.Optional(
              Type.Object({
                languages: Type.Optional(
                  Type.Array(Type.Any(), {
                    description: 'The type of languages to filter the results by',
                  }),
                ),
                orgs: Type.Any({ description: 'The list of org IDs to filter the results by' }),
                projects: Type.Optional(
                  Type.Any({
                    description:
                      'The list of project IDs to filter the results by, max projects allowed is 1000',
                  }),
                ),
              }),
            ),
          },
          {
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
          },
        ),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/reporting/counts/projects/latest',
    describeRoute({
      description: '',
      operationId: 'Get latest project counts',
      responses: {
        '200': {
          content: {
            'application/json; charset=utf-8': {
              examples: { response: { value: { results: [{ count: 0, day: '2017-07-01' }] } } },
              schema: resolver(
                toStandardSchemaV1(
                  Type.Object({
                    results: Type.Array(
                      Type.Object({
                        count: Type.Number({ description: 'The number of projects' }),
                        day: Type.String({ description: 'The date in the format `YYYY-MM-DD`' }),
                      }),
                      { description: 'A list of project counts by day' },
                    ),
                  }),
                ),
              ),
            },
          },
          description: 'OK',
          headers: {},
        },
        '400': {
          content: {
            'application/json; charset=utf-8': {
              examples: {
                response: {
                  value: {
                    code: 400,
                    error: {
                      innerErrors: [
                        'invalid type filters.projects is an invalid project unsupported-project',
                      ],
                      name: 'ValidationError',
                    },
                    ok: false,
                  },
                },
              },
              schema: resolver(
                toStandardSchemaV1(
                  Type.Object({
                    code: Type.Number({ description: 'The error response code' }),
                    error: Type.Object({
                      innerErrors: Type.Optional(
                        Type.Array(Type.Any(), {
                          description: 'A list of additional reasons why the error occurred',
                        }),
                      ),
                      name: Type.String({ description: 'A descriptive message of the error' }),
                    }),
                    ok: Type.Boolean(),
                  }),
                ),
              ),
            },
          },
          description: 'Bad Request',
          headers: {},
        },
      },
      summary: 'Get latest project counts',
      tags: ['Reporting API'],
    }),
    validator(
      'json',
      toStandardSchemaV1(
        Type.Object(
          {
            filters: Type.Optional(
              Type.Object({
                languages: Type.Optional(
                  Type.Array(Type.Any(), {
                    description: 'The type of languages to filter the results by',
                  }),
                ),
                orgs: Type.Any({ description: 'The list of org IDs to filter the results by' }),
                projects: Type.Optional(
                  Type.Any({
                    description:
                      'The list of project IDs to filter the results by, max projects allowed is 1000',
                  }),
                ),
              }),
            ),
          },
          {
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
          },
        ),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/reporting/counts/tests',
    describeRoute({
      description: '',
      operationId: 'Get test counts',
      responses: {
        '200': {
          content: {
            'application/json; charset=utf-8': {
              examples: {
                response: { value: { results: [{ count: 0, isPrivate: { false: 0, true: 0 } }] } },
              },
              schema: resolver(
                toStandardSchemaV1(
                  Type.Object({
                    results: Type.Array(
                      Type.Object({
                        count: Type.Number({ description: 'The number of tests conducted' }),
                        isPrivate: Type.Optional(
                          Type.Object({
                            false: Type.Optional(
                              Type.Number({
                                description:
                                  'The number of tests conducted against public projects',
                              }),
                            ),
                            true: Type.Optional(
                              Type.Number({
                                description:
                                  'The number of tests conducted against private projects',
                              }),
                            ),
                          }),
                        ),
                        issuesPrevented: Type.Optional(
                          Type.Object({
                            false: Type.Optional(
                              Type.Number({
                                description:
                                  'The number of tests that did not prevent issues from being introduced',
                              }),
                            ),
                            true: Type.Optional(
                              Type.Number({
                                description:
                                  'The number of tests that prevented issues from being introduced',
                              }),
                            ),
                          }),
                        ),
                      }),
                      { description: 'A list of test counts' },
                    ),
                  }),
                ),
              ),
            },
          },
          description: 'OK',
          headers: {},
        },
        '400': {
          content: {
            'application/json; charset=utf-8': {
              examples: {
                response: {
                  value: {
                    code: 400,
                    error: {
                      innerErrors: ['invalid type filters.isPrivate is not a Boolean'],
                      name: 'ValidationError',
                    },
                    ok: false,
                  },
                },
              },
              schema: resolver(
                toStandardSchemaV1(
                  Type.Object({
                    code: Type.Number({ description: 'The error response code' }),
                    error: Type.Object({
                      innerErrors: Type.Optional(
                        Type.Array(Type.Any(), {
                          description: 'A list of additional reasons why the error occurred',
                        }),
                      ),
                      name: Type.String({ description: 'A descriptive message of the error' }),
                    }),
                    ok: Type.Boolean(),
                  }),
                ),
              ),
            },
          },
          description: 'Bad Request',
          headers: {},
        },
      },
      summary: 'Get test counts',
      tags: ['Reporting API'],
    }),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          from: Type.String(),
          to: Type.String(),
          groupBy: Type.Optional(
            Type.Union([Type.Literal('isPrivate'), Type.Literal('issuesPrevented')]),
          ),
        }),
      ),
    ),
    validator(
      'json',
      toStandardSchemaV1(
        Type.Object(
          {
            filters: Type.Optional(
              Type.Object({
                isPrivate: Type.Optional(
                  Type.Boolean({
                    description:
                      'If set to `true`, only include tests which were conducted against private projects, if set to `false` only include tests which were conducted against public projects',
                  }),
                ),
                issuesPrevented: Type.Optional(
                  Type.Boolean({
                    description:
                      'If set to `true`, only include tests which prevented issues from being introduced, if set to `false` only include tests which did not prevent issues from being introduced',
                  }),
                ),
                orgs: Type.Any({ description: 'The list of org IDs to filter the results by' }),
                projects: Type.Optional(
                  Type.Any({
                    description:
                      'The list of project IDs to filter issues by, max projects allowed is 1000',
                  }),
                ),
              }),
            ),
          },
          {
            examples: [
              { filters: { isPrivate: false, issuesPrevented: false, orgs: [], projects: [] } },
            ],
          },
        ),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/reporting/issues/',
    describeRoute({
      description: '',
      operationId: 'Get list of issues',
      responses: {
        '200': {
          content: {
            'application/json; charset=utf-8': {
              examples: {
                response: {
                  value: {
                    results: [
                      {
                        fixedDate: '',
                        introducedDate: '',
                        isFixed: false,
                        issue: {
                          CVSSv3: '',
                          credit: [],
                          cvssScore: 0,
                          disclosureTime: '',
                          exploitMaturity: '',
                          id: '',
                          identifiers: { CVE: [], CWE: [], OSVDB: [] },
                          ignored: [{ expires: '', reason: '', source: 'cli' }],
                          isIgnored: false,
                          isPatchable: false,
                          isPatched: false,
                          isPinnable: false,
                          isUpgradable: false,
                          jiraIssueUrl: '',
                          language: '',
                          originalSeverity: '',
                          package: '',
                          packageManager: '',
                          patches: [
                            { comments: [], id: '', modificationTime: '', urls: [], version: '' },
                          ],
                          priorityScore: 0,
                          publicationTime: '',
                          semver: { unaffected: '', vulnerable: [] },
                          severity: '',
                          title: '',
                          type: '',
                          uniqueSeveritiesList: [],
                          url: '',
                          version: '',
                        },
                        patchedDate: '',
                        projects: [
                          {
                            id: '',
                            name: '',
                            packageManager: '',
                            source: '',
                            targetFile: '',
                            url: '',
                          },
                        ],
                      },
                    ],
                    total: 0,
                  },
                },
              },
              schema: resolver(
                toStandardSchemaV1(
                  Type.Object({
                    results: Type.Array(
                      Type.Union([
                        Type.Object({
                          projects: Type.Array(Type.Any(), {
                            description:
                              'When `groupBy` is used, multiple projects may be returned per issue',
                          }),
                        }),
                        Type.Object({
                          project: Type.Object(
                            {
                              id: Type.String({ description: 'The identifier of the project' }),
                              name: Type.String({ description: 'The name of the project' }),
                              packageManager: Type.String({
                                description:
                                  'The package manager for the project (e.g. npm, rubygems etc)',
                              }),
                              source: Type.String({
                                description: 'The source of the project (e.g. github, heroku etc)',
                              }),
                              targetFile: Type.Optional(
                                Type.String({
                                  description:
                                    'The file path to the dependency manifest or lock file (e.g. package.json, Gemfile.lock etc)',
                                }),
                              ),
                              url: Type.String({
                                description:
                                  'URL to a page containing information about the project',
                              }),
                            },
                            {
                              description:
                                'When no `groupBy` is used, a single project is returned per issue',
                            },
                          ),
                        }),
                      ]),
                      { description: 'A list of issues' },
                    ),
                    total: Type.Number({ description: 'The total number of results found' }),
                  }),
                ),
              ),
            },
          },
          description: 'OK',
          headers: {},
        },
        '400': {
          content: {
            'application/json; charset=utf-8': {
              examples: {
                response: {
                  value: {
                    code: 400,
                    error: {
                      innerErrors: [
                        'invalid type filters.types is an invalid type unsupported-type',
                      ],
                      name: 'ValidationError',
                    },
                    ok: false,
                  },
                },
              },
              schema: resolver(
                toStandardSchemaV1(
                  Type.Object({
                    code: Type.Number({ description: 'The error response code' }),
                    error: Type.Object({
                      innerErrors: Type.Optional(
                        Type.Array(Type.Any(), {
                          description: 'A list of additional reasons why the error occurred',
                        }),
                      ),
                      name: Type.String({ description: 'A descriptive message of the error' }),
                    }),
                    ok: Type.Boolean(),
                  }),
                ),
              ),
            },
          },
          description: 'Bad Request',
          headers: {},
        },
      },
      summary: 'Get list of issues',
      tags: ['Reporting API'],
    }),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          from: Type.String(),
          to: Type.String(),
          page: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
                (value) => Number.isFinite(Number(value)),
                () => 'must be a finite number',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          perPage: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
                (value) => Number.isFinite(Number(value)),
                () => 'must be a finite number',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          sortBy: Type.Optional(
            Type.Union([
              Type.Literal('severity'),
              Type.Literal('issueTitle'),
              Type.Literal('projectName'),
              Type.Literal('isFixed'),
              Type.Literal('isPatched'),
              Type.Literal('isIgnored'),
              Type.Literal('introducedDate'),
              Type.Literal('isUpgradable'),
              Type.Literal('isPatchable'),
              Type.Literal('priorityScore'),
            ]),
          ),
          order: Type.Optional(Type.String()),
          groupBy: Type.Optional(Type.Literal('issue')),
        }),
      ),
    ),
    validator(
      'json',
      toStandardSchemaV1(
        Type.Object(
          {
            filters: Type.Optional(
              Type.Object({
                exploitMaturity: Type.Optional(
                  Type.Array(Type.Any(), {
                    description: 'The exploit maturity levels of issues to filter the results by',
                  }),
                ),
                fixable: Type.Optional(
                  Type.Boolean({
                    description:
                      'If set to `true`, only include issues which are fixable, if set to `false`, only include issues which are not fixable. An issue is fixable if it is either upgradable, patchable or pinnable. Also see isUpgradable, isPatchable and isPinnable filters.',
                  }),
                ),
                identifier: Type.Optional(
                  Type.String({
                    description: 'Search term to filter issue name by, or an exact CVE or CWE',
                  }),
                ),
                ignored: Type.Optional(
                  Type.Boolean({
                    description:
                      'If set to `true`, only include issues which are ignored, if set to `false`, only include issues which are not ignored',
                  }),
                ),
                isFixed: Type.Optional(
                  Type.Boolean({
                    description:
                      'If set to `true`, only include issues which are fixed, if set to `false`, only include issues which are not fixed',
                  }),
                ),
                isPatchable: Type.Optional(
                  Type.Boolean({
                    description:
                      'If set to `true`, only include issues which are patchable, if set to `false`, only include issues which are not patchable',
                  }),
                ),
                isPinnable: Type.Optional(
                  Type.Boolean({
                    description:
                      'If set to `true`, only include issues which are pinnable, if set to `false`, only include issues which are not pinnable',
                  }),
                ),
                isUpgradable: Type.Optional(
                  Type.Boolean({
                    description:
                      'If set to `true`, only include issues which are upgradable, if set to `false`, only include issues which are not upgradable',
                  }),
                ),
                issues: Type.Optional(
                  Type.Any({ description: 'The list of issue IDs to filter issues by' }),
                ),
                languages: Type.Optional(
                  Type.Array(Type.Any(), {
                    description: 'The type of languages to filter the results by',
                  }),
                ),
                orgs: Type.Any({ description: 'The list of org IDs to filter the results by' }),
                patched: Type.Optional(
                  Type.Boolean({
                    description:
                      'If set to `true`, only include issues which are patched, if set to `false`, only include issues which are not patched',
                  }),
                ),
                priorityScore: Type.Optional(
                  Type.Object(
                    { max: Type.Optional(Type.Number()), min: Type.Optional(Type.Number()) },
                    { description: 'The priority score ranging between 0-1000' },
                  ),
                ),
                projects: Type.Optional(
                  Type.Any({
                    description:
                      'The list of project IDs to filter issues by, max projects allowed is 1000',
                  }),
                ),
                severity: Type.Optional(
                  Type.Array(Type.Any(), {
                    description: 'The severity levels of issues to filter the results by',
                  }),
                ),
                types: Type.Optional(
                  Type.Array(Type.Any(), {
                    description: 'The type of issues to filter the results by',
                  }),
                ),
              }),
            ),
          },
          {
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
          },
        ),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/reporting/issues/latest',
    describeRoute({
      description: '',
      operationId: 'Get list of latest issues',
      responses: {
        '200': {
          content: {
            'application/json; charset=utf-8': {
              examples: {
                response: {
                  value: {
                    results: [
                      {
                        fixedDate: '',
                        introducedDate: '',
                        isFixed: false,
                        issue: {
                          CVSSv3: '',
                          credit: [],
                          cvssScore: 0,
                          disclosureTime: '',
                          exploitMaturity: '',
                          id: '',
                          identifiers: { CVE: [], CWE: [], OSVDB: [] },
                          ignored: [{ expires: '', reason: '', source: 'cli' }],
                          isIgnored: false,
                          isPatchable: false,
                          isPatched: false,
                          isPinnable: false,
                          isUpgradable: false,
                          jiraIssueUrl: '',
                          language: '',
                          originalSeverity: '',
                          package: '',
                          packageManager: '',
                          patches: [
                            { comments: [], id: '', modificationTime: '', urls: [], version: '' },
                          ],
                          priorityScore: 0,
                          publicationTime: '',
                          semver: { unaffected: '', vulnerable: [] },
                          severity: '',
                          title: '',
                          type: '',
                          uniqueSeveritiesList: [],
                          url: '',
                          version: '',
                        },
                        patchedDate: '',
                        projects: [
                          {
                            id: '',
                            name: '',
                            packageManager: '',
                            source: '',
                            targetFile: '',
                            url: '',
                          },
                        ],
                      },
                    ],
                    total: 0,
                  },
                },
              },
              schema: resolver(
                toStandardSchemaV1(
                  Type.Object({
                    results: Type.Array(
                      Type.Union([
                        Type.Object({
                          projects: Type.Array(Type.Any(), {
                            description:
                              'When `groupBy` is used, multiple projects may be returned per issue',
                          }),
                        }),
                        Type.Object({
                          project: Type.Object(
                            {
                              id: Type.String({ description: 'The identifier of the project' }),
                              name: Type.String({ description: 'The name of the project' }),
                              packageManager: Type.String({
                                description:
                                  'The package manager for the project (e.g. npm, rubygems etc)',
                              }),
                              source: Type.String({
                                description: 'The source of the project (e.g. github, heroku etc)',
                              }),
                              targetFile: Type.Optional(
                                Type.String({
                                  description:
                                    'The file path to the dependency manifest or lock file (e.g. package.json, Gemfile.lock etc)',
                                }),
                              ),
                              url: Type.String({
                                description:
                                  'URL to a page containing information about the project',
                              }),
                            },
                            {
                              description:
                                'When no `groupBy` is used, a single project is returned per issue',
                            },
                          ),
                        }),
                      ]),
                      { description: 'A list of issues' },
                    ),
                    total: Type.Number({ description: 'The total number of results found' }),
                  }),
                ),
              ),
            },
          },
          description: 'OK',
          headers: {},
        },
        '400': {
          content: {
            'application/json; charset=utf-8': {
              examples: {
                response: {
                  value: {
                    code: 400,
                    error: {
                      innerErrors: [
                        'invalid type filters.types is an invalid type unsupported-type',
                      ],
                      name: 'ValidationError',
                    },
                    ok: false,
                  },
                },
              },
              schema: resolver(
                toStandardSchemaV1(
                  Type.Object({
                    code: Type.Number({ description: 'The error response code' }),
                    error: Type.Object({
                      innerErrors: Type.Optional(
                        Type.Array(Type.Any(), {
                          description: 'A list of additional reasons why the error occurred',
                        }),
                      ),
                      name: Type.String({ description: 'A descriptive message of the error' }),
                    }),
                    ok: Type.Boolean(),
                  }),
                ),
              ),
            },
          },
          description: 'Bad Request',
          headers: {},
        },
      },
      summary: 'Get list of latest issues',
      tags: ['Reporting API'],
    }),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          page: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
                (value) => Number.isFinite(Number(value)),
                () => 'must be a finite number',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          perPage: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
                (value) => Number.isFinite(Number(value)),
                () => 'must be a finite number',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          sortBy: Type.Optional(
            Type.Union([
              Type.Literal('severity'),
              Type.Literal('issueTitle'),
              Type.Literal('projectName'),
              Type.Literal('isFixed'),
              Type.Literal('isPatched'),
              Type.Literal('isIgnored'),
              Type.Literal('introducedDate'),
              Type.Literal('isUpgradable'),
              Type.Literal('isPatchable'),
              Type.Literal('priorityScore'),
            ]),
          ),
          order: Type.Optional(Type.String()),
          groupBy: Type.Optional(Type.Literal('issue')),
        }),
      ),
    ),
    validator(
      'json',
      toStandardSchemaV1(
        Type.Object(
          {
            filters: Type.Optional(
              Type.Object({
                exploitMaturity: Type.Optional(
                  Type.Array(Type.Any(), {
                    description: 'The exploit maturity levels of issues to filter the results by',
                  }),
                ),
                fixable: Type.Optional(
                  Type.Boolean({
                    description:
                      'If set to `true`, only include issues which are fixable, if set to `false`, only include issues which are not fixable. An issue is fixable if it is either upgradable, patchable or pinnable. Also see isUpgradable, isPatchable and isPinnable filters.',
                  }),
                ),
                identifier: Type.Optional(
                  Type.String({
                    description: 'Search term to filter issue name by, or an exact CVE or CWE',
                  }),
                ),
                ignored: Type.Optional(
                  Type.Boolean({
                    description:
                      'If set to `true`, only include issues which are ignored, if set to `false`, only include issues which are not ignored',
                  }),
                ),
                isFixed: Type.Optional(
                  Type.Boolean({
                    description:
                      'If set to `true`, only include issues which are fixed, if set to `false`, only include issues which are not fixed',
                  }),
                ),
                isPatchable: Type.Optional(
                  Type.Boolean({
                    description:
                      'If set to `true`, only include issues which are patchable, if set to `false`, only include issues which are not patchable',
                  }),
                ),
                isPinnable: Type.Optional(
                  Type.Boolean({
                    description:
                      'If set to `true`, only include issues which are pinnable, if set to `false`, only include issues which are not pinnable',
                  }),
                ),
                isUpgradable: Type.Optional(
                  Type.Boolean({
                    description:
                      'If set to `true`, only include issues which are upgradable, if set to `false`, only include issues which are not upgradable',
                  }),
                ),
                issues: Type.Optional(
                  Type.Any({ description: 'The list of issue IDs to filter issues by' }),
                ),
                languages: Type.Optional(
                  Type.Array(Type.Any(), {
                    description: 'The type of languages to filter the results by',
                  }),
                ),
                orgs: Type.Any({ description: 'The list of org IDs to filter the results by' }),
                patched: Type.Optional(
                  Type.Boolean({
                    description:
                      'If set to `true`, only include issues which are patched, if set to `false`, only include issues which are not patched',
                  }),
                ),
                priorityScore: Type.Optional(
                  Type.Object(
                    { max: Type.Optional(Type.Number()), min: Type.Optional(Type.Number()) },
                    { description: 'The priority score ranging between 0-1000' },
                  ),
                ),
                projects: Type.Optional(
                  Type.Any({
                    description:
                      'The list of project IDs to filter issues by, max projects allowed is 1000',
                  }),
                ),
                severity: Type.Optional(
                  Type.Array(Type.Any(), {
                    description: 'The severity levels of issues to filter the results by',
                  }),
                ),
                types: Type.Optional(
                  Type.Array(Type.Any(), {
                    description: 'The type of issues to filter the results by',
                  }),
                ),
              }),
            ),
          },
          {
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
          },
        ),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
