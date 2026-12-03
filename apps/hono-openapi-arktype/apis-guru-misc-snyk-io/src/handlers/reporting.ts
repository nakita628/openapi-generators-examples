import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { type } from 'arktype'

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
                        'critical?': type('number').describe(
                          'The number of critical severity issues',
                        ),
                        'high?': type('number').describe('The number of high severity issues'),
                        'low?': type('number').describe('The number of low severity issues'),
                        'medium?': type('number').describe('The number of medium severity issues'),
                      }),
                    }),
                  )
                    .array()
                    .describe('A list of issue counts by day'),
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
                type({
                  code: type('number').describe('The error response code'),
                  error: type({
                    'innerErrors?': type('unknown[]').describe(
                      'A list of additional reasons why the error occurred',
                    ),
                    name: type('string').describe('A descriptive message of the error'),
                  }),
                  ok: 'boolean',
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
      type({
        from: 'string',
        to: 'string',
        'groupBy?': "'severity' | 'fixable' | 'project,[severity|fixable]'",
      }),
    ),
    validator(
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
    describeRoute({
      description: '',
      operationId: 'Get latest issue counts',
      responses: {
        '200': {
          content: {
            'application/json; charset=utf-8': {
              schema: resolver(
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
                        'critical?': type('number').describe(
                          'The number of critical severity issues',
                        ),
                        'high?': type('number').describe('The number of high severity issues'),
                        'low?': type('number').describe('The number of low severity issues'),
                        'medium?': type('number').describe('The number of medium severity issues'),
                      }),
                    }),
                  )
                    .array()
                    .describe('A list of issue counts by day'),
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
                type({
                  code: type('number').describe('The error response code'),
                  error: type({
                    'innerErrors?': type('unknown[]').describe(
                      'A list of additional reasons why the error occurred',
                    ),
                    name: type('string').describe('A descriptive message of the error'),
                  }),
                  ok: 'boolean',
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
      type({ 'groupBy?': "'severity' | 'fixable' | 'project,[severity|fixable]'" }),
    ),
    validator(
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
                type({
                  code: type('number').describe('The error response code'),
                  error: type({
                    'innerErrors?': type('unknown[]').describe(
                      'A list of additional reasons why the error occurred',
                    ),
                    name: type('string').describe('A descriptive message of the error'),
                  }),
                  ok: 'boolean',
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
    validator('query', type({ from: 'string', to: 'string' })),
    validator(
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
    describeRoute({
      description: '',
      operationId: 'Get latest project counts',
      responses: {
        '200': {
          content: {
            'application/json; charset=utf-8': {
              examples: { response: { value: { results: [{ count: 0, day: '2017-07-01' }] } } },
              schema: resolver(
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
                type({
                  code: type('number').describe('The error response code'),
                  error: type({
                    'innerErrors?': type('unknown[]').describe(
                      'A list of additional reasons why the error occurred',
                    ),
                    name: type('string').describe('A descriptive message of the error'),
                  }),
                  ok: 'boolean',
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
                type({
                  code: type('number').describe('The error response code'),
                  error: type({
                    'innerErrors?': type('unknown[]').describe(
                      'A list of additional reasons why the error occurred',
                    ),
                    name: type('string').describe('A descriptive message of the error'),
                  }),
                  ok: 'boolean',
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
      type({ from: 'string', to: 'string', 'groupBy?': "'isPrivate' | 'issuesPrevented'" }),
    ),
    validator(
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
                        }).describe(
                          'When no `groupBy` is used, a single project is returned per issue',
                        ),
                      }),
                    ),
                  )
                    .array()
                    .describe('A list of issues'),
                  total: type('number').describe('The total number of results found'),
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
                type({
                  code: type('number').describe('The error response code'),
                  error: type({
                    'innerErrors?': type('unknown[]').describe(
                      'A list of additional reasons why the error occurred',
                    ),
                    name: type('string').describe('A descriptive message of the error'),
                  }),
                  ok: 'boolean',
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
    validator(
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
                        }).describe(
                          'When no `groupBy` is used, a single project is returned per issue',
                        ),
                      }),
                    ),
                  )
                    .array()
                    .describe('A list of issues'),
                  total: type('number').describe('The total number of results found'),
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
                type({
                  code: type('number').describe('The error response code'),
                  error: type({
                    'innerErrors?': type('unknown[]').describe(
                      'A list of additional reasons why the error occurred',
                    ),
                    name: type('string').describe('A descriptive message of the error'),
                  }),
                  ok: 'boolean',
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
    validator(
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
