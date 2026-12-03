import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'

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
                v.object({
                  results: v.pipe(
                    v.array(
                      v.object({
                        count: v.pipe(v.number(), v.description('The number of issues')),
                        day: v.pipe(
                          v.string(),
                          v.description('The date in the format `YYYY-MM-DD`'),
                        ),
                        fixable: v.optional(
                          v.partial(
                            v.object({
                              false: v.pipe(
                                v.number(),
                                v.description('The number of non-fixable issues'),
                              ),
                              true: v.pipe(
                                v.number(),
                                v.description('The number of fixable issues'),
                              ),
                            }),
                          ),
                        ),
                        severity: v.optional(
                          v.partial(
                            v.object({
                              critical: v.pipe(
                                v.number(),
                                v.description('The number of critical severity issues'),
                              ),
                              high: v.pipe(
                                v.number(),
                                v.description('The number of high severity issues'),
                              ),
                              low: v.pipe(
                                v.number(),
                                v.description('The number of low severity issues'),
                              ),
                              medium: v.pipe(
                                v.number(),
                                v.description('The number of medium severity issues'),
                              ),
                            }),
                          ),
                        ),
                      }),
                    ),
                    v.description('A list of issue counts by day'),
                  ),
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
                v.object({
                  code: v.pipe(v.number(), v.description('The error response code')),
                  error: v.object({
                    innerErrors: v.optional(
                      v.pipe(
                        v.array(v.any()),
                        v.description('A list of additional reasons why the error occurred'),
                      ),
                    ),
                    name: v.pipe(v.string(), v.description('A descriptive message of the error')),
                  }),
                  ok: v.boolean(),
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
      v.object({
        from: v.string(),
        to: v.string(),
        groupBy: v.optional(v.picklist(['severity', 'fixable', 'project,[severity|fixable]'])),
      }),
    ),
    validator(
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
    describeRoute({
      description: '',
      operationId: 'Get latest issue counts',
      responses: {
        '200': {
          content: {
            'application/json; charset=utf-8': {
              schema: resolver(
                v.object({
                  results: v.pipe(
                    v.array(
                      v.object({
                        count: v.pipe(v.number(), v.description('The number of issues')),
                        day: v.pipe(
                          v.string(),
                          v.description('The date in the format `YYYY-MM-DD`'),
                        ),
                        fixable: v.optional(
                          v.partial(
                            v.object({
                              false: v.pipe(
                                v.number(),
                                v.description('The number of non-fixable issues'),
                              ),
                              true: v.pipe(
                                v.number(),
                                v.description('The number of fixable issues'),
                              ),
                            }),
                          ),
                        ),
                        severity: v.optional(
                          v.partial(
                            v.object({
                              critical: v.pipe(
                                v.number(),
                                v.description('The number of critical severity issues'),
                              ),
                              high: v.pipe(
                                v.number(),
                                v.description('The number of high severity issues'),
                              ),
                              low: v.pipe(
                                v.number(),
                                v.description('The number of low severity issues'),
                              ),
                              medium: v.pipe(
                                v.number(),
                                v.description('The number of medium severity issues'),
                              ),
                            }),
                          ),
                        ),
                      }),
                    ),
                    v.description('A list of issue counts by day'),
                  ),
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
                v.object({
                  code: v.pipe(v.number(), v.description('The error response code')),
                  error: v.object({
                    innerErrors: v.optional(
                      v.pipe(
                        v.array(v.any()),
                        v.description('A list of additional reasons why the error occurred'),
                      ),
                    ),
                    name: v.pipe(v.string(), v.description('A descriptive message of the error')),
                  }),
                  ok: v.boolean(),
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
      v.partial(
        v.object({ groupBy: v.picklist(['severity', 'fixable', 'project,[severity|fixable]']) }),
      ),
    ),
    validator(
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
                v.object({
                  results: v.pipe(
                    v.array(
                      v.object({
                        count: v.pipe(v.number(), v.description('The number of projects')),
                        day: v.pipe(
                          v.string(),
                          v.description('The date in the format `YYYY-MM-DD`'),
                        ),
                      }),
                    ),
                    v.description('A list of project counts by day'),
                  ),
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
                v.object({
                  code: v.pipe(v.number(), v.description('The error response code')),
                  error: v.object({
                    innerErrors: v.optional(
                      v.pipe(
                        v.array(v.any()),
                        v.description('A list of additional reasons why the error occurred'),
                      ),
                    ),
                    name: v.pipe(v.string(), v.description('A descriptive message of the error')),
                  }),
                  ok: v.boolean(),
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
    validator('query', v.object({ from: v.string(), to: v.string() })),
    validator(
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
    describeRoute({
      description: '',
      operationId: 'Get latest project counts',
      responses: {
        '200': {
          content: {
            'application/json; charset=utf-8': {
              examples: { response: { value: { results: [{ count: 0, day: '2017-07-01' }] } } },
              schema: resolver(
                v.object({
                  results: v.pipe(
                    v.array(
                      v.object({
                        count: v.pipe(v.number(), v.description('The number of projects')),
                        day: v.pipe(
                          v.string(),
                          v.description('The date in the format `YYYY-MM-DD`'),
                        ),
                      }),
                    ),
                    v.description('A list of project counts by day'),
                  ),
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
                v.object({
                  code: v.pipe(v.number(), v.description('The error response code')),
                  error: v.object({
                    innerErrors: v.optional(
                      v.pipe(
                        v.array(v.any()),
                        v.description('A list of additional reasons why the error occurred'),
                      ),
                    ),
                    name: v.pipe(v.string(), v.description('A descriptive message of the error')),
                  }),
                  ok: v.boolean(),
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
                v.object({
                  results: v.pipe(
                    v.array(
                      v.object({
                        count: v.pipe(v.number(), v.description('The number of tests conducted')),
                        isPrivate: v.optional(
                          v.partial(
                            v.object({
                              false: v.pipe(
                                v.number(),
                                v.description(
                                  'The number of tests conducted against public projects',
                                ),
                              ),
                              true: v.pipe(
                                v.number(),
                                v.description(
                                  'The number of tests conducted against private projects',
                                ),
                              ),
                            }),
                          ),
                        ),
                        issuesPrevented: v.optional(
                          v.partial(
                            v.object({
                              false: v.pipe(
                                v.number(),
                                v.description(
                                  'The number of tests that did not prevent issues from being introduced',
                                ),
                              ),
                              true: v.pipe(
                                v.number(),
                                v.description(
                                  'The number of tests that prevented issues from being introduced',
                                ),
                              ),
                            }),
                          ),
                        ),
                      }),
                    ),
                    v.description('A list of test counts'),
                  ),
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
                v.object({
                  code: v.pipe(v.number(), v.description('The error response code')),
                  error: v.object({
                    innerErrors: v.optional(
                      v.pipe(
                        v.array(v.any()),
                        v.description('A list of additional reasons why the error occurred'),
                      ),
                    ),
                    name: v.pipe(v.string(), v.description('A descriptive message of the error')),
                  }),
                  ok: v.boolean(),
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
      v.object({
        from: v.string(),
        to: v.string(),
        groupBy: v.optional(v.picklist(['isPrivate', 'issuesPrevented'])),
      }),
    ),
    validator(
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
                v.object({
                  results: v.pipe(
                    v.array(
                      v.union([
                        v.object({
                          projects: v.pipe(
                            v.array(v.any()),
                            v.description(
                              'When `groupBy` is used, multiple projects may be returned per issue',
                            ),
                          ),
                        }),
                        v.object({
                          project: v.pipe(
                            v.object({
                              id: v.pipe(
                                v.string(),
                                v.description('The identifier of the project'),
                              ),
                              name: v.pipe(v.string(), v.description('The name of the project')),
                              packageManager: v.pipe(
                                v.string(),
                                v.description(
                                  'The package manager for the project (e.g. npm, rubygems etc)',
                                ),
                              ),
                              source: v.pipe(
                                v.string(),
                                v.description(
                                  'The source of the project (e.g. github, heroku etc)',
                                ),
                              ),
                              targetFile: v.optional(
                                v.pipe(
                                  v.string(),
                                  v.description(
                                    'The file path to the dependency manifest or lock file (e.g. package.json, Gemfile.lock etc)',
                                  ),
                                ),
                              ),
                              url: v.pipe(
                                v.string(),
                                v.description(
                                  'URL to a page containing information about the project',
                                ),
                              ),
                            }),
                            v.description(
                              'When no `groupBy` is used, a single project is returned per issue',
                            ),
                          ),
                        }),
                      ]),
                    ),
                    v.description('A list of issues'),
                  ),
                  total: v.pipe(v.number(), v.description('The total number of results found')),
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
                v.object({
                  code: v.pipe(v.number(), v.description('The error response code')),
                  error: v.object({
                    innerErrors: v.optional(
                      v.pipe(
                        v.array(v.any()),
                        v.description('A list of additional reasons why the error occurred'),
                      ),
                    ),
                    name: v.pipe(v.string(), v.description('A descriptive message of the error')),
                  }),
                  ok: v.boolean(),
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
    validator(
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
                v.object({
                  results: v.pipe(
                    v.array(
                      v.union([
                        v.object({
                          projects: v.pipe(
                            v.array(v.any()),
                            v.description(
                              'When `groupBy` is used, multiple projects may be returned per issue',
                            ),
                          ),
                        }),
                        v.object({
                          project: v.pipe(
                            v.object({
                              id: v.pipe(
                                v.string(),
                                v.description('The identifier of the project'),
                              ),
                              name: v.pipe(v.string(), v.description('The name of the project')),
                              packageManager: v.pipe(
                                v.string(),
                                v.description(
                                  'The package manager for the project (e.g. npm, rubygems etc)',
                                ),
                              ),
                              source: v.pipe(
                                v.string(),
                                v.description(
                                  'The source of the project (e.g. github, heroku etc)',
                                ),
                              ),
                              targetFile: v.optional(
                                v.pipe(
                                  v.string(),
                                  v.description(
                                    'The file path to the dependency manifest or lock file (e.g. package.json, Gemfile.lock etc)',
                                  ),
                                ),
                              ),
                              url: v.pipe(
                                v.string(),
                                v.description(
                                  'URL to a page containing information about the project',
                                ),
                              ),
                            }),
                            v.description(
                              'When no `groupBy` is used, a single project is returned per issue',
                            ),
                          ),
                        }),
                      ]),
                    ),
                    v.description('A list of issues'),
                  ),
                  total: v.pipe(v.number(), v.description('The total number of results found')),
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
                v.object({
                  code: v.pipe(v.number(), v.description('The error response code')),
                  error: v.object({
                    innerErrors: v.optional(
                      v.pipe(
                        v.array(v.any()),
                        v.description('A list of additional reasons why the error occurred'),
                      ),
                    ),
                    name: v.pipe(v.string(), v.description('A descriptive message of the error')),
                  }),
                  ok: v.boolean(),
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
    validator(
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
