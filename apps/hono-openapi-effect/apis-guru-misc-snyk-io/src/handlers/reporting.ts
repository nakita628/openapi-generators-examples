import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Schema, SchemaTransformation } from 'effect'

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
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    results: Schema.Array(
                      Schema.Struct({
                        count: Schema.Number.annotate({ description: 'The number of issues' }),
                        day: Schema.String.annotate({
                          description: 'The date in the format `YYYY-MM-DD`',
                        }),
                        fixable: Schema.optionalKey(
                          Schema.Struct({
                            false: Schema.optionalKey(
                              Schema.Number.annotate({
                                description: 'The number of non-fixable issues',
                              }),
                            ),
                            true: Schema.optionalKey(
                              Schema.Number.annotate({
                                description: 'The number of fixable issues',
                              }),
                            ),
                          }),
                        ),
                        severity: Schema.optionalKey(
                          Schema.Struct({
                            critical: Schema.optionalKey(
                              Schema.Number.annotate({
                                description: 'The number of critical severity issues',
                              }),
                            ),
                            high: Schema.optionalKey(
                              Schema.Number.annotate({
                                description: 'The number of high severity issues',
                              }),
                            ),
                            low: Schema.optionalKey(
                              Schema.Number.annotate({
                                description: 'The number of low severity issues',
                              }),
                            ),
                            medium: Schema.optionalKey(
                              Schema.Number.annotate({
                                description: 'The number of medium severity issues',
                              }),
                            ),
                          }),
                        ),
                      }),
                    ).annotate({ description: 'A list of issue counts by day' }),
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
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    code: Schema.Number.annotate({ description: 'The error response code' }),
                    error: Schema.Struct({
                      innerErrors: Schema.optionalKey(
                        Schema.Array(Schema.Unknown).annotate({
                          description: 'A list of additional reasons why the error occurred',
                        }),
                      ),
                      name: Schema.String.annotate({
                        description: 'A descriptive message of the error',
                      }),
                    }),
                    ok: Schema.Boolean,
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
    validator(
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
    describeRoute({
      description: '',
      operationId: 'Get latest issue counts',
      responses: {
        '200': {
          content: {
            'application/json; charset=utf-8': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    results: Schema.Array(
                      Schema.Struct({
                        count: Schema.Number.annotate({ description: 'The number of issues' }),
                        day: Schema.String.annotate({
                          description: 'The date in the format `YYYY-MM-DD`',
                        }),
                        fixable: Schema.optionalKey(
                          Schema.Struct({
                            false: Schema.optionalKey(
                              Schema.Number.annotate({
                                description: 'The number of non-fixable issues',
                              }),
                            ),
                            true: Schema.optionalKey(
                              Schema.Number.annotate({
                                description: 'The number of fixable issues',
                              }),
                            ),
                          }),
                        ),
                        severity: Schema.optionalKey(
                          Schema.Struct({
                            critical: Schema.optionalKey(
                              Schema.Number.annotate({
                                description: 'The number of critical severity issues',
                              }),
                            ),
                            high: Schema.optionalKey(
                              Schema.Number.annotate({
                                description: 'The number of high severity issues',
                              }),
                            ),
                            low: Schema.optionalKey(
                              Schema.Number.annotate({
                                description: 'The number of low severity issues',
                              }),
                            ),
                            medium: Schema.optionalKey(
                              Schema.Number.annotate({
                                description: 'The number of medium severity issues',
                              }),
                            ),
                          }),
                        ),
                      }),
                    ).annotate({ description: 'A list of issue counts by day' }),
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
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    code: Schema.Number.annotate({ description: 'The error response code' }),
                    error: Schema.Struct({
                      innerErrors: Schema.optionalKey(
                        Schema.Array(Schema.Unknown).annotate({
                          description: 'A list of additional reasons why the error occurred',
                        }),
                      ),
                      name: Schema.String.annotate({
                        description: 'A descriptive message of the error',
                      }),
                    }),
                    ok: Schema.Boolean,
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
      Schema.toStandardSchemaV1(
        Schema.Struct({
          groupBy: Schema.optionalKey(
            Schema.Literals(['severity', 'fixable', 'project,[severity|fixable]']),
          ),
        }),
      ),
    ),
    validator(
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
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    results: Schema.Array(
                      Schema.Struct({
                        count: Schema.Number.annotate({ description: 'The number of projects' }),
                        day: Schema.String.annotate({
                          description: 'The date in the format `YYYY-MM-DD`',
                        }),
                      }),
                    ).annotate({ description: 'A list of project counts by day' }),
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
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    code: Schema.Number.annotate({ description: 'The error response code' }),
                    error: Schema.Struct({
                      innerErrors: Schema.optionalKey(
                        Schema.Array(Schema.Unknown).annotate({
                          description: 'A list of additional reasons why the error occurred',
                        }),
                      ),
                      name: Schema.String.annotate({
                        description: 'A descriptive message of the error',
                      }),
                    }),
                    ok: Schema.Boolean,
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
    validator(
      'query',
      Schema.toStandardSchemaV1(Schema.Struct({ from: Schema.String, to: Schema.String })),
    ),
    validator(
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
    describeRoute({
      description: '',
      operationId: 'Get latest project counts',
      responses: {
        '200': {
          content: {
            'application/json; charset=utf-8': {
              examples: { response: { value: { results: [{ count: 0, day: '2017-07-01' }] } } },
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    results: Schema.Array(
                      Schema.Struct({
                        count: Schema.Number.annotate({ description: 'The number of projects' }),
                        day: Schema.String.annotate({
                          description: 'The date in the format `YYYY-MM-DD`',
                        }),
                      }),
                    ).annotate({ description: 'A list of project counts by day' }),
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
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    code: Schema.Number.annotate({ description: 'The error response code' }),
                    error: Schema.Struct({
                      innerErrors: Schema.optionalKey(
                        Schema.Array(Schema.Unknown).annotate({
                          description: 'A list of additional reasons why the error occurred',
                        }),
                      ),
                      name: Schema.String.annotate({
                        description: 'A descriptive message of the error',
                      }),
                    }),
                    ok: Schema.Boolean,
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
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    results: Schema.Array(
                      Schema.Struct({
                        count: Schema.Number.annotate({
                          description: 'The number of tests conducted',
                        }),
                        isPrivate: Schema.optionalKey(
                          Schema.Struct({
                            false: Schema.optionalKey(
                              Schema.Number.annotate({
                                description:
                                  'The number of tests conducted against public projects',
                              }),
                            ),
                            true: Schema.optionalKey(
                              Schema.Number.annotate({
                                description:
                                  'The number of tests conducted against private projects',
                              }),
                            ),
                          }),
                        ),
                        issuesPrevented: Schema.optionalKey(
                          Schema.Struct({
                            false: Schema.optionalKey(
                              Schema.Number.annotate({
                                description:
                                  'The number of tests that did not prevent issues from being introduced',
                              }),
                            ),
                            true: Schema.optionalKey(
                              Schema.Number.annotate({
                                description:
                                  'The number of tests that prevented issues from being introduced',
                              }),
                            ),
                          }),
                        ),
                      }),
                    ).annotate({ description: 'A list of test counts' }),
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
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    code: Schema.Number.annotate({ description: 'The error response code' }),
                    error: Schema.Struct({
                      innerErrors: Schema.optionalKey(
                        Schema.Array(Schema.Unknown).annotate({
                          description: 'A list of additional reasons why the error occurred',
                        }),
                      ),
                      name: Schema.String.annotate({
                        description: 'A descriptive message of the error',
                      }),
                    }),
                    ok: Schema.Boolean,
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
      Schema.toStandardSchemaV1(
        Schema.Struct({
          from: Schema.String,
          to: Schema.String,
          groupBy: Schema.optionalKey(Schema.Literals(['isPrivate', 'issuesPrevented'])),
        }),
      ),
    ),
    validator(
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
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    results: Schema.Array(
                      Schema.Union([
                        Schema.Struct({
                          projects: Schema.Array(Schema.Unknown).annotate({
                            description:
                              'When `groupBy` is used, multiple projects may be returned per issue',
                          }),
                        }),
                        Schema.Struct({
                          project: Schema.Struct({
                            id: Schema.String.annotate({
                              description: 'The identifier of the project',
                            }),
                            name: Schema.String.annotate({
                              description: 'The name of the project',
                            }),
                            packageManager: Schema.String.annotate({
                              description:
                                'The package manager for the project (e.g. npm, rubygems etc)',
                            }),
                            source: Schema.String.annotate({
                              description: 'The source of the project (e.g. github, heroku etc)',
                            }),
                            targetFile: Schema.optionalKey(
                              Schema.String.annotate({
                                description:
                                  'The file path to the dependency manifest or lock file (e.g. package.json, Gemfile.lock etc)',
                              }),
                            ),
                            url: Schema.String.annotate({
                              description: 'URL to a page containing information about the project',
                            }),
                          }).annotate({
                            description:
                              'When no `groupBy` is used, a single project is returned per issue',
                          }),
                        }),
                      ]),
                    ).annotate({ description: 'A list of issues' }),
                    total: Schema.Number.annotate({
                      description: 'The total number of results found',
                    }),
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
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    code: Schema.Number.annotate({ description: 'The error response code' }),
                    error: Schema.Struct({
                      innerErrors: Schema.optionalKey(
                        Schema.Array(Schema.Unknown).annotate({
                          description: 'A list of additional reasons why the error occurred',
                        }),
                      ),
                      name: Schema.String.annotate({
                        description: 'A descriptive message of the error',
                      }),
                    }),
                    ok: Schema.Boolean,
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
    validator(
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
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    results: Schema.Array(
                      Schema.Union([
                        Schema.Struct({
                          projects: Schema.Array(Schema.Unknown).annotate({
                            description:
                              'When `groupBy` is used, multiple projects may be returned per issue',
                          }),
                        }),
                        Schema.Struct({
                          project: Schema.Struct({
                            id: Schema.String.annotate({
                              description: 'The identifier of the project',
                            }),
                            name: Schema.String.annotate({
                              description: 'The name of the project',
                            }),
                            packageManager: Schema.String.annotate({
                              description:
                                'The package manager for the project (e.g. npm, rubygems etc)',
                            }),
                            source: Schema.String.annotate({
                              description: 'The source of the project (e.g. github, heroku etc)',
                            }),
                            targetFile: Schema.optionalKey(
                              Schema.String.annotate({
                                description:
                                  'The file path to the dependency manifest or lock file (e.g. package.json, Gemfile.lock etc)',
                              }),
                            ),
                            url: Schema.String.annotate({
                              description: 'URL to a page containing information about the project',
                            }),
                          }).annotate({
                            description:
                              'When no `groupBy` is used, a single project is returned per issue',
                          }),
                        }),
                      ]),
                    ).annotate({ description: 'A list of issues' }),
                    total: Schema.Number.annotate({
                      description: 'The total number of results found',
                    }),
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
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    code: Schema.Number.annotate({ description: 'The error response code' }),
                    error: Schema.Struct({
                      innerErrors: Schema.optionalKey(
                        Schema.Array(Schema.Unknown).annotate({
                          description: 'A list of additional reasons why the error occurred',
                        }),
                      ),
                      name: Schema.String.annotate({
                        description: 'A descriptive message of the error',
                      }),
                    }),
                    ok: Schema.Boolean,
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
    validator(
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
