import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Effect, Schema, SchemaTransformation } from 'effect'
import { IgnorePathSchema, IssueIdSchema } from '../components'

export const orgHandler = new Hono()
  .post(
    '/org',
    describeRoute({
      description: '',
      operationId: 'Create a new organization',
      responses: {
        '201': {
          content: {
            'application/json; charset=utf-8': {
              examples: {
                response: {
                  value: {
                    created: '2021-01-07T16:07:16.237Z',
                    group: { id: '4a18d42f-0706-4ad0-b127-24078731fbed', name: 'test-group' },
                    id: '0356f641-c55c-488f-af05-c2122590f369',
                    name: 'new-org',
                    slug: 'new-org',
                    url: 'https://snyk.io/org/new-org',
                  },
                },
              },
            },
          },
          description: 'Created',
          headers: {},
        },
        '400': {
          content: {
            'application/json, charset=utf-8': {
              examples: {
                response: {
                  value: {
                    errorRef: '49f168a0-a084-4cd8-93ff-63f3a0f06bc6',
                    message: 'Unexpected error whilst deleting org',
                  },
                },
              },
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    errorRef: Schema.optionalKey(
                      Schema.String.annotate({
                        description: '[UUID] An error ref to contact Snyk with',
                      }),
                    ),
                    message: Schema.optionalKey(
                      Schema.String.annotate({ description: 'The error message' }),
                    ),
                  }),
                ),
              ),
            },
            'application/json; charset=utf-8': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    errorRef: Schema.optionalKey(
                      Schema.String.annotate({
                        description: '[UUID] An error ref to contact Snyk with',
                      }),
                    ),
                    message: Schema.optionalKey(
                      Schema.String.annotate({ description: 'The error message' }),
                    ),
                  }),
                ),
              ),
            },
          },
          description:
            'A group of errors that happened in the process of creating a new organization and were unexpected',
          headers: {},
        },
        '401': {
          content: {
            'application/json, charset=utf-8': {
              examples: {
                response: {
                  value: {
                    errorRef: '49f168a0-a084-4cd8-93ff-63f3a0f06bc6',
                    message: 'You must have the required permissions to add an org',
                  },
                },
              },
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    errorRef: Schema.optionalKey(
                      Schema.String.annotate({
                        description: '[UUID] An error ref to contact Snyk with',
                      }),
                    ),
                    message: Schema.optionalKey(
                      Schema.String.annotate({ description: 'The error message' }),
                    ),
                  }),
                ),
              ),
            },
            'application/json; charset=utf-8': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    errorRef: Schema.optionalKey(
                      Schema.String.annotate({
                        description: '[UUID] An error ref to contact Snyk with',
                      }),
                    ),
                    message: Schema.optionalKey(
                      Schema.String.annotate({ description: 'The error message' }),
                    ),
                  }),
                ),
              ),
            },
          },
          description: 'Authorization errors.',
          headers: {},
        },
        '422': {
          content: {
            'application/json, charset=utf-8': {
              examples: {
                response: {
                  value: {
                    errorRef: '49f168a0-a084-4cd8-93ff-63f3a0f06bc6',
                    message: 'Please provide a new organization name in the body of the request',
                  },
                },
              },
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    errorRef: Schema.optionalKey(
                      Schema.String.annotate({
                        description: '[UUID] An error ref to contact Snyk with',
                      }),
                    ),
                    message: Schema.optionalKey(
                      Schema.String.annotate({ description: 'The error message' }),
                    ),
                  }),
                ),
              ),
            },
            'application/json; charset=utf-8': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    errorRef: Schema.optionalKey(
                      Schema.String.annotate({
                        description: '[UUID] An error ref to contact Snyk with',
                      }),
                    ),
                    message: Schema.optionalKey(
                      Schema.String.annotate({ description: 'The error message' }),
                    ),
                  }),
                ),
              ),
            },
          },
          description:
            'A group of errors that show input errors about the parameters provided in the request.',
          headers: {},
        },
      },
      summary: 'Create a new organization',
      tags: ['Organizations'],
    }),
    validator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          groupId: Schema.optionalKey(
            Schema.String.annotate({
              description: 'The group ID. The `API_KEY` must have access to this group.',
            }),
          ),
          name: Schema.String.annotate({ description: 'The name of the new organization' }),
          sourceOrgId: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'The id of an organization to copy settings from.\n\nIf provided, this organization must be associated with the same group.\n\nThe items that will be copied are: \nSource control integrations (GitHub, GitLab, BitBucket)\n\\+ Container registries integrations (ACR, Docker Hub, ECR, GCR)\n\\+ Container orchestrators integrations (Kubernetes)\n\\+ PaaS and Serverless Integrations (Heroku, AWS Lambda)\n\\+ Notification integrations (Slack, Jira)\n\\+ Policies\n\\+ Ignore settings\n\\+ Language settings\n\\+ Infrastructure as Code settings\n\\+ Snyk Code settings\n\nThe following will not be copied across:\nService accounts\n\\+ Members\n\\+ Projects\n\\+ Notification preferences',
            }),
          ),
        }).annotate({
          jsonSchemaExamples: [
            {
              groupId: '4a18d42f-0706-4ad0-b127-24078731fbed',
              name: 'new-org',
              sourceOrgId: '6b4a3261-b68f-43a0-9218-1f082e77f879',
            },
          ],
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/org/:orgId',
    describeRoute({
      description: '',
      operationId: 'Remove organization',
      responses: { '204': { description: 'No Content', headers: {} } },
      summary: 'Remove organization',
      tags: ['Organizations'],
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ orgId: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/org/:orgId/audit',
    describeRoute({
      description: '',
      operationId: 'Get organization level audit logs',
      responses: {
        '200': {
          content: {
            'application/json; charset=utf-8': {
              examples: {
                response: {
                  value: [
                    {
                      content: { email: 'someone@snyk.io', isAdmin: false },
                      created: '2017-04-11T21:00:00.000Z',
                      event: 'org.user.invite',
                      groupId: '4a18d42f-0706-4ad0-b127-24078731fbea',
                      orgId: '4a18d42f-0706-4ad0-b127-24078731fbea',
                      projectId: null,
                      userId: '4a18d42f-0706-4ad0-b127-24078731fbea',
                    },
                    {
                      content: {
                        after: 'ADMIN',
                        before: 'COLLABORATOR',
                        userPublicId: '4a18d42f-0706-4ad0-b127-24078731fbea',
                      },
                      created: '2017-05-15T06:02:45.497Z',
                      event: 'org.user.role.edit',
                      groupId: '4a18d42f-0706-4ad0-b127-24078731fbea',
                      orgId: '4a18d42f-0706-4ad0-b127-24078731fbea',
                      projectId: null,
                      userId: '4a18d42f-0706-4ad0-b127-24078731fbea',
                    },
                  ],
                },
              },
            },
          },
          description: 'OK',
          headers: { Link: { schema: { type: 'string' } } },
        },
      },
      summary: 'Get organization level audit logs',
      tags: ['Audit logs'],
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ orgId: Schema.String }))),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          from: Schema.optionalKey(Schema.String),
          to: Schema.optionalKey(Schema.String),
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
          sortOrder: Schema.optionalKey(Schema.String),
        }),
      ),
    ),
    validator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          filters: Schema.optionalKey(
            Schema.Struct({
              email: Schema.optionalKey(
                Schema.String.annotate({
                  description:
                    "User email address. Will fetch only audit logs originated from this user's actions. Ignored if the userId filter is set.",
                }),
              ),
              event: Schema.optionalKey(
                Schema.Literals([
                  'api.access',
                  'org.billing.info.edit',
                  'org.billing.subscription.edit',
                  'org.cloud_config.settings.edit',
                  'org.create',
                  'org.delete',
                  'org.edit',
                  'org.ignore_policy.edit',
                  'org.integration.create',
                  'org.integration.delete',
                  'org.integration.edit',
                  'org.integration.settings.edit',
                  'org.language_settings.edit',
                  'org.license_rule.create',
                  'org.license_rule.delete',
                  'org.license_rule.edit',
                  'org.notification_settings.edit',
                  'org.policy.edit',
                  'org.project.add',
                  'org.project.attributes.edit',
                  'org.project.delete',
                  'org.project.edit',
                  'org.project.fix_pr.auto_open',
                  'org.project.fix_pr.manual_open',
                  'org.project.ignore.create',
                  'org.project.ignore.delete',
                  'org.project.ignore.edit',
                  'org.project.monitor',
                  'org.project.pr_check.edit',
                  'org.project.remove',
                  'org.project.settings.delete',
                  'org.project.settings.edit',
                  'org.project.stop_monitor',
                  'org.project.tag.add',
                  'org.project.tag.remove',
                  'org.project.test',
                  'org.request_access_settings.edit',
                  'org.sast_settings.edit',
                  'org.service_account.create',
                  'org.service_account.delete',
                  'org.service_account.edit',
                  'org.service_account.membership.upsert',
                  'org.settings.feature_flag.edit',
                  'org.target.create',
                  'org.target.delete',
                  'org.user.add',
                  'org.user.invite',
                  'org.user.invite.accept',
                  'org.user.invite.revoke',
                  'org.user.invite_link.accept',
                  'org.user.invite_link.create',
                  'org.user.invite_link.revoke',
                  'org.user.leave',
                  'org.user.provision.accept',
                  'org.user.provision.create',
                  'org.user.provision.delete',
                  'org.user.remove',
                  'org.user.role.create',
                  'org.user.role.delete',
                  'org.user.role.details.edit',
                  'org.user.role.edit',
                  'org.user.role.permissions.edit',
                  'org.webhook.add',
                  'org.webhook.delete',
                ]).annotate({
                  description:
                    'Will return only logs for this specific event. Only one of event and excludeEvent may be specified in a request.',
                }),
              ),
              excludeEvent: Schema.optionalKey(
                Schema.Literals([
                  'api.access',
                  'org.billing.info.edit',
                  'org.billing.subscription.edit',
                  'org.cloud_config.settings.edit',
                  'org.create',
                  'org.delete',
                  'org.edit',
                  'org.ignore_policy.edit',
                  'org.integration.create',
                  'org.integration.delete',
                  'org.integration.edit',
                  'org.integration.settings.edit',
                  'org.language_settings.edit',
                  'org.license_rule.create',
                  'org.license_rule.delete',
                  'org.license_rule.edit',
                  'org.notification_settings.edit',
                  'org.policy.edit',
                  'org.project.add',
                  'org.project.attributes.edit',
                  'org.project.delete',
                  'org.project.edit',
                  'org.project.fix_pr.auto_open',
                  'org.project.fix_pr.manual_open',
                  'org.project.ignore.create',
                  'org.project.ignore.delete',
                  'org.project.ignore.edit',
                  'org.project.monitor',
                  'org.project.pr_check.edit',
                  'org.project.remove',
                  'org.project.settings.delete',
                  'org.project.settings.edit',
                  'org.project.stop_monitor',
                  'org.project.tag.add',
                  'org.project.tag.remove',
                  'org.project.test',
                  'org.request_access_settings.edit',
                  'org.sast_settings.edit',
                  'org.service_account.create',
                  'org.service_account.delete',
                  'org.service_account.edit',
                  'org.service_account.membership.upsert',
                  'org.settings.feature_flag.edit',
                  'org.target.create',
                  'org.target.delete',
                  'org.user.add',
                  'org.user.invite',
                  'org.user.invite.accept',
                  'org.user.invite.revoke',
                  'org.user.invite_link.accept',
                  'org.user.invite_link.create',
                  'org.user.invite_link.revoke',
                  'org.user.leave',
                  'org.user.provision.accept',
                  'org.user.provision.create',
                  'org.user.provision.delete',
                  'org.user.remove',
                  'org.user.role.create',
                  'org.user.role.delete',
                  'org.user.role.details.edit',
                  'org.user.role.edit',
                  'org.user.role.permissions.edit',
                  'org.webhook.add',
                  'org.webhook.delete',
                ]).annotate({
                  description:
                    'Will return logs except logs for this event. Only one of event and excludeEvent may be specified in a request.',
                }),
              ),
              projectId: Schema.optionalKey(
                Schema.String.annotate({
                  description: 'Will return only logs for this specific project.',
                }),
              ),
              userId: Schema.optionalKey(
                Schema.String.annotate({
                  description:
                    "User public ID. Will fetch only audit logs originated from this user's actions.",
                }),
              ),
            }),
          ),
        }).annotate({
          jsonSchemaExamples: [{ filters: { event: 'api.access', excludeEvent: 'api.access' } }],
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/org/:orgId/dependencies',
    describeRoute({
      description: '',
      operationId: 'List all dependencies',
      responses: {
        '200': {
          content: {
            'application/json; charset=utf-8': {
              examples: {
                response: {
                  value: {
                    results: [
                      {
                        copyright: [
                          'Copyright (c) 2013-2018 Blaine Bublitz <blaine.bublitz@gmail.com>',
                          'Copyright (c) Eric Schoffstall <yo@contra.io> and other contributors',
                        ],
                        dependenciesWithIssues: ['minimatch@2.0.10', 'minimatch@0.2.14'],
                        deprecatedVersions: ['0.0.1', '0.0.2', '0.0.3'],
                        firstPublishedDate: '2013-07-04T23:27:07.828Z',
                        id: 'gulp@3.9.1',
                        isDeprecated: false,
                        latestVersion: '4.0.0',
                        latestVersionPublishedDate: '2018-01-01T01:29:06.863Z',
                        licenses: [
                          { id: 'snyk:lic:npm:gulp:MIT', license: 'MIT', title: 'MIT license' },
                        ],
                        name: 'gulp',
                        projects: [
                          { id: '6d5813be-7e6d-4ab8-80c2-1e3e2a454545', name: 'atokeneduser/goof' },
                        ],
                        type: 'npm',
                        version: '3.9.1',
                      },
                    ],
                    total: 1,
                  },
                },
              },
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    results: Schema.Array(
                      Schema.Struct({
                        copyright: Schema.optionalKey(
                          Schema.Array(Schema.Unknown).annotate({
                            description: 'The copyright notices for the package',
                          }),
                        ),
                        dependenciesWithIssues: Schema.optionalKey(
                          Schema.Array(Schema.Unknown).annotate({
                            description:
                              'The identifiers of dependencies with issues that are depended upon as a result of this dependency',
                          }),
                        ),
                        deprecatedVersions: Schema.optionalKey(
                          Schema.Array(Schema.Unknown).annotate({
                            description:
                              'The numbers for those versions that are marked as deprecated',
                          }),
                        ),
                        firstPublishedDate: Schema.optionalKey(
                          Schema.String.annotate({
                            description:
                              'The timestamp for when the specified package was first published.',
                          }),
                        ),
                        id: Schema.String.annotate({
                          description: 'The identifier of the package',
                        }),
                        isDeprecated: Schema.optionalKey(
                          Schema.Boolean.annotate({
                            description:
                              'True if the latest version of the package is marked as deprecated; False otherwise.',
                          }),
                        ),
                        issuesCritical: Schema.optionalKey(
                          Schema.Number.annotate({
                            description:
                              'The number of critical severity issues in this dependency',
                          }),
                        ),
                        issuesHigh: Schema.optionalKey(
                          Schema.Number.annotate({
                            description: 'The number of high severity issues in this dependency',
                          }),
                        ),
                        issuesLow: Schema.optionalKey(
                          Schema.Number.annotate({
                            description: 'The number of low severity issues in this dependency',
                          }),
                        ),
                        issuesMedium: Schema.optionalKey(
                          Schema.Number.annotate({
                            description: 'The number of medium severity issues in this dependency',
                          }),
                        ),
                        latestVersion: Schema.optionalKey(
                          Schema.String.annotate({
                            description: 'The latest version available for the specified package',
                          }),
                        ),
                        latestVersionPublishedDate: Schema.optionalKey(
                          Schema.String.annotate({
                            description:
                              'The timestamp for when the latest version of the specified package was published.',
                          }),
                        ),
                        licenses: Schema.Array(
                          Schema.Struct({
                            id: Schema.String.annotate({
                              description: 'The identifier of the license',
                            }),
                            license: Schema.String.annotate({
                              description: 'The type of the license',
                            }),
                            title: Schema.String.annotate({
                              description: 'The title of the license',
                            }),
                          }),
                        ).annotate({ description: 'The licenses of the dependency' }),
                        name: Schema.String.annotate({ description: 'The name of the package' }),
                        projects: Schema.Array(
                          Schema.Struct({
                            id: Schema.String.annotate({
                              description: 'The identifier of the project',
                            }),
                            name: Schema.String.annotate({
                              description: 'The name of the project',
                            }),
                          }),
                        ).annotate({ description: 'The projects which depend on the dependency' }),
                        type: Schema.String.annotate({
                          description: 'The package type of the dependency',
                        }),
                        version: Schema.String.annotate({
                          description: 'The version of the package',
                        }),
                      }),
                    ).annotate({ description: 'A list of issues' }),
                    total: Schema.optionalKey(
                      Schema.Number.annotate({ description: 'The number of results returned' }),
                    ),
                  }),
                ),
              ),
            },
          },
          description: 'OK',
          headers: { Link: { schema: { type: 'string' } } },
        },
      },
      summary: 'List all dependencies',
      tags: ['Dependencies'],
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ orgId: Schema.String }))),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          sortBy: Schema.Literals([
            'projects',
            'dependency',
            'severity',
            'dependenciesWithIssues',
          ]).pipe(Schema.withDecodingDefaultType(Effect.succeed('dependency'))),
          order: Schema.Literals(['asc', 'desc']).pipe(
            Schema.withDecodingDefaultType(Effect.succeed('asc')),
          ),
          page: Schema.String.check(
            Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
          )
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(1))),
          perPage: Schema.String.check(
            Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
          )
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(20))),
        }),
      ),
    ),
    validator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          filters: Schema.optionalKey(
            Schema.Struct({
              depStatus: Schema.optionalKey(
                Schema.String.annotate({
                  description:
                    'Status of the dependency. Requires reporting entitlement. Options: `deprecated` - Include only deprecated packages; `notDeprecated` - Include all packages that are not marked as deprecated; `any` - Include all packages (default)',
                }),
              ),
              dependencies: Schema.optionalKey(
                Schema.Unknown.annotate({
                  description:
                    'The list of dependency IDs to filter the results by (i.e amdefine@1.0.1 or org.javassist:javassist@3.18.1-GA)',
                }),
              ),
              languages: Schema.optionalKey(
                Schema.Array(Schema.Unknown).annotate({
                  description: 'The type of languages to filter the results by',
                }),
              ),
              licenses: Schema.optionalKey(
                Schema.Unknown.annotate({
                  description: 'The list of license IDs to filter the results by',
                }),
              ),
              projects: Schema.optionalKey(
                Schema.Unknown.annotate({
                  description: 'The list of project IDs to filter the results by',
                }),
              ),
              severity: Schema.optionalKey(
                Schema.Array(Schema.Unknown).annotate({
                  description: 'The severities to filter the results by',
                }),
              ),
            }),
          ),
        }).annotate({
          jsonSchemaExamples: [
            {
              filters: {
                depStatus: '',
                dependencies: [],
                languages: [
                  'cpp',
                  'dockerfile',
                  'dotnet',
                  'elixir',
                  'golang',
                  'helm',
                  'java',
                  'javascript',
                  'kubernetes',
                  'linux',
                  'php',
                  'python',
                  'ruby',
                  'scala',
                  'swift',
                  'terraform',
                ],
                licenses: [],
                projects: [],
                severity: ['critical', 'high', 'medium', 'low'],
              },
            },
          ],
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/org/:orgId/entitlement/:entitlementKey',
    describeRoute({
      description: '',
      operationId: "Get an organization's entitlement value",
      responses: {
        '200': {
          content: {
            'application/json; charset=utf-8': { examples: { response: { value: true } } },
          },
          description: 'OK',
          headers: {},
        },
      },
      summary: "Get an organization's entitlement value",
      tags: ['Entitlements'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          orgId: Schema.String,
          entitlementKey: Schema.Literals(['licenses', 'reports', 'fullVulnDB']),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/org/:orgId/entitlements',
    describeRoute({
      description: '',
      operationId: 'List all entitlements',
      responses: {
        '200': {
          content: {
            'application/json; charset=utf-8': {
              examples: {
                response: { value: { fullVulnDB: false, licenses: true, reports: true } },
              },
            },
          },
          description: 'OK',
          headers: {},
        },
      },
      summary: 'List all entitlements',
      tags: ['Entitlements'],
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ orgId: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/org/:orgId/integrations',
    describeRoute({
      description: '',
      operationId: 'List',
      responses: {
        '200': {
          content: {
            'application/json; charset=utf-8': {
              examples: {
                response: {
                  value: {
                    'bitbucket-cloud': '6jje4c92-e7rn-t59a-f456-8n5675432fe9',
                    github: '9a3e5d90-b782-468a-a042-9a2073736f0b',
                    gitlab: '1b3e3d90-c678-347a-n232-6a3453738h1e',
                  },
                },
              },
              schema: resolver(Schema.toStandardSchemaV1(Schema.Struct({}))),
            },
          },
          description: 'OK',
          headers: {},
        },
      },
      summary: 'List',
      tags: ['Integrations'],
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ orgId: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/org/:orgId/integrations',
    describeRoute({
      description: 'Add new integration for given organization.',
      operationId: 'Add new integration',
      responses: {
        '200': {
          content: {
            'application/json; charset=utf-8': {
              examples: {
                response: {
                  value: {
                    brokerToken: '4a18d42f-0706-4ad0-b127-24078731fbed',
                    id: '9a3e5d90-b782-468a-a042-9a2073736f0b',
                  },
                },
              },
            },
          },
          description: 'OK',
          headers: {},
        },
      },
      summary: 'Add new integration',
      tags: ['Integrations'],
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ orgId: Schema.String }))),
    validator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Union([
          Schema.Struct({
            credentials: Schema.Union([
              Schema.Struct({
                AcrCredentials: Schema.optionalKey(
                  Schema.Struct({
                    password: Schema.String,
                    registryBase: Schema.String.annotate({
                      description: 'e.g.: `name.azurecr.io`',
                    }),
                    username: Schema.String,
                  }),
                ),
              }),
              Schema.Struct({
                ArtifactoryCrCredentials: Schema.optionalKey(
                  Schema.Struct({
                    password: Schema.String,
                    registryBase: Schema.String.annotate({ description: 'e.g.: `name.jfrog.io`' }),
                    username: Schema.String,
                  }),
                ),
              }),
              Schema.Struct({
                AzureReposCredentials: Schema.optionalKey(
                  Schema.Struct({ url: Schema.String, username: Schema.String }),
                ),
              }),
              Schema.Struct({
                BitbucketCloudCredentials: Schema.optionalKey(
                  Schema.Struct({ password: Schema.String, username: Schema.String }),
                ),
              }),
              Schema.Struct({
                BitbucketServerCredentials: Schema.optionalKey(
                  Schema.Struct({
                    password: Schema.String,
                    url: Schema.String,
                    username: Schema.String,
                  }),
                ),
              }),
              Schema.Struct({
                DigitalOceanCrCredentials: Schema.optionalKey(
                  Schema.Struct({
                    token: Schema.String.annotate({ description: 'Personal Access Token' }),
                  }),
                ),
              }),
              Schema.Struct({
                DockerHubCredentials: Schema.optionalKey(
                  Schema.Struct({
                    password: Schema.String.annotate({ description: 'Access Token' }),
                    username: Schema.String,
                  }),
                ),
              }),
              Schema.Struct({
                EcrCredentials: Schema.optionalKey(
                  Schema.Struct({
                    region: Schema.String.annotate({ description: 'e.g.: `eu-west-3`' }),
                    roleArn: Schema.String.annotate({
                      description: 'e.g.: `arn:aws:iam::<account-id>:role/<newRole>`',
                    }),
                  }),
                ),
              }),
              Schema.Struct({
                GcrCredentials: Schema.optionalKey(
                  Schema.Struct({
                    password: Schema.String.annotate({ description: 'JSON key file' }),
                    registryBase: Schema.String.annotate({
                      description: 'e.g.: `gcr.io`, `us.gcr.io`, `eu.gcr.io`, `asia.gcr.io`',
                    }),
                  }),
                ),
              }),
              Schema.Struct({
                GitHubCredentials: Schema.optionalKey(Schema.Struct({ token: Schema.String })),
              }),
              Schema.Struct({
                GitHubCrCredentials: Schema.optionalKey(
                  Schema.Struct({
                    password: Schema.String,
                    registryBase: Schema.String.annotate({ description: 'e.g.: `ghcr.io`' }),
                    username: Schema.String,
                  }),
                ),
              }),
              Schema.Struct({
                GitHubEnterpriseCredentials: Schema.optionalKey(
                  Schema.Struct({ token: Schema.String, url: Schema.String }),
                ),
              }),
              Schema.Struct({
                GitLabCredentials: Schema.optionalKey(
                  Schema.Struct({
                    token: Schema.String,
                    url: Schema.optionalKey(
                      Schema.String.annotate({ description: 'for self-hosted GitLab only' }),
                    ),
                  }),
                ),
              }),
              Schema.Struct({
                GitLabCrCredentials: Schema.optionalKey(
                  Schema.Struct({
                    password: Schema.String,
                    registryBase: Schema.String.annotate({
                      description: 'e.g.: `your.gitlab.host`',
                    }),
                    username: Schema.String,
                  }),
                ),
              }),
              Schema.Struct({
                GoogleArtifactCrCredentials: Schema.optionalKey(
                  Schema.Struct({
                    password: Schema.String.annotate({ description: 'JSON key file' }),
                    registryBase: Schema.String.annotate({
                      description: 'e.g.: `us-east1-docker.pkg.dev`, `europe-west1-docker.pkg.dev`',
                    }),
                  }),
                ),
              }),
              Schema.Struct({
                HarborCrCredentials: Schema.optionalKey(
                  Schema.Struct({
                    password: Schema.String,
                    registryBase: Schema.String.annotate({
                      description: 'e.g.: `your.harbor.host`',
                    }),
                    username: Schema.String,
                  }),
                ),
              }),
              Schema.Struct({
                NexusCrCredentials: Schema.optionalKey(
                  Schema.Struct({
                    password: Schema.String,
                    registryBase: Schema.String.annotate({
                      description: 'e.g.: `your.nexus.host`',
                    }),
                    username: Schema.String,
                  }),
                ),
              }),
              Schema.Struct({
                QuayCrCredentials: Schema.optionalKey(
                  Schema.Struct({
                    password: Schema.String,
                    registryBase: Schema.String.annotate({
                      description: 'e.g.: `quay.io`, `your.quay.host`',
                    }),
                    username: Schema.String,
                  }),
                ),
              }),
            ]).annotate({ description: 'credentials for given integration' }),
            type: Schema.Literals([
              'acr',
              'artifactory-cr',
              'azure-repos',
              'bitbucket-cloud',
              'bitbucket-server',
              'digitalocean-cr',
              'docker-hub',
              'ecr',
              'gcr',
              'github',
              'github-cr',
              'github-enterprise',
              'gitlab',
              'gitlab-cr',
              'google-artifact-cr',
              'harbor-cr',
              'nexus-cr',
              'quay-cr',
            ]).annotate({ description: 'integration type' }),
          }).annotate({
            jsonSchemaExamples: [{ credentials: { token: 'GITHUB_TOKEN' }, type: 'github' }],
          }),
          Schema.Struct({
            broker: Schema.Struct({ enabled: Schema.optionalKey(Schema.Boolean) }).annotate({
              description: 'brokered integration settings',
            }),
            type: Schema.Literals([
              'acr',
              'artifactory-cr',
              'azure-repos',
              'bitbucket-cloud',
              'bitbucket-server',
              'digitalocean-cr',
              'docker-hub',
              'ecr',
              'gcr',
              'github',
              'github-cr',
              'github-enterprise',
              'gitlab',
              'gitlab-cr',
              'google-artifact-cr',
              'harbor-cr',
              'nexus-cr',
              'quay-cr',
            ]).annotate({ description: 'integration type' }),
          }).annotate({
            jsonSchemaExamples: [{ broker: { enabled: true }, type: 'bitbucket-server' }],
          }),
        ]),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/org/:orgId/integrations/:integrationId',
    describeRoute({
      description:
        "+ Update integration's credentials for given organization. Integration must be **not brokered**\n\n+ Enable or disable brokered integration for given organization. *Credentials required for disabling brokered integration*\n\nExamples in right section:\n\n1. Set up a broker for an existing integration\n\n2. Update credentials for an existing non-brokered integration\n\n3. Disable broker for an existing integration",
      operationId: 'Update existing integration',
      responses: {
        '200': {
          content: {
            'application/json; charset=utf-8': {
              examples: { response: { value: { id: '9a3e5d90-b782-468a-a042-9a2073736f0b' } } },
            },
          },
          description: 'OK',
          headers: {},
        },
      },
      summary: 'Update existing integration',
      tags: ['Integrations'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ orgId: Schema.String, integrationId: Schema.String }),
      ),
    ),
    validator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Union([
          Schema.Struct({
            broker: Schema.Struct({ enabled: Schema.optionalKey(Schema.Boolean) }).annotate({
              description: 'brokered integration settings',
            }),
            type: Schema.Literals([
              'acr',
              'artifactory-cr',
              'azure-repos',
              'bitbucket-cloud',
              'bitbucket-server',
              'digitalocean-cr',
              'docker-hub',
              'ecr',
              'gcr',
              'github',
              'github-cr',
              'github-enterprise',
              'gitlab',
              'gitlab-cr',
              'google-artifact-cr',
              'harbor-cr',
              'nexus-cr',
              'quay-cr',
            ]).annotate({ description: 'integration type' }),
          }).annotate({ jsonSchemaExamples: [{ broker: { enabled: true }, type: 'github' }] }),
          Schema.Struct({
            credentials: Schema.Union([
              Schema.Struct({
                AcrCredentials: Schema.optionalKey(
                  Schema.Struct({
                    password: Schema.String,
                    registryBase: Schema.String.annotate({
                      description: 'e.g.: `name.azurecr.io`',
                    }),
                    username: Schema.String,
                  }),
                ),
              }),
              Schema.Struct({
                ArtifactoryCrCredentials: Schema.optionalKey(
                  Schema.Struct({
                    password: Schema.String,
                    registryBase: Schema.String.annotate({ description: 'e.g.: `name.jfrog.io`' }),
                    username: Schema.String,
                  }),
                ),
              }),
              Schema.Struct({
                AzureReposCredentials: Schema.optionalKey(
                  Schema.Struct({ url: Schema.String, username: Schema.String }),
                ),
              }),
              Schema.Struct({
                BitbucketCloudCredentials: Schema.optionalKey(
                  Schema.Struct({ password: Schema.String, username: Schema.String }),
                ),
              }),
              Schema.Struct({
                BitbucketServerCredentials: Schema.optionalKey(
                  Schema.Struct({
                    password: Schema.String,
                    url: Schema.String,
                    username: Schema.String,
                  }),
                ),
              }),
              Schema.Struct({
                DigitalOceanCrCredentials: Schema.optionalKey(
                  Schema.Struct({
                    token: Schema.String.annotate({ description: 'Personal Access Token' }),
                  }),
                ),
              }),
              Schema.Struct({
                DockerHubCredentials: Schema.optionalKey(
                  Schema.Struct({
                    password: Schema.String.annotate({ description: 'Access Token' }),
                    username: Schema.String,
                  }),
                ),
              }),
              Schema.Struct({
                EcrCredentials: Schema.optionalKey(
                  Schema.Struct({
                    region: Schema.String.annotate({ description: 'e.g.: `eu-west-3`' }),
                    roleArn: Schema.String.annotate({
                      description: 'e.g.: `arn:aws:iam::<account-id>:role/<newRole>`',
                    }),
                  }),
                ),
              }),
              Schema.Struct({
                GcrCredentials: Schema.optionalKey(
                  Schema.Struct({
                    password: Schema.String.annotate({ description: 'JSON key file' }),
                    registryBase: Schema.String.annotate({
                      description: 'e.g.: `gcr.io`, `us.gcr.io`, `eu.gcr.io`, `asia.gcr.io`',
                    }),
                  }),
                ),
              }),
              Schema.Struct({
                GitHubCredentials: Schema.optionalKey(Schema.Struct({ token: Schema.String })),
              }),
              Schema.Struct({
                GitHubCrCredentials: Schema.optionalKey(
                  Schema.Struct({
                    password: Schema.String,
                    registryBase: Schema.String.annotate({ description: 'e.g.: `ghcr.io`' }),
                    username: Schema.String,
                  }),
                ),
              }),
              Schema.Struct({
                GitHubEnterpriseCredentials: Schema.optionalKey(
                  Schema.Struct({ token: Schema.String, url: Schema.String }),
                ),
              }),
              Schema.Struct({
                GitLabCredentials: Schema.optionalKey(
                  Schema.Struct({
                    token: Schema.String,
                    url: Schema.optionalKey(
                      Schema.String.annotate({ description: 'for self-hosted GitLab only' }),
                    ),
                  }),
                ),
              }),
              Schema.Struct({
                GitLabCrCredentials: Schema.optionalKey(
                  Schema.Struct({
                    password: Schema.String,
                    registryBase: Schema.String.annotate({
                      description: 'e.g.: `your.gitlab.host`',
                    }),
                    username: Schema.String,
                  }),
                ),
              }),
              Schema.Struct({
                GoogleArtifactCrCredentials: Schema.optionalKey(
                  Schema.Struct({
                    password: Schema.String.annotate({ description: 'JSON key file' }),
                    registryBase: Schema.String.annotate({
                      description: 'e.g.: `us-east1-docker.pkg.dev`, `europe-west1-docker.pkg.dev`',
                    }),
                  }),
                ),
              }),
              Schema.Struct({
                HarborCrCredentials: Schema.optionalKey(
                  Schema.Struct({
                    password: Schema.String,
                    registryBase: Schema.String.annotate({
                      description: 'e.g.: `your.harbor.host`',
                    }),
                    username: Schema.String,
                  }),
                ),
              }),
              Schema.Struct({
                NexusCrCredentials: Schema.optionalKey(
                  Schema.Struct({
                    password: Schema.String,
                    registryBase: Schema.String.annotate({
                      description: 'e.g.: `your.nexus.host`',
                    }),
                    username: Schema.String,
                  }),
                ),
              }),
              Schema.Struct({
                QuayCrCredentials: Schema.optionalKey(
                  Schema.Struct({
                    password: Schema.String,
                    registryBase: Schema.String.annotate({
                      description: 'e.g.: `quay.io`, `your.quay.host`',
                    }),
                    username: Schema.String,
                  }),
                ),
              }),
            ]).annotate({ description: 'credentials for given integration' }),
            type: Schema.Literals([
              'acr',
              'artifactory-cr',
              'azure-repos',
              'bitbucket-cloud',
              'bitbucket-server',
              'digitalocean-cr',
              'docker-hub',
              'ecr',
              'gcr',
              'github',
              'github-cr',
              'github-enterprise',
              'gitlab',
              'gitlab-cr',
              'google-artifact-cr',
              'harbor-cr',
              'nexus-cr',
              'quay-cr',
            ]).annotate({ description: 'integration type' }),
          }).annotate({
            jsonSchemaExamples: [{ credentials: { token: 'GITLAB_TOKEN' }, type: 'gitlab' }],
          }),
          Schema.Struct({
            broker: Schema.Struct({ enabled: Schema.optionalKey(Schema.Boolean) }).annotate({
              description: 'brokered integration settings',
            }),
            credentials: Schema.Union([
              Schema.Struct({
                AcrCredentials: Schema.optionalKey(
                  Schema.Struct({
                    password: Schema.String,
                    registryBase: Schema.String.annotate({
                      description: 'e.g.: `name.azurecr.io`',
                    }),
                    username: Schema.String,
                  }),
                ),
              }),
              Schema.Struct({
                ArtifactoryCrCredentials: Schema.optionalKey(
                  Schema.Struct({
                    password: Schema.String,
                    registryBase: Schema.String.annotate({ description: 'e.g.: `name.jfrog.io`' }),
                    username: Schema.String,
                  }),
                ),
              }),
              Schema.Struct({
                AzureReposCredentials: Schema.optionalKey(
                  Schema.Struct({ url: Schema.String, username: Schema.String }),
                ),
              }),
              Schema.Struct({
                BitbucketCloudCredentials: Schema.optionalKey(
                  Schema.Struct({ password: Schema.String, username: Schema.String }),
                ),
              }),
              Schema.Struct({
                BitbucketServerCredentials: Schema.optionalKey(
                  Schema.Struct({
                    password: Schema.String,
                    url: Schema.String,
                    username: Schema.String,
                  }),
                ),
              }),
              Schema.Struct({
                DigitalOceanCrCredentials: Schema.optionalKey(
                  Schema.Struct({
                    token: Schema.String.annotate({ description: 'Personal Access Token' }),
                  }),
                ),
              }),
              Schema.Struct({
                DockerHubCredentials: Schema.optionalKey(
                  Schema.Struct({
                    password: Schema.String.annotate({ description: 'Access Token' }),
                    username: Schema.String,
                  }),
                ),
              }),
              Schema.Struct({
                EcrCredentials: Schema.optionalKey(
                  Schema.Struct({
                    region: Schema.String.annotate({ description: 'e.g.: `eu-west-3`' }),
                    roleArn: Schema.String.annotate({
                      description: 'e.g.: `arn:aws:iam::<account-id>:role/<newRole>`',
                    }),
                  }),
                ),
              }),
              Schema.Struct({
                GcrCredentials: Schema.optionalKey(
                  Schema.Struct({
                    password: Schema.String.annotate({ description: 'JSON key file' }),
                    registryBase: Schema.String.annotate({
                      description: 'e.g.: `gcr.io`, `us.gcr.io`, `eu.gcr.io`, `asia.gcr.io`',
                    }),
                  }),
                ),
              }),
              Schema.Struct({
                GitHubCredentials: Schema.optionalKey(Schema.Struct({ token: Schema.String })),
              }),
              Schema.Struct({
                GitHubCrCredentials: Schema.optionalKey(
                  Schema.Struct({
                    password: Schema.String,
                    registryBase: Schema.String.annotate({ description: 'e.g.: `ghcr.io`' }),
                    username: Schema.String,
                  }),
                ),
              }),
              Schema.Struct({
                GitHubEnterpriseCredentials: Schema.optionalKey(
                  Schema.Struct({ token: Schema.String, url: Schema.String }),
                ),
              }),
              Schema.Struct({
                GitLabCredentials: Schema.optionalKey(
                  Schema.Struct({
                    token: Schema.String,
                    url: Schema.optionalKey(
                      Schema.String.annotate({ description: 'for self-hosted GitLab only' }),
                    ),
                  }),
                ),
              }),
              Schema.Struct({
                GitLabCrCredentials: Schema.optionalKey(
                  Schema.Struct({
                    password: Schema.String,
                    registryBase: Schema.String.annotate({
                      description: 'e.g.: `your.gitlab.host`',
                    }),
                    username: Schema.String,
                  }),
                ),
              }),
              Schema.Struct({
                GoogleArtifactCrCredentials: Schema.optionalKey(
                  Schema.Struct({
                    password: Schema.String.annotate({ description: 'JSON key file' }),
                    registryBase: Schema.String.annotate({
                      description: 'e.g.: `us-east1-docker.pkg.dev`, `europe-west1-docker.pkg.dev`',
                    }),
                  }),
                ),
              }),
              Schema.Struct({
                HarborCrCredentials: Schema.optionalKey(
                  Schema.Struct({
                    password: Schema.String,
                    registryBase: Schema.String.annotate({
                      description: 'e.g.: `your.harbor.host`',
                    }),
                    username: Schema.String,
                  }),
                ),
              }),
              Schema.Struct({
                NexusCrCredentials: Schema.optionalKey(
                  Schema.Struct({
                    password: Schema.String,
                    registryBase: Schema.String.annotate({
                      description: 'e.g.: `your.nexus.host`',
                    }),
                    username: Schema.String,
                  }),
                ),
              }),
              Schema.Struct({
                QuayCrCredentials: Schema.optionalKey(
                  Schema.Struct({
                    password: Schema.String,
                    registryBase: Schema.String.annotate({
                      description: 'e.g.: `quay.io`, `your.quay.host`',
                    }),
                    username: Schema.String,
                  }),
                ),
              }),
            ]).annotate({ description: 'credentials for given integration' }),
            type: Schema.Literals([
              'acr',
              'artifactory-cr',
              'azure-repos',
              'bitbucket-cloud',
              'bitbucket-server',
              'digitalocean-cr',
              'docker-hub',
              'ecr',
              'gcr',
              'github',
              'github-cr',
              'github-enterprise',
              'gitlab',
              'gitlab-cr',
              'google-artifact-cr',
              'harbor-cr',
              'nexus-cr',
              'quay-cr',
            ]).annotate({ description: 'integration type' }),
          }).annotate({
            jsonSchemaExamples: [
              {
                broker: { enabled: false },
                credentials: { token: 'GITHUB_TOKEN' },
                type: 'github',
              },
            ],
          }),
        ]),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/org/:orgId/integrations/:integrationId/authentication',
    describeRoute({
      description:
        'Removes any credentials set for this integration. If this is a brokered connection the operation will have no effect.',
      operationId: 'Delete credentials',
      responses: { '200': { description: 'OK', headers: {} } },
      summary: 'Delete credentials',
      tags: ['Integrations'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ orgId: Schema.String, integrationId: Schema.String }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/org/:orgId/integrations/:integrationId/authentication/provision-token',
    describeRoute({
      description:
        'Issue a new and unique provisional broker token for the brokered integration.\n\nUsed for zero down-time token rotation with the Snyk Broker. Once provisioned, the token can be used to initialize a new broker client before using the switch API to update the token in use by the integration.\n\nThe new provisional token will fail to be created if the integration, or any other integration in the same group, already has one provisioned.',
      operationId: 'Provision new broker token',
      responses: {
        '200': {
          content: {
            'application/json; charset=utf-8': {
              examples: {
                response: {
                  value: {
                    id: '9a3e5d90-b782-468a-a042-9a2073736f0b',
                    provisionalBrokerToken: '4a18d42f-0706-4ad0-b127-24078731fbed',
                  },
                },
              },
            },
          },
          description: 'OK',
          headers: {},
        },
      },
      summary: 'Provision new broker token',
      tags: ['Integrations'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ orgId: Schema.String, integrationId: Schema.String }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/org/:orgId/integrations/:integrationId/authentication/switch-token',
    describeRoute({
      description:
        'Switch the existing broker token with the provisioned token for this integration and any other in the same group.\nOnly perform this action when you have a Broker client running with the provisioned token.\nThis action will fail if there is no token provisioned for this integration or any integration in the same group.',
      operationId: 'Switch between broker tokens',
      responses: { '200': { description: 'OK', headers: {} } },
      summary: 'Switch between broker tokens',
      tags: ['Integrations'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ orgId: Schema.String, integrationId: Schema.String }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/org/:orgId/integrations/:integrationId/clone',
    describeRoute({
      description:
        'Clone an integration, including all of its settings and credentials from one organization to another organization in the same group.\nThis API supports both brokered and non-brokered integrations.\n\nUse this API for when you want to share a Broker token between several Snyk organizations (integrations).',
      operationId: 'Clone an integration (with settings and credentials)',
      responses: {
        '200': {
          content: {
            'application/json; charset=utf-8': {
              examples: {
                response: { value: { newIntegrationId: '9a3e5d90-b782-468a-a042-9a2073736f0b' } },
              },
            },
          },
          description: 'OK',
          headers: {},
        },
      },
      summary: 'Clone an integration (with settings and credentials)',
      tags: ['Integrations'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ orgId: Schema.String, integrationId: Schema.String }),
      ),
    ),
    validator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          destinationOrgPublicId: Schema.String.annotate({
            description:
              'The organization public ID. The `API_KEY` must have access to this organization.',
          }),
        }).annotate({
          jsonSchemaExamples: [{ destinationOrgPublicId: '9a3e5d90-b782-468a-a042-9a2073736f0b1' }],
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/org/:orgId/integrations/:integrationId/import',
    describeRoute({
      description: '',
      operationId: 'Import targets',
      responses: {
        '201': { description: 'Created', headers: { Location: { schema: { type: 'string' } } } },
      },
      summary: 'Import targets',
      tags: ['Import Projects'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ orgId: Schema.String, integrationId: Schema.String }),
      ),
    ),
    validator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Union([
          Schema.Struct({
            exclusionGlobs: Schema.optionalKey(
              Schema.String.annotate({
                description:
                  'a comma-separated list of up to 10 folder names to exclude from scanning (each folder name must not exceed 100 characters). If not specified, it will default to "fixtures, tests, \\_\\_tests\\_\\_, node_modules". If an empty string is provided - no folders will be excluded. This attribute is only respected with Open Source and Container scan targets.',
              }),
            ),
            files: Schema.optionalKey(
              Schema.Array(Schema.Unknown).annotate({ description: 'an array of file objects' }),
            ),
            target: Schema.optionalKey(
              Schema.Struct({
                branch: Schema.String.annotate({
                  description:
                    'default branch of the repo (Please contact support if you want to import a non default repo branch)',
                }),
                name: Schema.String.annotate({ description: 'name of the repo' }),
                owner: Schema.String.annotate({
                  description:
                    'for Github: account owner of the repository; for Azure Repos, this is `Project ID`; for Bitbucket Cloud, this is the `Workspace ID`',
                }),
              }),
            ),
          }).annotate({
            jsonSchemaExamples: [
              {
                files: [{ path: 'example/package.json' }],
                target: { branch: 'main', name: 'goof', owner: 'org-security' },
              },
            ],
          }),
          Schema.Struct({
            exclusionGlobs: Schema.optionalKey(
              Schema.String.annotate({
                description:
                  'a comma-separated list of up to 10 folder names to exclude from scanning. If not specified, it will default to "fixtures, tests, \\_\\_tests\\_\\_, node_modules". If an empty string is provided - no folders will be excluded. This attribute is only respected with Open Source and Container scan targets.',
              }),
            ),
            files: Schema.optionalKey(
              Schema.Array(Schema.Unknown).annotate({ description: 'an array of file objects' }),
            ),
            target: Schema.optionalKey(
              Schema.Struct({
                branch: Schema.String.annotate({ description: 'repo branch' }),
                id: Schema.Number.annotate({ description: 'id of the repo' }),
              }),
            ),
          }).annotate({
            jsonSchemaExamples: [
              { files: [{ path: 'example/package.json' }], target: { branch: 'develop', id: 11 } },
            ],
          }),
          Schema.Struct({
            exclusionGlobs: Schema.optionalKey(
              Schema.String.annotate({
                description:
                  'a comma-separated list of up to 10 folder names to exclude from scanning. If not specified, it will default to "fixtures, tests, \\_\\_tests\\_\\_, node_modules". If an empty string is provided - no folders will be excluded. This attribute is only respected with Open Source and Container scan targets.',
              }),
            ),
            files: Schema.optionalKey(
              Schema.Array(Schema.Unknown).annotate({ description: 'an array of file objects' }),
            ),
            target: Schema.optionalKey(
              Schema.Struct({
                branch: Schema.optionalKey(
                  Schema.String.annotate({ description: 'target branch name' }),
                ),
                name: Schema.optionalKey(
                  Schema.String.annotate({ description: 'custom name for the project' }),
                ),
                projectKey: Schema.String.annotate({ description: 'project key' }),
                repoSlug: Schema.String.annotate({ description: 'slug of the repo' }),
              }),
            ),
          }).annotate({
            jsonSchemaExamples: [
              {
                files: [{ path: 'example/package.json' }],
                target: { projectKey: 'SNYK_REPOS', repoSlug: 'test' },
              },
            ],
          }),
          Schema.Struct({
            files: Schema.optionalKey(
              Schema.Array(Schema.Unknown).annotate({ description: 'an array of file objects' }),
            ),
            target: Schema.optionalKey(
              Schema.Struct({
                appId: Schema.String.annotate({ description: 'ID of the app' }),
                slugId: Schema.String.annotate({ description: 'ID of the slug' }),
              }),
            ),
          }).annotate({
            jsonSchemaExamples: [{ files: [{ path: '' }], target: { appId: '', slugId: '' } }],
          }),
          Schema.Struct({
            files: Schema.optionalKey(
              Schema.Array(Schema.Unknown).annotate({ description: 'an array of file objects' }),
            ),
            target: Schema.optionalKey(
              Schema.Struct({
                functionId: Schema.String.annotate({ description: 'ID of the app' }),
              }),
            ),
          }).annotate({
            jsonSchemaExamples: [{ files: [{ path: '' }], target: { functionId: '' } }],
          }),
          Schema.Struct({
            files: Schema.optionalKey(
              Schema.Array(Schema.Unknown).annotate({ description: 'an array of file objects' }),
            ),
            target: Schema.optionalKey(
              Schema.Struct({ appId: Schema.String.annotate({ description: 'ID of the app' }) }),
            ),
          }).annotate({ jsonSchemaExamples: [{ files: [{ path: '' }], target: { appId: '' } }] }),
          Schema.Struct({
            target: Schema.optionalKey(
              Schema.Struct({
                name: Schema.String.annotate({
                  description: 'image name including tag prefixed by organization name',
                }),
              }),
            ),
          }).annotate({
            jsonSchemaExamples: [{ target: { name: 'organization/repository:tag' } }],
          }),
          Schema.Struct({
            target: Schema.optionalKey(
              Schema.Struct({
                name: Schema.String.annotate({ description: 'image name including tag' }),
              }),
            ),
          }).annotate({ jsonSchemaExamples: [{ target: { name: 'repository:tag' } }] }),
          Schema.Struct({
            target: Schema.optionalKey(
              Schema.Struct({
                name: Schema.String.annotate({
                  description: 'image name including tag prefixed by project id or project name',
                }),
              }),
            ),
          }).annotate({ jsonSchemaExamples: [{ target: { name: 'project/repository:tag' } }] }),
        ]),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/org/:orgId/integrations/:integrationId/import/:jobId',
    describeRoute({
      description: '',
      operationId: 'Get import job details',
      responses: {
        '200': {
          content: {
            'application/json; charset=utf-8': {
              examples: {
                response: {
                  value: {
                    created: '2018-07-23T15:21:10.611Z',
                    id: 'dce061f7-ce0f-4ccf-b49b-4335d1205bd9',
                    logs: [
                      {
                        created: '2018-07-23T15:21:10.643Z',
                        name: 'org1/repo1',
                        projects: [],
                        status: 'failed',
                      },
                      {
                        created: '2018-07-23T15:21:10.644Z',
                        name: 'org2/repo2',
                        projects: [
                          {
                            projectUrl:
                              'https://snyk.io/org/org-name/project/7eeaee25-5f9b-4d05-8818-4cca2c9d9adc',
                            success: true,
                            targetFile: 'package.json',
                          },
                        ],
                        status: 'complete',
                      },
                      {
                        created: '2018-07-23T15:21:10.643Z',
                        name: 'org3/repo3',
                        projects: [
                          {
                            projectUrl:
                              'https://snyk.io/org/org-name/project/0382897c-0617-4429-86df-51187dfd42f6',
                            success: true,
                            targetFile: 'package.json',
                          },
                        ],
                        status: 'pending',
                      },
                    ],
                    status: 'pending',
                  },
                },
              },
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    created: Schema.optionalKey(
                      Schema.String.annotate({
                        description:
                          'the time when an import job was created represented as a [UTC (ISO-8601)](https://tools.ietf.org/html/rfc3339) string',
                      }),
                    ),
                    id: Schema.optionalKey(
                      Schema.String.annotate({ description: "A uuid representing the job's id" }),
                    ),
                    logs: Schema.optionalKey(
                      Schema.Array(Schema.Unknown).annotate({
                        description: 'all organizations imported by the job',
                      }),
                    ),
                    status: Schema.optionalKey(
                      Schema.String.annotate({
                        description:
                          'a string representing the status of a job.\n\nOne of: pending, failed, aborted or complete.',
                      }),
                    ),
                  }),
                ),
              ),
            },
          },
          description: 'OK',
          headers: {},
        },
      },
      summary: 'Get import job details',
      tags: ['Import Projects'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ orgId: Schema.String, integrationId: Schema.String, jobId: Schema.String }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/org/:orgId/integrations/:integrationId/settings',
    describeRoute({
      description: '',
      operationId: 'Retrieve',
      responses: {
        '200': {
          content: {
            '*/*': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    autoDepUpgradeEnabled: Schema.optionalKey(
                      Schema.Boolean.annotate({
                        description: 'Defines if the functionality is enabled',
                      }),
                    ),
                    autoDepUpgradeIgnoredDependencies: Schema.optionalKey(
                      Schema.Array(Schema.Unknown).annotate({
                        description:
                          'A list of strings defining what dependencies should be ignored',
                      }),
                    ),
                    autoDepUpgradeLimit: Schema.optionalKey(
                      Schema.Number.annotate({
                        description:
                          'A limit on how many automatic dependency upgrade PRs can be opened simultaneously',
                      }),
                    ),
                    autoDepUpgradeMinAge: Schema.optionalKey(
                      Schema.Number.annotate({
                        description:
                          'The age (in days) that an automatic dependency check is valid for',
                      }),
                    ),
                    autoRemediationPrs: Schema.optionalKey(
                      Schema.Struct({
                        backlogPrsEnabled: Schema.optionalKey(
                          Schema.Boolean.annotate({
                            description:
                              'If true, allows automatic remediation of prioritized backlog issues',
                          }),
                        ),
                        freshPrsEnabled: Schema.optionalKey(
                          Schema.Boolean.annotate({
                            description:
                              'If true, allows automatic remediation of newly identified issues, or older issues where a fix has been identified',
                          }),
                        ),
                        usePatchRemediation: Schema.optionalKey(
                          Schema.Boolean.annotate({
                            description: 'If true, allows using patched remediation',
                          }),
                        ),
                      }).annotate({ description: 'Defines automatic remediation policies' }),
                    ),
                    dockerfileSCMEnabled: Schema.optionalKey(
                      Schema.Boolean.annotate({
                        description:
                          'If true, will automatically detect and scan Dockerfiles in your Git repositories, surface base image vulnerabilities and recommend possible fixes',
                      }),
                    ),
                    manualRemediationPrs: Schema.optionalKey(
                      Schema.Struct({
                        usePatchRemediation: Schema.optionalKey(
                          Schema.Boolean.annotate({
                            description: 'If true, allows using patched remediation',
                          }),
                        ),
                      }).annotate({ description: 'Defines manual remediation policies' }),
                    ),
                    pullRequestAssignment: Schema.optionalKey(
                      Schema.Struct({
                        assignees: Schema.optionalKey(
                          Schema.Array(Schema.Unknown).annotate({
                            description:
                              "an array of usernames that have contributed to the organization's project(s).",
                          }),
                        ),
                        enabled: Schema.optionalKey(
                          Schema.Boolean.annotate({
                            description:
                              "if the organization's project(s) will assign Snyk pull requests.",
                          }),
                        ),
                        type: Schema.optionalKey(
                          Schema.Literals(['auto', 'manual']).annotate({
                            description:
                              'a string representing the type of assignment your projects require.',
                          }),
                        ),
                      }).annotate({ description: 'assign Snyk pull requests' }),
                    ),
                    pullRequestFailOnAnyVulns: Schema.optionalKey(
                      Schema.Boolean.annotate({
                        description:
                          'If an opened PR should fail to be validated if any vulnerable dependencies have been detected',
                      }),
                    ),
                    pullRequestFailOnlyForHighSeverity: Schema.optionalKey(
                      Schema.Boolean.annotate({
                        description:
                          'If an opened PR only should fail its validation if any dependencies are marked as being of high severity',
                      }),
                    ),
                    pullRequestTestEnabled: Schema.optionalKey(
                      Schema.Boolean.annotate({ description: 'If opened PRs should be tested' }),
                    ),
                  }),
                ),
              ),
            },
          },
          description: 'OK',
          headers: {},
        },
      },
      summary: 'Retrieve',
      tags: ['Integrations'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ orgId: Schema.String, integrationId: Schema.String }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/org/:orgId/integrations/:integrationId/settings',
    describeRoute({
      description: '',
      operationId: 'Update',
      responses: {
        '200': {
          content: {
            'application/json; charset=utf-8': {
              examples: {
                response: {
                  value: {
                    autoDepUpgradeEnabled: false,
                    autoDepUpgradeIgnoredDependencies: [],
                    autoDepUpgradeLimit: 2,
                    autoDepUpgradeMinAge: 21,
                    autoRemediationPrs: {
                      backlogPrsEnabled: false,
                      freshPrsEnabled: true,
                      usePatchRemediation: false,
                    },
                    dockerfileSCMEnabled: true,
                    manualRemediationPrs: { useManualPatchRemediation: false },
                    pullRequestAssignment: {
                      assignees: ['username'],
                      enabled: true,
                      type: 'manual',
                    },
                    pullRequestFailOnAnyVulns: false,
                    pullRequestFailOnlyForHighSeverity: true,
                    pullRequestTestEnabled: true,
                  },
                },
              },
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    autoDepUpgradeEnabled: Schema.optionalKey(
                      Schema.Boolean.annotate({
                        description: 'Defines if the functionality is enabled',
                      }),
                    ),
                    autoDepUpgradeIgnoredDependencies: Schema.optionalKey(
                      Schema.Array(Schema.Unknown).annotate({
                        description:
                          'A list of strings defining what dependencies should be ignored',
                      }),
                    ),
                    autoDepUpgradeLimit: Schema.optionalKey(
                      Schema.Number.annotate({
                        description:
                          'A limit on how many automatic dependency upgrade PRs can be opened simultaneously',
                      }),
                    ),
                    autoDepUpgradeMinAge: Schema.optionalKey(
                      Schema.Number.annotate({
                        description:
                          'The age (in days) that an automatic dependency check is valid for',
                      }),
                    ),
                    autoRemediationPrs: Schema.optionalKey(
                      Schema.Struct({
                        backlogPrsEnabled: Schema.optionalKey(
                          Schema.Boolean.annotate({
                            description:
                              'If true, allows automatic remediation of prioritized backlog issues',
                          }),
                        ),
                        freshPrsEnabled: Schema.optionalKey(
                          Schema.Boolean.annotate({
                            description:
                              'If true, allows automatic remediation of newly identified issues, or older issues where a fix has been identified',
                          }),
                        ),
                        usePatchRemediation: Schema.optionalKey(
                          Schema.Boolean.annotate({
                            description: 'If true, allows using patched remediation',
                          }),
                        ),
                      }).annotate({ description: 'Defines automatic remediation policies' }),
                    ),
                    dockerfileSCMEnabled: Schema.optionalKey(
                      Schema.Boolean.annotate({
                        description:
                          'If true, will automatically detect and scan Dockerfiles in your Git repositories, surface base image vulnerabilities and recommend possible fixes',
                      }),
                    ),
                    manualRemediationPrs: Schema.optionalKey(
                      Schema.Struct({
                        usePatchRemediation: Schema.optionalKey(
                          Schema.Boolean.annotate({
                            description: 'If true, allows using patched remediation',
                          }),
                        ),
                      }).annotate({ description: 'Defines manual remediation policies' }),
                    ),
                    pullRequestAssignment: Schema.optionalKey(
                      Schema.Struct({
                        assignees: Schema.optionalKey(
                          Schema.Array(Schema.Unknown).annotate({
                            description:
                              "an array of usernames that have contributed to the organization's project(s).",
                          }),
                        ),
                        enabled: Schema.optionalKey(
                          Schema.Boolean.annotate({
                            description:
                              "if the organization's project(s) will assign Snyk pull requests.",
                          }),
                        ),
                        type: Schema.optionalKey(
                          Schema.Literals(['auto', 'manual']).annotate({
                            description:
                              'a string representing the type of assignment your projects require.',
                          }),
                        ),
                      }).annotate({ description: 'assign Snyk pull requests' }),
                    ),
                    pullRequestFailOnAnyVulns: Schema.optionalKey(
                      Schema.Boolean.annotate({
                        description:
                          'If an opened PR should fail to be validated if any vulnerable dependencies have been detected',
                      }),
                    ),
                    pullRequestFailOnlyForHighSeverity: Schema.optionalKey(
                      Schema.Boolean.annotate({
                        description:
                          'If an opened PR only should fail its validation if any dependencies are marked as being of high severity',
                      }),
                    ),
                    pullRequestTestEnabled: Schema.optionalKey(
                      Schema.Boolean.annotate({ description: 'If opened PRs should be tested' }),
                    ),
                  }),
                ),
              ),
            },
          },
          description: 'OK',
          headers: {},
        },
      },
      summary: 'Update',
      tags: ['Integrations'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ orgId: Schema.String, integrationId: Schema.String }),
      ),
    ),
    validator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          autoDepUpgradeEnabled: Schema.optionalKey(
            Schema.Boolean.annotate({ description: 'Defines if the functionality is enabled' }),
          ),
          autoDepUpgradeIgnoredDependencies: Schema.optionalKey(
            Schema.Array(Schema.Unknown).annotate({
              description: 'A list of strings defining what dependencies should be ignored',
            }),
          ),
          autoDepUpgradeLimit: Schema.optionalKey(
            Schema.Number.annotate({
              description:
                'A limit on how many automatic dependency upgrade PRs can be opened simultaneously',
            }),
          ),
          autoDepUpgradeMinAge: Schema.optionalKey(
            Schema.Number.annotate({
              description: 'The age (in days) that an automatic dependency check is valid for',
            }),
          ),
          autoRemediationPrs: Schema.optionalKey(
            Schema.Struct({
              backlogPrsEnabled: Schema.optionalKey(
                Schema.Boolean.annotate({
                  description:
                    'If true, allows automatic remediation of prioritized backlog issues',
                }),
              ),
              freshPrsEnabled: Schema.optionalKey(
                Schema.Boolean.annotate({
                  description:
                    'If true, allows automatic remediation of newly identified issues, or older issues where a fix has been identified',
                }),
              ),
              usePatchRemediation: Schema.optionalKey(
                Schema.Boolean.annotate({
                  description: 'If true, allows using patched remediation',
                }),
              ),
            }).annotate({ description: 'Defines automatic remediation policies' }),
          ),
          dockerfileSCMEnabled: Schema.optionalKey(
            Schema.Boolean.annotate({
              description:
                'If true, will automatically detect and scan Dockerfiles in your Git repositories, surface base image vulnerabilities and recommend possible fixes',
            }),
          ),
          manualRemediationPrs: Schema.optionalKey(
            Schema.Struct({
              usePatchRemediation: Schema.optionalKey(
                Schema.Boolean.annotate({
                  description: 'If true, allows using patched remediation',
                }),
              ),
            }).annotate({ description: 'Defines manual remediation policies' }),
          ),
          pullRequestAssignment: Schema.optionalKey(
            Schema.Struct({
              assignees: Schema.optionalKey(
                Schema.Array(Schema.Unknown).annotate({
                  description:
                    "an array of usernames that have contributed to the organization's project(s).",
                }),
              ),
              enabled: Schema.optionalKey(
                Schema.Boolean.annotate({
                  description: "if the organization's project(s) will assign Snyk pull requests.",
                }),
              ),
              type: Schema.optionalKey(
                Schema.Literals(['auto', 'manual']).annotate({
                  description:
                    'a string representing the type of assignment your projects require.',
                }),
              ),
            }).annotate({ description: 'assign Snyk pull requests' }),
          ),
          pullRequestFailOnAnyVulns: Schema.optionalKey(
            Schema.Boolean.annotate({
              description:
                'If an opened PR should fail to be validated if any vulnerable dependencies have been detected',
            }),
          ),
          pullRequestFailOnlyForHighSeverity: Schema.optionalKey(
            Schema.Boolean.annotate({
              description:
                'If an opened PR only should fail its validation if any dependencies are marked as being of high severity',
            }),
          ),
          pullRequestTestEnabled: Schema.optionalKey(
            Schema.Boolean.annotate({ description: 'If opened PRs should be tested' }),
          ),
        }).annotate({
          jsonSchemaExamples: [
            {
              autoDepUpgradeEnabled: false,
              autoDepUpgradeIgnoredDependencies: [],
              autoDepUpgradeLimit: 2,
              autoDepUpgradeMinAge: 21,
              autoRemediationPrs: {
                backlogPrsEnabled: false,
                freshPrsEnabled: true,
                usePatchRemediation: false,
              },
              dockerfileSCMEnabled: true,
              manualRemediationPrs: { useManualPatchRemediation: false },
              pullRequestAssignment: { assignees: ['username'], enabled: true, type: 'manual' },
              pullRequestFailOnAnyVulns: false,
              pullRequestFailOnlyForHighSeverity: true,
              pullRequestTestEnabled: true,
            },
          ],
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/org/:orgId/integrations/:type',
    describeRoute({
      description: '',
      operationId: 'Get existing integration by type',
      responses: {
        '200': {
          content: {
            'application/json; charset=utf-8': {
              examples: { response: { value: { id: '9a3e5d90-b782-468a-a042-9a2073736f0b' } } },
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    id: Schema.optionalKey(
                      Schema.String.annotate({
                        description: 'Alphanumeric UUID including - with a limit of 36 characters',
                      }),
                    ),
                  }),
                ),
              ),
            },
          },
          description: 'OK',
          headers: {},
        },
      },
      summary: 'Get existing integration by type',
      tags: ['Integrations'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ orgId: Schema.String, type: Schema.String })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/org/:orgId/invite',
    describeRoute({
      description: '',
      operationId: 'Invite users',
      responses: { '200': { description: 'OK', headers: {} } },
      summary: 'Invite users',
      tags: ['Organizations'],
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ orgId: Schema.String }))),
    validator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          email: Schema.optionalKey(
            Schema.String.annotate({ description: 'The email of the user.' }),
          ),
          isAdmin: Schema.optionalKey(
            Schema.Boolean.annotate({ description: '(optional) Set the role as admin.' }),
          ),
        }).annotate({ jsonSchemaExamples: [{ email: '' }] }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/org/:orgId/licenses',
    describeRoute({
      description: '',
      operationId: 'List all licenses',
      responses: {
        '200': {
          content: {
            'application/json; charset=utf-8': {
              examples: {
                response: {
                  value: {
                    results: [
                      {
                        dependencies: [
                          {
                            id: 'accepts@1.0.0',
                            name: 'accepts',
                            packageManager: 'npm',
                            version: '1.0.0',
                          },
                        ],
                        id: 'MIT',
                        instructions: '',
                        projects: [
                          { id: '6d5813be-7e6d-4ab8-80c2-1e3e2a454545', name: 'atokeneduser/goof' },
                        ],
                        severity: 'none',
                      },
                    ],
                    total: 1,
                  },
                },
              },
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    results: Schema.Array(
                      Schema.Struct({
                        dependencies: Schema.Array(
                          Schema.Struct({
                            id: Schema.String.annotate({
                              description: 'The identifier of the package',
                            }),
                            name: Schema.String.annotate({
                              description: 'The name of the package',
                            }),
                            packageManager: Schema.String.annotate({
                              description: 'The package manager of the dependency',
                            }),
                            version: Schema.String.annotate({
                              description: 'The version of the package',
                            }),
                          }),
                        ).annotate({
                          description:
                            'The dependencies of projects in the organization which have the license',
                        }),
                        id: Schema.String.annotate({
                          description: 'The identifier of the license',
                        }),
                        instructions: Schema.optionalKey(
                          Schema.String.annotate({
                            description: 'Custom instructions assigned to this license',
                          }),
                        ),
                        projects: Schema.Array(
                          Schema.Struct({
                            id: Schema.String.annotate({
                              description: 'The identifier of the project',
                            }),
                            name: Schema.String.annotate({
                              description: 'The name of the project',
                            }),
                          }),
                        ).annotate({ description: 'The projects which contain the license' }),
                        severity: Schema.optionalKey(
                          Schema.Literals(['none', 'high', 'medium', 'low']).annotate({
                            description: 'The severity assigned to this license',
                          }),
                        ),
                      }),
                    ).annotate({ description: 'A list of licenses' }),
                    total: Schema.optionalKey(
                      Schema.Number.annotate({ description: 'The number of results returned' }),
                    ),
                  }),
                ),
              ),
            },
          },
          description: 'OK',
          headers: {},
        },
      },
      summary: 'List all licenses',
      tags: ['Licenses'],
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ orgId: Schema.String }))),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          sortBy: Schema.Literals(['license', 'dependencies', 'projects', 'severity']).pipe(
            Schema.withDecodingDefaultType(Effect.succeed('license')),
          ),
          order: Schema.Literals(['asc', 'desc']).pipe(
            Schema.withDecodingDefaultType(Effect.succeed('asc')),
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
              dependencies: Schema.optionalKey(
                Schema.Unknown.annotate({
                  description: 'The list of dependency IDs to filter the results by',
                }),
              ),
              languages: Schema.optionalKey(
                Schema.Array(Schema.Unknown).annotate({
                  description: 'The type of languages to filter the results by',
                }),
              ),
              licenses: Schema.optionalKey(
                Schema.Unknown.annotate({
                  description: 'The list of license IDs to filter the results by',
                }),
              ),
              projects: Schema.optionalKey(
                Schema.Unknown.annotate({
                  description: 'The list of project IDs to filter the results by',
                }),
              ),
              severity: Schema.optionalKey(
                Schema.Array(Schema.Unknown).annotate({
                  description: 'The severities to filter the results by',
                }),
              ),
            }),
          ),
        }).annotate({
          jsonSchemaExamples: [
            {
              filters: {
                dependencies: [],
                languages: ['node', 'ruby', 'java'],
                licenses: [],
                projects: [],
                severity: ['none', 'high', 'medium', 'low'],
              },
            },
          ],
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/org/:orgId/members',
    describeRoute({
      description: '',
      operationId: 'List Members',
      responses: {
        '200': {
          content: {
            'application/json; charset=utf-8': {
              examples: {
                response: { value: [{ email: '', id: '', name: '', role: '', username: '' }] },
              },
              schema: resolver(Schema.toStandardSchemaV1(Schema.Array(Schema.Unknown))),
            },
          },
          description: 'OK',
          headers: {},
        },
      },
      summary: 'List Members',
      tags: ['Organizations'],
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ orgId: Schema.String }))),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          includeGroupAdmins: Schema.String.check(
            Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          )
            .pipe(
              Schema.decodeTo(
                Schema.Boolean,
                SchemaTransformation.transform({
                  decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                  encode: (output) => (output ? 'true' : 'false'),
                }),
              ),
            )
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(false))),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/org/:orgId/members/update/:userId',
    describeRoute({
      description: '',
      operationId: "Update a member's role in the organization",
      responses: { '200': { description: 'OK', headers: {} } },
      summary: "Update a member's role in the organization",
      tags: ['Organizations'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ orgId: Schema.String, userId: Schema.String })),
    ),
    validator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          rolePublicId: Schema.optionalKey(
            Schema.String.annotate({
              description: 'The new role public ID to update the user to.',
            }),
          ),
        }).annotate({ jsonSchemaExamples: [{ rolePublicId: '' }] }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/org/:orgId/members/:userId',
    describeRoute({
      description: '',
      operationId: 'Update a member in the organization',
      responses: { '200': { description: 'OK', headers: {} } },
      summary: 'Update a member in the organization',
      tags: ['Organizations'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ orgId: Schema.String, userId: Schema.String })),
    ),
    validator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          role: Schema.optionalKey(
            Schema.String.annotate({
              description: 'The new role of the user, "admin" or "collaborator".',
            }),
          ),
        }).annotate({ jsonSchemaExamples: [{ role: '' }] }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/org/:orgId/members/:userId',
    describeRoute({
      description: '',
      operationId: 'Remove a member from the organization',
      responses: { '200': { description: 'OK', headers: {} } },
      summary: 'Remove a member from the organization',
      tags: ['Organizations'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ orgId: Schema.String, userId: Schema.String })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/org/:orgId/notification-settings',
    describeRoute({
      description: '',
      responses: {
        '200': {
          content: {
            'application/json; charset=utf-8': {
              examples: {
                response: {
                  value: {
                    'new-issues-remediations': {
                      enabled: true,
                      inherited: false,
                      issueSeverity: 'high',
                      issueType: 'vuln',
                    },
                    'project-imported': { enabled: true, inherited: false },
                    'test-limit': { enabled: true, inherited: false },
                    'weekly-report': { enabled: true, inherited: false },
                  },
                },
              },
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    'new-issues-remediations': Schema.optionalKey(
                      Schema.Struct({
                        enabled: Schema.Boolean.annotate({
                          description: 'Whether notifications should be sent',
                        }),
                        inherited: Schema.optionalKey(
                          Schema.Boolean.annotate({
                            description:
                              'Whether the setting was found on the requested context directly or inherited from a parent',
                          }),
                        ),
                        issueSeverity: Schema.Literals(['all', 'high']).annotate({
                          description:
                            'The severity levels of issues to send notifications for (only applicable for `new-remediations-vulnerabilities` notificationType)',
                        }),
                        issueType: Schema.Literals(['all', 'vuln', 'license', 'none']).annotate({
                          description:
                            'Filter the types of issue to include in notifications (only applicable for `new-remediations-vulnerabilities` notificationType)',
                        }),
                      }),
                    ),
                    'project-imported': Schema.optionalKey(
                      Schema.Struct({
                        enabled: Schema.Boolean.annotate({
                          description: 'Whether notifications should be sent',
                        }),
                        inherited: Schema.optionalKey(
                          Schema.Boolean.annotate({
                            description:
                              'Whether the setting was found on the requested context directly or inherited from a parent',
                          }),
                        ),
                      }),
                    ),
                    'test-limit': Schema.optionalKey(
                      Schema.Struct({
                        enabled: Schema.Boolean.annotate({
                          description: 'Whether notifications should be sent',
                        }),
                        inherited: Schema.optionalKey(
                          Schema.Boolean.annotate({
                            description:
                              'Whether the setting was found on the requested context directly or inherited from a parent',
                          }),
                        ),
                      }),
                    ),
                    'weekly-report': Schema.optionalKey(
                      Schema.Struct({
                        enabled: Schema.Boolean.annotate({
                          description: 'Whether notifications should be sent',
                        }),
                        inherited: Schema.optionalKey(
                          Schema.Boolean.annotate({
                            description:
                              'Whether the setting was found on the requested context directly or inherited from a parent',
                          }),
                        ),
                      }),
                    ),
                  }),
                ),
              ),
            },
          },
          description: 'OK',
          headers: {},
        },
      },
      summary: 'Get organization notification settings',
      tags: ['Organizations'],
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ orgId: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/org/:orgId/notification-settings',
    describeRoute({
      description: '',
      operationId: 'Set notification settings',
      responses: {
        '200': {
          content: {
            'application/json; charset=utf-8': {
              examples: {
                response: {
                  value: {
                    'new-issues-remediations': {
                      enabled: true,
                      inherited: false,
                      issueSeverity: 'high',
                      issueType: 'vuln',
                    },
                    'project-imported': { enabled: true, inherited: false },
                    'test-limit': { enabled: true, inherited: false },
                    'weekly-report': { enabled: true, inherited: false },
                  },
                },
              },
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    'new-issues-remediations': Schema.optionalKey(
                      Schema.Struct({
                        enabled: Schema.Boolean.annotate({
                          description: 'Whether notifications should be sent',
                        }),
                        inherited: Schema.optionalKey(
                          Schema.Boolean.annotate({
                            description:
                              'Whether the setting was found on the requested context directly or inherited from a parent',
                          }),
                        ),
                        issueSeverity: Schema.Literals(['all', 'high']).annotate({
                          description:
                            'The severity levels of issues to send notifications for (only applicable for `new-remediations-vulnerabilities` notificationType)',
                        }),
                        issueType: Schema.Literals(['all', 'vuln', 'license', 'none']).annotate({
                          description:
                            'Filter the types of issue to include in notifications (only applicable for `new-remediations-vulnerabilities` notificationType)',
                        }),
                      }),
                    ),
                    'project-imported': Schema.optionalKey(
                      Schema.Struct({
                        enabled: Schema.Boolean.annotate({
                          description: 'Whether notifications should be sent',
                        }),
                        inherited: Schema.optionalKey(
                          Schema.Boolean.annotate({
                            description:
                              'Whether the setting was found on the requested context directly or inherited from a parent',
                          }),
                        ),
                      }),
                    ),
                    'test-limit': Schema.optionalKey(
                      Schema.Struct({
                        enabled: Schema.Boolean.annotate({
                          description: 'Whether notifications should be sent',
                        }),
                        inherited: Schema.optionalKey(
                          Schema.Boolean.annotate({
                            description:
                              'Whether the setting was found on the requested context directly or inherited from a parent',
                          }),
                        ),
                      }),
                    ),
                    'weekly-report': Schema.optionalKey(
                      Schema.Struct({
                        enabled: Schema.Boolean.annotate({
                          description: 'Whether notifications should be sent',
                        }),
                        inherited: Schema.optionalKey(
                          Schema.Boolean.annotate({
                            description:
                              'Whether the setting was found on the requested context directly or inherited from a parent',
                          }),
                        ),
                      }),
                    ),
                  }),
                ),
              ),
            },
          },
          description: 'OK',
          headers: {},
        },
      },
      summary: 'Set notification settings',
      tags: ['Organizations'],
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ orgId: Schema.String }))),
    validator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'new-issues-remediations': Schema.optionalKey(
            Schema.Struct({
              enabled: Schema.Boolean.annotate({
                description: 'Whether notifications should be sent',
              }),
              issueSeverity: Schema.Literals(['all', 'high']).annotate({
                description:
                  'The severity levels of issues to send notifications for (only applicable for `new-remediations-vulnerabilities` notificationType)',
              }),
              issueType: Schema.Literals(['all', 'vuln', 'license', 'none']).annotate({
                description:
                  'Filter the types of issue to include in notifications (only applicable for `new-remediations-vulnerabilities` notificationType)',
              }),
            }),
          ),
          'project-imported': Schema.optionalKey(
            Schema.Struct({
              enabled: Schema.Boolean.annotate({
                description: 'Whether notifications should be sent',
              }),
            }),
          ),
          'test-limit': Schema.optionalKey(
            Schema.Struct({
              enabled: Schema.Boolean.annotate({
                description: 'Whether notifications should be sent',
              }),
            }),
          ),
          'weekly-report': Schema.optionalKey(
            Schema.Struct({
              enabled: Schema.Boolean.annotate({
                description: 'Whether notifications should be sent',
              }),
            }),
          ),
        }).annotate({
          jsonSchemaExamples: [
            {
              'new-issues-remediations': {
                enabled: true,
                issueSeverity: 'high',
                issueType: 'vuln',
              },
              'project-imported': { enabled: true },
              'test-limit': { enabled: true },
              'weekly-report': { enabled: true },
            },
          ],
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/org/:orgId/project/:projectId',
    describeRoute({
      description: '',
      operationId: 'Retrieve a single project',
      responses: {
        '200': {
          content: {
            'application/json; charset=utf-8': {
              examples: {
                response: {
                  value: {
                    attributes: {
                      criticality: ['high'],
                      environment: ['backend'],
                      lifecycle: ['development'],
                    },
                    branch: null,
                    browseUrl:
                      'https://app.snyk.io/org/4a18d42f-0706-4ad0-b127-24078731fbed/project/af137b96-6966-46c1-826b-2e79ac49bbd9',
                    created: '2018-10-29T09:50:54.014Z',
                    hostname: null,
                    id: 'af137b96-6966-46c1-826b-2e79ac49bbd9',
                    imageBaseImage: 'alpine:3',
                    imageCluster: 'Production',
                    imageId:
                      'sha256:caf27325b298a6730837023a8a342699c8b7b388b8d878966b064a1320043019',
                    imagePlatform: 'linux/arm64',
                    imageTag: 'latest',
                    importingUser: {
                      email: 'example-user@snyk.io',
                      id: 'e713cf94-bb02-4ea0-89d9-613cce0caed2',
                      name: 'example-user@snyk.io',
                      username: 'exampleUser',
                    },
                    isMonitored: false,
                    issueCountsBySeverity: { critical: 3, high: 1, low: 13, medium: 8 },
                    lastTestedDate: '2019-02-05T08:54:07.704Z',
                    name: 'snyk/goof',
                    origin: 'github',
                    owner: null,
                    readOnly: false,
                    remediation: { patch: {}, pin: {}, upgrade: {} },
                    remoteRepoUrl: 'https://github.com/snyk/goof.git',
                    tags: [{ key: 'example-tag-key', value: 'example-tag-value' }],
                    targetReference: null,
                    testFrequency: 'daily',
                    totalDependencies: 42,
                    type: 'maven',
                  },
                },
              },
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    attributes: Schema.optionalKey(
                      Schema.Struct({
                        criticality: Schema.optionalKey(Schema.Array(Schema.Unknown)),
                        environment: Schema.optionalKey(Schema.Array(Schema.Unknown)),
                        lifecycle: Schema.optionalKey(Schema.Array(Schema.Unknown)),
                      }).annotate({ description: 'Applied project attributes' }),
                    ),
                    branch: Schema.optionalKey(
                      Schema.NullOr(Schema.String).annotate({
                        description: 'The monitored branch (if available)',
                      }),
                    ),
                    browseUrl: Schema.optionalKey(
                      Schema.String.annotate({ description: 'URL with project overview' }),
                    ),
                    created: Schema.optionalKey(
                      Schema.String.annotate({
                        description: 'The date that the project was created on',
                      }),
                    ),
                    hostname: Schema.optionalKey(
                      Schema.NullOr(Schema.String).annotate({
                        description: 'The hostname for a CLI project, null if not set',
                      }),
                    ),
                    id: Schema.optionalKey(
                      Schema.String.annotate({ description: 'The project identifier' }),
                    ),
                    imageBaseImage: Schema.optionalKey(
                      Schema.String.annotate({
                        description: 'For docker projects shows the base image',
                      }),
                    ),
                    imageCluster: Schema.optionalKey(
                      Schema.String.annotate({
                        description: 'For Kubernetes projects shows the origin cluster name',
                      }),
                    ),
                    imageId: Schema.optionalKey(
                      Schema.String.annotate({
                        description: 'For docker projects shows the ID of the image',
                      }),
                    ),
                    imagePlatform: Schema.optionalKey(
                      Schema.String.annotate({
                        description: 'For docker projects shows the platform of the image',
                      }),
                    ),
                    imageTag: Schema.optionalKey(
                      Schema.String.annotate({
                        description: 'For docker projects shows the tag of the image',
                      }),
                    ),
                    importingUser: Schema.optionalKey(
                      Schema.Struct({
                        email: Schema.optionalKey(
                          Schema.String.annotate({ description: 'The email of the user.' }),
                        ),
                        id: Schema.optionalKey(
                          Schema.String.annotate({ description: 'The ID of the user.' }),
                        ),
                        name: Schema.optionalKey(
                          Schema.String.annotate({ description: 'The name of the user.' }),
                        ),
                        username: Schema.optionalKey(
                          Schema.String.annotate({ description: 'The username of the user.' }),
                        ),
                      }).annotate({ description: 'The user who imported the project' }),
                    ),
                    isMonitored: Schema.optionalKey(
                      Schema.Boolean.annotate({
                        description:
                          'Describes if a project is currently monitored or it is de-activated',
                      }),
                    ),
                    issueCountsBySeverity: Schema.optionalKey(
                      Schema.Struct({
                        critical: Schema.optionalKey(
                          Schema.Number.annotate({
                            description: 'Number of critical severity vulnerabilities',
                          }),
                        ),
                        high: Schema.optionalKey(
                          Schema.Number.annotate({
                            description: 'Number of high severity vulnerabilities',
                          }),
                        ),
                        low: Schema.optionalKey(
                          Schema.Number.annotate({
                            description: 'Number of low severity vulnerabilities',
                          }),
                        ),
                        medium: Schema.optionalKey(
                          Schema.Number.annotate({
                            description: 'Number of medium severity vulnerabilities',
                          }),
                        ),
                      }).annotate({
                        description:
                          'Number of known vulnerabilities in the project, not including ignored issues',
                      }),
                    ),
                    lastTestedDate: Schema.optionalKey(
                      Schema.String.annotate({
                        description:
                          'The date on which the most recent test was conducted for this project',
                      }),
                    ),
                    name: Schema.optionalKey(Schema.String),
                    origin: Schema.optionalKey(
                      Schema.String.annotate({
                        description: 'The origin the project was added from',
                      }),
                    ),
                    owner: Schema.optionalKey(
                      Schema.NullOr(Schema.Struct({})).annotate({
                        description:
                          'The user who owns the project, null if not set\n\n{\n    "id": "e713cf94-bb02-4ea0-89d9-613cce0caed2",\n    "name": "example-user@snyk.io",\n    "username": "exampleUser",\n    "email": "example-user@snyk.io"\n}',
                      }),
                    ),
                    readOnly: Schema.optionalKey(
                      Schema.Boolean.annotate({ description: 'Whether the project is read-only' }),
                    ),
                    remediation: Schema.optionalKey(
                      Schema.Struct({
                        patch: Schema.optionalKey(
                          Schema.Struct({}).annotate({
                            description:
                              'Recommended patches to apply to the project\n\n(object)\n   paths (array) - List of paths to the vulnerable dependency that can be patched',
                          }),
                        ),
                        pin: Schema.optionalKey(
                          Schema.Struct({}).annotate({
                            description:
                              'Recommended pins to apply to the project (Python only)\n\n(object)\n    + upgradeTo (string, required) - `package@version` to upgrade to\n    + vulns (array[string], required) - List of vulnerability ids that will be fixed as part of this upgrade\n    + isTransitive (boolean) - Describes if the dependency to be pinned is a transitive dependency',
                          }),
                        ),
                        upgrade: Schema.optionalKey(
                          Schema.Struct({}).annotate({
                            description:
                              'Recommended upgrades to apply to the project\n\n(object)\n    + upgradeTo (string, required) - `package@version` to upgrade to\n    + upgrades (array[string], required) -  List of `package@version` that will be upgraded as part of this upgrade\n    + vulns (array[string], required) - List of vulnerability ids that will be fixed as part of this upgrade',
                          }),
                        ),
                      }).annotate({ description: 'Remediation data (if available)' }),
                    ),
                    remoteRepoUrl: Schema.optionalKey(
                      Schema.String.annotate({
                        description:
                          'The project remote repository url. Only set for projects imported via the Snyk CLI tool.',
                      }),
                    ),
                    tags: Schema.optionalKey(
                      Schema.Array(Schema.Unknown).annotate({
                        description: 'List of applied tags',
                      }),
                    ),
                    targetReference: Schema.optionalKey(
                      Schema.NullOr(Schema.String).annotate({
                        description:
                          'The identifier for which revision of the resource is scanned by Snyk. For example this may be a branch for SCM project, or a tag for a container image',
                      }),
                    ),
                    testFrequency: Schema.optionalKey(
                      Schema.String.annotate({
                        description:
                          "The frequency of automated Snyk re-test. Can be 'daily', 'weekly or 'never'",
                      }),
                    ),
                    totalDependencies: Schema.optionalKey(
                      Schema.Number.annotate({
                        description: 'Number of dependencies of the project',
                      }),
                    ),
                    type: Schema.optionalKey(
                      Schema.String.annotate({ description: 'The package manager of the project' }),
                    ),
                  }),
                ),
              ),
            },
          },
          description: 'OK',
          headers: {},
        },
      },
      summary: 'Retrieve a single project',
      tags: ['Projects'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ orgId: Schema.String, projectId: Schema.String })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/org/:orgId/project/:projectId',
    describeRoute({
      description: '',
      operationId: 'Update a project',
      responses: {
        '200': {
          content: {
            'application/json; charset=utf-8': {
              examples: {
                response: {
                  value: {
                    attributes: {
                      criticality: ['high'],
                      environment: ['backend'],
                      lifecycle: ['development'],
                    },
                    branch: null,
                    browseUrl:
                      'https://app.snyk.io/org/4a18d42f-0706-4ad0-b127-24078731fbed/project/af137b96-6966-46c1-826b-2e79ac49bbd9',
                    created: '2018-10-29T09:50:54.014Z',
                    hostname: null,
                    id: 'af137b96-6966-46c1-826b-2e79ac49bbd9',
                    imageBaseImage: 'alpine:3',
                    imageCluster: 'Production',
                    imageId:
                      'sha256:caf27325b298a6730837023a8a342699c8b7b388b8d878966b064a1320043019',
                    imagePlatform: 'linux/arm64',
                    imageTag: 'latest',
                    importingUser: {
                      email: 'example-user@snyk.io',
                      id: 'e713cf94-bb02-4ea0-89d9-613cce0caed2',
                      name: 'example-user@snyk.io',
                      username: 'exampleUser',
                    },
                    isMonitored: false,
                    issueCountsBySeverity: { critical: 3, high: 1, low: 13, medium: 8 },
                    lastTestedDate: '2019-02-05T08:54:07.704Z',
                    name: 'snyk/goof',
                    origin: 'github',
                    owner: null,
                    readOnly: false,
                    remediation: { patch: {}, pin: {}, upgrade: {} },
                    remoteRepoUrl: 'https://github.com/snyk/goof.git',
                    tags: [{ key: 'example-tag-key', value: 'example-tag-value' }],
                    targetReference: null,
                    testFrequency: 'daily',
                    totalDependencies: 42,
                    type: 'maven',
                  },
                },
              },
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    attributes: Schema.optionalKey(
                      Schema.Struct({
                        criticality: Schema.optionalKey(Schema.Array(Schema.Unknown)),
                        environment: Schema.optionalKey(Schema.Array(Schema.Unknown)),
                        lifecycle: Schema.optionalKey(Schema.Array(Schema.Unknown)),
                      }).annotate({ description: 'Applied project attributes' }),
                    ),
                    branch: Schema.optionalKey(
                      Schema.NullOr(Schema.String).annotate({
                        description: 'The monitored branch (if available)',
                      }),
                    ),
                    browseUrl: Schema.optionalKey(
                      Schema.String.annotate({ description: 'URL with project overview' }),
                    ),
                    created: Schema.optionalKey(
                      Schema.String.annotate({
                        description: 'The date that the project was created on',
                      }),
                    ),
                    hostname: Schema.optionalKey(
                      Schema.NullOr(Schema.String).annotate({
                        description: 'The hostname for a CLI project, null if not set',
                      }),
                    ),
                    id: Schema.optionalKey(
                      Schema.String.annotate({ description: 'The project identifier' }),
                    ),
                    imageBaseImage: Schema.optionalKey(
                      Schema.String.annotate({
                        description: 'For docker projects shows the base image',
                      }),
                    ),
                    imageCluster: Schema.optionalKey(
                      Schema.String.annotate({
                        description: 'For Kubernetes projects shows the origin cluster name',
                      }),
                    ),
                    imageId: Schema.optionalKey(
                      Schema.String.annotate({
                        description: 'For docker projects shows the ID of the image',
                      }),
                    ),
                    imagePlatform: Schema.optionalKey(
                      Schema.String.annotate({
                        description: 'For docker projects shows the platform of the image',
                      }),
                    ),
                    imageTag: Schema.optionalKey(
                      Schema.String.annotate({
                        description: 'For docker projects shows the tag of the image',
                      }),
                    ),
                    importingUser: Schema.optionalKey(
                      Schema.Struct({
                        email: Schema.optionalKey(
                          Schema.String.annotate({ description: 'The email of the user.' }),
                        ),
                        id: Schema.optionalKey(
                          Schema.String.annotate({ description: 'The ID of the user.' }),
                        ),
                        name: Schema.optionalKey(
                          Schema.String.annotate({ description: 'The name of the user.' }),
                        ),
                        username: Schema.optionalKey(
                          Schema.String.annotate({ description: 'The username of the user.' }),
                        ),
                      }).annotate({ description: 'The user who imported the project' }),
                    ),
                    isMonitored: Schema.optionalKey(
                      Schema.Boolean.annotate({
                        description:
                          'Describes if a project is currently monitored or it is de-activated',
                      }),
                    ),
                    issueCountsBySeverity: Schema.optionalKey(
                      Schema.Struct({
                        critical: Schema.optionalKey(
                          Schema.Number.annotate({
                            description: 'Number of critical severity vulnerabilities',
                          }),
                        ),
                        high: Schema.optionalKey(
                          Schema.Number.annotate({
                            description: 'Number of high severity vulnerabilities',
                          }),
                        ),
                        low: Schema.optionalKey(
                          Schema.Number.annotate({
                            description: 'Number of low severity vulnerabilities',
                          }),
                        ),
                        medium: Schema.optionalKey(
                          Schema.Number.annotate({
                            description: 'Number of medium severity vulnerabilities',
                          }),
                        ),
                      }).annotate({
                        description:
                          'Number of known vulnerabilities in the project, not including ignored issues',
                      }),
                    ),
                    lastTestedDate: Schema.optionalKey(
                      Schema.String.annotate({
                        description:
                          'The date on which the most recent test was conducted for this project',
                      }),
                    ),
                    name: Schema.optionalKey(Schema.String),
                    origin: Schema.optionalKey(
                      Schema.String.annotate({
                        description: 'The origin the project was added from',
                      }),
                    ),
                    owner: Schema.optionalKey(
                      Schema.NullOr(Schema.Struct({})).annotate({
                        description:
                          'The user who owns the project, null if not set\n\n{\n    "id": "e713cf94-bb02-4ea0-89d9-613cce0caed2",\n    "name": "example-user@snyk.io",\n    "username": "exampleUser",\n    "email": "example-user@snyk.io"\n}',
                      }),
                    ),
                    readOnly: Schema.optionalKey(
                      Schema.Boolean.annotate({ description: 'Whether the project is read-only' }),
                    ),
                    remediation: Schema.optionalKey(
                      Schema.Struct({
                        patch: Schema.optionalKey(
                          Schema.Struct({}).annotate({
                            description:
                              'Recommended patches to apply to the project\n\n(object)\n   paths (array) - List of paths to the vulnerable dependency that can be patched',
                          }),
                        ),
                        pin: Schema.optionalKey(
                          Schema.Struct({}).annotate({
                            description:
                              'Recommended pins to apply to the project (Python only)\n\n(object)\n    + upgradeTo (string, required) - `package@version` to upgrade to\n    + vulns (array[string], required) - List of vulnerability ids that will be fixed as part of this upgrade\n    + isTransitive (boolean) - Describes if the dependency to be pinned is a transitive dependency',
                          }),
                        ),
                        upgrade: Schema.optionalKey(
                          Schema.Struct({}).annotate({
                            description:
                              'Recommended upgrades to apply to the project\n\n(object)\n    + upgradeTo (string, required) - `package@version` to upgrade to\n    + upgrades (array[string], required) -  List of `package@version` that will be upgraded as part of this upgrade\n    + vulns (array[string], required) - List of vulnerability ids that will be fixed as part of this upgrade',
                          }),
                        ),
                      }).annotate({ description: 'Remediation data (if available)' }),
                    ),
                    remoteRepoUrl: Schema.optionalKey(
                      Schema.String.annotate({
                        description:
                          'The project remote repository url. Only set for projects imported via the Snyk CLI tool.',
                      }),
                    ),
                    tags: Schema.optionalKey(
                      Schema.Array(Schema.Unknown).annotate({
                        description: 'List of applied tags',
                      }),
                    ),
                    targetReference: Schema.optionalKey(
                      Schema.NullOr(Schema.String).annotate({
                        description:
                          'The identifier for which revision of the resource is scanned by Snyk. For example this may be a branch for SCM project, or a tag for a container image',
                      }),
                    ),
                    testFrequency: Schema.optionalKey(
                      Schema.String.annotate({
                        description:
                          "The frequency of automated Snyk re-test. Can be 'daily', 'weekly or 'never'",
                      }),
                    ),
                    totalDependencies: Schema.optionalKey(
                      Schema.Number.annotate({
                        description: 'Number of dependencies of the project',
                      }),
                    ),
                    type: Schema.optionalKey(
                      Schema.String.annotate({ description: 'The package manager of the project' }),
                    ),
                  }),
                ),
              ),
            },
          },
          description: 'OK',
          headers: {},
        },
      },
      summary: 'Update a project',
      tags: ['Projects'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ orgId: Schema.String, projectId: Schema.String })),
    ),
    validator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          branch: Schema.optionalKey(
            Schema.String.annotate({
              description: 'The branch that this project should be monitoring',
            }),
          ),
          owner: Schema.optionalKey(
            Schema.Struct({
              id: Schema.optionalKey(
                Schema.String.annotate({ description: 'A user to assign as the project owner.' }),
              ),
            }).annotate({
              description:
                'Set to `null` to remove all ownership. User must be a member of the same organization as the project.',
            }),
          ),
        }).annotate({
          jsonSchemaExamples: [
            { branch: 'main', owner: { id: '1acd4d09-5602-4d04-9640-045fe928aaea' } },
          ],
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/org/:orgId/project/:projectId',
    describeRoute({
      description: '',
      operationId: 'Delete a project',
      responses: { '200': { description: 'OK', headers: {} } },
      summary: 'Delete a project',
      tags: ['Projects'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ orgId: Schema.String, projectId: Schema.String })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/org/:orgId/project/:projectId/activate',
    describeRoute({
      description:
        'Activating a project will:\n\n- Add a repository webhook for supported integrations.\n\n- Enable pull request tests for new vulnerabilities.\n\n- Open Fix pull request for newly disclosed vulnerabilities.\n\n- Enable recurring tests, sending email alerts about newly disclosed vulnerabilities.',
      operationId: 'Activate',
      responses: { '200': { description: 'OK', headers: {} } },
      summary: 'Activate',
      tags: ['Projects'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ orgId: Schema.String, projectId: Schema.String })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/org/:orgId/project/:projectId/aggregated-issues',
    describeRoute({
      description: '',
      operationId: 'List all Aggregated issues',
      responses: {
        '200': {
          content: {
            'application/json; charset=utf-8': {
              examples: {
                response: {
                  value: {
                    issues: [
                      {
                        fixInfo: {
                          fixedIn: ['2.0.0'],
                          isFixable: false,
                          isPartiallyFixable: false,
                          isPatchable: false,
                          isPinnable: false,
                          isUpgradable: false,
                          nearestFixedInVersion: '2.0.0',
                        },
                        id: 'npm:ms:20170412',
                        ignoreReasons: [{ expires: '', reason: '', source: 'cli' }],
                        introducedThrough: [{ data: {}, kind: 'imageLayer' }],
                        isIgnored: false,
                        isPatched: false,
                        issueData: {
                          CVSSv3: 'CVSS:3.0/AV:N/AC:H/PR:N/UI:N/S:U/C:N/I:N/A:L',
                          credit: ['Snyk Security Research Team'],
                          cvssScore: 3.7,
                          description:
                            '`## Overview\\r\\n[`ms`](https://www.npmjs.com/package/ms) is a tiny millisecond conversion utility.\\r\\n\\r\\nAffected versions of this package are vulnerable to Regular Expression Denial of Service (ReDoS) due to an incomplete fix for previously reported vulnerability [npm:ms:20151024](https://snyk.io/vuln/npm:ms:20151024). The fix limited the length of accepted input string to 10,000 characters, and turned to be insufficient making it possible to block the event loop for 0.3 seconds (on a typical laptop) with a specially crafted string passed to `ms',
                          disclosureTime: '2017-04-11T21:00:00Z',
                          exploitMaturity: 'no-known-exploit',
                          id: 'npm:ms:20170412',
                          identifiers: { CVE: [], CWE: ['CWE-400'], OSVDB: [] },
                          isMaliciousPackage: true,
                          language: 'js',
                          nearestFixedInVersion: '2.0.0',
                          originalSeverity: 'high',
                          patches: [
                            {
                              comments: [],
                              id: 'patch:npm:ms:20170412:0',
                              modificationTime: '2019-12-03T11:40:45.863964Z',
                              urls: [
                                'https://snyk-patches.s3.amazonaws.com/npm/ms/20170412/ms_100.patch',
                              ],
                              version: '=1.0.0',
                            },
                          ],
                          path: '[DocId: 1].input.spec.template.spec.containers[snyk2].securityContext.privileged',
                          publicationTime: '2017-05-15T06:02:45Z',
                          semver: { unaffected: '', vulnerable: ['>=0.7.1 <2.0.0'] },
                          severity: 'low',
                          title: 'Regular Expression Denial of Service (ReDoS)',
                          url: 'https://snyk.io/vuln/npm:ms:20170412',
                          violatedPolicyPublicId: 'SNYK-CC-K8S-1',
                        },
                        issueType: 'vuln',
                        links: { paths: '' },
                        pkgName: 'ms',
                        pkgVersions: ['1.0.0'],
                        priority: {
                          factors: ['name: `isFixable`', 'description: `Has a fix available`'],
                          score: 399,
                        },
                      },
                    ],
                  },
                },
              },
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    issues: Schema.optionalKey(
                      Schema.Array(
                        Schema.Struct({
                          fixInfo: Schema.optionalKey(
                            Schema.Struct({
                              fixedIn: Schema.optionalKey(
                                Schema.Array(Schema.Unknown).annotate({
                                  description:
                                    'The set of versions in which this issue has been fixed. If the issue spanned multiple versions (i.e. `1.x` and `2.x`) then there will be multiple `fixedIn` entries',
                                }),
                              ),
                              isFixable: Schema.optionalKey(
                                Schema.Boolean.annotate({
                                  description:
                                    "Whether all of the issue's paths are fixable. Paths that are already patched are not considered fixable unless they have an alternative remediation (e.g. pinning or upgrading). An upgrade path where the only changes are in transitive dependencies is only considered fixable if the package manager supports it.",
                                }),
                              ),
                              isPartiallyFixable: Schema.optionalKey(
                                Schema.Boolean.annotate({
                                  description:
                                    "Whether any of the issue's paths can be fixed. Paths that are already patched are not considered fixable unless they have an alternative remediation (e.g. pinning or upgrading).  An upgrade path where the only changes are in transitive dependencies is only considered fixable if the package manager supports it.",
                                }),
                              ),
                              isPatchable: Schema.optionalKey(
                                Schema.Boolean.annotate({
                                  description: "Whether all the of issue's paths are patchable",
                                }),
                              ),
                              isPinnable: Schema.optionalKey(
                                Schema.Boolean.annotate({
                                  description:
                                    'Whether the issue can be fixed by pinning a transitive',
                                }),
                              ),
                              isUpgradable: Schema.optionalKey(
                                Schema.Boolean.annotate({
                                  description: "Whether all of the issue's paths are upgradable",
                                }),
                              ),
                              nearestFixedInVersion: Schema.optionalKey(
                                Schema.String.annotate({
                                  description:
                                    'Nearest version which includes a fix for the issue. This is populated for container projects only.',
                                }),
                              ),
                            }).annotate({
                              description:
                                'Information about fix/upgrade/pinnable options for the issue (Non-IaC projects only)',
                            }),
                          ),
                          id: Schema.String.annotate({
                            description: 'The identifier of the issue',
                          }),
                          ignoreReasons: Schema.optionalKey(
                            Schema.Array(Schema.Unknown).annotate({
                              description: 'The list of reasons why the issue was ignored',
                            }),
                          ),
                          introducedThrough: Schema.optionalKey(
                            Schema.Array(Schema.Unknown).annotate({
                              description:
                                'The list of what introduced the issue (it is available only for container project with Dockerfile)',
                            }),
                          ),
                          isIgnored: Schema.Boolean.annotate({
                            description: 'Whether the issue has been ignored',
                          }),
                          isPatched: Schema.Boolean.annotate({
                            description:
                              'Whether the issue has been patched (Non-IaC projects only)',
                          }),
                          issueData: Schema.StructWithRest(
                            Schema.Struct({
                              CVSSv3: Schema.String.annotate({
                                description:
                                  'The CVSS v3 string that signifies how the CVSS score was calculated (Non-IaC projects only)',
                              }),
                              credit: Schema.Array(Schema.Unknown).annotate({
                                description:
                                  'The list of people responsible for first uncovering or reporting the issue (Non-IaC projects only)',
                              }),
                              cvssScore: Schema.Number.annotate({
                                description:
                                  'The CVSS score that results from running the CVSSv3 string (Non-IaC projects only)',
                              }),
                              description: Schema.String,
                              disclosureTime: Schema.String.annotate({
                                description: 'The date that the vulnerability was first disclosed',
                              }),
                              exploitMaturity: Schema.String.annotate({
                                description: 'The exploit maturity of the issue',
                              }),
                              id: Schema.String.annotate({
                                description: 'The identifier of the issue',
                              }),
                              identifiers: Schema.Struct({
                                CVE: Schema.optionalKey(
                                  Schema.Array(Schema.Unknown).annotate({
                                    description: 'Common Vulnerability Enumeration identifiers',
                                  }),
                                ),
                                CWE: Schema.optionalKey(
                                  Schema.Array(Schema.Unknown).annotate({
                                    description: 'Common Weakness Enumeration identifiers',
                                  }),
                                ),
                                OSVDB: Schema.optionalKey(
                                  Schema.Array(Schema.Unknown).annotate({
                                    description:
                                      'Identifiers assigned by the Open Source Vulnerability Database (OSVDB)',
                                  }),
                                ),
                              }).annotate({
                                description:
                                  'External identifiers assigned to the issue (Non-IaC projects only)',
                              }),
                              isMaliciousPackage: Schema.Boolean.annotate({
                                description:
                                  'Whether the issue is intentional, indicating a malicious package',
                              }),
                              language: Schema.String.annotate({
                                description: 'The language of the issue (Non-IaC projects only)',
                              }),
                              nearestFixedInVersion: Schema.String.annotate({
                                description:
                                  'Nearest version which includes a fix for the issue. This is populated for container projects only. (Non-IaC projects only)',
                              }),
                              originalSeverity: Schema.String.annotate({
                                description:
                                  'The original severity status of the issue, as retrieved from Snyk Vulnerability database, before policies are applied',
                              }),
                              patches: Schema.Array(Schema.Unknown).annotate({
                                description:
                                  'A list of patches available for the given issue (Non-IaC projects only)',
                              }),
                              path: Schema.String.annotate({
                                description:
                                  'Path to the resource property violating the policy within the scanned project. (IaC projects only)',
                              }),
                              publicationTime: Schema.String.annotate({
                                description:
                                  'The date that the vulnerability was first published by Snyk (Non-IaC projects only)',
                              }),
                              semver: Schema.Struct({
                                unaffected: Schema.optionalKey(
                                  Schema.String.annotate({
                                    description: 'The ranges that are unaffected by the issue',
                                  }),
                                ),
                                vulnerable: Schema.optionalKey(
                                  Schema.Array(Schema.Unknown).annotate({
                                    description:
                                      'The ranges that are vulnerable to the issue. May be an array or a string.',
                                  }),
                                ),
                              }).annotate({
                                description:
                                  'The ranges that are vulnerable and unaffected by the issue (Non-IaC projects only)',
                              }),
                              severity: Schema.String.annotate({
                                description:
                                  'The severity status of the issue, after policies are applied',
                              }),
                              title: Schema.String.annotate({ description: 'The issue title' }),
                              url: Schema.String.annotate({
                                description: 'URL to a page containing information about the issue',
                              }),
                              violatedPolicyPublicId: Schema.String.annotate({
                                description:
                                  'The ID of the violated policy in the issue (IaC projects only)',
                              }),
                            }),
                            [Schema.Record(Schema.String, Schema.Unknown)],
                          )
                            .check(
                              Schema.makeFilter((input) =>
                                Object.keys(input).every((key) =>
                                  [
                                    'CVSSv3',
                                    'credit',
                                    'cvssScore',
                                    'description',
                                    'disclosureTime',
                                    'exploitMaturity',
                                    'id',
                                    'identifiers',
                                    'isMaliciousPackage',
                                    'language',
                                    'nearestFixedInVersion',
                                    'originalSeverity',
                                    'patches',
                                    'path',
                                    'publicationTime',
                                    'semver',
                                    'severity',
                                    'title',
                                    'url',
                                    'violatedPolicyPublicId',
                                  ].includes(key),
                                ),
                              ),
                            )
                            .annotate({ description: 'The details of the issue' }),
                          issueType: Schema.String.annotate({
                            description: "type of the issue ('vuln', 'license' or 'configuration')",
                          }),
                          links: Schema.optionalKey(
                            Schema.Struct({
                              paths: Schema.optionalKey(
                                Schema.String.annotate({
                                  description:
                                    'The URL for the dependency paths that introduce this issue',
                                }),
                              ),
                            }).annotate({
                              description: 'Onward links from this record (Non-IaC projects only)',
                            }),
                          ),
                          pkgName: Schema.String.annotate({
                            description: 'The package name (Non-IaC projects only)',
                          }),
                          pkgVersions: Schema.Array(Schema.String).annotate({
                            description:
                              'List of affected package versions (Non-IaC projects only)',
                          }),
                          priority: Schema.optionalKey(
                            Schema.Struct({
                              factors: Schema.optionalKey(
                                Schema.Array(Schema.Unknown).annotate({
                                  description:
                                    'The list of factors that contributed to the priority of the issue',
                                }),
                              ),
                              score: Schema.optionalKey(
                                Schema.Number.annotate({
                                  description: 'The priority score of the issue',
                                }),
                              ),
                            }).annotate({
                              description:
                                'Information about the priority of the issue (Non-IaC projects only)',
                            }),
                          ),
                        }),
                      ).annotate({ description: 'An array of identified issues' }),
                    ),
                  }),
                ),
              ),
            },
          },
          description: 'OK',
          headers: {},
        },
      },
      summary: 'List all Aggregated issues',
      tags: ['Projects'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ orgId: Schema.String, projectId: Schema.String })),
    ),
    validator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          filters: Schema.optionalKey(
            Schema.Struct({
              exploitMaturity: Schema.optionalKey(
                Schema.Array(Schema.Unknown).annotate({
                  description:
                    'The exploit maturity levels of issues to filter the results by (Non-IaC projects only)',
                }),
              ),
              ignored: Schema.optionalKey(
                Schema.Boolean.annotate({
                  description:
                    'If set to `true`, only include issues which are ignored, if set to `false`, only include issues which are not ignored',
                }),
              ),
              patched: Schema.optionalKey(
                Schema.Boolean.annotate({
                  description:
                    'If set to `true`, only include issues which are patched, if set to `false`, only include issues which are not patched (Non-IaC projects only)',
                }),
              ),
              priority: Schema.optionalKey(
                Schema.Struct({
                  score: Schema.optionalKey(
                    Schema.Struct({
                      max: Schema.optionalKey(Schema.Number),
                      min: Schema.optionalKey(Schema.Number),
                    }).annotate({
                      description: 'Include issues where the priority score is between min and max',
                    }),
                  ),
                }).annotate({
                  description: 'The priority to filter the issues by (Non-IaC projects only)',
                }),
              ),
              severities: Schema.optionalKey(
                Schema.Array(Schema.Unknown).annotate({
                  description: 'The severity levels of issues to filter the results by',
                }),
              ),
              types: Schema.optionalKey(
                Schema.Array(Schema.Unknown).annotate({
                  description:
                    'The type of issues to filter the results by (Non-IaC projects only)',
                }),
              ),
            }),
          ),
          includeDescription: Schema.optionalKey(
            Schema.Boolean.annotate({
              description:
                "If set to `true`, Include issue's description, if set to `false` (by default), it won't (Non-IaC projects only)",
            }),
          ),
          includeIntroducedThrough: Schema.optionalKey(
            Schema.Boolean.annotate({
              description:
                "If set to `true`, Include issue's introducedThrough, if set to `false` (by default), it won't. It's for container only projects (Non-IaC projects only)",
            }),
          ),
        }).annotate({
          jsonSchemaExamples: [{ includeDescription: false, includeIntroducedThrough: false }],
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/org/:orgId/project/:projectId/attributes',
    describeRoute({
      description:
        'Applies an attribute to the provided project.\nIt is possible to assign multiple values to each attribute, but you can only assign values to one of the predefined attribute categories, using the predefined options for this category.\nAssigning an attribute requires the caller to be either an Organization Administrator or a Group Administrator.\nAssigning an attribute will override any existing values that the specific attribute already has set.\nIn order to clear out an attribute value, an empty array can be set.',
      operationId: 'Applying attributes',
      responses: {
        '200': {
          content: {
            'application/json; charset=utf-8': {
              examples: {
                response: {
                  value: {
                    attributes: {
                      criticality: ['high'],
                      environment: ['backend'],
                      lifecycle: ['development'],
                    },
                  },
                },
              },
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    attributes: Schema.optionalKey(
                      Schema.Struct({
                        criticality: Schema.optionalKey(Schema.Array(Schema.Unknown)),
                        environment: Schema.optionalKey(Schema.Array(Schema.Unknown)),
                        lifecycle: Schema.optionalKey(Schema.Array(Schema.Unknown)),
                      }).annotate({ description: 'Attributes now applied to the project' }),
                    ),
                  }),
                ),
              ),
            },
          },
          description: 'OK',
          headers: {},
        },
      },
      summary: 'Applying attributes',
      tags: ['Projects'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ orgId: Schema.String, projectId: Schema.String })),
    ),
    validator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          criticality: Schema.optionalKey(Schema.Array(Schema.Unknown)),
          environment: Schema.optionalKey(Schema.Array(Schema.Unknown)),
          lifecycle: Schema.optionalKey(Schema.Array(Schema.Unknown)),
        }).annotate({
          jsonSchemaExamples: [
            { criticality: ['high'], environment: ['backend'], lifecycle: ['development'] },
          ],
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/org/:orgId/project/:projectId/deactivate',
    describeRoute({
      description:
        'Deactivating a project will:\n\n- Disable pull request tests for new vulnerabilities.\n\n- Disable Fix pull request from being opened for newly disclosed vulnerabilities.\n\n- Disable recurring tests - email alerts about newly disclosed vulnerabilities will be turned off.\n\n- If the repository has no other active projects, then remove any webhooks related to the project.',
      operationId: 'Deactivate',
      responses: { '200': { description: 'OK', headers: {} } },
      summary: 'Deactivate',
      tags: ['Projects'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ orgId: Schema.String, projectId: Schema.String })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/org/:orgId/project/:projectId/dep-graph',
    describeRoute({
      description: '',
      operationId: 'Get Project dependency graph',
      responses: {
        '200': {
          content: {
            'application/json; charset=utf-8': {
              examples: {
                response: {
                  value: {
                    depGraph: {
                      graph: {
                        nodes: [
                          {
                            deps: [{ nodeId: 'express@4.4.0' }, { nodeId: 'ws@1.0.0' }],
                            nodeId: 'root-node',
                            pkgId: 'demo-app-for-test@1.1.1',
                          },
                          { deps: [], nodeId: 'express@4.4.0', pkgId: 'express@4.4.0' },
                          { deps: [], nodeId: 'ws@1.0.0', pkgId: 'ws@1.0.0' },
                        ],
                        rootNodeId: 'root-node',
                      },
                      pkgManager: { name: 'npm' },
                      pkgs: [
                        {
                          id: 'demo-app-for-test@1.1.1',
                          info: { name: 'demo-app-for-test', version: '1.1.1' },
                        },
                        { id: 'express@4.4.0', info: { name: 'express', version: '4.4.0' } },
                        { id: 'ws@1.0.0', info: { name: 'ws', version: '1.0.0' } },
                      ],
                      schemaVersion: '1.1.0',
                    },
                  },
                },
              },
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    depGraph: Schema.Struct({
                      graph: Schema.Struct({
                        nodes: Schema.optionalKey(
                          Schema.Array(
                            Schema.Struct({
                              deps: Schema.Array(
                                Schema.Struct({
                                  nodeId: Schema.String.annotate({
                                    description: 'The id of the node',
                                  }),
                                }),
                              ).annotate({
                                description: 'A list of the direct dependencies of the package',
                              }),
                              nodeId: Schema.String.annotate({
                                description: 'The internal id of the node',
                              }),
                              pkgId: Schema.String.annotate({
                                description: 'The id of the package',
                              }),
                            }),
                          ).annotate({ description: 'A list of the first-level packages' }),
                        ),
                        rootNodeId: Schema.String.annotate({
                          description: 'The internal id of the root node',
                        }),
                      }).annotate({
                        description: 'A directional graph of the packages in the project',
                      }),
                      pkgManager: Schema.Struct({
                        name: Schema.String.annotate({
                          description: 'The name of the package manager',
                        }),
                        repositories: Schema.optionalKey(
                          Schema.Array(Schema.Struct({ alias: Schema.String })),
                        ),
                        version: Schema.optionalKey(
                          Schema.String.annotate({
                            description: 'The version of the package manager',
                          }),
                        ),
                      }).annotate({ description: 'The package manager of the project' }),
                      pkgs: Schema.Array(
                        Schema.Struct({
                          id: Schema.String.annotate({
                            description: 'The internal id of the package',
                          }),
                          info: Schema.Struct({
                            name: Schema.String.annotate({
                              description: 'The name of the package',
                            }),
                            version: Schema.optionalKey(
                              Schema.String.annotate({ description: 'The version of the package' }),
                            ),
                          }),
                        }),
                      ).annotate({ description: 'A list of dependencies in the project' }),
                      schemaVersion: Schema.String.annotate({
                        description: 'The scheme version of the depGraph object',
                      }),
                    }).annotate({ description: 'The dependency-graph object' }),
                  }),
                ),
              ),
            },
          },
          description:
            '* A reference implementation of the graph, as well as conversion functions to/from legacy tree format, can be found at: https://github.com/snyk/dep-graph.\n\n* The object might contain additional fields in the future, in a backward-compatible way (`schemaVersion` will change accordingly).',
          headers: {},
        },
      },
      summary: 'Get Project dependency graph',
      tags: ['Projects'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ orgId: Schema.String, projectId: Schema.String })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/org/:orgId/project/:projectId/history',
    describeRoute({
      description: '',
      operationId: 'List all project snapshots',
      responses: {
        '200': {
          content: {
            'application/json; charset=utf-8': {
              examples: {
                response: {
                  value: {
                    snapshots: [
                      {
                        baseImageName: 'fedora:32',
                        created: '2019-02-05T06:21:00.000Z',
                        id: '6d5813be-7e6d-4ab8-80c2-1e3e2a454545',
                        imageId:
                          'sha256:a368cbcfa6789bc347345f6d78902afe138b62ff5373d2aa5f37120277c90a67',
                        imagePlatform: 'linux/amd64',
                        imageTag: 'latest',
                        issueCounts: {
                          license: { critical: 0, high: 13, low: 8, medium: 15 },
                          vuln: { critical: 0, high: 13, low: 8, medium: 15 },
                        },
                        method: 'web-test',
                        totalDependencies: 438,
                      },
                      {
                        baseImageName: 'fedora:32',
                        created: '2019-02-04T06:19:00.000Z',
                        id: '6d5813be-7e6d-4ab8-80c2-1e3e2a454553',
                        imageId:
                          'sha256:a368cbcfa6789bc347345f6d78902afe138b62ff5373d2aa5f37120277c90a67',
                        imagePlatform: 'linux/amd64',
                        imageTag: 'latest',
                        issueCounts: {
                          license: { critical: 0, high: 13, low: 8, medium: 15 },
                          vuln: { critical: 0, high: 13, low: 8, medium: 15 },
                        },
                        method: 'web-test',
                        totalDependencies: 438,
                      },
                    ],
                    total: 2,
                  },
                },
              },
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    snapshots: Schema.optionalKey(
                      Schema.Array(
                        Schema.Struct({
                          created: Schema.String.annotate({
                            description: 'The date that the snapshot was taken',
                          }),
                          id: Schema.String.annotate({ description: 'The snapshot identifier' }),
                          imageBaseImage: Schema.optionalKey(Schema.String),
                          imageId: Schema.optionalKey(Schema.String),
                          imagePlatform: Schema.optionalKey(Schema.String),
                          imageTag: Schema.optionalKey(Schema.String),
                          issueCounts: Schema.Struct({
                            license: Schema.optionalKey(
                              Schema.Struct({
                                critical: Schema.Number.annotate({
                                  description: 'Number of critical severity vulnerabilities',
                                }),
                                high: Schema.Number.annotate({
                                  description: 'Number of high severity vulnerabilities',
                                }),
                                low: Schema.Number.annotate({
                                  description: 'Number of low severity vulnerabilities',
                                }),
                                medium: Schema.Number.annotate({
                                  description: 'Number of medium severity vulnerabilities',
                                }),
                              }),
                            ),
                            sast: Schema.optionalKey(
                              Schema.Struct({
                                critical: Schema.Number.annotate({
                                  description: 'Number of critical severity vulnerabilities',
                                }),
                                high: Schema.Number.annotate({
                                  description: 'Number of high severity vulnerabilities',
                                }),
                                low: Schema.Number.annotate({
                                  description: 'Number of low severity vulnerabilities',
                                }),
                                medium: Schema.Number.annotate({
                                  description: 'Number of medium severity vulnerabilities',
                                }),
                              }),
                            ),
                            vuln: Schema.optionalKey(
                              Schema.Struct({
                                critical: Schema.Number.annotate({
                                  description: 'Number of critical severity vulnerabilities',
                                }),
                                high: Schema.Number.annotate({
                                  description: 'Number of high severity vulnerabilities',
                                }),
                                low: Schema.Number.annotate({
                                  description: 'Number of low severity vulnerabilities',
                                }),
                                medium: Schema.Number.annotate({
                                  description: 'Number of medium severity vulnerabilities',
                                }),
                              }),
                            ),
                          }).annotate({
                            description:
                              'Number of known vulnerabilities in the project, not including ignored issues',
                          }),
                          method: Schema.optionalKey(
                            Schema.Literals([
                              'api',
                              'cli',
                              'recurring',
                              'web',
                              'web-test',
                              'wizard',
                            ]).annotate({
                              description: 'The method by which this snapshot was created.',
                            }),
                          ),
                          totalDependencies: Schema.Number.annotate({
                            description: 'Number of dependencies of the project',
                          }),
                        }),
                      ).annotate({
                        description:
                          "A list of the project's snapshots, ordered according to date (latest first).",
                      }),
                    ),
                    total: Schema.optionalKey(
                      Schema.Number.annotate({ description: 'The total number of results' }),
                    ),
                  }),
                ),
              ),
            },
          },
          description: 'OK',
          headers: { Link: { schema: { type: 'string' } } },
        },
      },
      summary: 'List all project snapshots',
      tags: ['Projects'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ orgId: Schema.String, projectId: Schema.String })),
    ),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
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
        }),
      ),
    ),
    validator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          filters: Schema.optionalKey(
            Schema.Struct({
              imageId: Schema.optionalKey(
                Schema.String.annotate({
                  description: 'For container projects, filter by the ID of the image',
                }),
              ),
            }),
          ),
        }).annotate({
          jsonSchemaExamples: [
            {
              filters: {
                imageId: 'sha256:a368cbcfa6789bc347345f6d78902afe138b62ff5373d2aa5f37120277c90a67',
              },
            },
          ],
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/org/:orgId/project/:projectId/history/:snapshotId/aggregated-issues',
    describeRoute({
      description: '',
      operationId: 'List all project snapshot aggregated issues',
      responses: {
        '200': {
          content: {
            'application/json; charset=utf-8': {
              examples: {
                response: {
                  value: {
                    issues: [
                      {
                        fixInfo: {
                          fixedIn: ['2.0.0'],
                          isFixable: false,
                          isPartiallyFixable: false,
                          isPatchable: false,
                          isPinnable: false,
                          isUpgradable: false,
                          nearestFixedInVersion: '2.0.0',
                        },
                        id: 'npm:ms:20170412',
                        ignoreReasons: [{ expires: '', reason: '', source: 'cli' }],
                        introducedThrough: [{ data: {}, kind: 'imageLayer' }],
                        isIgnored: false,
                        isPatched: false,
                        issueData: {
                          CVSSv3: 'CVSS:3.0/AV:N/AC:H/PR:N/UI:N/S:U/C:N/I:N/A:L',
                          credit: ['Snyk Security Research Team'],
                          cvssScore: 3.7,
                          description:
                            '`## Overview\\r\\n[`ms`](https://www.npmjs.com/package/ms) is a tiny millisecond conversion utility.\\r\\n\\r\\nAffected versions of this package are vulnerable to Regular Expression Denial of Service (ReDoS) due to an incomplete fix for previously reported vulnerability [npm:ms:20151024](https://snyk.io/vuln/npm:ms:20151024). The fix limited the length of accepted input string to 10,000 characters, and turned to be insufficient making it possible to block the event loop for 0.3 seconds (on a typical laptop) with a specially crafted string passed to `ms',
                          disclosureTime: '2017-04-11T21:00:00Z',
                          exploitMaturity: 'no-known-exploit',
                          id: 'npm:ms:20170412',
                          identifiers: { CVE: [], CWE: ['CWE-400'], OSVDB: [] },
                          isMaliciousPackage: true,
                          language: 'js',
                          nearestFixedInVersion: '2.0.0',
                          originalSeverity: 'high',
                          patches: [
                            {
                              comments: [],
                              id: 'patch:npm:ms:20170412:0',
                              modificationTime: '2019-12-03T11:40:45.863964Z',
                              urls: [
                                'https://snyk-patches.s3.amazonaws.com/npm/ms/20170412/ms_100.patch',
                              ],
                              version: '=1.0.0',
                            },
                          ],
                          path: '[DocId: 1].input.spec.template.spec.containers[snyk2].securityContext.privileged',
                          publicationTime: '2017-05-15T06:02:45Z',
                          semver: { unaffected: '', vulnerable: ['>=0.7.1 <2.0.0'] },
                          severity: 'low',
                          title: 'Regular Expression Denial of Service (ReDoS)',
                          url: 'https://snyk.io/vuln/npm:ms:20170412',
                          violatedPolicyPublicId: 'SNYK-CC-K8S-1',
                        },
                        issueType: 'vuln',
                        links: { paths: '' },
                        pkgName: 'ms',
                        pkgVersions: ['1.0.0'],
                        priority: {
                          factors: ['name: `isFixable`', 'description: `Has a fix available`'],
                          score: 399,
                        },
                      },
                    ],
                  },
                },
              },
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    issues: Schema.optionalKey(
                      Schema.Array(
                        Schema.Struct({
                          fixInfo: Schema.optionalKey(
                            Schema.Struct({
                              fixedIn: Schema.optionalKey(
                                Schema.Array(Schema.Unknown).annotate({
                                  description:
                                    'The set of versions in which this issue has been fixed. If the issue spanned multiple versions (i.e. `1.x` and `2.x`) then there will be multiple `fixedIn` entries',
                                }),
                              ),
                              isFixable: Schema.optionalKey(
                                Schema.Boolean.annotate({
                                  description:
                                    "Whether all of the issue's paths are fixable. Paths that are already patched are not considered fixable unless they have an alternative remediation (e.g. pinning or upgrading). An upgrade path where the only changes are in transitive dependencies is only considered fixable if the package manager supports it.",
                                }),
                              ),
                              isPartiallyFixable: Schema.optionalKey(
                                Schema.Boolean.annotate({
                                  description:
                                    "Whether any of the issue's paths can be fixed. Paths that are already patched are not considered fixable unless they have an alternative remediation (e.g. pinning or upgrading).  An upgrade path where the only changes are in transitive dependencies is only considered fixable if the package manager supports it.",
                                }),
                              ),
                              isPatchable: Schema.optionalKey(
                                Schema.Boolean.annotate({
                                  description: "Whether all the of issue's paths are patchable",
                                }),
                              ),
                              isPinnable: Schema.optionalKey(
                                Schema.Boolean.annotate({
                                  description:
                                    'Whether the issue can be fixed by pinning a transitive',
                                }),
                              ),
                              isUpgradable: Schema.optionalKey(
                                Schema.Boolean.annotate({
                                  description: "Whether all of the issue's paths are upgradable",
                                }),
                              ),
                              nearestFixedInVersion: Schema.optionalKey(
                                Schema.String.annotate({
                                  description:
                                    'Nearest version which includes a fix for the issue. This is populated for container projects only.',
                                }),
                              ),
                            }).annotate({
                              description:
                                'Information about fix/upgrade/pinnable options for the issue (Non-IaC projects only)',
                            }),
                          ),
                          id: Schema.String.annotate({
                            description: 'The identifier of the issue',
                          }),
                          ignoreReasons: Schema.optionalKey(
                            Schema.Array(Schema.Unknown).annotate({
                              description: 'The list of reasons why the issue was ignored',
                            }),
                          ),
                          introducedThrough: Schema.optionalKey(
                            Schema.Array(Schema.Unknown).annotate({
                              description:
                                'The list of what introduced the issue (it is available only for container project with Dockerfile)',
                            }),
                          ),
                          isIgnored: Schema.Boolean.annotate({
                            description: 'Whether the issue has been ignored',
                          }),
                          isPatched: Schema.Boolean.annotate({
                            description:
                              'Whether the issue has been patched (Non-IaC projects only)',
                          }),
                          issueData: Schema.StructWithRest(
                            Schema.Struct({
                              CVSSv3: Schema.String.annotate({
                                description:
                                  'The CVSS v3 string that signifies how the CVSS score was calculated (Non-IaC projects only)',
                              }),
                              credit: Schema.Array(Schema.Unknown).annotate({
                                description:
                                  'The list of people responsible for first uncovering or reporting the issue (Non-IaC projects only)',
                              }),
                              cvssScore: Schema.Number.annotate({
                                description:
                                  'The CVSS score that results from running the CVSSv3 string (Non-IaC projects only)',
                              }),
                              description: Schema.String,
                              disclosureTime: Schema.String.annotate({
                                description: 'The date that the vulnerability was first disclosed',
                              }),
                              exploitMaturity: Schema.String.annotate({
                                description: 'The exploit maturity of the issue',
                              }),
                              id: Schema.String.annotate({
                                description: 'The identifier of the issue',
                              }),
                              identifiers: Schema.Struct({
                                CVE: Schema.optionalKey(
                                  Schema.Array(Schema.Unknown).annotate({
                                    description: 'Common Vulnerability Enumeration identifiers',
                                  }),
                                ),
                                CWE: Schema.optionalKey(
                                  Schema.Array(Schema.Unknown).annotate({
                                    description: 'Common Weakness Enumeration identifiers',
                                  }),
                                ),
                                OSVDB: Schema.optionalKey(
                                  Schema.Array(Schema.Unknown).annotate({
                                    description:
                                      'Identifiers assigned by the Open Source Vulnerability Database (OSVDB)',
                                  }),
                                ),
                              }).annotate({
                                description:
                                  'External identifiers assigned to the issue (Non-IaC projects only)',
                              }),
                              isMaliciousPackage: Schema.Boolean.annotate({
                                description:
                                  'Whether the issue is intentional, indicating a malicious package',
                              }),
                              language: Schema.String.annotate({
                                description: 'The language of the issue (Non-IaC projects only)',
                              }),
                              nearestFixedInVersion: Schema.String.annotate({
                                description:
                                  'Nearest version which includes a fix for the issue. This is populated for container projects only. (Non-IaC projects only)',
                              }),
                              originalSeverity: Schema.String.annotate({
                                description:
                                  'The original severity status of the issue, as retrieved from Snyk Vulnerability database, before policies are applied',
                              }),
                              patches: Schema.Array(Schema.Unknown).annotate({
                                description:
                                  'A list of patches available for the given issue (Non-IaC projects only)',
                              }),
                              path: Schema.String.annotate({
                                description:
                                  'Path to the resource property violating the policy within the scanned project. (IaC projects only)',
                              }),
                              publicationTime: Schema.String.annotate({
                                description:
                                  'The date that the vulnerability was first published by Snyk (Non-IaC projects only)',
                              }),
                              semver: Schema.Struct({
                                unaffected: Schema.optionalKey(
                                  Schema.String.annotate({
                                    description: 'The ranges that are unaffected by the issue',
                                  }),
                                ),
                                vulnerable: Schema.optionalKey(
                                  Schema.Array(Schema.Unknown).annotate({
                                    description:
                                      'The ranges that are vulnerable to the issue. May be an array or a string.',
                                  }),
                                ),
                              }).annotate({
                                description:
                                  'The ranges that are vulnerable and unaffected by the issue (Non-IaC projects only)',
                              }),
                              severity: Schema.String.annotate({
                                description:
                                  'The severity status of the issue, after policies are applied',
                              }),
                              title: Schema.String.annotate({ description: 'The issue title' }),
                              url: Schema.String.annotate({
                                description: 'URL to a page containing information about the issue',
                              }),
                              violatedPolicyPublicId: Schema.String.annotate({
                                description:
                                  'The ID of the violated policy in the issue (IaC projects only)',
                              }),
                            }),
                            [Schema.Record(Schema.String, Schema.Unknown)],
                          )
                            .check(
                              Schema.makeFilter((input) =>
                                Object.keys(input).every((key) =>
                                  [
                                    'CVSSv3',
                                    'credit',
                                    'cvssScore',
                                    'description',
                                    'disclosureTime',
                                    'exploitMaturity',
                                    'id',
                                    'identifiers',
                                    'isMaliciousPackage',
                                    'language',
                                    'nearestFixedInVersion',
                                    'originalSeverity',
                                    'patches',
                                    'path',
                                    'publicationTime',
                                    'semver',
                                    'severity',
                                    'title',
                                    'url',
                                    'violatedPolicyPublicId',
                                  ].includes(key),
                                ),
                              ),
                            )
                            .annotate({ description: 'The details of the issue' }),
                          issueType: Schema.String.annotate({
                            description: "type of the issue ('vuln', 'license' or 'configuration')",
                          }),
                          links: Schema.optionalKey(
                            Schema.Struct({
                              paths: Schema.optionalKey(
                                Schema.String.annotate({
                                  description:
                                    'The URL for the dependency paths that introduce this issue',
                                }),
                              ),
                            }).annotate({
                              description: 'Onward links from this record (Non-IaC projects only)',
                            }),
                          ),
                          pkgName: Schema.String.annotate({
                            description: 'The package name (Non-IaC projects only)',
                          }),
                          pkgVersions: Schema.Array(Schema.String).annotate({
                            description:
                              'List of affected package versions (Non-IaC projects only)',
                          }),
                          priority: Schema.optionalKey(
                            Schema.Struct({
                              factors: Schema.optionalKey(
                                Schema.Array(Schema.Unknown).annotate({
                                  description:
                                    'The list of factors that contributed to the priority of the issue',
                                }),
                              ),
                              score: Schema.optionalKey(
                                Schema.Number.annotate({
                                  description: 'The priority score of the issue',
                                }),
                              ),
                            }).annotate({
                              description:
                                'Information about the priority of the issue (Non-IaC projects only)',
                            }),
                          ),
                        }),
                      ).annotate({ description: 'An array of identified issues' }),
                    ),
                  }),
                ),
              ),
            },
          },
          description: 'OK',
          headers: {},
        },
      },
      summary: 'List all project snapshot aggregated issues',
      tags: ['Projects'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          orgId: Schema.String,
          projectId: Schema.String,
          snapshotId: Schema.String,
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
                  description:
                    'The exploit maturity levels of issues to filter the results by (Non-IaC projects only)',
                }),
              ),
              ignored: Schema.optionalKey(
                Schema.Boolean.annotate({
                  description:
                    'If set to `true`, only include issues which are ignored, if set to `false`, only include issues which are not ignored',
                }),
              ),
              patched: Schema.optionalKey(
                Schema.Boolean.annotate({
                  description:
                    'If set to `true`, only include issues which are patched, if set to `false`, only include issues which are not patched (Non-IaC projects only)',
                }),
              ),
              priority: Schema.optionalKey(
                Schema.Struct({
                  score: Schema.optionalKey(
                    Schema.Struct({
                      max: Schema.optionalKey(Schema.Number),
                      min: Schema.optionalKey(Schema.Number),
                    }).annotate({
                      description: 'Include issues where the priority score is between min and max',
                    }),
                  ),
                }).annotate({
                  description: 'The priority to filter the issues by (Non-IaC projects only)',
                }),
              ),
              severities: Schema.optionalKey(
                Schema.Array(Schema.Unknown).annotate({
                  description: 'The severity levels of issues to filter the results by',
                }),
              ),
              types: Schema.optionalKey(
                Schema.Array(Schema.Unknown).annotate({
                  description:
                    'The type of issues to filter the results by (Non-IaC projects only)',
                }),
              ),
            }),
          ),
          includeDescription: Schema.optionalKey(
            Schema.Boolean.annotate({
              description:
                "If set to `true`, Include issue's description, if set to `false` (by default), it won't (Non-IaC projects only)",
            }),
          ),
          includeIntroducedThrough: Schema.optionalKey(
            Schema.Boolean.annotate({
              description:
                "If set to `true`, Include issue's introducedThrough, if set to `false` (by default), it won't. It's for container only projects (Non-IaC projects only)",
            }),
          ),
        }).annotate({
          jsonSchemaExamples: [{ includeDescription: false, includeIntroducedThrough: false }],
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/org/:orgId/project/:projectId/history/:snapshotId/issue/:issueId/paths',
    describeRoute({
      description: '',
      operationId: 'List all project snapshot issue paths',
      responses: {
        '200': {
          content: {
            '*/*': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    links: Schema.optionalKey(
                      Schema.Struct({
                        last: Schema.optionalKey(
                          Schema.String.annotate({
                            description: 'The URL of the last page of paths for the issue',
                          }),
                        ),
                        next: Schema.optionalKey(
                          Schema.String.annotate({
                            description:
                              'The URL of the next page of paths for the issue, if not on the last page',
                          }),
                        ),
                        prev: Schema.optionalKey(
                          Schema.String.annotate({
                            description:
                              'The URL of the previous page of paths for the issue, if not on the first page',
                          }),
                        ),
                      }).annotate({ description: 'Onward links from this record' }),
                    ),
                    paths: Schema.optionalKey(
                      Schema.Array(
                        Schema.Array(
                          Schema.Struct({
                            fixVersion: Schema.optionalKey(
                              Schema.String.annotate({
                                description:
                                  'The version to upgrade the package to in order to resolve the issue. This will only appear on the first element of the path, and only if the issue can be fixed by upgrading packages. Note that if the fix requires upgrading transitive dependencies, `fixVersion` will be the same as `version`.',
                              }),
                            ),
                            name: Schema.optionalKey(
                              Schema.String.annotate({ description: 'The package name' }),
                            ),
                            version: Schema.optionalKey(
                              Schema.String.annotate({ description: 'The package version' }),
                            ),
                          }),
                        ),
                      ).annotate({
                        description: 'A list of the dependency paths that introduce the issue',
                      }),
                    ),
                    snapshotId: Schema.optionalKey(
                      Schema.String.annotate({
                        description:
                          'The identifier of the snapshot for which the paths have been found',
                      }),
                    ),
                    total: Schema.optionalKey(
                      Schema.Number.annotate({ description: 'The total number of results' }),
                    ),
                  }),
                ),
              ),
            },
          },
          description: 'OK',
          headers: { Link: { schema: { type: 'string' } } },
        },
      },
      summary: 'List all project snapshot issue paths',
      tags: ['Projects'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          orgId: Schema.String,
          projectId: Schema.String,
          snapshotId: Schema.String,
          issueId: Schema.String,
        }),
      ),
    ),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          perPage: Schema.String.check(
            Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
          )
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(100))),
          page: Schema.String.check(
            Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
          )
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(1))),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/org/:orgId/project/:projectId/ignore/:issueId',
    describeRoute({
      description: '',
      operationId: 'Retrieve ignore',
      responses: {
        '200': {
          content: {
            'application/json; charset=utf-8': {
              examples: {
                response: {
                  value: [
                    {
                      '*': {
                        created: '2017-10-31T11:24:00.932Z',
                        disregardIfFixable: true,
                        ignoredBy: {
                          email: 'jbloggs@gmail.com',
                          id: 'a3952187-0d8e-45d8-9aa2-036642857b4f',
                          name: 'Joe Bloggs',
                        },
                        reason: 'No fix available',
                        reasonType: 'temporary-ignore',
                      },
                    },
                  ],
                },
              },
              schema: resolver(Schema.toStandardSchemaV1(IgnorePathSchema)),
            },
          },
          description: 'OK',
          headers: {},
        },
      },
      summary: 'Retrieve ignore',
      tags: ['Projects'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ orgId: Schema.String, projectId: Schema.String, issueId: Schema.String }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/org/:orgId/project/:projectId/ignore/:issueId',
    describeRoute({
      description: '',
      operationId: 'Replace ignores',
      responses: {
        '200': {
          content: {
            'application/json; charset=utf-8': {
              examples: {
                response: {
                  value: [
                    {
                      '*': {
                        created: '2017-10-31T11:24:00.932Z',
                        disregardIfFixable: true,
                        ignoredBy: {
                          email: 'jbloggs@gmail.com',
                          id: 'a3952187-0d8e-45d8-9aa2-036642857b4f',
                          name: 'Joe Bloggs',
                        },
                        reason: 'No fix available',
                        reasonType: 'temporary-ignore',
                      },
                    },
                  ],
                },
              },
              schema: resolver(Schema.toStandardSchemaV1(Schema.Array(Schema.Unknown))),
            },
          },
          description: 'OK',
          headers: {},
        },
      },
      summary: 'Replace ignores',
      tags: ['Projects'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ orgId: Schema.String, projectId: Schema.String, issueId: Schema.String }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/org/:orgId/project/:projectId/ignore/:issueId',
    describeRoute({
      description: '',
      operationId: 'Add ignore',
      responses: {
        '200': {
          content: {
            'application/json; charset=utf-8': {
              examples: {
                response: {
                  value: {
                    '*': {
                      created: '2017-10-31T11:24:00.932Z',
                      disregardIfFixable: true,
                      ignoredBy: {
                        email: 'jbloggs@gmail.com',
                        id: 'a3952187-0d8e-45d8-9aa2-036642857b4f',
                        name: 'Joe Bloggs',
                      },
                      reason: 'No fix available',
                      reasonType: 'temporary-ignore',
                    },
                  },
                },
              },
              schema: resolver(Schema.toStandardSchemaV1(IgnorePathSchema)),
            },
          },
          description: 'OK',
          headers: {},
        },
      },
      summary: 'Add ignore',
      tags: ['Projects'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ orgId: Schema.String, projectId: Schema.String, issueId: Schema.String }),
      ),
    ),
    validator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          disregardIfFixable: Schema.Boolean.annotate({
            description: 'Only ignore the issue if no upgrade or patch is available.',
          }),
          expires: Schema.optionalKey(
            Schema.String.annotate({
              description: 'The timestamp that the issue will no longer be ignored.',
            }),
          ),
          ignorePath: Schema.optionalKey(
            Schema.String.annotate({
              description: 'The path to ignore (default is `*` which represents all paths).',
            }),
          ),
          reason: Schema.optionalKey(
            Schema.String.annotate({ description: 'The reason that the issue was ignored.' }),
          ),
          reasonType: Schema.Literals(['not-vulnerable', 'wont-fix', 'temporary-ignore']).annotate({
            description: 'The classification of the ignore.',
          }),
        }).annotate({
          jsonSchemaExamples: [
            {
              disregardIfFixable: false,
              expires: '',
              ignorePath: '',
              reason: '',
              reasonType: 'not-vulnerable',
            },
          ],
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/org/:orgId/project/:projectId/ignore/:issueId',
    describeRoute({
      description: '',
      operationId: 'Delete ignores',
      responses: { '200': { description: 'OK', headers: {} } },
      summary: 'Delete ignores',
      tags: ['Projects'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ orgId: Schema.String, projectId: Schema.String, issueId: Schema.String }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/org/:orgId/project/:projectId/ignores',
    describeRoute({
      description:
        'Temporary ignores include an `expires` attribute, while permanent ignores do not.',
      operationId: 'List all ignores',
      responses: {
        '200': {
          content: {
            'application/json; charset=utf-8': {
              examples: {
                response: {
                  value: {
                    'npm:electron:20170426': [
                      {
                        '*': {
                          created: '2017-10-31T11:25:17.138Z',
                          disregardIfFixable: false,
                          ignoredBy: {
                            email: 'jbloggs@gmail.com',
                            id: 'a3952187-0d8e-45d8-9aa2-036642857b4f',
                            name: 'Joe Bloggs',
                          },
                          reason: 'Low impact',
                          reasonType: 'wont-fix',
                        },
                      },
                    ],
                    'npm:negotiator:20160616': [
                      {
                        '*': {
                          created: '2017-10-31T11:24:45.365Z',
                          disregardIfFixable: false,
                          ignoredBy: {
                            email: 'jbloggs@gmail.com',
                            id: 'a3952187-0d8e-45d8-9aa2-036642857b4f',
                            name: 'Joe Bloggs',
                          },
                          reason: 'Not vulnerable via this path',
                          reasonType: 'not-vulnerable',
                        },
                      },
                    ],
                    'npm:qs:20140806-1': [
                      {
                        '*': {
                          created: '2017-10-31T11:24:00.932Z',
                          disregardIfFixable: true,
                          expires: '2017-12-10T15:39:38.099Z',
                          ignoredBy: {
                            email: 'jbloggs@gmail.com',
                            id: 'a3952187-0d8e-45d8-9aa2-036642857b4f',
                            name: 'Joe Bloggs',
                          },
                          reason: 'No fix available',
                          reasonType: 'temporary-ignore',
                        },
                      },
                    ],
                  },
                },
              },
              schema: resolver(Schema.toStandardSchemaV1(IssueIdSchema)),
            },
          },
          description: 'OK',
          headers: {},
        },
      },
      summary: 'List all ignores',
      tags: ['Projects'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ orgId: Schema.String, projectId: Schema.String })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/org/:orgId/project/:projectId/issue/:issueId/jira-issue',
    describeRoute({
      description: '',
      operationId: 'Create jira issue',
      responses: {
        '200': {
          content: {
            '*/*': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    jiraIssue: Schema.optionalKey(
                      Schema.Struct({
                        id: Schema.optionalKey(
                          Schema.String.annotate({ description: 'The id of the issue in Jira.' }),
                        ),
                        key: Schema.optionalKey(
                          Schema.String.annotate({ description: 'The key of the issue in Jira.' }),
                        ),
                      }).annotate({ description: 'The details about the jira issue.' }),
                    ),
                  }),
                ),
              ),
            },
          },
          description: 'OK',
          headers: {},
        },
      },
      summary: 'Create jira issue',
      tags: ['Projects'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ issueId: Schema.String, orgId: Schema.String, projectId: Schema.String }),
      ),
    ),
    validator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          fields: Schema.optionalKey(
            Schema.Struct({
              issuetype: Schema.optionalKey(
                Schema.Struct({}).annotate({
                  description:
                    'See https://developer.atlassian.com/cloud/jira/platform/rest/v3/api-group-issues/#api-rest-api-3-issue-post for details of what to send as fields.',
                }),
              ),
              project: Schema.optionalKey(
                Schema.Struct({}).annotate({
                  description:
                    'See https://developer.atlassian.com/cloud/jira/platform/rest/v3/api-group-issues/#api-rest-api-3-issue-post for details of what to send as fields.',
                }),
              ),
              summary: Schema.optionalKey(
                Schema.String.annotate({
                  description:
                    'See https://developer.atlassian.com/cloud/jira/platform/rest/v3/api-group-issues/#api-rest-api-3-issue-post for details of what to send as fields.',
                }),
              ),
            }),
          ),
        }).annotate({
          jsonSchemaExamples: [{ fields: { issuetype: {}, project: {}, summary: '' } }],
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/org/:orgId/project/:projectId/issue/:issueId/paths',
    describeRoute({
      description: '',
      operationId: 'List all project issue paths',
      responses: {
        '200': {
          content: {
            '*/*': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    links: Schema.optionalKey(
                      Schema.Struct({
                        last: Schema.optionalKey(
                          Schema.String.annotate({
                            description: 'The URL of the last page of paths for the issue',
                          }),
                        ),
                        next: Schema.optionalKey(
                          Schema.String.annotate({
                            description:
                              'The URL of the next page of paths for the issue, if not on the last page',
                          }),
                        ),
                        prev: Schema.optionalKey(
                          Schema.String.annotate({
                            description:
                              'The URL of the previous page of paths for the issue, if not on the first page',
                          }),
                        ),
                      }).annotate({ description: 'Onward links from this record' }),
                    ),
                    paths: Schema.optionalKey(
                      Schema.Array(
                        Schema.Array(
                          Schema.Struct({
                            fixVersion: Schema.optionalKey(
                              Schema.String.annotate({
                                description:
                                  'The version to upgrade the package to in order to resolve the issue. This will only appear on the first element of the path, and only if the issue can be fixed by upgrading packages. Note that if the fix requires upgrading transitive dependencies, `fixVersion` will be the same as `version`.',
                              }),
                            ),
                            name: Schema.optionalKey(
                              Schema.String.annotate({ description: 'The package name' }),
                            ),
                            version: Schema.optionalKey(
                              Schema.String.annotate({ description: 'The package version' }),
                            ),
                          }),
                        ),
                      ).annotate({
                        description: 'A list of the dependency paths that introduce the issue',
                      }),
                    ),
                    snapshotId: Schema.optionalKey(
                      Schema.String.annotate({
                        description:
                          'The identifier of the snapshot for which the paths have been found',
                      }),
                    ),
                    total: Schema.optionalKey(
                      Schema.Number.annotate({ description: 'The total number of results' }),
                    ),
                  }),
                ),
              ),
            },
          },
          description: 'OK',
          headers: { Link: { schema: { type: 'string' } } },
        },
      },
      summary: 'List all project issue paths',
      tags: ['Projects'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ orgId: Schema.String, projectId: Schema.String, issueId: Schema.String }),
      ),
    ),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          snapshotId: Schema.String.pipe(Schema.withDecodingDefaultType(Effect.succeed('latest'))),
          perPage: Schema.String.check(
            Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
          )
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(100))),
          page: Schema.String.check(
            Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
          )
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(1))),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/org/:orgId/project/:projectId/jira-issues',
    describeRoute({
      description: '',
      operationId: 'List all jira issues',
      responses: {
        '200': {
          content: { '*/*': { schema: resolver(Schema.toStandardSchemaV1(IssueIdSchema)) } },
          description: 'OK',
          headers: {},
        },
      },
      summary: 'List all jira issues',
      tags: ['Projects'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ orgId: Schema.String, projectId: Schema.String })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/org/:orgId/project/:projectId/move',
    describeRoute({
      description:
        'Note: when moving a project to a new organization, the historical data used for reporting does not move with it.',
      operationId: 'Move project to a different organization',
      responses: {
        '200': {
          content: {
            'application/json; charset=utf-8': {
              examples: {
                response: {
                  value: {
                    destinationOrg: '4a18d42f-0706-4ad0-b127-24078731fbed',
                    movedProject: '463c1ee5-31bc-428c-b451-b79a3270db08',
                    originOrg: '4a18d42f-0706-4ad0-b127-24078731fbed',
                  },
                },
              },
            },
          },
          description: 'OK',
          headers: {},
        },
      },
      summary: 'Move project to a different organization',
      tags: ['Projects'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ orgId: Schema.String, projectId: Schema.String })),
    ),
    validator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          targetOrgId: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'The ID of the organization that the project should be moved to. The API_KEY must have group admin permissions. If the project is moved to a new group, a personal level API key is needed.',
            }),
          ),
        }).annotate({
          jsonSchemaExamples: [{ targetOrgId: '4a18d42f-0706-4ad0-b127-24078731fbed' }],
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/org/:orgId/project/:projectId/settings',
    describeRoute({
      description: '',
      operationId: 'List project settings',
      responses: {
        '200': {
          content: {
            'application/json; charset=utf-8': {
              examples: {
                response: {
                  value: {
                    autoDepUpgradeEnabled: false,
                    autoDepUpgradeIgnoredDependencies: ['tap', 'ava'],
                    autoDepUpgradeLimit: 2,
                    autoDepUpgradeMinAge: 21,
                    autoRemediationPrs: {
                      backlogPrsEnabled: false,
                      freshPrsEnabled: true,
                      usePatchRemediation: true,
                    },
                    pullRequestAssignment: {
                      assignees: ['username'],
                      enabled: true,
                      type: 'manual',
                    },
                    pullRequestFailOnAnyVulns: false,
                    pullRequestFailOnlyForHighSeverity: true,
                    pullRequestTestEnabled: true,
                  },
                },
              },
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    autoDepUpgradeEnabled: Schema.optionalKey(
                      Schema.Boolean.annotate({
                        description:
                          'If set to `true`, Snyk will raise dependency upgrade PRs automatically.',
                      }),
                    ),
                    autoDepUpgradeIgnoredDependencies: Schema.optionalKey(
                      Schema.Array(Schema.Unknown).annotate({
                        description:
                          'An array of comma-separated strings with names of dependencies you wish Snyk to ignore to upgrade.',
                      }),
                    ),
                    autoDepUpgradeLimit: Schema.optionalKey(
                      Schema.Number.annotate({
                        description: 'The limit on auto dependency upgrade PRs.',
                      }),
                    ),
                    autoDepUpgradeMinAge: Schema.optionalKey(
                      Schema.Number.annotate({
                        description:
                          'The age (in days) that an automatic dependency check is valid for',
                      }),
                    ),
                    autoRemediationPrs: Schema.optionalKey(
                      Schema.Struct({
                        backlogPrsEnabled: Schema.optionalKey(
                          Schema.Boolean.annotate({
                            description:
                              'If true, allows automatic remediation of newly identified issues, or older issues where a fix has been identified',
                          }),
                        ),
                        freshPrsEnabled: Schema.optionalKey(
                          Schema.Boolean.annotate({
                            description:
                              'If true, allows automatic remediation of prioritized backlog issues',
                          }),
                        ),
                        usePatchRemediation: Schema.optionalKey(
                          Schema.Boolean.annotate({
                            description: 'If true, allows using patched remediation',
                          }),
                        ),
                      }).annotate({ description: 'Defines automatic remediation policies' }),
                    ),
                    pullRequestAssignment: Schema.optionalKey(
                      Schema.Struct({
                        assignees: Schema.optionalKey(
                          Schema.Array(Schema.Unknown).annotate({
                            description:
                              "an array of usernames that have contributed to the organization's project(s).",
                          }),
                        ),
                        enabled: Schema.optionalKey(
                          Schema.Boolean.annotate({
                            description:
                              "if the organization's project(s) will assign Snyk pull requests.",
                          }),
                        ),
                        type: Schema.optionalKey(
                          Schema.Literals(['auto', 'manual']).annotate({
                            description:
                              'a string representing the type of assignment your projects require.',
                          }),
                        ),
                      }).annotate({ description: 'assign Snyk pull requests' }),
                    ),
                    pullRequestFailOnAnyVulns: Schema.optionalKey(
                      Schema.Boolean.annotate({
                        description:
                          'If set to `true`, fail Snyk Test if the repo has any vulnerabilities. Otherwise, fail only when the PR is adding a vulnerable dependency.',
                      }),
                    ),
                    pullRequestFailOnlyForHighSeverity: Schema.optionalKey(
                      Schema.Boolean.annotate({
                        description:
                          'If set to `true`, fail Snyk Test only for high and critical severity vulnerabilities',
                      }),
                    ),
                    pullRequestTestEnabled: Schema.optionalKey(
                      Schema.Boolean.annotate({
                        description:
                          'If set to `true`, Snyk Test checks PRs for vulnerabilities.:cq',
                      }),
                    ),
                  }),
                ),
              ),
            },
          },
          description:
            'The response will contain only attributes that can be updated (see `ATTRIBUTES` section in `Update project settings`) and that have been previously set.',
          headers: {},
        },
      },
      summary: 'List project settings',
      tags: ['Projects'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ orgId: Schema.String, projectId: Schema.String })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/org/:orgId/project/:projectId/settings',
    describeRoute({
      description: '',
      operationId: 'Update project settings',
      responses: {
        '200': {
          content: {
            'application/json; charset=utf-8': {
              examples: {
                response: {
                  value: {
                    autoDepUpgradeEnabled: false,
                    autoDepUpgradeIgnoredDependencies: ['tap', 'ava'],
                    autoDepUpgradeLimit: 2,
                    autoDepUpgradeMinAge: 21,
                    autoRemediationPrs: {
                      backlogPrsEnabled: false,
                      freshPrsEnabled: true,
                      usePatchRemediation: false,
                    },
                    pullRequestAssignment: {
                      assignees: ['username'],
                      enabled: true,
                      type: 'manual',
                    },
                    pullRequestFailOnAnyVulns: false,
                    pullRequestFailOnlyForHighSeverity: true,
                    pullRequestTestEnabled: true,
                  },
                },
              },
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    autoDepUpgradeEnabled: Schema.optionalKey(
                      Schema.Boolean.annotate({
                        description:
                          'If set to `true`, Snyk will raise dependency upgrade PRs automatically.',
                      }),
                    ),
                    autoDepUpgradeIgnoredDependencies: Schema.optionalKey(
                      Schema.Array(Schema.Unknown).annotate({
                        description:
                          'An array of comma-separated strings with names of dependencies you wish Snyk to ignore to upgrade.',
                      }),
                    ),
                    autoDepUpgradeLimit: Schema.optionalKey(
                      Schema.Number.annotate({
                        description: 'The limit on auto dependency upgrade PRs.',
                      }),
                    ),
                    autoDepUpgradeMinAge: Schema.optionalKey(
                      Schema.Number.annotate({
                        description:
                          'The age (in days) that an automatic dependency check is valid for',
                      }),
                    ),
                    autoRemediationPrs: Schema.optionalKey(
                      Schema.Struct({
                        backlogPrsEnabled: Schema.optionalKey(
                          Schema.Boolean.annotate({
                            description:
                              'If true, allows automatic remediation of newly identified issues, or older issues where a fix has been identified',
                          }),
                        ),
                        freshPrsEnabled: Schema.optionalKey(
                          Schema.Boolean.annotate({
                            description:
                              'If true, allows automatic remediation of prioritized backlog issues',
                          }),
                        ),
                        usePatchRemediation: Schema.optionalKey(
                          Schema.Boolean.annotate({
                            description: 'If true, allows using patched remediation',
                          }),
                        ),
                      }).annotate({ description: 'Defines automatic remediation policies' }),
                    ),
                    pullRequestAssignment: Schema.optionalKey(
                      Schema.Struct({
                        assignees: Schema.optionalKey(
                          Schema.Array(Schema.Unknown).annotate({
                            description:
                              "an array of usernames that have contributed to the organization's project(s).",
                          }),
                        ),
                        enabled: Schema.optionalKey(
                          Schema.Boolean.annotate({
                            description:
                              "if the organization's project(s) will assign Snyk pull requests.",
                          }),
                        ),
                        type: Schema.optionalKey(
                          Schema.Literals(['auto', 'manual']).annotate({
                            description:
                              'a string representing the type of assignment your projects require.',
                          }),
                        ),
                      }).annotate({ description: 'assign Snyk pull requests' }),
                    ),
                    pullRequestFailOnAnyVulns: Schema.optionalKey(
                      Schema.Boolean.annotate({
                        description:
                          'If set to `true`, fail Snyk Test if the repo has any vulnerabilities. Otherwise, fail only when the PR is adding a vulnerable dependency.',
                      }),
                    ),
                    pullRequestFailOnlyForHighSeverity: Schema.optionalKey(
                      Schema.Boolean.annotate({
                        description:
                          'If set to `true`, fail Snyk Test only for high and critical severity vulnerabilities',
                      }),
                    ),
                    pullRequestTestEnabled: Schema.optionalKey(
                      Schema.Boolean.annotate({
                        description:
                          'If set to `true`, Snyk Test checks PRs for vulnerabilities.:cq',
                      }),
                    ),
                  }),
                ),
              ),
            },
          },
          description:
            'The response will contain the attributes and values that have been sent in the request and successfully updated.',
          headers: {},
        },
      },
      summary: 'Update project settings',
      tags: ['Projects'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ orgId: Schema.String, projectId: Schema.String })),
    ),
    validator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          autoDepUpgradeEnabled: Schema.optionalKey(
            Schema.Boolean.annotate({
              description:
                'If set to `true`, Snyk will raise dependency upgrade PRs automatically.',
            }),
          ),
          autoDepUpgradeIgnoredDependencies: Schema.optionalKey(
            Schema.Array(Schema.Unknown).annotate({
              description:
                'An array of comma-separated strings with names of dependencies you wish Snyk to ignore to upgrade.',
            }),
          ),
          autoDepUpgradeLimit: Schema.optionalKey(
            Schema.Number.annotate({ description: 'The limit on auto dependency upgrade PRs.' }),
          ),
          autoDepUpgradeMinAge: Schema.optionalKey(
            Schema.Number.annotate({
              description: 'The age (in days) that an automatic dependency check is valid for',
            }),
          ),
          autoRemediationPrs: Schema.optionalKey(
            Schema.Struct({
              backlogPrsEnabled: Schema.optionalKey(
                Schema.Boolean.annotate({
                  description:
                    'If true, allows automatic remediation of newly identified issues, or older issues where a fix has been identified',
                }),
              ),
              freshPrsEnabled: Schema.optionalKey(
                Schema.Boolean.annotate({
                  description:
                    'If true, allows automatic remediation of prioritized backlog issues',
                }),
              ),
              usePatchRemediation: Schema.optionalKey(
                Schema.Boolean.annotate({
                  description: 'If true, allows using patched remediation',
                }),
              ),
            }).annotate({ description: 'Defines automatic remediation policies' }),
          ),
          pullRequestAssignment: Schema.optionalKey(
            Schema.Struct({
              assignees: Schema.optionalKey(
                Schema.Array(Schema.Unknown).annotate({
                  description:
                    "an array of usernames that have contributed to the organization's project(s).",
                }),
              ),
              enabled: Schema.optionalKey(
                Schema.Boolean.annotate({
                  description: "if the organization's project(s) will assign Snyk pull requests.",
                }),
              ),
              type: Schema.optionalKey(
                Schema.Literals(['auto', 'manual']).annotate({
                  description:
                    'a string representing the type of assignment your projects require.',
                }),
              ),
            }).annotate({ description: 'assign Snyk pull requests' }),
          ),
          pullRequestFailOnAnyVulns: Schema.optionalKey(
            Schema.Boolean.annotate({
              description:
                'If set to `true`, fail Snyk Test if the repo has any vulnerabilities. Otherwise, fail only when the PR is adding a vulnerable dependency.',
            }),
          ),
          pullRequestFailOnlyForHighSeverity: Schema.optionalKey(
            Schema.Boolean.annotate({
              description:
                'If set to `true`, fail Snyk Test only for high and critical severity vulnerabilities',
            }),
          ),
          pullRequestTestEnabled: Schema.optionalKey(
            Schema.Boolean.annotate({
              description: 'If set to `true`, Snyk Test checks PRs for vulnerabilities.:cq',
            }),
          ),
        }).annotate({
          jsonSchemaExamples: [
            {
              autoDepUpgradeEnabled: false,
              autoDepUpgradeIgnoredDependencies: ['tap', 'ava'],
              autoDepUpgradeLimit: 2,
              autoDepUpgradeMinAge: 21,
              autoRemediationPrs: {
                backlogPrsEnabled: false,
                freshPrsEnabled: true,
                usePatchRemediation: false,
              },
              pullRequestAssignment: { assignees: ['username'], enabled: true, type: 'manual' },
              pullRequestFailOnAnyVulns: false,
              pullRequestFailOnlyForHighSeverity: true,
              pullRequestTestEnabled: true,
            },
          ],
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/org/:orgId/project/:projectId/settings',
    describeRoute({
      description:
        'Deleting project settings will set the project to inherit default settings from its integration.',
      operationId: 'Delete project settings',
      responses: { '204': { description: 'No Content', headers: {} } },
      summary: 'Delete project settings',
      tags: ['Projects'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ orgId: Schema.String, projectId: Schema.String })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/org/:orgId/project/:projectId/tags',
    describeRoute({
      description: '​',
      operationId: 'Add a tag to a project',
      responses: {
        '200': {
          content: {
            'application/json; charset=utf-8': {
              examples: {
                response: {
                  value: { tags: [{ key: 'example-tag-key', value: 'example-tag-value' }] },
                },
              },
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    tags: Schema.optionalKey(
                      Schema.Array(Schema.Unknown).annotate({
                        description: 'Tags now applied to the project',
                      }),
                    ),
                  }),
                ),
              ),
            },
          },
          description: 'OK',
          headers: {},
        },
      },
      summary: 'Add a tag to a project',
      tags: ['Projects'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ orgId: Schema.String, projectId: Schema.String })),
    ),
    validator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          key: Schema.optionalKey(
            Schema.String.annotate({
              description: 'Alphanumeric including - and _ with a limit of 30 characters',
            }),
          ),
          value: Schema.optionalKey(
            Schema.String.annotate({
              description: 'Alphanumeric including - and _ with a limit of 50 characters',
            }),
          ),
        }).annotate({
          jsonSchemaExamples: [{ key: 'example-tag-key', value: 'example-tag-value' }],
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/org/:orgId/project/:projectId/tags/remove',
    describeRoute({
      description: '',
      operationId: 'Remove a tag from a project',
      responses: {
        '200': {
          content: {
            'application/json; charset=utf-8': {
              examples: {
                response: {
                  value: { tags: [{ key: 'example-tag-key', value: 'example-tag-value' }] },
                },
              },
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    tags: Schema.optionalKey(
                      Schema.Array(Schema.Unknown).annotate({
                        description: 'Tags now applied to the project',
                      }),
                    ),
                  }),
                ),
              ),
            },
          },
          description: 'OK',
          headers: {},
        },
      },
      summary: 'Remove a tag from a project',
      tags: ['Projects'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ orgId: Schema.String, projectId: Schema.String })),
    ),
    validator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          key: Schema.optionalKey(
            Schema.String.annotate({
              description: 'Alphanumeric including - and _ with a limit of 30 characters',
            }),
          ),
          value: Schema.optionalKey(
            Schema.String.annotate({
              description: 'Alphanumeric including - and _ with a limit of 50 characters',
            }),
          ),
        }).annotate({
          jsonSchemaExamples: [{ key: 'example-tag-key', value: 'example-tag-value' }],
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/org/:orgId/projects',
    describeRoute({
      description: '',
      operationId: 'List all projects',
      responses: {
        '200': {
          content: {
            'application/json; charset=utf-8': {
              examples: {
                response: {
                  value: {
                    org: { id: '689ce7f9-7943-4a71-b704-2ba575f01089', name: 'defaultOrg' },
                    projects: [
                      {
                        branch: 'master',
                        created: '2018-10-29T09:50:54.014Z',
                        id: '6d5813be-7e6d-4ab8-80c2-1e3e2a454545',
                        importingUser: {
                          email: 'example-user@snyk.io',
                          id: 'e713cf94-bb02-4ea0-89d9-613cce0caed2',
                          name: 'example-user@snyk.io',
                          username: 'exampleUser',
                        },
                        isMonitored: true,
                        issueCountsBySeverity: { critical: 3, high: 10, low: 8, medium: 15 },
                        lastTestedDate: '2019-02-05T06:21:00.000Z',
                        name: 'atokeneduser/goof',
                        origin: 'cli',
                        owner: {
                          email: 'example-user@snyk.io',
                          id: 'e713cf94-bb02-4ea0-89d9-613cce0caed2',
                          name: 'example-user@snyk.io',
                          username: 'exampleUser',
                        },
                        readOnly: false,
                        remoteRepoUrl: 'https://github.com/snyk/goof.git',
                        tags: [{ key: 'example-tag-key', value: 'example-tag-value' }],
                        targetReference: 'master',
                        testFrequency: 'daily',
                        totalDependencies: 438,
                        type: 'npm',
                      },
                      {
                        branch: 'master',
                        created: '2018-10-29T09:50:54.014Z',
                        id: 'af127b96-6966-46c1-826b-2e79ac49bbd9',
                        importingUser: {
                          email: 'example-user@snyk.io',
                          id: 'e713cf94-bb02-4ea0-89d9-613cce0caed2',
                          name: 'example-user@snyk.io',
                          username: 'exampleUser',
                        },
                        isMonitored: false,
                        issueCountsBySeverity: { critical: 10, high: 3, low: 8, medium: 21 },
                        lastTestedDate: '2019-02-05T07:01:00.000Z',
                        name: 'atokeneduser/clojure',
                        origin: 'github',
                        owner: {
                          email: 'example-user2@snyk.io',
                          id: '42ce0e0f-6288-4874-9266-ef799e7f31bb',
                          name: 'example-user2@snyk.io',
                          username: 'exampleUser2',
                        },
                        readOnly: false,
                        remoteRepoUrl: 'https://github.com/clojure/clojure.git',
                        tags: [{ key: 'example-tag-key', value: 'example-tag-value' }],
                        targetReference: 'master',
                        testFrequency: 'daily',
                        totalDependencies: 42,
                        type: 'maven',
                      },
                      {
                        branch: 'master',
                        created: '2019-02-04T08:54:07.704Z',
                        id: 'f6c8339d-57e1-4d64-90c1-81af0e811f7e',
                        imageId:
                          'sha256:caf27325b298a6730837023a8a342699c8b7b388b8d878966b064a1320043019',
                        imageTag: 'latest',
                        importingUser: null,
                        isMonitored: false,
                        issueCountsBySeverity: { critical: 0, high: 0, low: 0, medium: 0 },
                        lastTestedDate: '2019-02-05T08:54:07.704Z',
                        name: 'docker-image|alpine',
                        origin: 'cli',
                        owner: null,
                        readOnly: false,
                        tags: [{ key: 'example-tag-key', value: 'example-tag-value' }],
                        targetReference: 'master',
                        testFrequency: 'daily',
                        totalDependencies: 14,
                        type: 'apk',
                      },
                    ],
                  },
                },
              },
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    org: Schema.optionalKey(
                      Schema.Struct({
                        id: Schema.optionalKey(
                          Schema.String.annotate({ description: 'The identifier of the org' }),
                        ),
                        name: Schema.optionalKey(Schema.String),
                      }),
                    ),
                    projects: Schema.optionalKey(
                      Schema.Array(
                        Schema.Struct({
                          attributes: Schema.optionalKey(
                            Schema.Struct({
                              criticality: Schema.optionalKey(Schema.Array(Schema.Unknown)),
                              environment: Schema.optionalKey(Schema.Array(Schema.Unknown)),
                              lifecycle: Schema.optionalKey(Schema.Array(Schema.Unknown)),
                            }).annotate({ description: 'Applied project attributes' }),
                          ),
                          branch: Schema.optionalKey(
                            Schema.NullOr(Schema.String).annotate({
                              description: 'The monitored branch (if available)',
                            }),
                          ),
                          browseUrl: Schema.optionalKey(
                            Schema.String.annotate({ description: 'URL with project overview' }),
                          ),
                          created: Schema.optionalKey(
                            Schema.String.annotate({
                              description: 'The date that the project was created on',
                            }),
                          ),
                          id: Schema.optionalKey(
                            Schema.String.annotate({ description: 'The project identifier' }),
                          ),
                          imageBaseImage: Schema.optionalKey(
                            Schema.String.annotate({
                              description: 'For docker projects shows the base image',
                            }),
                          ),
                          imageCluster: Schema.optionalKey(
                            Schema.String.annotate({
                              description: 'For Kubernetes projects shows the origin cluster name',
                            }),
                          ),
                          imageId: Schema.optionalKey(
                            Schema.String.annotate({
                              description: 'For docker projects shows the ID of the image',
                            }),
                          ),
                          imagePlatform: Schema.optionalKey(
                            Schema.String.annotate({
                              description: 'For docker projects shows the platform of the image',
                            }),
                          ),
                          imageTag: Schema.optionalKey(
                            Schema.String.annotate({
                              description: 'For docker projects shows the tag of the image',
                            }),
                          ),
                          importingUser: Schema.optionalKey(
                            Schema.Struct({
                              email: Schema.optionalKey(
                                Schema.String.annotate({ description: 'The email of the user.' }),
                              ),
                              id: Schema.optionalKey(
                                Schema.String.annotate({ description: 'The ID of the user.' }),
                              ),
                              name: Schema.optionalKey(
                                Schema.String.annotate({ description: 'The name of the user.' }),
                              ),
                              username: Schema.optionalKey(
                                Schema.String.annotate({
                                  description: 'The username of the user.',
                                }),
                              ),
                            }).annotate({ description: 'The user who imported the project' }),
                          ),
                          isMonitored: Schema.optionalKey(
                            Schema.Boolean.annotate({
                              description:
                                'Describes if a project is currently monitored or it is de-activated',
                            }),
                          ),
                          issueCountsBySeverity: Schema.optionalKey(
                            Schema.Struct({
                              critical: Schema.optionalKey(
                                Schema.Number.annotate({
                                  description: 'Number of critical severity vulnerabilities',
                                }),
                              ),
                              high: Schema.optionalKey(
                                Schema.Number.annotate({
                                  description: 'Number of high severity vulnerabilities',
                                }),
                              ),
                              low: Schema.optionalKey(
                                Schema.Number.annotate({
                                  description: 'Number of low severity vulnerabilities',
                                }),
                              ),
                              medium: Schema.optionalKey(
                                Schema.Number.annotate({
                                  description: 'Number of medium severity vulnerabilities',
                                }),
                              ),
                            }).annotate({
                              description:
                                'Number of known vulnerabilities in the project, not including ignored issues',
                            }),
                          ),
                          lastTestedDate: Schema.optionalKey(
                            Schema.String.annotate({
                              description:
                                'The date on which the most recent test was conducted for this project',
                            }),
                          ),
                          name: Schema.optionalKey(Schema.String),
                          origin: Schema.optionalKey(
                            Schema.String.annotate({
                              description: 'The origin the project was added from',
                            }),
                          ),
                          owner: Schema.optionalKey(
                            Schema.NullOr(Schema.Struct({})).annotate({
                              description:
                                'The user who owns the project, null if not set\n\n{\n    "id": "e713cf94-bb02-4ea0-89d9-613cce0caed2",\n    "name": "example-user@snyk.io",\n    "username": "exampleUser",\n    "email": "example-user@snyk.io"\n}',
                            }),
                          ),
                          readOnly: Schema.optionalKey(
                            Schema.Boolean.annotate({
                              description: 'Whether the project is read-only',
                            }),
                          ),
                          remoteRepoUrl: Schema.optionalKey(
                            Schema.String.annotate({
                              description:
                                'The project remote repository url. Only set for projects imported via the Snyk CLI tool.',
                            }),
                          ),
                          tags: Schema.optionalKey(
                            Schema.Array(Schema.Unknown).annotate({
                              description: 'List of applied tags',
                            }),
                          ),
                          targetReference: Schema.optionalKey(
                            Schema.NullOr(Schema.String).annotate({
                              description:
                                'The identifier for which revision of the resource is scanned by Snyk. For example this may be a branch for SCM project, or a tag for a container image',
                            }),
                          ),
                          testFrequency: Schema.optionalKey(
                            Schema.String.annotate({
                              description:
                                "The frequency of automated Snyk re-test. Can be 'daily', 'weekly or 'never'",
                            }),
                          ),
                          totalDependencies: Schema.optionalKey(
                            Schema.Number.annotate({
                              description: 'Number of dependencies of the project',
                            }),
                          ),
                          type: Schema.optionalKey(
                            Schema.String.annotate({
                              description: 'The package manager of the project',
                            }),
                          ),
                        }),
                      ).annotate({ description: "A list of org's projects" }),
                    ),
                  }),
                ),
              ),
            },
          },
          description: 'OK',
          headers: {},
        },
      },
      summary: 'List all projects',
      tags: ['Projects'],
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ orgId: Schema.String }))),
    validator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          filters: Schema.optionalKey(
            Schema.Struct({
              attributes: Schema.optionalKey(
                Schema.Struct({
                  criticality: Schema.optionalKey(Schema.Array(Schema.Unknown)),
                  environment: Schema.optionalKey(Schema.Array(Schema.Unknown)),
                  lifecycle: Schema.optionalKey(Schema.Array(Schema.Unknown)),
                }).annotate({
                  description:
                    'When you filter by multiple values on a single attribute, you will return projects that have been assigned one or more of the values in the filter.\n\nWhen you filter by multiple attributes, you will return projects which have been assigned values of both attributes in the filter.',
                }),
              ),
              isMonitored: Schema.optionalKey(
                Schema.Boolean.annotate({
                  description:
                    'If set to `true`, only include projects which are monitored, if set to `false`, only include projects which are not monitored',
                }),
              ),
              name: Schema.optionalKey(
                Schema.String.annotate({
                  description:
                    'If supplied, only projects that have a name that **starts with** this value will be returned',
                }),
              ),
              origin: Schema.optionalKey(
                Schema.String.annotate({
                  description:
                    'If supplied, only projects that exactly match this origin will be returned',
                }),
              ),
              tags: Schema.optionalKey(
                Schema.Struct({
                  includes: Schema.optionalKey(
                    Schema.Array(Schema.Unknown).annotate({
                      description:
                        'A project must have all provided tags in order to be included in the response. A maximum of 3 tags can be supplied.',
                    }),
                  ),
                }),
              ),
              type: Schema.optionalKey(
                Schema.String.annotate({
                  description:
                    'If supplied, only projects that exactly match this type will be returned',
                }),
              ),
            }),
          ),
        }).annotate({
          jsonSchemaExamples: [
            {
              filters: {
                attributes: {
                  criticality: ['high'],
                  environment: ['backend'],
                  lifecycle: ['development'],
                },
                name: 'snyk/goof',
                origin: 'github',
                tags: { includes: [{ key: 'example-tag-key', value: 'example-tag-value' }] },
                type: 'maven',
              },
            },
          ],
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/org/:orgId/provision',
    describeRoute({
      description: '',
      operationId: 'List pending user provisions',
      responses: {
        '200': {
          content: {
            'application/json; charset=utf-8': {
              examples: {
                response: { value: [{ created: '', email: '', role: '', rolePublicId: '' }] },
              },
              schema: resolver(Schema.toStandardSchemaV1(Schema.Array(Schema.Unknown))),
            },
          },
          description: 'OK',
          headers: {},
        },
        '403': {
          description:
            'Provided `API_KEY` has no user provision permission or does not have permissions in role being provisioned.',
          headers: {},
        },
      },
      summary: 'List pending user provisions',
      tags: ['Organizations'],
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ orgId: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/org/:orgId/provision',
    describeRoute({
      description: '',
      operationId: 'Provision a user to the organization',
      responses: {
        '200': {
          content: {
            'application/json; charset=utf-8': {
              examples: {
                response: { value: { created: '', email: '', role: '', rolePublicId: '' } },
              },
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    created: Schema.optionalKey(
                      Schema.String.annotate({
                        description: 'Timestamp of when this provision record was created.',
                      }),
                    ),
                    email: Schema.optionalKey(
                      Schema.String.annotate({ description: 'The email of the user.' }),
                    ),
                    role: Schema.optionalKey(
                      Schema.String.annotate({
                        description: 'Name of the role granted for this user.',
                      }),
                    ),
                    rolePublicId: Schema.optionalKey(
                      Schema.String.annotate({
                        description: 'ID of the role to granted for this user.',
                      }),
                    ),
                  }),
                ),
              ),
            },
          },
          description: 'OK',
          headers: {},
        },
        '403': {
          description:
            'Provided `API_KEY` has no user provision permission or does not have permissions in role being provisioned.',
          headers: {},
        },
      },
      summary: 'Provision a user to the organization',
      tags: ['Organizations'],
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ orgId: Schema.String }))),
    validator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          email: Schema.String.annotate({ description: 'The email of the user.' }),
          role: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'Deprecated. Name of the role to grant this user. Must be one of `ADMIN`, `COLLABORATOR`, or `RESTRICTED_COLLABORATOR`. This field is invalid if `rolePublicId` is supplied with the request.',
            }),
          ),
          rolePublicId: Schema.optionalKey(
            Schema.String.annotate({ description: 'ID of the role to grant this user.' }),
          ),
        }).annotate({ jsonSchemaExamples: [{ email: '', role: '', rolePublicId: '' }] }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/org/:orgId/provision',
    describeRoute({
      description: '',
      operationId: 'Delete pending user provision',
      responses: {
        '200': {
          content: {
            'application/json; charset=utf-8': {
              examples: { response: { value: { ok: false } } },
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    ok: Schema.optionalKey(
                      Schema.Boolean.annotate({ description: 'Deletion succeeded.' }),
                    ),
                  }),
                ),
              ),
            },
          },
          description: 'OK',
          headers: {},
        },
        '403': {
          description:
            'Provided `API_KEY` has no user provision permission or does not have permissions in role being provisioned.',
          headers: {},
        },
      },
      summary: 'Delete pending user provision',
      tags: ['Organizations'],
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ orgId: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/org/:orgId/settings',
    describeRoute({
      description: '',
      operationId: 'View organization settings',
      responses: {
        '200': {
          content: {
            'application/json; charset=utf-8': {
              examples: { response: { value: { requestAccess: { enabled: true } } } },
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    requestAccess: Schema.optionalKey(
                      Schema.Struct({
                        enabled: Schema.Boolean.annotate({
                          description: 'Whether requesting access to the organization is enabled.',
                        }),
                      }).annotate({
                        description:
                          'Will only be returned if `API_KEY` has read access to request access settings.',
                      }),
                    ),
                  }),
                ),
              ),
            },
          },
          description: 'OK',
          headers: {},
        },
      },
      summary: 'View organization settings',
      tags: ['Organizations'],
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ orgId: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/org/:orgId/settings',
    describeRoute({
      description: 'Settings that are not provided will not be modified.',
      operationId: 'Update organization settings',
      responses: {
        '200': {
          content: {
            'application/json; charset=utf-8': {
              examples: { response: { value: { requestAccess: { enabled: true } } } },
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    requestAccess: Schema.optionalKey(
                      Schema.Struct({
                        enabled: Schema.Boolean.annotate({
                          description: 'Whether requesting access to the organization is enabled.',
                        }),
                      }).annotate({
                        description:
                          'Will only be returned if `API_KEY` has read access to request access settings.',
                      }),
                    ),
                  }),
                ),
              ),
            },
          },
          description: 'OK',
          headers: {},
        },
        '403': {
          description: 'If provided a setting that the `API_KEY` has no edit permission for.',
          headers: {},
        },
      },
      summary: 'Update organization settings',
      tags: ['Organizations'],
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ orgId: Schema.String }))),
    validator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          requestAccess: Schema.optionalKey(
            Schema.Struct({
              enabled: Schema.Boolean.annotate({
                description: 'Whether requesting access to the organization is enabled.',
              }),
            }).annotate({
              description:
                'Can only be updated if `API_KEY` has edit access to request access settings.',
            }),
          ),
        }).annotate({ jsonSchemaExamples: [{ requestAccess: { enabled: true } }] }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/org/:orgId/webhooks',
    describeRoute({
      description: '',
      operationId: 'List webhooks',
      responses: { '200': { description: 'OK', headers: {} } },
      summary: 'List webhooks',
      tags: ['Webhooks'],
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ orgId: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/org/:orgId/webhooks',
    describeRoute({
      description: '',
      operationId: 'Create a webhook',
      responses: { '200': { description: 'OK', headers: {} } },
      summary: 'Create a webhook',
      tags: ['Webhooks'],
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ orgId: Schema.String }))),
    validator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          secret: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'This is a password you create, that Snyk uses to sign our transports to you, so you be sure the notification is authentic. Your `secret` should: Be a random string with high entropy; Not be used for anything else; Only known to Snyk and your webhook transport consuming code;',
            }),
          ),
          url: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'Webhooks can only be configured for URLs using the `https` protocol. `http` is not allowed.',
            }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/org/:orgId/webhooks/:webhookId',
    describeRoute({
      description: '',
      operationId: 'Retrieve a webhook',
      responses: { '200': { description: 'OK', headers: {} } },
      summary: 'Retrieve a webhook',
      tags: ['Webhooks'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ orgId: Schema.String, webhookId: Schema.String })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/org/:orgId/webhooks/:webhookId',
    describeRoute({
      description: '',
      operationId: 'Delete a webhook',
      responses: { '200': { description: 'OK', headers: {} } },
      summary: 'Delete a webhook',
      tags: ['Webhooks'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ orgId: Schema.String, webhookId: Schema.String })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/org/:orgId/webhooks/:webhookId/ping',
    describeRoute({
      description: '',
      operationId: 'Ping a webhook',
      responses: { '200': { description: 'OK', headers: {} } },
      summary: 'Ping a webhook',
      tags: ['Webhooks'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ orgId: Schema.String, webhookId: Schema.String })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
