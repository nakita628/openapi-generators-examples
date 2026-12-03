import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'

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
                z.object({
                  results: z
                    .array(
                      z.object({
                        count: z.number().meta({ description: 'The number of issues' }),
                        day: z
                          .string()
                          .meta({ description: 'The date in the format `YYYY-MM-DD`' }),
                        fixable: z
                          .object({
                            false: z
                              .number()
                              .meta({ description: 'The number of non-fixable issues' })
                              .exactOptional(),
                            true: z
                              .number()
                              .meta({ description: 'The number of fixable issues' })
                              .exactOptional(),
                          })
                          .exactOptional(),
                        severity: z
                          .object({
                            critical: z
                              .number()
                              .meta({ description: 'The number of critical severity issues' })
                              .exactOptional(),
                            high: z
                              .number()
                              .meta({ description: 'The number of high severity issues' })
                              .exactOptional(),
                            low: z
                              .number()
                              .meta({ description: 'The number of low severity issues' })
                              .exactOptional(),
                            medium: z
                              .number()
                              .meta({ description: 'The number of medium severity issues' })
                              .exactOptional(),
                          })
                          .exactOptional(),
                      }),
                    )
                    .meta({ description: 'A list of issue counts by day' }),
                }),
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
                z.object({
                  code: z.number().meta({ description: 'The error response code' }),
                  error: z.object({
                    innerErrors: z
                      .array(z.any())
                      .meta({ description: 'A list of additional reasons why the error occurred' })
                      .exactOptional(),
                    name: z.string().meta({ description: 'A descriptive message of the error' }),
                  }),
                  ok: z.boolean(),
                }),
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
      z.object({
        from: z.string(),
        to: z.string(),
        groupBy: z.enum(['severity', 'fixable', 'project,[severity|fixable]']).exactOptional(),
      }),
    ),
    validator(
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
    describeRoute({
      description: '',
      operationId: 'Get latest issue counts',
      responses: {
        '200': {
          content: {
            'application/json; charset=utf-8': {
              schema: resolver(
                z.object({
                  results: z
                    .array(
                      z.object({
                        count: z.number().meta({ description: 'The number of issues' }),
                        day: z
                          .string()
                          .meta({ description: 'The date in the format `YYYY-MM-DD`' }),
                        fixable: z
                          .object({
                            false: z
                              .number()
                              .meta({ description: 'The number of non-fixable issues' })
                              .exactOptional(),
                            true: z
                              .number()
                              .meta({ description: 'The number of fixable issues' })
                              .exactOptional(),
                          })
                          .exactOptional(),
                        severity: z
                          .object({
                            critical: z
                              .number()
                              .meta({ description: 'The number of critical severity issues' })
                              .exactOptional(),
                            high: z
                              .number()
                              .meta({ description: 'The number of high severity issues' })
                              .exactOptional(),
                            low: z
                              .number()
                              .meta({ description: 'The number of low severity issues' })
                              .exactOptional(),
                            medium: z
                              .number()
                              .meta({ description: 'The number of medium severity issues' })
                              .exactOptional(),
                          })
                          .exactOptional(),
                      }),
                    )
                    .meta({ description: 'A list of issue counts by day' }),
                }),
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
                z.object({
                  code: z.number().meta({ description: 'The error response code' }),
                  error: z.object({
                    innerErrors: z
                      .array(z.any())
                      .meta({ description: 'A list of additional reasons why the error occurred' })
                      .exactOptional(),
                    name: z.string().meta({ description: 'A descriptive message of the error' }),
                  }),
                  ok: z.boolean(),
                }),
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
      z.object({
        groupBy: z.enum(['severity', 'fixable', 'project,[severity|fixable]']).exactOptional(),
      }),
    ),
    validator(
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
                z.object({
                  results: z
                    .array(
                      z.object({
                        count: z.number().meta({ description: 'The number of projects' }),
                        day: z
                          .string()
                          .meta({ description: 'The date in the format `YYYY-MM-DD`' }),
                      }),
                    )
                    .meta({ description: 'A list of project counts by day' }),
                }),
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
                z.object({
                  code: z.number().meta({ description: 'The error response code' }),
                  error: z.object({
                    innerErrors: z
                      .array(z.any())
                      .meta({ description: 'A list of additional reasons why the error occurred' })
                      .exactOptional(),
                    name: z.string().meta({ description: 'A descriptive message of the error' }),
                  }),
                  ok: z.boolean(),
                }),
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
    validator('query', z.object({ from: z.string(), to: z.string() })),
    validator(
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
    describeRoute({
      description: '',
      operationId: 'Get latest project counts',
      responses: {
        '200': {
          content: {
            'application/json; charset=utf-8': {
              examples: { response: { value: { results: [{ count: 0, day: '2017-07-01' }] } } },
              schema: resolver(
                z.object({
                  results: z
                    .array(
                      z.object({
                        count: z.number().meta({ description: 'The number of projects' }),
                        day: z
                          .string()
                          .meta({ description: 'The date in the format `YYYY-MM-DD`' }),
                      }),
                    )
                    .meta({ description: 'A list of project counts by day' }),
                }),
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
                z.object({
                  code: z.number().meta({ description: 'The error response code' }),
                  error: z.object({
                    innerErrors: z
                      .array(z.any())
                      .meta({ description: 'A list of additional reasons why the error occurred' })
                      .exactOptional(),
                    name: z.string().meta({ description: 'A descriptive message of the error' }),
                  }),
                  ok: z.boolean(),
                }),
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
                z.object({
                  results: z
                    .array(
                      z.object({
                        count: z.number().meta({ description: 'The number of tests conducted' }),
                        isPrivate: z
                          .object({
                            false: z
                              .number()
                              .meta({
                                description:
                                  'The number of tests conducted against public projects',
                              })
                              .exactOptional(),
                            true: z
                              .number()
                              .meta({
                                description:
                                  'The number of tests conducted against private projects',
                              })
                              .exactOptional(),
                          })
                          .exactOptional(),
                        issuesPrevented: z
                          .object({
                            false: z
                              .number()
                              .meta({
                                description:
                                  'The number of tests that did not prevent issues from being introduced',
                              })
                              .exactOptional(),
                            true: z
                              .number()
                              .meta({
                                description:
                                  'The number of tests that prevented issues from being introduced',
                              })
                              .exactOptional(),
                          })
                          .exactOptional(),
                      }),
                    )
                    .meta({ description: 'A list of test counts' }),
                }),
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
                z.object({
                  code: z.number().meta({ description: 'The error response code' }),
                  error: z.object({
                    innerErrors: z
                      .array(z.any())
                      .meta({ description: 'A list of additional reasons why the error occurred' })
                      .exactOptional(),
                    name: z.string().meta({ description: 'A descriptive message of the error' }),
                  }),
                  ok: z.boolean(),
                }),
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
      z.object({
        from: z.string(),
        to: z.string(),
        groupBy: z.enum(['isPrivate', 'issuesPrevented']).exactOptional(),
      }),
    ),
    validator(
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
                z.object({
                  results: z
                    .array(
                      z.xor([
                        z.object({
                          projects: z
                            .array(z.any())
                            .meta({
                              description:
                                'When `groupBy` is used, multiple projects may be returned per issue',
                            }),
                        }),
                        z.object({
                          project: z
                            .object({
                              id: z.string().meta({ description: 'The identifier of the project' }),
                              name: z.string().meta({ description: 'The name of the project' }),
                              packageManager: z
                                .string()
                                .meta({
                                  description:
                                    'The package manager for the project (e.g. npm, rubygems etc)',
                                }),
                              source: z
                                .string()
                                .meta({
                                  description:
                                    'The source of the project (e.g. github, heroku etc)',
                                }),
                              targetFile: z
                                .string()
                                .meta({
                                  description:
                                    'The file path to the dependency manifest or lock file (e.g. package.json, Gemfile.lock etc)',
                                })
                                .exactOptional(),
                              url: z
                                .string()
                                .meta({
                                  description:
                                    'URL to a page containing information about the project',
                                }),
                            })
                            .meta({
                              description:
                                'When no `groupBy` is used, a single project is returned per issue',
                            }),
                        }),
                      ]),
                    )
                    .meta({ description: 'A list of issues' }),
                  total: z.number().meta({ description: 'The total number of results found' }),
                }),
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
                z.object({
                  code: z.number().meta({ description: 'The error response code' }),
                  error: z.object({
                    innerErrors: z
                      .array(z.any())
                      .meta({ description: 'A list of additional reasons why the error occurred' })
                      .exactOptional(),
                    name: z.string().meta({ description: 'A descriptive message of the error' }),
                  }),
                  ok: z.boolean(),
                }),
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
    validator(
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
                z.object({
                  results: z
                    .array(
                      z.xor([
                        z.object({
                          projects: z
                            .array(z.any())
                            .meta({
                              description:
                                'When `groupBy` is used, multiple projects may be returned per issue',
                            }),
                        }),
                        z.object({
                          project: z
                            .object({
                              id: z.string().meta({ description: 'The identifier of the project' }),
                              name: z.string().meta({ description: 'The name of the project' }),
                              packageManager: z
                                .string()
                                .meta({
                                  description:
                                    'The package manager for the project (e.g. npm, rubygems etc)',
                                }),
                              source: z
                                .string()
                                .meta({
                                  description:
                                    'The source of the project (e.g. github, heroku etc)',
                                }),
                              targetFile: z
                                .string()
                                .meta({
                                  description:
                                    'The file path to the dependency manifest or lock file (e.g. package.json, Gemfile.lock etc)',
                                })
                                .exactOptional(),
                              url: z
                                .string()
                                .meta({
                                  description:
                                    'URL to a page containing information about the project',
                                }),
                            })
                            .meta({
                              description:
                                'When no `groupBy` is used, a single project is returned per issue',
                            }),
                        }),
                      ]),
                    )
                    .meta({ description: 'A list of issues' }),
                  total: z.number().meta({ description: 'The total number of results found' }),
                }),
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
                z.object({
                  code: z.number().meta({ description: 'The error response code' }),
                  error: z.object({
                    innerErrors: z
                      .array(z.any())
                      .meta({ description: 'A list of additional reasons why the error occurred' })
                      .exactOptional(),
                    name: z.string().meta({ description: 'A descriptive message of the error' }),
                  }),
                  ok: z.boolean(),
                }),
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
    validator(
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
