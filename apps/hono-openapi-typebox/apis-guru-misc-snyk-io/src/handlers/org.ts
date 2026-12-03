import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Type, Codec, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
import { Compile } from 'typebox/compile'
import { IgnorePathSchema, IssueIdSchema } from '../components'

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
                toStandardSchemaV1(
                  Type.Object({
                    errorRef: Type.Optional(
                      Type.String({ description: '[UUID] An error ref to contact Snyk with' }),
                    ),
                    message: Type.Optional(Type.String({ description: 'The error message' })),
                  }),
                ),
              ),
            },
            'application/json; charset=utf-8': {
              schema: resolver(
                toStandardSchemaV1(
                  Type.Object({
                    errorRef: Type.Optional(
                      Type.String({ description: '[UUID] An error ref to contact Snyk with' }),
                    ),
                    message: Type.Optional(Type.String({ description: 'The error message' })),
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
                toStandardSchemaV1(
                  Type.Object({
                    errorRef: Type.Optional(
                      Type.String({ description: '[UUID] An error ref to contact Snyk with' }),
                    ),
                    message: Type.Optional(Type.String({ description: 'The error message' })),
                  }),
                ),
              ),
            },
            'application/json; charset=utf-8': {
              schema: resolver(
                toStandardSchemaV1(
                  Type.Object({
                    errorRef: Type.Optional(
                      Type.String({ description: '[UUID] An error ref to contact Snyk with' }),
                    ),
                    message: Type.Optional(Type.String({ description: 'The error message' })),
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
                toStandardSchemaV1(
                  Type.Object({
                    errorRef: Type.Optional(
                      Type.String({ description: '[UUID] An error ref to contact Snyk with' }),
                    ),
                    message: Type.Optional(Type.String({ description: 'The error message' })),
                  }),
                ),
              ),
            },
            'application/json; charset=utf-8': {
              schema: resolver(
                toStandardSchemaV1(
                  Type.Object({
                    errorRef: Type.Optional(
                      Type.String({ description: '[UUID] An error ref to contact Snyk with' }),
                    ),
                    message: Type.Optional(Type.String({ description: 'The error message' })),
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
      toStandardSchemaV1(
        Type.Object(
          {
            groupId: Type.Optional(
              Type.String({
                description: 'The group ID. The `API_KEY` must have access to this group.',
              }),
            ),
            name: Type.String({ description: 'The name of the new organization' }),
            sourceOrgId: Type.Optional(
              Type.String({
                description:
                  'The id of an organization to copy settings from.\n\nIf provided, this organization must be associated with the same group.\n\nThe items that will be copied are: \nSource control integrations (GitHub, GitLab, BitBucket)\n\\+ Container registries integrations (ACR, Docker Hub, ECR, GCR)\n\\+ Container orchestrators integrations (Kubernetes)\n\\+ PaaS and Serverless Integrations (Heroku, AWS Lambda)\n\\+ Notification integrations (Slack, Jira)\n\\+ Policies\n\\+ Ignore settings\n\\+ Language settings\n\\+ Infrastructure as Code settings\n\\+ Snyk Code settings\n\nThe following will not be copied across:\nService accounts\n\\+ Members\n\\+ Projects\n\\+ Notification preferences',
              }),
            ),
          },
          {
            examples: [
              {
                groupId: '4a18d42f-0706-4ad0-b127-24078731fbed',
                name: 'new-org',
                sourceOrgId: '6b4a3261-b68f-43a0-9218-1f082e77f879',
              },
            ],
          },
        ),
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
    validator('param', toStandardSchemaV1(Type.Object({ orgId: Type.String() }))),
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
    validator('param', toStandardSchemaV1(Type.Object({ orgId: Type.String() }))),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          from: Type.Optional(Type.String()),
          to: Type.Optional(Type.String()),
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
          sortOrder: Type.Optional(Type.String()),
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
                email: Type.Optional(
                  Type.String({
                    description:
                      "User email address. Will fetch only audit logs originated from this user's actions. Ignored if the userId filter is set.",
                  }),
                ),
                event: Type.Optional(
                  Type.Union(
                    [
                      Type.Literal('api.access'),
                      Type.Literal('org.billing.info.edit'),
                      Type.Literal('org.billing.subscription.edit'),
                      Type.Literal('org.cloud_config.settings.edit'),
                      Type.Literal('org.create'),
                      Type.Literal('org.delete'),
                      Type.Literal('org.edit'),
                      Type.Literal('org.ignore_policy.edit'),
                      Type.Literal('org.integration.create'),
                      Type.Literal('org.integration.delete'),
                      Type.Literal('org.integration.edit'),
                      Type.Literal('org.integration.settings.edit'),
                      Type.Literal('org.language_settings.edit'),
                      Type.Literal('org.license_rule.create'),
                      Type.Literal('org.license_rule.delete'),
                      Type.Literal('org.license_rule.edit'),
                      Type.Literal('org.notification_settings.edit'),
                      Type.Literal('org.policy.edit'),
                      Type.Literal('org.project.add'),
                      Type.Literal('org.project.attributes.edit'),
                      Type.Literal('org.project.delete'),
                      Type.Literal('org.project.edit'),
                      Type.Literal('org.project.fix_pr.auto_open'),
                      Type.Literal('org.project.fix_pr.manual_open'),
                      Type.Literal('org.project.ignore.create'),
                      Type.Literal('org.project.ignore.delete'),
                      Type.Literal('org.project.ignore.edit'),
                      Type.Literal('org.project.monitor'),
                      Type.Literal('org.project.pr_check.edit'),
                      Type.Literal('org.project.remove'),
                      Type.Literal('org.project.settings.delete'),
                      Type.Literal('org.project.settings.edit'),
                      Type.Literal('org.project.stop_monitor'),
                      Type.Literal('org.project.tag.add'),
                      Type.Literal('org.project.tag.remove'),
                      Type.Literal('org.project.test'),
                      Type.Literal('org.request_access_settings.edit'),
                      Type.Literal('org.sast_settings.edit'),
                      Type.Literal('org.service_account.create'),
                      Type.Literal('org.service_account.delete'),
                      Type.Literal('org.service_account.edit'),
                      Type.Literal('org.service_account.membership.upsert'),
                      Type.Literal('org.settings.feature_flag.edit'),
                      Type.Literal('org.target.create'),
                      Type.Literal('org.target.delete'),
                      Type.Literal('org.user.add'),
                      Type.Literal('org.user.invite'),
                      Type.Literal('org.user.invite.accept'),
                      Type.Literal('org.user.invite.revoke'),
                      Type.Literal('org.user.invite_link.accept'),
                      Type.Literal('org.user.invite_link.create'),
                      Type.Literal('org.user.invite_link.revoke'),
                      Type.Literal('org.user.leave'),
                      Type.Literal('org.user.provision.accept'),
                      Type.Literal('org.user.provision.create'),
                      Type.Literal('org.user.provision.delete'),
                      Type.Literal('org.user.remove'),
                      Type.Literal('org.user.role.create'),
                      Type.Literal('org.user.role.delete'),
                      Type.Literal('org.user.role.details.edit'),
                      Type.Literal('org.user.role.edit'),
                      Type.Literal('org.user.role.permissions.edit'),
                      Type.Literal('org.webhook.add'),
                      Type.Literal('org.webhook.delete'),
                    ],
                    {
                      description:
                        'Will return only logs for this specific event. Only one of event and excludeEvent may be specified in a request.',
                    },
                  ),
                ),
                excludeEvent: Type.Optional(
                  Type.Union(
                    [
                      Type.Literal('api.access'),
                      Type.Literal('org.billing.info.edit'),
                      Type.Literal('org.billing.subscription.edit'),
                      Type.Literal('org.cloud_config.settings.edit'),
                      Type.Literal('org.create'),
                      Type.Literal('org.delete'),
                      Type.Literal('org.edit'),
                      Type.Literal('org.ignore_policy.edit'),
                      Type.Literal('org.integration.create'),
                      Type.Literal('org.integration.delete'),
                      Type.Literal('org.integration.edit'),
                      Type.Literal('org.integration.settings.edit'),
                      Type.Literal('org.language_settings.edit'),
                      Type.Literal('org.license_rule.create'),
                      Type.Literal('org.license_rule.delete'),
                      Type.Literal('org.license_rule.edit'),
                      Type.Literal('org.notification_settings.edit'),
                      Type.Literal('org.policy.edit'),
                      Type.Literal('org.project.add'),
                      Type.Literal('org.project.attributes.edit'),
                      Type.Literal('org.project.delete'),
                      Type.Literal('org.project.edit'),
                      Type.Literal('org.project.fix_pr.auto_open'),
                      Type.Literal('org.project.fix_pr.manual_open'),
                      Type.Literal('org.project.ignore.create'),
                      Type.Literal('org.project.ignore.delete'),
                      Type.Literal('org.project.ignore.edit'),
                      Type.Literal('org.project.monitor'),
                      Type.Literal('org.project.pr_check.edit'),
                      Type.Literal('org.project.remove'),
                      Type.Literal('org.project.settings.delete'),
                      Type.Literal('org.project.settings.edit'),
                      Type.Literal('org.project.stop_monitor'),
                      Type.Literal('org.project.tag.add'),
                      Type.Literal('org.project.tag.remove'),
                      Type.Literal('org.project.test'),
                      Type.Literal('org.request_access_settings.edit'),
                      Type.Literal('org.sast_settings.edit'),
                      Type.Literal('org.service_account.create'),
                      Type.Literal('org.service_account.delete'),
                      Type.Literal('org.service_account.edit'),
                      Type.Literal('org.service_account.membership.upsert'),
                      Type.Literal('org.settings.feature_flag.edit'),
                      Type.Literal('org.target.create'),
                      Type.Literal('org.target.delete'),
                      Type.Literal('org.user.add'),
                      Type.Literal('org.user.invite'),
                      Type.Literal('org.user.invite.accept'),
                      Type.Literal('org.user.invite.revoke'),
                      Type.Literal('org.user.invite_link.accept'),
                      Type.Literal('org.user.invite_link.create'),
                      Type.Literal('org.user.invite_link.revoke'),
                      Type.Literal('org.user.leave'),
                      Type.Literal('org.user.provision.accept'),
                      Type.Literal('org.user.provision.create'),
                      Type.Literal('org.user.provision.delete'),
                      Type.Literal('org.user.remove'),
                      Type.Literal('org.user.role.create'),
                      Type.Literal('org.user.role.delete'),
                      Type.Literal('org.user.role.details.edit'),
                      Type.Literal('org.user.role.edit'),
                      Type.Literal('org.user.role.permissions.edit'),
                      Type.Literal('org.webhook.add'),
                      Type.Literal('org.webhook.delete'),
                    ],
                    {
                      description:
                        'Will return logs except logs for this event. Only one of event and excludeEvent may be specified in a request.',
                    },
                  ),
                ),
                projectId: Type.Optional(
                  Type.String({ description: 'Will return only logs for this specific project.' }),
                ),
                userId: Type.Optional(
                  Type.String({
                    description:
                      "User public ID. Will fetch only audit logs originated from this user's actions.",
                  }),
                ),
              }),
            ),
          },
          { examples: [{ filters: { event: 'api.access', excludeEvent: 'api.access' } }] },
        ),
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
                toStandardSchemaV1(
                  Type.Object({
                    results: Type.Array(
                      Type.Object({
                        copyright: Type.Optional(
                          Type.Array(Type.Any(), {
                            description: 'The copyright notices for the package',
                          }),
                        ),
                        dependenciesWithIssues: Type.Optional(
                          Type.Array(Type.Any(), {
                            description:
                              'The identifiers of dependencies with issues that are depended upon as a result of this dependency',
                          }),
                        ),
                        deprecatedVersions: Type.Optional(
                          Type.Array(Type.Any(), {
                            description:
                              'The numbers for those versions that are marked as deprecated',
                          }),
                        ),
                        firstPublishedDate: Type.Optional(
                          Type.String({
                            description:
                              'The timestamp for when the specified package was first published.',
                          }),
                        ),
                        id: Type.String({ description: 'The identifier of the package' }),
                        isDeprecated: Type.Optional(
                          Type.Boolean({
                            description:
                              'True if the latest version of the package is marked as deprecated; False otherwise.',
                          }),
                        ),
                        issuesCritical: Type.Optional(
                          Type.Number({
                            description:
                              'The number of critical severity issues in this dependency',
                          }),
                        ),
                        issuesHigh: Type.Optional(
                          Type.Number({
                            description: 'The number of high severity issues in this dependency',
                          }),
                        ),
                        issuesLow: Type.Optional(
                          Type.Number({
                            description: 'The number of low severity issues in this dependency',
                          }),
                        ),
                        issuesMedium: Type.Optional(
                          Type.Number({
                            description: 'The number of medium severity issues in this dependency',
                          }),
                        ),
                        latestVersion: Type.Optional(
                          Type.String({
                            description: 'The latest version available for the specified package',
                          }),
                        ),
                        latestVersionPublishedDate: Type.Optional(
                          Type.String({
                            description:
                              'The timestamp for when the latest version of the specified package was published.',
                          }),
                        ),
                        licenses: Type.Array(
                          Type.Object({
                            id: Type.String({ description: 'The identifier of the license' }),
                            license: Type.String({ description: 'The type of the license' }),
                            title: Type.String({ description: 'The title of the license' }),
                          }),
                          { description: 'The licenses of the dependency' },
                        ),
                        name: Type.String({ description: 'The name of the package' }),
                        projects: Type.Array(
                          Type.Object({
                            id: Type.String({ description: 'The identifier of the project' }),
                            name: Type.String({ description: 'The name of the project' }),
                          }),
                          { description: 'The projects which depend on the dependency' },
                        ),
                        type: Type.String({ description: 'The package type of the dependency' }),
                        version: Type.String({ description: 'The version of the package' }),
                      }),
                      { description: 'A list of issues' },
                    ),
                    total: Type.Optional(
                      Type.Number({ description: 'The number of results returned' }),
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
    validator('param', toStandardSchemaV1(Type.Object({ orgId: Type.String() }))),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          sortBy: Type.Optional(
            Type.Union(
              [
                Type.Literal('projects'),
                Type.Literal('dependency'),
                Type.Literal('severity'),
                Type.Literal('dependenciesWithIssues'),
              ],
              { default: 'dependency' },
            ),
          ),
          order: Type.Optional(
            Type.Union([Type.Literal('asc'), Type.Literal('desc')], { default: 'asc' }),
          ),
          page: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({
                  pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$',
                  default: '1',
                }),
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
                Type.String({
                  pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$',
                  default: '20',
                }),
                (value) => Number.isFinite(Number(value)),
                () => 'must be a finite number',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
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
                depStatus: Type.Optional(
                  Type.String({
                    description:
                      'Status of the dependency. Requires reporting entitlement. Options: `deprecated` - Include only deprecated packages; `notDeprecated` - Include all packages that are not marked as deprecated; `any` - Include all packages (default)',
                  }),
                ),
                dependencies: Type.Optional(
                  Type.Any({
                    description:
                      'The list of dependency IDs to filter the results by (i.e amdefine@1.0.1 or org.javassist:javassist@3.18.1-GA)',
                  }),
                ),
                languages: Type.Optional(
                  Type.Array(Type.Any(), {
                    description: 'The type of languages to filter the results by',
                  }),
                ),
                licenses: Type.Optional(
                  Type.Any({ description: 'The list of license IDs to filter the results by' }),
                ),
                projects: Type.Optional(
                  Type.Any({ description: 'The list of project IDs to filter the results by' }),
                ),
                severity: Type.Optional(
                  Type.Array(Type.Any(), {
                    description: 'The severities to filter the results by',
                  }),
                ),
              }),
            ),
          },
          {
            examples: [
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
          },
        ),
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
      toStandardSchemaV1(
        Type.Object({
          orgId: Type.String(),
          entitlementKey: Type.Union([
            Type.Literal('licenses'),
            Type.Literal('reports'),
            Type.Literal('fullVulnDB'),
          ]),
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
    validator('param', toStandardSchemaV1(Type.Object({ orgId: Type.String() }))),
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
              schema: resolver(toStandardSchemaV1(Type.Object({}))),
            },
          },
          description: 'OK',
          headers: {},
        },
      },
      summary: 'List',
      tags: ['Integrations'],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ orgId: Type.String() }))),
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
    validator('param', toStandardSchemaV1(Type.Object({ orgId: Type.String() }))),
    validator(
      'json',
      toStandardSchemaV1(
        Type.Union([
          Type.Object(
            {
              credentials: Type.Union(
                [
                  Type.Object({
                    AcrCredentials: Type.Optional(
                      Type.Object({
                        password: Type.String(),
                        registryBase: Type.String({ description: 'e.g.: `name.azurecr.io`' }),
                        username: Type.String(),
                      }),
                    ),
                  }),
                  Type.Object({
                    ArtifactoryCrCredentials: Type.Optional(
                      Type.Object({
                        password: Type.String(),
                        registryBase: Type.String({ description: 'e.g.: `name.jfrog.io`' }),
                        username: Type.String(),
                      }),
                    ),
                  }),
                  Type.Object({
                    AzureReposCredentials: Type.Optional(
                      Type.Object({ url: Type.String(), username: Type.String() }),
                    ),
                  }),
                  Type.Object({
                    BitbucketCloudCredentials: Type.Optional(
                      Type.Object({ password: Type.String(), username: Type.String() }),
                    ),
                  }),
                  Type.Object({
                    BitbucketServerCredentials: Type.Optional(
                      Type.Object({
                        password: Type.String(),
                        url: Type.String(),
                        username: Type.String(),
                      }),
                    ),
                  }),
                  Type.Object({
                    DigitalOceanCrCredentials: Type.Optional(
                      Type.Object({ token: Type.String({ description: 'Personal Access Token' }) }),
                    ),
                  }),
                  Type.Object({
                    DockerHubCredentials: Type.Optional(
                      Type.Object({
                        password: Type.String({ description: 'Access Token' }),
                        username: Type.String(),
                      }),
                    ),
                  }),
                  Type.Object({
                    EcrCredentials: Type.Optional(
                      Type.Object({
                        region: Type.String({ description: 'e.g.: `eu-west-3`' }),
                        roleArn: Type.String({
                          description: 'e.g.: `arn:aws:iam::<account-id>:role/<newRole>`',
                        }),
                      }),
                    ),
                  }),
                  Type.Object({
                    GcrCredentials: Type.Optional(
                      Type.Object({
                        password: Type.String({ description: 'JSON key file' }),
                        registryBase: Type.String({
                          description: 'e.g.: `gcr.io`, `us.gcr.io`, `eu.gcr.io`, `asia.gcr.io`',
                        }),
                      }),
                    ),
                  }),
                  Type.Object({
                    GitHubCredentials: Type.Optional(Type.Object({ token: Type.String() })),
                  }),
                  Type.Object({
                    GitHubCrCredentials: Type.Optional(
                      Type.Object({
                        password: Type.String(),
                        registryBase: Type.String({ description: 'e.g.: `ghcr.io`' }),
                        username: Type.String(),
                      }),
                    ),
                  }),
                  Type.Object({
                    GitHubEnterpriseCredentials: Type.Optional(
                      Type.Object({ token: Type.String(), url: Type.String() }),
                    ),
                  }),
                  Type.Object({
                    GitLabCredentials: Type.Optional(
                      Type.Object({
                        token: Type.String(),
                        url: Type.Optional(
                          Type.String({ description: 'for self-hosted GitLab only' }),
                        ),
                      }),
                    ),
                  }),
                  Type.Object({
                    GitLabCrCredentials: Type.Optional(
                      Type.Object({
                        password: Type.String(),
                        registryBase: Type.String({ description: 'e.g.: `your.gitlab.host`' }),
                        username: Type.String(),
                      }),
                    ),
                  }),
                  Type.Object({
                    GoogleArtifactCrCredentials: Type.Optional(
                      Type.Object({
                        password: Type.String({ description: 'JSON key file' }),
                        registryBase: Type.String({
                          description:
                            'e.g.: `us-east1-docker.pkg.dev`, `europe-west1-docker.pkg.dev`',
                        }),
                      }),
                    ),
                  }),
                  Type.Object({
                    HarborCrCredentials: Type.Optional(
                      Type.Object({
                        password: Type.String(),
                        registryBase: Type.String({ description: 'e.g.: `your.harbor.host`' }),
                        username: Type.String(),
                      }),
                    ),
                  }),
                  Type.Object({
                    NexusCrCredentials: Type.Optional(
                      Type.Object({
                        password: Type.String(),
                        registryBase: Type.String({ description: 'e.g.: `your.nexus.host`' }),
                        username: Type.String(),
                      }),
                    ),
                  }),
                  Type.Object({
                    QuayCrCredentials: Type.Optional(
                      Type.Object({
                        password: Type.String(),
                        registryBase: Type.String({
                          description: 'e.g.: `quay.io`, `your.quay.host`',
                        }),
                        username: Type.String(),
                      }),
                    ),
                  }),
                ],
                { description: 'credentials for given integration' },
              ),
              type: Type.Union(
                [
                  Type.Literal('acr'),
                  Type.Literal('artifactory-cr'),
                  Type.Literal('azure-repos'),
                  Type.Literal('bitbucket-cloud'),
                  Type.Literal('bitbucket-server'),
                  Type.Literal('digitalocean-cr'),
                  Type.Literal('docker-hub'),
                  Type.Literal('ecr'),
                  Type.Literal('gcr'),
                  Type.Literal('github'),
                  Type.Literal('github-cr'),
                  Type.Literal('github-enterprise'),
                  Type.Literal('gitlab'),
                  Type.Literal('gitlab-cr'),
                  Type.Literal('google-artifact-cr'),
                  Type.Literal('harbor-cr'),
                  Type.Literal('nexus-cr'),
                  Type.Literal('quay-cr'),
                ],
                { description: 'integration type' },
              ),
            },
            { examples: [{ credentials: { token: 'GITHUB_TOKEN' }, type: 'github' }] },
          ),
          Type.Object(
            {
              broker: Type.Object(
                { enabled: Type.Optional(Type.Boolean()) },
                { description: 'brokered integration settings' },
              ),
              type: Type.Union(
                [
                  Type.Literal('acr'),
                  Type.Literal('artifactory-cr'),
                  Type.Literal('azure-repos'),
                  Type.Literal('bitbucket-cloud'),
                  Type.Literal('bitbucket-server'),
                  Type.Literal('digitalocean-cr'),
                  Type.Literal('docker-hub'),
                  Type.Literal('ecr'),
                  Type.Literal('gcr'),
                  Type.Literal('github'),
                  Type.Literal('github-cr'),
                  Type.Literal('github-enterprise'),
                  Type.Literal('gitlab'),
                  Type.Literal('gitlab-cr'),
                  Type.Literal('google-artifact-cr'),
                  Type.Literal('harbor-cr'),
                  Type.Literal('nexus-cr'),
                  Type.Literal('quay-cr'),
                ],
                { description: 'integration type' },
              ),
            },
            { examples: [{ broker: { enabled: true }, type: 'bitbucket-server' }] },
          ),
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
      toStandardSchemaV1(Type.Object({ orgId: Type.String(), integrationId: Type.String() })),
    ),
    validator(
      'json',
      toStandardSchemaV1(
        Type.Union([
          Type.Object(
            {
              broker: Type.Object(
                { enabled: Type.Optional(Type.Boolean()) },
                { description: 'brokered integration settings' },
              ),
              type: Type.Union(
                [
                  Type.Literal('acr'),
                  Type.Literal('artifactory-cr'),
                  Type.Literal('azure-repos'),
                  Type.Literal('bitbucket-cloud'),
                  Type.Literal('bitbucket-server'),
                  Type.Literal('digitalocean-cr'),
                  Type.Literal('docker-hub'),
                  Type.Literal('ecr'),
                  Type.Literal('gcr'),
                  Type.Literal('github'),
                  Type.Literal('github-cr'),
                  Type.Literal('github-enterprise'),
                  Type.Literal('gitlab'),
                  Type.Literal('gitlab-cr'),
                  Type.Literal('google-artifact-cr'),
                  Type.Literal('harbor-cr'),
                  Type.Literal('nexus-cr'),
                  Type.Literal('quay-cr'),
                ],
                { description: 'integration type' },
              ),
            },
            { examples: [{ broker: { enabled: true }, type: 'github' }] },
          ),
          Type.Object(
            {
              credentials: Type.Union(
                [
                  Type.Object({
                    AcrCredentials: Type.Optional(
                      Type.Object({
                        password: Type.String(),
                        registryBase: Type.String({ description: 'e.g.: `name.azurecr.io`' }),
                        username: Type.String(),
                      }),
                    ),
                  }),
                  Type.Object({
                    ArtifactoryCrCredentials: Type.Optional(
                      Type.Object({
                        password: Type.String(),
                        registryBase: Type.String({ description: 'e.g.: `name.jfrog.io`' }),
                        username: Type.String(),
                      }),
                    ),
                  }),
                  Type.Object({
                    AzureReposCredentials: Type.Optional(
                      Type.Object({ url: Type.String(), username: Type.String() }),
                    ),
                  }),
                  Type.Object({
                    BitbucketCloudCredentials: Type.Optional(
                      Type.Object({ password: Type.String(), username: Type.String() }),
                    ),
                  }),
                  Type.Object({
                    BitbucketServerCredentials: Type.Optional(
                      Type.Object({
                        password: Type.String(),
                        url: Type.String(),
                        username: Type.String(),
                      }),
                    ),
                  }),
                  Type.Object({
                    DigitalOceanCrCredentials: Type.Optional(
                      Type.Object({ token: Type.String({ description: 'Personal Access Token' }) }),
                    ),
                  }),
                  Type.Object({
                    DockerHubCredentials: Type.Optional(
                      Type.Object({
                        password: Type.String({ description: 'Access Token' }),
                        username: Type.String(),
                      }),
                    ),
                  }),
                  Type.Object({
                    EcrCredentials: Type.Optional(
                      Type.Object({
                        region: Type.String({ description: 'e.g.: `eu-west-3`' }),
                        roleArn: Type.String({
                          description: 'e.g.: `arn:aws:iam::<account-id>:role/<newRole>`',
                        }),
                      }),
                    ),
                  }),
                  Type.Object({
                    GcrCredentials: Type.Optional(
                      Type.Object({
                        password: Type.String({ description: 'JSON key file' }),
                        registryBase: Type.String({
                          description: 'e.g.: `gcr.io`, `us.gcr.io`, `eu.gcr.io`, `asia.gcr.io`',
                        }),
                      }),
                    ),
                  }),
                  Type.Object({
                    GitHubCredentials: Type.Optional(Type.Object({ token: Type.String() })),
                  }),
                  Type.Object({
                    GitHubCrCredentials: Type.Optional(
                      Type.Object({
                        password: Type.String(),
                        registryBase: Type.String({ description: 'e.g.: `ghcr.io`' }),
                        username: Type.String(),
                      }),
                    ),
                  }),
                  Type.Object({
                    GitHubEnterpriseCredentials: Type.Optional(
                      Type.Object({ token: Type.String(), url: Type.String() }),
                    ),
                  }),
                  Type.Object({
                    GitLabCredentials: Type.Optional(
                      Type.Object({
                        token: Type.String(),
                        url: Type.Optional(
                          Type.String({ description: 'for self-hosted GitLab only' }),
                        ),
                      }),
                    ),
                  }),
                  Type.Object({
                    GitLabCrCredentials: Type.Optional(
                      Type.Object({
                        password: Type.String(),
                        registryBase: Type.String({ description: 'e.g.: `your.gitlab.host`' }),
                        username: Type.String(),
                      }),
                    ),
                  }),
                  Type.Object({
                    GoogleArtifactCrCredentials: Type.Optional(
                      Type.Object({
                        password: Type.String({ description: 'JSON key file' }),
                        registryBase: Type.String({
                          description:
                            'e.g.: `us-east1-docker.pkg.dev`, `europe-west1-docker.pkg.dev`',
                        }),
                      }),
                    ),
                  }),
                  Type.Object({
                    HarborCrCredentials: Type.Optional(
                      Type.Object({
                        password: Type.String(),
                        registryBase: Type.String({ description: 'e.g.: `your.harbor.host`' }),
                        username: Type.String(),
                      }),
                    ),
                  }),
                  Type.Object({
                    NexusCrCredentials: Type.Optional(
                      Type.Object({
                        password: Type.String(),
                        registryBase: Type.String({ description: 'e.g.: `your.nexus.host`' }),
                        username: Type.String(),
                      }),
                    ),
                  }),
                  Type.Object({
                    QuayCrCredentials: Type.Optional(
                      Type.Object({
                        password: Type.String(),
                        registryBase: Type.String({
                          description: 'e.g.: `quay.io`, `your.quay.host`',
                        }),
                        username: Type.String(),
                      }),
                    ),
                  }),
                ],
                { description: 'credentials for given integration' },
              ),
              type: Type.Union(
                [
                  Type.Literal('acr'),
                  Type.Literal('artifactory-cr'),
                  Type.Literal('azure-repos'),
                  Type.Literal('bitbucket-cloud'),
                  Type.Literal('bitbucket-server'),
                  Type.Literal('digitalocean-cr'),
                  Type.Literal('docker-hub'),
                  Type.Literal('ecr'),
                  Type.Literal('gcr'),
                  Type.Literal('github'),
                  Type.Literal('github-cr'),
                  Type.Literal('github-enterprise'),
                  Type.Literal('gitlab'),
                  Type.Literal('gitlab-cr'),
                  Type.Literal('google-artifact-cr'),
                  Type.Literal('harbor-cr'),
                  Type.Literal('nexus-cr'),
                  Type.Literal('quay-cr'),
                ],
                { description: 'integration type' },
              ),
            },
            { examples: [{ credentials: { token: 'GITLAB_TOKEN' }, type: 'gitlab' }] },
          ),
          Type.Object(
            {
              broker: Type.Object(
                { enabled: Type.Optional(Type.Boolean()) },
                { description: 'brokered integration settings' },
              ),
              credentials: Type.Union(
                [
                  Type.Object({
                    AcrCredentials: Type.Optional(
                      Type.Object({
                        password: Type.String(),
                        registryBase: Type.String({ description: 'e.g.: `name.azurecr.io`' }),
                        username: Type.String(),
                      }),
                    ),
                  }),
                  Type.Object({
                    ArtifactoryCrCredentials: Type.Optional(
                      Type.Object({
                        password: Type.String(),
                        registryBase: Type.String({ description: 'e.g.: `name.jfrog.io`' }),
                        username: Type.String(),
                      }),
                    ),
                  }),
                  Type.Object({
                    AzureReposCredentials: Type.Optional(
                      Type.Object({ url: Type.String(), username: Type.String() }),
                    ),
                  }),
                  Type.Object({
                    BitbucketCloudCredentials: Type.Optional(
                      Type.Object({ password: Type.String(), username: Type.String() }),
                    ),
                  }),
                  Type.Object({
                    BitbucketServerCredentials: Type.Optional(
                      Type.Object({
                        password: Type.String(),
                        url: Type.String(),
                        username: Type.String(),
                      }),
                    ),
                  }),
                  Type.Object({
                    DigitalOceanCrCredentials: Type.Optional(
                      Type.Object({ token: Type.String({ description: 'Personal Access Token' }) }),
                    ),
                  }),
                  Type.Object({
                    DockerHubCredentials: Type.Optional(
                      Type.Object({
                        password: Type.String({ description: 'Access Token' }),
                        username: Type.String(),
                      }),
                    ),
                  }),
                  Type.Object({
                    EcrCredentials: Type.Optional(
                      Type.Object({
                        region: Type.String({ description: 'e.g.: `eu-west-3`' }),
                        roleArn: Type.String({
                          description: 'e.g.: `arn:aws:iam::<account-id>:role/<newRole>`',
                        }),
                      }),
                    ),
                  }),
                  Type.Object({
                    GcrCredentials: Type.Optional(
                      Type.Object({
                        password: Type.String({ description: 'JSON key file' }),
                        registryBase: Type.String({
                          description: 'e.g.: `gcr.io`, `us.gcr.io`, `eu.gcr.io`, `asia.gcr.io`',
                        }),
                      }),
                    ),
                  }),
                  Type.Object({
                    GitHubCredentials: Type.Optional(Type.Object({ token: Type.String() })),
                  }),
                  Type.Object({
                    GitHubCrCredentials: Type.Optional(
                      Type.Object({
                        password: Type.String(),
                        registryBase: Type.String({ description: 'e.g.: `ghcr.io`' }),
                        username: Type.String(),
                      }),
                    ),
                  }),
                  Type.Object({
                    GitHubEnterpriseCredentials: Type.Optional(
                      Type.Object({ token: Type.String(), url: Type.String() }),
                    ),
                  }),
                  Type.Object({
                    GitLabCredentials: Type.Optional(
                      Type.Object({
                        token: Type.String(),
                        url: Type.Optional(
                          Type.String({ description: 'for self-hosted GitLab only' }),
                        ),
                      }),
                    ),
                  }),
                  Type.Object({
                    GitLabCrCredentials: Type.Optional(
                      Type.Object({
                        password: Type.String(),
                        registryBase: Type.String({ description: 'e.g.: `your.gitlab.host`' }),
                        username: Type.String(),
                      }),
                    ),
                  }),
                  Type.Object({
                    GoogleArtifactCrCredentials: Type.Optional(
                      Type.Object({
                        password: Type.String({ description: 'JSON key file' }),
                        registryBase: Type.String({
                          description:
                            'e.g.: `us-east1-docker.pkg.dev`, `europe-west1-docker.pkg.dev`',
                        }),
                      }),
                    ),
                  }),
                  Type.Object({
                    HarborCrCredentials: Type.Optional(
                      Type.Object({
                        password: Type.String(),
                        registryBase: Type.String({ description: 'e.g.: `your.harbor.host`' }),
                        username: Type.String(),
                      }),
                    ),
                  }),
                  Type.Object({
                    NexusCrCredentials: Type.Optional(
                      Type.Object({
                        password: Type.String(),
                        registryBase: Type.String({ description: 'e.g.: `your.nexus.host`' }),
                        username: Type.String(),
                      }),
                    ),
                  }),
                  Type.Object({
                    QuayCrCredentials: Type.Optional(
                      Type.Object({
                        password: Type.String(),
                        registryBase: Type.String({
                          description: 'e.g.: `quay.io`, `your.quay.host`',
                        }),
                        username: Type.String(),
                      }),
                    ),
                  }),
                ],
                { description: 'credentials for given integration' },
              ),
              type: Type.Union(
                [
                  Type.Literal('acr'),
                  Type.Literal('artifactory-cr'),
                  Type.Literal('azure-repos'),
                  Type.Literal('bitbucket-cloud'),
                  Type.Literal('bitbucket-server'),
                  Type.Literal('digitalocean-cr'),
                  Type.Literal('docker-hub'),
                  Type.Literal('ecr'),
                  Type.Literal('gcr'),
                  Type.Literal('github'),
                  Type.Literal('github-cr'),
                  Type.Literal('github-enterprise'),
                  Type.Literal('gitlab'),
                  Type.Literal('gitlab-cr'),
                  Type.Literal('google-artifact-cr'),
                  Type.Literal('harbor-cr'),
                  Type.Literal('nexus-cr'),
                  Type.Literal('quay-cr'),
                ],
                { description: 'integration type' },
              ),
            },
            {
              examples: [
                {
                  broker: { enabled: false },
                  credentials: { token: 'GITHUB_TOKEN' },
                  type: 'github',
                },
              ],
            },
          ),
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
      toStandardSchemaV1(Type.Object({ orgId: Type.String(), integrationId: Type.String() })),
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
      toStandardSchemaV1(Type.Object({ orgId: Type.String(), integrationId: Type.String() })),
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
      toStandardSchemaV1(Type.Object({ orgId: Type.String(), integrationId: Type.String() })),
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
      toStandardSchemaV1(Type.Object({ orgId: Type.String(), integrationId: Type.String() })),
    ),
    validator(
      'json',
      toStandardSchemaV1(
        Type.Object(
          {
            destinationOrgPublicId: Type.String({
              description:
                'The organization public ID. The `API_KEY` must have access to this organization.',
            }),
          },
          { examples: [{ destinationOrgPublicId: '9a3e5d90-b782-468a-a042-9a2073736f0b1' }] },
        ),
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
      toStandardSchemaV1(Type.Object({ orgId: Type.String(), integrationId: Type.String() })),
    ),
    validator(
      'json',
      toStandardSchemaV1(
        Type.Union([
          Type.Object(
            {
              exclusionGlobs: Type.Optional(
                Type.String({
                  description:
                    'a comma-separated list of up to 10 folder names to exclude from scanning (each folder name must not exceed 100 characters). If not specified, it will default to "fixtures, tests, \\_\\_tests\\_\\_, node_modules". If an empty string is provided - no folders will be excluded. This attribute is only respected with Open Source and Container scan targets.',
                }),
              ),
              files: Type.Optional(
                Type.Array(Type.Any(), { description: 'an array of file objects' }),
              ),
              target: Type.Optional(
                Type.Object({
                  branch: Type.String({
                    description:
                      'default branch of the repo (Please contact support if you want to import a non default repo branch)',
                  }),
                  name: Type.String({ description: 'name of the repo' }),
                  owner: Type.String({
                    description:
                      'for Github: account owner of the repository; for Azure Repos, this is `Project ID`; for Bitbucket Cloud, this is the `Workspace ID`',
                  }),
                }),
              ),
            },
            {
              examples: [
                {
                  files: [{ path: 'example/package.json' }],
                  target: { branch: 'main', name: 'goof', owner: 'org-security' },
                },
              ],
            },
          ),
          Type.Object(
            {
              exclusionGlobs: Type.Optional(
                Type.String({
                  description:
                    'a comma-separated list of up to 10 folder names to exclude from scanning. If not specified, it will default to "fixtures, tests, \\_\\_tests\\_\\_, node_modules". If an empty string is provided - no folders will be excluded. This attribute is only respected with Open Source and Container scan targets.',
                }),
              ),
              files: Type.Optional(
                Type.Array(Type.Any(), { description: 'an array of file objects' }),
              ),
              target: Type.Optional(
                Type.Object({
                  branch: Type.String({ description: 'repo branch' }),
                  id: Type.Number({ description: 'id of the repo' }),
                }),
              ),
            },
            {
              examples: [
                {
                  files: [{ path: 'example/package.json' }],
                  target: { branch: 'develop', id: 11 },
                },
              ],
            },
          ),
          Type.Object(
            {
              exclusionGlobs: Type.Optional(
                Type.String({
                  description:
                    'a comma-separated list of up to 10 folder names to exclude from scanning. If not specified, it will default to "fixtures, tests, \\_\\_tests\\_\\_, node_modules". If an empty string is provided - no folders will be excluded. This attribute is only respected with Open Source and Container scan targets.',
                }),
              ),
              files: Type.Optional(
                Type.Array(Type.Any(), { description: 'an array of file objects' }),
              ),
              target: Type.Optional(
                Type.Object({
                  branch: Type.Optional(Type.String({ description: 'target branch name' })),
                  name: Type.Optional(Type.String({ description: 'custom name for the project' })),
                  projectKey: Type.String({ description: 'project key' }),
                  repoSlug: Type.String({ description: 'slug of the repo' }),
                }),
              ),
            },
            {
              examples: [
                {
                  files: [{ path: 'example/package.json' }],
                  target: { projectKey: 'SNYK_REPOS', repoSlug: 'test' },
                },
              ],
            },
          ),
          Type.Object(
            {
              files: Type.Optional(
                Type.Array(Type.Any(), { description: 'an array of file objects' }),
              ),
              target: Type.Optional(
                Type.Object({
                  appId: Type.String({ description: 'ID of the app' }),
                  slugId: Type.String({ description: 'ID of the slug' }),
                }),
              ),
            },
            { examples: [{ files: [{ path: '' }], target: { appId: '', slugId: '' } }] },
          ),
          Type.Object(
            {
              files: Type.Optional(
                Type.Array(Type.Any(), { description: 'an array of file objects' }),
              ),
              target: Type.Optional(
                Type.Object({ functionId: Type.String({ description: 'ID of the app' }) }),
              ),
            },
            { examples: [{ files: [{ path: '' }], target: { functionId: '' } }] },
          ),
          Type.Object(
            {
              files: Type.Optional(
                Type.Array(Type.Any(), { description: 'an array of file objects' }),
              ),
              target: Type.Optional(
                Type.Object({ appId: Type.String({ description: 'ID of the app' }) }),
              ),
            },
            { examples: [{ files: [{ path: '' }], target: { appId: '' } }] },
          ),
          Type.Object(
            {
              target: Type.Optional(
                Type.Object({
                  name: Type.String({
                    description: 'image name including tag prefixed by organization name',
                  }),
                }),
              ),
            },
            { examples: [{ target: { name: 'organization/repository:tag' } }] },
          ),
          Type.Object(
            {
              target: Type.Optional(
                Type.Object({ name: Type.String({ description: 'image name including tag' }) }),
              ),
            },
            { examples: [{ target: { name: 'repository:tag' } }] },
          ),
          Type.Object(
            {
              target: Type.Optional(
                Type.Object({
                  name: Type.String({
                    description: 'image name including tag prefixed by project id or project name',
                  }),
                }),
              ),
            },
            { examples: [{ target: { name: 'project/repository:tag' } }] },
          ),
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
                toStandardSchemaV1(
                  Type.Object({
                    created: Type.Optional(
                      Type.String({
                        description:
                          'the time when an import job was created represented as a [UTC (ISO-8601)](https://tools.ietf.org/html/rfc3339) string',
                      }),
                    ),
                    id: Type.Optional(
                      Type.String({ description: "A uuid representing the job's id" }),
                    ),
                    logs: Type.Optional(
                      Type.Array(Type.Any(), {
                        description: 'all organizations imported by the job',
                      }),
                    ),
                    status: Type.Optional(
                      Type.String({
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
      toStandardSchemaV1(
        Type.Object({ orgId: Type.String(), integrationId: Type.String(), jobId: Type.String() }),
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
                toStandardSchemaV1(
                  Type.Object({
                    autoDepUpgradeEnabled: Type.Optional(
                      Type.Boolean({ description: 'Defines if the functionality is enabled' }),
                    ),
                    autoDepUpgradeIgnoredDependencies: Type.Optional(
                      Type.Array(Type.Any(), {
                        description:
                          'A list of strings defining what dependencies should be ignored',
                      }),
                    ),
                    autoDepUpgradeLimit: Type.Optional(
                      Type.Number({
                        description:
                          'A limit on how many automatic dependency upgrade PRs can be opened simultaneously',
                      }),
                    ),
                    autoDepUpgradeMinAge: Type.Optional(
                      Type.Number({
                        description:
                          'The age (in days) that an automatic dependency check is valid for',
                      }),
                    ),
                    autoRemediationPrs: Type.Optional(
                      Type.Object(
                        {
                          backlogPrsEnabled: Type.Optional(
                            Type.Boolean({
                              description:
                                'If true, allows automatic remediation of prioritized backlog issues',
                            }),
                          ),
                          freshPrsEnabled: Type.Optional(
                            Type.Boolean({
                              description:
                                'If true, allows automatic remediation of newly identified issues, or older issues where a fix has been identified',
                            }),
                          ),
                          usePatchRemediation: Type.Optional(
                            Type.Boolean({
                              description: 'If true, allows using patched remediation',
                            }),
                          ),
                        },
                        { description: 'Defines automatic remediation policies' },
                      ),
                    ),
                    dockerfileSCMEnabled: Type.Optional(
                      Type.Boolean({
                        description:
                          'If true, will automatically detect and scan Dockerfiles in your Git repositories, surface base image vulnerabilities and recommend possible fixes',
                      }),
                    ),
                    manualRemediationPrs: Type.Optional(
                      Type.Object(
                        {
                          usePatchRemediation: Type.Optional(
                            Type.Boolean({
                              description: 'If true, allows using patched remediation',
                            }),
                          ),
                        },
                        { description: 'Defines manual remediation policies' },
                      ),
                    ),
                    pullRequestAssignment: Type.Optional(
                      Type.Object(
                        {
                          assignees: Type.Optional(
                            Type.Array(Type.Any(), {
                              description:
                                "an array of usernames that have contributed to the organization's project(s).",
                            }),
                          ),
                          enabled: Type.Optional(
                            Type.Boolean({
                              description:
                                "if the organization's project(s) will assign Snyk pull requests.",
                            }),
                          ),
                          type: Type.Optional(
                            Type.Union([Type.Literal('auto'), Type.Literal('manual')], {
                              description:
                                'a string representing the type of assignment your projects require.',
                            }),
                          ),
                        },
                        { description: 'assign Snyk pull requests' },
                      ),
                    ),
                    pullRequestFailOnAnyVulns: Type.Optional(
                      Type.Boolean({
                        description:
                          'If an opened PR should fail to be validated if any vulnerable dependencies have been detected',
                      }),
                    ),
                    pullRequestFailOnlyForHighSeverity: Type.Optional(
                      Type.Boolean({
                        description:
                          'If an opened PR only should fail its validation if any dependencies are marked as being of high severity',
                      }),
                    ),
                    pullRequestTestEnabled: Type.Optional(
                      Type.Boolean({ description: 'If opened PRs should be tested' }),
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
      toStandardSchemaV1(Type.Object({ orgId: Type.String(), integrationId: Type.String() })),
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
                toStandardSchemaV1(
                  Type.Object({
                    autoDepUpgradeEnabled: Type.Optional(
                      Type.Boolean({ description: 'Defines if the functionality is enabled' }),
                    ),
                    autoDepUpgradeIgnoredDependencies: Type.Optional(
                      Type.Array(Type.Any(), {
                        description:
                          'A list of strings defining what dependencies should be ignored',
                      }),
                    ),
                    autoDepUpgradeLimit: Type.Optional(
                      Type.Number({
                        description:
                          'A limit on how many automatic dependency upgrade PRs can be opened simultaneously',
                      }),
                    ),
                    autoDepUpgradeMinAge: Type.Optional(
                      Type.Number({
                        description:
                          'The age (in days) that an automatic dependency check is valid for',
                      }),
                    ),
                    autoRemediationPrs: Type.Optional(
                      Type.Object(
                        {
                          backlogPrsEnabled: Type.Optional(
                            Type.Boolean({
                              description:
                                'If true, allows automatic remediation of prioritized backlog issues',
                            }),
                          ),
                          freshPrsEnabled: Type.Optional(
                            Type.Boolean({
                              description:
                                'If true, allows automatic remediation of newly identified issues, or older issues where a fix has been identified',
                            }),
                          ),
                          usePatchRemediation: Type.Optional(
                            Type.Boolean({
                              description: 'If true, allows using patched remediation',
                            }),
                          ),
                        },
                        { description: 'Defines automatic remediation policies' },
                      ),
                    ),
                    dockerfileSCMEnabled: Type.Optional(
                      Type.Boolean({
                        description:
                          'If true, will automatically detect and scan Dockerfiles in your Git repositories, surface base image vulnerabilities and recommend possible fixes',
                      }),
                    ),
                    manualRemediationPrs: Type.Optional(
                      Type.Object(
                        {
                          usePatchRemediation: Type.Optional(
                            Type.Boolean({
                              description: 'If true, allows using patched remediation',
                            }),
                          ),
                        },
                        { description: 'Defines manual remediation policies' },
                      ),
                    ),
                    pullRequestAssignment: Type.Optional(
                      Type.Object(
                        {
                          assignees: Type.Optional(
                            Type.Array(Type.Any(), {
                              description:
                                "an array of usernames that have contributed to the organization's project(s).",
                            }),
                          ),
                          enabled: Type.Optional(
                            Type.Boolean({
                              description:
                                "if the organization's project(s) will assign Snyk pull requests.",
                            }),
                          ),
                          type: Type.Optional(
                            Type.Union([Type.Literal('auto'), Type.Literal('manual')], {
                              description:
                                'a string representing the type of assignment your projects require.',
                            }),
                          ),
                        },
                        { description: 'assign Snyk pull requests' },
                      ),
                    ),
                    pullRequestFailOnAnyVulns: Type.Optional(
                      Type.Boolean({
                        description:
                          'If an opened PR should fail to be validated if any vulnerable dependencies have been detected',
                      }),
                    ),
                    pullRequestFailOnlyForHighSeverity: Type.Optional(
                      Type.Boolean({
                        description:
                          'If an opened PR only should fail its validation if any dependencies are marked as being of high severity',
                      }),
                    ),
                    pullRequestTestEnabled: Type.Optional(
                      Type.Boolean({ description: 'If opened PRs should be tested' }),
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
      toStandardSchemaV1(Type.Object({ orgId: Type.String(), integrationId: Type.String() })),
    ),
    validator(
      'json',
      toStandardSchemaV1(
        Type.Object(
          {
            autoDepUpgradeEnabled: Type.Optional(
              Type.Boolean({ description: 'Defines if the functionality is enabled' }),
            ),
            autoDepUpgradeIgnoredDependencies: Type.Optional(
              Type.Array(Type.Any(), {
                description: 'A list of strings defining what dependencies should be ignored',
              }),
            ),
            autoDepUpgradeLimit: Type.Optional(
              Type.Number({
                description:
                  'A limit on how many automatic dependency upgrade PRs can be opened simultaneously',
              }),
            ),
            autoDepUpgradeMinAge: Type.Optional(
              Type.Number({
                description: 'The age (in days) that an automatic dependency check is valid for',
              }),
            ),
            autoRemediationPrs: Type.Optional(
              Type.Object(
                {
                  backlogPrsEnabled: Type.Optional(
                    Type.Boolean({
                      description:
                        'If true, allows automatic remediation of prioritized backlog issues',
                    }),
                  ),
                  freshPrsEnabled: Type.Optional(
                    Type.Boolean({
                      description:
                        'If true, allows automatic remediation of newly identified issues, or older issues where a fix has been identified',
                    }),
                  ),
                  usePatchRemediation: Type.Optional(
                    Type.Boolean({ description: 'If true, allows using patched remediation' }),
                  ),
                },
                { description: 'Defines automatic remediation policies' },
              ),
            ),
            dockerfileSCMEnabled: Type.Optional(
              Type.Boolean({
                description:
                  'If true, will automatically detect and scan Dockerfiles in your Git repositories, surface base image vulnerabilities and recommend possible fixes',
              }),
            ),
            manualRemediationPrs: Type.Optional(
              Type.Object(
                {
                  usePatchRemediation: Type.Optional(
                    Type.Boolean({ description: 'If true, allows using patched remediation' }),
                  ),
                },
                { description: 'Defines manual remediation policies' },
              ),
            ),
            pullRequestAssignment: Type.Optional(
              Type.Object(
                {
                  assignees: Type.Optional(
                    Type.Array(Type.Any(), {
                      description:
                        "an array of usernames that have contributed to the organization's project(s).",
                    }),
                  ),
                  enabled: Type.Optional(
                    Type.Boolean({
                      description:
                        "if the organization's project(s) will assign Snyk pull requests.",
                    }),
                  ),
                  type: Type.Optional(
                    Type.Union([Type.Literal('auto'), Type.Literal('manual')], {
                      description:
                        'a string representing the type of assignment your projects require.',
                    }),
                  ),
                },
                { description: 'assign Snyk pull requests' },
              ),
            ),
            pullRequestFailOnAnyVulns: Type.Optional(
              Type.Boolean({
                description:
                  'If an opened PR should fail to be validated if any vulnerable dependencies have been detected',
              }),
            ),
            pullRequestFailOnlyForHighSeverity: Type.Optional(
              Type.Boolean({
                description:
                  'If an opened PR only should fail its validation if any dependencies are marked as being of high severity',
              }),
            ),
            pullRequestTestEnabled: Type.Optional(
              Type.Boolean({ description: 'If opened PRs should be tested' }),
            ),
          },
          {
            examples: [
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
          },
        ),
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
                toStandardSchemaV1(
                  Type.Object({
                    id: Type.Optional(
                      Type.String({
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
      toStandardSchemaV1(Type.Object({ orgId: Type.String(), type: Type.String() })),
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
    validator('param', toStandardSchemaV1(Type.Object({ orgId: Type.String() }))),
    validator(
      'json',
      toStandardSchemaV1(
        Type.Object(
          {
            email: Type.Optional(Type.String({ description: 'The email of the user.' })),
            isAdmin: Type.Optional(
              Type.Boolean({ description: '(optional) Set the role as admin.' }),
            ),
          },
          { examples: [{ email: '' }] },
        ),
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
                toStandardSchemaV1(
                  Type.Object({
                    results: Type.Array(
                      Type.Object({
                        dependencies: Type.Array(
                          Type.Object({
                            id: Type.String({ description: 'The identifier of the package' }),
                            name: Type.String({ description: 'The name of the package' }),
                            packageManager: Type.String({
                              description: 'The package manager of the dependency',
                            }),
                            version: Type.String({ description: 'The version of the package' }),
                          }),
                          {
                            description:
                              'The dependencies of projects in the organization which have the license',
                          },
                        ),
                        id: Type.String({ description: 'The identifier of the license' }),
                        instructions: Type.Optional(
                          Type.String({
                            description: 'Custom instructions assigned to this license',
                          }),
                        ),
                        projects: Type.Array(
                          Type.Object({
                            id: Type.String({ description: 'The identifier of the project' }),
                            name: Type.String({ description: 'The name of the project' }),
                          }),
                          { description: 'The projects which contain the license' },
                        ),
                        severity: Type.Optional(
                          Type.Union(
                            [
                              Type.Literal('none'),
                              Type.Literal('high'),
                              Type.Literal('medium'),
                              Type.Literal('low'),
                            ],
                            { description: 'The severity assigned to this license' },
                          ),
                        ),
                      }),
                      { description: 'A list of licenses' },
                    ),
                    total: Type.Optional(
                      Type.Number({ description: 'The number of results returned' }),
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
    validator('param', toStandardSchemaV1(Type.Object({ orgId: Type.String() }))),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          sortBy: Type.Optional(
            Type.Union(
              [
                Type.Literal('license'),
                Type.Literal('dependencies'),
                Type.Literal('projects'),
                Type.Literal('severity'),
              ],
              { default: 'license' },
            ),
          ),
          order: Type.Optional(
            Type.Union([Type.Literal('asc'), Type.Literal('desc')], { default: 'asc' }),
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
                dependencies: Type.Optional(
                  Type.Any({ description: 'The list of dependency IDs to filter the results by' }),
                ),
                languages: Type.Optional(
                  Type.Array(Type.Any(), {
                    description: 'The type of languages to filter the results by',
                  }),
                ),
                licenses: Type.Optional(
                  Type.Any({ description: 'The list of license IDs to filter the results by' }),
                ),
                projects: Type.Optional(
                  Type.Any({ description: 'The list of project IDs to filter the results by' }),
                ),
                severity: Type.Optional(
                  Type.Array(Type.Any(), {
                    description: 'The severities to filter the results by',
                  }),
                ),
              }),
            ),
          },
          {
            examples: [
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
          },
        ),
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
              schema: resolver(toStandardSchemaV1(Type.Array(Type.Any()))),
            },
          },
          description: 'OK',
          headers: {},
        },
      },
      summary: 'List Members',
      tags: ['Organizations'],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ orgId: Type.String() }))),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          includeGroupAdmins: Type.Optional(
            Codec(
              Type.String({
                pattern:
                  '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
                default: 'false',
              }),
            )
              .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
              .Encode((value) => (value ? 'true' : 'false')),
          ),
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
      toStandardSchemaV1(Type.Object({ orgId: Type.String(), userId: Type.String() })),
    ),
    validator(
      'json',
      toStandardSchemaV1(
        Type.Object(
          {
            rolePublicId: Type.Optional(
              Type.String({ description: 'The new role public ID to update the user to.' }),
            ),
          },
          { examples: [{ rolePublicId: '' }] },
        ),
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
      toStandardSchemaV1(Type.Object({ orgId: Type.String(), userId: Type.String() })),
    ),
    validator(
      'json',
      toStandardSchemaV1(
        Type.Object(
          {
            role: Type.Optional(
              Type.String({ description: 'The new role of the user, "admin" or "collaborator".' }),
            ),
          },
          { examples: [{ role: '' }] },
        ),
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
      toStandardSchemaV1(Type.Object({ orgId: Type.String(), userId: Type.String() })),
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
                toStandardSchemaV1(
                  Type.Object({
                    'new-issues-remediations': Type.Optional(
                      Type.Object({
                        enabled: Type.Boolean({
                          description: 'Whether notifications should be sent',
                        }),
                        inherited: Type.Optional(
                          Type.Boolean({
                            description:
                              'Whether the setting was found on the requested context directly or inherited from a parent',
                          }),
                        ),
                        issueSeverity: Type.Union([Type.Literal('all'), Type.Literal('high')], {
                          description:
                            'The severity levels of issues to send notifications for (only applicable for `new-remediations-vulnerabilities` notificationType)',
                        }),
                        issueType: Type.Union(
                          [
                            Type.Literal('all'),
                            Type.Literal('vuln'),
                            Type.Literal('license'),
                            Type.Literal('none'),
                          ],
                          {
                            description:
                              'Filter the types of issue to include in notifications (only applicable for `new-remediations-vulnerabilities` notificationType)',
                          },
                        ),
                      }),
                    ),
                    'project-imported': Type.Optional(
                      Type.Object({
                        enabled: Type.Boolean({
                          description: 'Whether notifications should be sent',
                        }),
                        inherited: Type.Optional(
                          Type.Boolean({
                            description:
                              'Whether the setting was found on the requested context directly or inherited from a parent',
                          }),
                        ),
                      }),
                    ),
                    'test-limit': Type.Optional(
                      Type.Object({
                        enabled: Type.Boolean({
                          description: 'Whether notifications should be sent',
                        }),
                        inherited: Type.Optional(
                          Type.Boolean({
                            description:
                              'Whether the setting was found on the requested context directly or inherited from a parent',
                          }),
                        ),
                      }),
                    ),
                    'weekly-report': Type.Optional(
                      Type.Object({
                        enabled: Type.Boolean({
                          description: 'Whether notifications should be sent',
                        }),
                        inherited: Type.Optional(
                          Type.Boolean({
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
    validator('param', toStandardSchemaV1(Type.Object({ orgId: Type.String() }))),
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
                toStandardSchemaV1(
                  Type.Object({
                    'new-issues-remediations': Type.Optional(
                      Type.Object({
                        enabled: Type.Boolean({
                          description: 'Whether notifications should be sent',
                        }),
                        inherited: Type.Optional(
                          Type.Boolean({
                            description:
                              'Whether the setting was found on the requested context directly or inherited from a parent',
                          }),
                        ),
                        issueSeverity: Type.Union([Type.Literal('all'), Type.Literal('high')], {
                          description:
                            'The severity levels of issues to send notifications for (only applicable for `new-remediations-vulnerabilities` notificationType)',
                        }),
                        issueType: Type.Union(
                          [
                            Type.Literal('all'),
                            Type.Literal('vuln'),
                            Type.Literal('license'),
                            Type.Literal('none'),
                          ],
                          {
                            description:
                              'Filter the types of issue to include in notifications (only applicable for `new-remediations-vulnerabilities` notificationType)',
                          },
                        ),
                      }),
                    ),
                    'project-imported': Type.Optional(
                      Type.Object({
                        enabled: Type.Boolean({
                          description: 'Whether notifications should be sent',
                        }),
                        inherited: Type.Optional(
                          Type.Boolean({
                            description:
                              'Whether the setting was found on the requested context directly or inherited from a parent',
                          }),
                        ),
                      }),
                    ),
                    'test-limit': Type.Optional(
                      Type.Object({
                        enabled: Type.Boolean({
                          description: 'Whether notifications should be sent',
                        }),
                        inherited: Type.Optional(
                          Type.Boolean({
                            description:
                              'Whether the setting was found on the requested context directly or inherited from a parent',
                          }),
                        ),
                      }),
                    ),
                    'weekly-report': Type.Optional(
                      Type.Object({
                        enabled: Type.Boolean({
                          description: 'Whether notifications should be sent',
                        }),
                        inherited: Type.Optional(
                          Type.Boolean({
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
    validator('param', toStandardSchemaV1(Type.Object({ orgId: Type.String() }))),
    validator(
      'json',
      toStandardSchemaV1(
        Type.Object(
          {
            'new-issues-remediations': Type.Optional(
              Type.Object({
                enabled: Type.Boolean({ description: 'Whether notifications should be sent' }),
                issueSeverity: Type.Union([Type.Literal('all'), Type.Literal('high')], {
                  description:
                    'The severity levels of issues to send notifications for (only applicable for `new-remediations-vulnerabilities` notificationType)',
                }),
                issueType: Type.Union(
                  [
                    Type.Literal('all'),
                    Type.Literal('vuln'),
                    Type.Literal('license'),
                    Type.Literal('none'),
                  ],
                  {
                    description:
                      'Filter the types of issue to include in notifications (only applicable for `new-remediations-vulnerabilities` notificationType)',
                  },
                ),
              }),
            ),
            'project-imported': Type.Optional(
              Type.Object({
                enabled: Type.Boolean({ description: 'Whether notifications should be sent' }),
              }),
            ),
            'test-limit': Type.Optional(
              Type.Object({
                enabled: Type.Boolean({ description: 'Whether notifications should be sent' }),
              }),
            ),
            'weekly-report': Type.Optional(
              Type.Object({
                enabled: Type.Boolean({ description: 'Whether notifications should be sent' }),
              }),
            ),
          },
          {
            examples: [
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
          },
        ),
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
                toStandardSchemaV1(
                  Type.Object({
                    attributes: Type.Optional(
                      Type.Object(
                        {
                          criticality: Type.Optional(Type.Array(Type.Any())),
                          environment: Type.Optional(Type.Array(Type.Any())),
                          lifecycle: Type.Optional(Type.Array(Type.Any())),
                        },
                        { description: 'Applied project attributes' },
                      ),
                    ),
                    branch: Type.Optional(
                      Type.Union([
                        Type.String({ description: 'The monitored branch (if available)' }),
                        Type.Null(),
                      ]),
                    ),
                    browseUrl: Type.Optional(
                      Type.String({ description: 'URL with project overview' }),
                    ),
                    created: Type.Optional(
                      Type.String({ description: 'The date that the project was created on' }),
                    ),
                    hostname: Type.Optional(
                      Type.Union([
                        Type.String({
                          description: 'The hostname for a CLI project, null if not set',
                        }),
                        Type.Null(),
                      ]),
                    ),
                    id: Type.Optional(Type.String({ description: 'The project identifier' })),
                    imageBaseImage: Type.Optional(
                      Type.String({ description: 'For docker projects shows the base image' }),
                    ),
                    imageCluster: Type.Optional(
                      Type.String({
                        description: 'For Kubernetes projects shows the origin cluster name',
                      }),
                    ),
                    imageId: Type.Optional(
                      Type.String({ description: 'For docker projects shows the ID of the image' }),
                    ),
                    imagePlatform: Type.Optional(
                      Type.String({
                        description: 'For docker projects shows the platform of the image',
                      }),
                    ),
                    imageTag: Type.Optional(
                      Type.String({
                        description: 'For docker projects shows the tag of the image',
                      }),
                    ),
                    importingUser: Type.Optional(
                      Type.Object(
                        {
                          email: Type.Optional(
                            Type.String({ description: 'The email of the user.' }),
                          ),
                          id: Type.Optional(Type.String({ description: 'The ID of the user.' })),
                          name: Type.Optional(
                            Type.String({ description: 'The name of the user.' }),
                          ),
                          username: Type.Optional(
                            Type.String({ description: 'The username of the user.' }),
                          ),
                        },
                        { description: 'The user who imported the project' },
                      ),
                    ),
                    isMonitored: Type.Optional(
                      Type.Boolean({
                        description:
                          'Describes if a project is currently monitored or it is de-activated',
                      }),
                    ),
                    issueCountsBySeverity: Type.Optional(
                      Type.Object(
                        {
                          critical: Type.Optional(
                            Type.Number({
                              description: 'Number of critical severity vulnerabilities',
                            }),
                          ),
                          high: Type.Optional(
                            Type.Number({ description: 'Number of high severity vulnerabilities' }),
                          ),
                          low: Type.Optional(
                            Type.Number({ description: 'Number of low severity vulnerabilities' }),
                          ),
                          medium: Type.Optional(
                            Type.Number({
                              description: 'Number of medium severity vulnerabilities',
                            }),
                          ),
                        },
                        {
                          description:
                            'Number of known vulnerabilities in the project, not including ignored issues',
                        },
                      ),
                    ),
                    lastTestedDate: Type.Optional(
                      Type.String({
                        description:
                          'The date on which the most recent test was conducted for this project',
                      }),
                    ),
                    name: Type.Optional(Type.String()),
                    origin: Type.Optional(
                      Type.String({ description: 'The origin the project was added from' }),
                    ),
                    owner: Type.Optional(
                      Type.Union([
                        Type.Object(
                          {},
                          {
                            description:
                              'The user who owns the project, null if not set\n\n{\n    "id": "e713cf94-bb02-4ea0-89d9-613cce0caed2",\n    "name": "example-user@snyk.io",\n    "username": "exampleUser",\n    "email": "example-user@snyk.io"\n}',
                          },
                        ),
                        Type.Null(),
                      ]),
                    ),
                    readOnly: Type.Optional(
                      Type.Boolean({ description: 'Whether the project is read-only' }),
                    ),
                    remediation: Type.Optional(
                      Type.Object(
                        {
                          patch: Type.Optional(
                            Type.Object(
                              {},
                              {
                                description:
                                  'Recommended patches to apply to the project\n\n(object)\n   paths (array) - List of paths to the vulnerable dependency that can be patched',
                              },
                            ),
                          ),
                          pin: Type.Optional(
                            Type.Object(
                              {},
                              {
                                description:
                                  'Recommended pins to apply to the project (Python only)\n\n(object)\n    + upgradeTo (string, required) - `package@version` to upgrade to\n    + vulns (array[string], required) - List of vulnerability ids that will be fixed as part of this upgrade\n    + isTransitive (boolean) - Describes if the dependency to be pinned is a transitive dependency',
                              },
                            ),
                          ),
                          upgrade: Type.Optional(
                            Type.Object(
                              {},
                              {
                                description:
                                  'Recommended upgrades to apply to the project\n\n(object)\n    + upgradeTo (string, required) - `package@version` to upgrade to\n    + upgrades (array[string], required) -  List of `package@version` that will be upgraded as part of this upgrade\n    + vulns (array[string], required) - List of vulnerability ids that will be fixed as part of this upgrade',
                              },
                            ),
                          ),
                        },
                        { description: 'Remediation data (if available)' },
                      ),
                    ),
                    remoteRepoUrl: Type.Optional(
                      Type.String({
                        description:
                          'The project remote repository url. Only set for projects imported via the Snyk CLI tool.',
                      }),
                    ),
                    tags: Type.Optional(
                      Type.Array(Type.Any(), { description: 'List of applied tags' }),
                    ),
                    targetReference: Type.Optional(
                      Type.Union([
                        Type.String({
                          description:
                            'The identifier for which revision of the resource is scanned by Snyk. For example this may be a branch for SCM project, or a tag for a container image',
                        }),
                        Type.Null(),
                      ]),
                    ),
                    testFrequency: Type.Optional(
                      Type.String({
                        description:
                          "The frequency of automated Snyk re-test. Can be 'daily', 'weekly or 'never'",
                      }),
                    ),
                    totalDependencies: Type.Optional(
                      Type.Number({ description: 'Number of dependencies of the project' }),
                    ),
                    type: Type.Optional(
                      Type.String({ description: 'The package manager of the project' }),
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
      toStandardSchemaV1(Type.Object({ orgId: Type.String(), projectId: Type.String() })),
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
                toStandardSchemaV1(
                  Type.Object({
                    attributes: Type.Optional(
                      Type.Object(
                        {
                          criticality: Type.Optional(Type.Array(Type.Any())),
                          environment: Type.Optional(Type.Array(Type.Any())),
                          lifecycle: Type.Optional(Type.Array(Type.Any())),
                        },
                        { description: 'Applied project attributes' },
                      ),
                    ),
                    branch: Type.Optional(
                      Type.Union([
                        Type.String({ description: 'The monitored branch (if available)' }),
                        Type.Null(),
                      ]),
                    ),
                    browseUrl: Type.Optional(
                      Type.String({ description: 'URL with project overview' }),
                    ),
                    created: Type.Optional(
                      Type.String({ description: 'The date that the project was created on' }),
                    ),
                    hostname: Type.Optional(
                      Type.Union([
                        Type.String({
                          description: 'The hostname for a CLI project, null if not set',
                        }),
                        Type.Null(),
                      ]),
                    ),
                    id: Type.Optional(Type.String({ description: 'The project identifier' })),
                    imageBaseImage: Type.Optional(
                      Type.String({ description: 'For docker projects shows the base image' }),
                    ),
                    imageCluster: Type.Optional(
                      Type.String({
                        description: 'For Kubernetes projects shows the origin cluster name',
                      }),
                    ),
                    imageId: Type.Optional(
                      Type.String({ description: 'For docker projects shows the ID of the image' }),
                    ),
                    imagePlatform: Type.Optional(
                      Type.String({
                        description: 'For docker projects shows the platform of the image',
                      }),
                    ),
                    imageTag: Type.Optional(
                      Type.String({
                        description: 'For docker projects shows the tag of the image',
                      }),
                    ),
                    importingUser: Type.Optional(
                      Type.Object(
                        {
                          email: Type.Optional(
                            Type.String({ description: 'The email of the user.' }),
                          ),
                          id: Type.Optional(Type.String({ description: 'The ID of the user.' })),
                          name: Type.Optional(
                            Type.String({ description: 'The name of the user.' }),
                          ),
                          username: Type.Optional(
                            Type.String({ description: 'The username of the user.' }),
                          ),
                        },
                        { description: 'The user who imported the project' },
                      ),
                    ),
                    isMonitored: Type.Optional(
                      Type.Boolean({
                        description:
                          'Describes if a project is currently monitored or it is de-activated',
                      }),
                    ),
                    issueCountsBySeverity: Type.Optional(
                      Type.Object(
                        {
                          critical: Type.Optional(
                            Type.Number({
                              description: 'Number of critical severity vulnerabilities',
                            }),
                          ),
                          high: Type.Optional(
                            Type.Number({ description: 'Number of high severity vulnerabilities' }),
                          ),
                          low: Type.Optional(
                            Type.Number({ description: 'Number of low severity vulnerabilities' }),
                          ),
                          medium: Type.Optional(
                            Type.Number({
                              description: 'Number of medium severity vulnerabilities',
                            }),
                          ),
                        },
                        {
                          description:
                            'Number of known vulnerabilities in the project, not including ignored issues',
                        },
                      ),
                    ),
                    lastTestedDate: Type.Optional(
                      Type.String({
                        description:
                          'The date on which the most recent test was conducted for this project',
                      }),
                    ),
                    name: Type.Optional(Type.String()),
                    origin: Type.Optional(
                      Type.String({ description: 'The origin the project was added from' }),
                    ),
                    owner: Type.Optional(
                      Type.Union([
                        Type.Object(
                          {},
                          {
                            description:
                              'The user who owns the project, null if not set\n\n{\n    "id": "e713cf94-bb02-4ea0-89d9-613cce0caed2",\n    "name": "example-user@snyk.io",\n    "username": "exampleUser",\n    "email": "example-user@snyk.io"\n}',
                          },
                        ),
                        Type.Null(),
                      ]),
                    ),
                    readOnly: Type.Optional(
                      Type.Boolean({ description: 'Whether the project is read-only' }),
                    ),
                    remediation: Type.Optional(
                      Type.Object(
                        {
                          patch: Type.Optional(
                            Type.Object(
                              {},
                              {
                                description:
                                  'Recommended patches to apply to the project\n\n(object)\n   paths (array) - List of paths to the vulnerable dependency that can be patched',
                              },
                            ),
                          ),
                          pin: Type.Optional(
                            Type.Object(
                              {},
                              {
                                description:
                                  'Recommended pins to apply to the project (Python only)\n\n(object)\n    + upgradeTo (string, required) - `package@version` to upgrade to\n    + vulns (array[string], required) - List of vulnerability ids that will be fixed as part of this upgrade\n    + isTransitive (boolean) - Describes if the dependency to be pinned is a transitive dependency',
                              },
                            ),
                          ),
                          upgrade: Type.Optional(
                            Type.Object(
                              {},
                              {
                                description:
                                  'Recommended upgrades to apply to the project\n\n(object)\n    + upgradeTo (string, required) - `package@version` to upgrade to\n    + upgrades (array[string], required) -  List of `package@version` that will be upgraded as part of this upgrade\n    + vulns (array[string], required) - List of vulnerability ids that will be fixed as part of this upgrade',
                              },
                            ),
                          ),
                        },
                        { description: 'Remediation data (if available)' },
                      ),
                    ),
                    remoteRepoUrl: Type.Optional(
                      Type.String({
                        description:
                          'The project remote repository url. Only set for projects imported via the Snyk CLI tool.',
                      }),
                    ),
                    tags: Type.Optional(
                      Type.Array(Type.Any(), { description: 'List of applied tags' }),
                    ),
                    targetReference: Type.Optional(
                      Type.Union([
                        Type.String({
                          description:
                            'The identifier for which revision of the resource is scanned by Snyk. For example this may be a branch for SCM project, or a tag for a container image',
                        }),
                        Type.Null(),
                      ]),
                    ),
                    testFrequency: Type.Optional(
                      Type.String({
                        description:
                          "The frequency of automated Snyk re-test. Can be 'daily', 'weekly or 'never'",
                      }),
                    ),
                    totalDependencies: Type.Optional(
                      Type.Number({ description: 'Number of dependencies of the project' }),
                    ),
                    type: Type.Optional(
                      Type.String({ description: 'The package manager of the project' }),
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
      toStandardSchemaV1(Type.Object({ orgId: Type.String(), projectId: Type.String() })),
    ),
    validator(
      'json',
      toStandardSchemaV1(
        Type.Object(
          {
            branch: Type.Optional(
              Type.String({ description: 'The branch that this project should be monitoring' }),
            ),
            owner: Type.Optional(
              Type.Object(
                {
                  id: Type.Optional(
                    Type.String({ description: 'A user to assign as the project owner.' }),
                  ),
                },
                {
                  description:
                    'Set to `null` to remove all ownership. User must be a member of the same organization as the project.',
                },
              ),
            ),
          },
          { examples: [{ branch: 'main', owner: { id: '1acd4d09-5602-4d04-9640-045fe928aaea' } }] },
        ),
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
      toStandardSchemaV1(Type.Object({ orgId: Type.String(), projectId: Type.String() })),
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
      toStandardSchemaV1(Type.Object({ orgId: Type.String(), projectId: Type.String() })),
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
                toStandardSchemaV1(
                  Type.Object({
                    issues: Type.Optional(
                      Type.Array(
                        Type.Object({
                          fixInfo: Type.Optional(
                            Type.Object(
                              {
                                fixedIn: Type.Optional(
                                  Type.Array(Type.Any(), {
                                    description:
                                      'The set of versions in which this issue has been fixed. If the issue spanned multiple versions (i.e. `1.x` and `2.x`) then there will be multiple `fixedIn` entries',
                                  }),
                                ),
                                isFixable: Type.Optional(
                                  Type.Boolean({
                                    description:
                                      "Whether all of the issue's paths are fixable. Paths that are already patched are not considered fixable unless they have an alternative remediation (e.g. pinning or upgrading). An upgrade path where the only changes are in transitive dependencies is only considered fixable if the package manager supports it.",
                                  }),
                                ),
                                isPartiallyFixable: Type.Optional(
                                  Type.Boolean({
                                    description:
                                      "Whether any of the issue's paths can be fixed. Paths that are already patched are not considered fixable unless they have an alternative remediation (e.g. pinning or upgrading).  An upgrade path where the only changes are in transitive dependencies is only considered fixable if the package manager supports it.",
                                  }),
                                ),
                                isPatchable: Type.Optional(
                                  Type.Boolean({
                                    description: "Whether all the of issue's paths are patchable",
                                  }),
                                ),
                                isPinnable: Type.Optional(
                                  Type.Boolean({
                                    description:
                                      'Whether the issue can be fixed by pinning a transitive',
                                  }),
                                ),
                                isUpgradable: Type.Optional(
                                  Type.Boolean({
                                    description: "Whether all of the issue's paths are upgradable",
                                  }),
                                ),
                                nearestFixedInVersion: Type.Optional(
                                  Type.String({
                                    description:
                                      'Nearest version which includes a fix for the issue. This is populated for container projects only.',
                                  }),
                                ),
                              },
                              {
                                description:
                                  'Information about fix/upgrade/pinnable options for the issue (Non-IaC projects only)',
                              },
                            ),
                          ),
                          id: Type.String({ description: 'The identifier of the issue' }),
                          ignoreReasons: Type.Optional(
                            Type.Array(Type.Any(), {
                              description: 'The list of reasons why the issue was ignored',
                            }),
                          ),
                          introducedThrough: Type.Optional(
                            Type.Array(Type.Any(), {
                              description:
                                'The list of what introduced the issue (it is available only for container project with Dockerfile)',
                            }),
                          ),
                          isIgnored: Type.Boolean({
                            description: 'Whether the issue has been ignored',
                          }),
                          isPatched: Type.Boolean({
                            description:
                              'Whether the issue has been patched (Non-IaC projects only)',
                          }),
                          issueData: Type.Object(
                            {
                              CVSSv3: Type.String({
                                description:
                                  'The CVSS v3 string that signifies how the CVSS score was calculated (Non-IaC projects only)',
                              }),
                              credit: Type.Array(Type.Any(), {
                                description:
                                  'The list of people responsible for first uncovering or reporting the issue (Non-IaC projects only)',
                              }),
                              cvssScore: Type.Number({
                                description:
                                  'The CVSS score that results from running the CVSSv3 string (Non-IaC projects only)',
                              }),
                              description: Type.String(),
                              disclosureTime: Type.String({
                                description: 'The date that the vulnerability was first disclosed',
                              }),
                              exploitMaturity: Type.String({
                                description: 'The exploit maturity of the issue',
                              }),
                              id: Type.String({ description: 'The identifier of the issue' }),
                              identifiers: Type.Object(
                                {
                                  CVE: Type.Optional(
                                    Type.Array(Type.Any(), {
                                      description: 'Common Vulnerability Enumeration identifiers',
                                    }),
                                  ),
                                  CWE: Type.Optional(
                                    Type.Array(Type.Any(), {
                                      description: 'Common Weakness Enumeration identifiers',
                                    }),
                                  ),
                                  OSVDB: Type.Optional(
                                    Type.Array(Type.Any(), {
                                      description:
                                        'Identifiers assigned by the Open Source Vulnerability Database (OSVDB)',
                                    }),
                                  ),
                                },
                                {
                                  description:
                                    'External identifiers assigned to the issue (Non-IaC projects only)',
                                },
                              ),
                              isMaliciousPackage: Type.Boolean({
                                description:
                                  'Whether the issue is intentional, indicating a malicious package',
                              }),
                              language: Type.String({
                                description: 'The language of the issue (Non-IaC projects only)',
                              }),
                              nearestFixedInVersion: Type.String({
                                description:
                                  'Nearest version which includes a fix for the issue. This is populated for container projects only. (Non-IaC projects only)',
                              }),
                              originalSeverity: Type.String({
                                description:
                                  'The original severity status of the issue, as retrieved from Snyk Vulnerability database, before policies are applied',
                              }),
                              patches: Type.Array(Type.Any(), {
                                description:
                                  'A list of patches available for the given issue (Non-IaC projects only)',
                              }),
                              path: Type.String({
                                description:
                                  'Path to the resource property violating the policy within the scanned project. (IaC projects only)',
                              }),
                              publicationTime: Type.String({
                                description:
                                  'The date that the vulnerability was first published by Snyk (Non-IaC projects only)',
                              }),
                              semver: Type.Object(
                                {
                                  unaffected: Type.Optional(
                                    Type.String({
                                      description: 'The ranges that are unaffected by the issue',
                                    }),
                                  ),
                                  vulnerable: Type.Optional(
                                    Type.Array(Type.Any(), {
                                      description:
                                        'The ranges that are vulnerable to the issue. May be an array or a string.',
                                    }),
                                  ),
                                },
                                {
                                  description:
                                    'The ranges that are vulnerable and unaffected by the issue (Non-IaC projects only)',
                                },
                              ),
                              severity: Type.String({
                                description:
                                  'The severity status of the issue, after policies are applied',
                              }),
                              title: Type.String({ description: 'The issue title' }),
                              url: Type.String({
                                description: 'URL to a page containing information about the issue',
                              }),
                              violatedPolicyPublicId: Type.String({
                                description:
                                  'The ID of the violated policy in the issue (IaC projects only)',
                              }),
                            },
                            {
                              additionalProperties: false,
                              description: 'The details of the issue',
                            },
                          ),
                          issueType: Type.String({
                            description: "type of the issue ('vuln', 'license' or 'configuration')",
                          }),
                          links: Type.Optional(
                            Type.Object(
                              {
                                paths: Type.Optional(
                                  Type.String({
                                    description:
                                      'The URL for the dependency paths that introduce this issue',
                                  }),
                                ),
                              },
                              {
                                description:
                                  'Onward links from this record (Non-IaC projects only)',
                              },
                            ),
                          ),
                          pkgName: Type.String({
                            description: 'The package name (Non-IaC projects only)',
                          }),
                          pkgVersions: Type.Array(Type.String(), {
                            description:
                              'List of affected package versions (Non-IaC projects only)',
                          }),
                          priority: Type.Optional(
                            Type.Object(
                              {
                                factors: Type.Optional(
                                  Type.Array(Type.Any(), {
                                    description:
                                      'The list of factors that contributed to the priority of the issue',
                                  }),
                                ),
                                score: Type.Optional(
                                  Type.Number({ description: 'The priority score of the issue' }),
                                ),
                              },
                              {
                                description:
                                  'Information about the priority of the issue (Non-IaC projects only)',
                              },
                            ),
                          ),
                        }),
                        { description: 'An array of identified issues' },
                      ),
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
      toStandardSchemaV1(Type.Object({ orgId: Type.String(), projectId: Type.String() })),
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
                    description:
                      'The exploit maturity levels of issues to filter the results by (Non-IaC projects only)',
                  }),
                ),
                ignored: Type.Optional(
                  Type.Boolean({
                    description:
                      'If set to `true`, only include issues which are ignored, if set to `false`, only include issues which are not ignored',
                  }),
                ),
                patched: Type.Optional(
                  Type.Boolean({
                    description:
                      'If set to `true`, only include issues which are patched, if set to `false`, only include issues which are not patched (Non-IaC projects only)',
                  }),
                ),
                priority: Type.Optional(
                  Type.Object(
                    {
                      score: Type.Optional(
                        Type.Object(
                          { max: Type.Optional(Type.Number()), min: Type.Optional(Type.Number()) },
                          {
                            description:
                              'Include issues where the priority score is between min and max',
                          },
                        ),
                      ),
                    },
                    { description: 'The priority to filter the issues by (Non-IaC projects only)' },
                  ),
                ),
                severities: Type.Optional(
                  Type.Array(Type.Any(), {
                    description: 'The severity levels of issues to filter the results by',
                  }),
                ),
                types: Type.Optional(
                  Type.Array(Type.Any(), {
                    description:
                      'The type of issues to filter the results by (Non-IaC projects only)',
                  }),
                ),
              }),
            ),
            includeDescription: Type.Optional(
              Type.Boolean({
                description:
                  "If set to `true`, Include issue's description, if set to `false` (by default), it won't (Non-IaC projects only)",
              }),
            ),
            includeIntroducedThrough: Type.Optional(
              Type.Boolean({
                description:
                  "If set to `true`, Include issue's introducedThrough, if set to `false` (by default), it won't. It's for container only projects (Non-IaC projects only)",
              }),
            ),
          },
          { examples: [{ includeDescription: false, includeIntroducedThrough: false }] },
        ),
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
                toStandardSchemaV1(
                  Type.Object({
                    attributes: Type.Optional(
                      Type.Object(
                        {
                          criticality: Type.Optional(Type.Array(Type.Any())),
                          environment: Type.Optional(Type.Array(Type.Any())),
                          lifecycle: Type.Optional(Type.Array(Type.Any())),
                        },
                        { description: 'Attributes now applied to the project' },
                      ),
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
      toStandardSchemaV1(Type.Object({ orgId: Type.String(), projectId: Type.String() })),
    ),
    validator(
      'json',
      toStandardSchemaV1(
        Type.Object(
          {
            criticality: Type.Optional(Type.Array(Type.Any())),
            environment: Type.Optional(Type.Array(Type.Any())),
            lifecycle: Type.Optional(Type.Array(Type.Any())),
          },
          {
            examples: [
              { criticality: ['high'], environment: ['backend'], lifecycle: ['development'] },
            ],
          },
        ),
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
      toStandardSchemaV1(Type.Object({ orgId: Type.String(), projectId: Type.String() })),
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
                toStandardSchemaV1(
                  Type.Object({
                    depGraph: Type.Object(
                      {
                        graph: Type.Object(
                          {
                            nodes: Type.Optional(
                              Type.Array(
                                Type.Object({
                                  deps: Type.Array(
                                    Type.Object({
                                      nodeId: Type.String({ description: 'The id of the node' }),
                                    }),
                                    {
                                      description:
                                        'A list of the direct dependencies of the package',
                                    },
                                  ),
                                  nodeId: Type.String({
                                    description: 'The internal id of the node',
                                  }),
                                  pkgId: Type.String({ description: 'The id of the package' }),
                                }),
                                { description: 'A list of the first-level packages' },
                              ),
                            ),
                            rootNodeId: Type.String({
                              description: 'The internal id of the root node',
                            }),
                          },
                          { description: 'A directional graph of the packages in the project' },
                        ),
                        pkgManager: Type.Object(
                          {
                            name: Type.String({ description: 'The name of the package manager' }),
                            repositories: Type.Optional(
                              Type.Array(Type.Object({ alias: Type.String() })),
                            ),
                            version: Type.Optional(
                              Type.String({ description: 'The version of the package manager' }),
                            ),
                          },
                          { description: 'The package manager of the project' },
                        ),
                        pkgs: Type.Array(
                          Type.Object({
                            id: Type.String({ description: 'The internal id of the package' }),
                            info: Type.Object({
                              name: Type.String({ description: 'The name of the package' }),
                              version: Type.Optional(
                                Type.String({ description: 'The version of the package' }),
                              ),
                            }),
                          }),
                          { description: 'A list of dependencies in the project' },
                        ),
                        schemaVersion: Type.String({
                          description: 'The scheme version of the depGraph object',
                        }),
                      },
                      { description: 'The dependency-graph object' },
                    ),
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
      toStandardSchemaV1(Type.Object({ orgId: Type.String(), projectId: Type.String() })),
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
                toStandardSchemaV1(
                  Type.Object({
                    snapshots: Type.Optional(
                      Type.Array(
                        Type.Object({
                          created: Type.String({
                            description: 'The date that the snapshot was taken',
                          }),
                          id: Type.String({ description: 'The snapshot identifier' }),
                          imageBaseImage: Type.Optional(Type.String()),
                          imageId: Type.Optional(Type.String()),
                          imagePlatform: Type.Optional(Type.String()),
                          imageTag: Type.Optional(Type.String()),
                          issueCounts: Type.Object(
                            {
                              license: Type.Optional(
                                Type.Object({
                                  critical: Type.Number({
                                    description: 'Number of critical severity vulnerabilities',
                                  }),
                                  high: Type.Number({
                                    description: 'Number of high severity vulnerabilities',
                                  }),
                                  low: Type.Number({
                                    description: 'Number of low severity vulnerabilities',
                                  }),
                                  medium: Type.Number({
                                    description: 'Number of medium severity vulnerabilities',
                                  }),
                                }),
                              ),
                              sast: Type.Optional(
                                Type.Object({
                                  critical: Type.Number({
                                    description: 'Number of critical severity vulnerabilities',
                                  }),
                                  high: Type.Number({
                                    description: 'Number of high severity vulnerabilities',
                                  }),
                                  low: Type.Number({
                                    description: 'Number of low severity vulnerabilities',
                                  }),
                                  medium: Type.Number({
                                    description: 'Number of medium severity vulnerabilities',
                                  }),
                                }),
                              ),
                              vuln: Type.Optional(
                                Type.Object({
                                  critical: Type.Number({
                                    description: 'Number of critical severity vulnerabilities',
                                  }),
                                  high: Type.Number({
                                    description: 'Number of high severity vulnerabilities',
                                  }),
                                  low: Type.Number({
                                    description: 'Number of low severity vulnerabilities',
                                  }),
                                  medium: Type.Number({
                                    description: 'Number of medium severity vulnerabilities',
                                  }),
                                }),
                              ),
                            },
                            {
                              description:
                                'Number of known vulnerabilities in the project, not including ignored issues',
                            },
                          ),
                          method: Type.Optional(
                            Type.Union(
                              [
                                Type.Literal('api'),
                                Type.Literal('cli'),
                                Type.Literal('recurring'),
                                Type.Literal('web'),
                                Type.Literal('web-test'),
                                Type.Literal('wizard'),
                              ],
                              { description: 'The method by which this snapshot was created.' },
                            ),
                          ),
                          totalDependencies: Type.Number({
                            description: 'Number of dependencies of the project',
                          }),
                        }),
                        {
                          description:
                            "A list of the project's snapshots, ordered according to date (latest first).",
                        },
                      ),
                    ),
                    total: Type.Optional(
                      Type.Number({ description: 'The total number of results' }),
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
      toStandardSchemaV1(Type.Object({ orgId: Type.String(), projectId: Type.String() })),
    ),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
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
                imageId: Type.Optional(
                  Type.String({
                    description: 'For container projects, filter by the ID of the image',
                  }),
                ),
              }),
            ),
          },
          {
            examples: [
              {
                filters: {
                  imageId:
                    'sha256:a368cbcfa6789bc347345f6d78902afe138b62ff5373d2aa5f37120277c90a67',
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
                toStandardSchemaV1(
                  Type.Object({
                    issues: Type.Optional(
                      Type.Array(
                        Type.Object({
                          fixInfo: Type.Optional(
                            Type.Object(
                              {
                                fixedIn: Type.Optional(
                                  Type.Array(Type.Any(), {
                                    description:
                                      'The set of versions in which this issue has been fixed. If the issue spanned multiple versions (i.e. `1.x` and `2.x`) then there will be multiple `fixedIn` entries',
                                  }),
                                ),
                                isFixable: Type.Optional(
                                  Type.Boolean({
                                    description:
                                      "Whether all of the issue's paths are fixable. Paths that are already patched are not considered fixable unless they have an alternative remediation (e.g. pinning or upgrading). An upgrade path where the only changes are in transitive dependencies is only considered fixable if the package manager supports it.",
                                  }),
                                ),
                                isPartiallyFixable: Type.Optional(
                                  Type.Boolean({
                                    description:
                                      "Whether any of the issue's paths can be fixed. Paths that are already patched are not considered fixable unless they have an alternative remediation (e.g. pinning or upgrading).  An upgrade path where the only changes are in transitive dependencies is only considered fixable if the package manager supports it.",
                                  }),
                                ),
                                isPatchable: Type.Optional(
                                  Type.Boolean({
                                    description: "Whether all the of issue's paths are patchable",
                                  }),
                                ),
                                isPinnable: Type.Optional(
                                  Type.Boolean({
                                    description:
                                      'Whether the issue can be fixed by pinning a transitive',
                                  }),
                                ),
                                isUpgradable: Type.Optional(
                                  Type.Boolean({
                                    description: "Whether all of the issue's paths are upgradable",
                                  }),
                                ),
                                nearestFixedInVersion: Type.Optional(
                                  Type.String({
                                    description:
                                      'Nearest version which includes a fix for the issue. This is populated for container projects only.',
                                  }),
                                ),
                              },
                              {
                                description:
                                  'Information about fix/upgrade/pinnable options for the issue (Non-IaC projects only)',
                              },
                            ),
                          ),
                          id: Type.String({ description: 'The identifier of the issue' }),
                          ignoreReasons: Type.Optional(
                            Type.Array(Type.Any(), {
                              description: 'The list of reasons why the issue was ignored',
                            }),
                          ),
                          introducedThrough: Type.Optional(
                            Type.Array(Type.Any(), {
                              description:
                                'The list of what introduced the issue (it is available only for container project with Dockerfile)',
                            }),
                          ),
                          isIgnored: Type.Boolean({
                            description: 'Whether the issue has been ignored',
                          }),
                          isPatched: Type.Boolean({
                            description:
                              'Whether the issue has been patched (Non-IaC projects only)',
                          }),
                          issueData: Type.Object(
                            {
                              CVSSv3: Type.String({
                                description:
                                  'The CVSS v3 string that signifies how the CVSS score was calculated (Non-IaC projects only)',
                              }),
                              credit: Type.Array(Type.Any(), {
                                description:
                                  'The list of people responsible for first uncovering or reporting the issue (Non-IaC projects only)',
                              }),
                              cvssScore: Type.Number({
                                description:
                                  'The CVSS score that results from running the CVSSv3 string (Non-IaC projects only)',
                              }),
                              description: Type.String(),
                              disclosureTime: Type.String({
                                description: 'The date that the vulnerability was first disclosed',
                              }),
                              exploitMaturity: Type.String({
                                description: 'The exploit maturity of the issue',
                              }),
                              id: Type.String({ description: 'The identifier of the issue' }),
                              identifiers: Type.Object(
                                {
                                  CVE: Type.Optional(
                                    Type.Array(Type.Any(), {
                                      description: 'Common Vulnerability Enumeration identifiers',
                                    }),
                                  ),
                                  CWE: Type.Optional(
                                    Type.Array(Type.Any(), {
                                      description: 'Common Weakness Enumeration identifiers',
                                    }),
                                  ),
                                  OSVDB: Type.Optional(
                                    Type.Array(Type.Any(), {
                                      description:
                                        'Identifiers assigned by the Open Source Vulnerability Database (OSVDB)',
                                    }),
                                  ),
                                },
                                {
                                  description:
                                    'External identifiers assigned to the issue (Non-IaC projects only)',
                                },
                              ),
                              isMaliciousPackage: Type.Boolean({
                                description:
                                  'Whether the issue is intentional, indicating a malicious package',
                              }),
                              language: Type.String({
                                description: 'The language of the issue (Non-IaC projects only)',
                              }),
                              nearestFixedInVersion: Type.String({
                                description:
                                  'Nearest version which includes a fix for the issue. This is populated for container projects only. (Non-IaC projects only)',
                              }),
                              originalSeverity: Type.String({
                                description:
                                  'The original severity status of the issue, as retrieved from Snyk Vulnerability database, before policies are applied',
                              }),
                              patches: Type.Array(Type.Any(), {
                                description:
                                  'A list of patches available for the given issue (Non-IaC projects only)',
                              }),
                              path: Type.String({
                                description:
                                  'Path to the resource property violating the policy within the scanned project. (IaC projects only)',
                              }),
                              publicationTime: Type.String({
                                description:
                                  'The date that the vulnerability was first published by Snyk (Non-IaC projects only)',
                              }),
                              semver: Type.Object(
                                {
                                  unaffected: Type.Optional(
                                    Type.String({
                                      description: 'The ranges that are unaffected by the issue',
                                    }),
                                  ),
                                  vulnerable: Type.Optional(
                                    Type.Array(Type.Any(), {
                                      description:
                                        'The ranges that are vulnerable to the issue. May be an array or a string.',
                                    }),
                                  ),
                                },
                                {
                                  description:
                                    'The ranges that are vulnerable and unaffected by the issue (Non-IaC projects only)',
                                },
                              ),
                              severity: Type.String({
                                description:
                                  'The severity status of the issue, after policies are applied',
                              }),
                              title: Type.String({ description: 'The issue title' }),
                              url: Type.String({
                                description: 'URL to a page containing information about the issue',
                              }),
                              violatedPolicyPublicId: Type.String({
                                description:
                                  'The ID of the violated policy in the issue (IaC projects only)',
                              }),
                            },
                            {
                              additionalProperties: false,
                              description: 'The details of the issue',
                            },
                          ),
                          issueType: Type.String({
                            description: "type of the issue ('vuln', 'license' or 'configuration')",
                          }),
                          links: Type.Optional(
                            Type.Object(
                              {
                                paths: Type.Optional(
                                  Type.String({
                                    description:
                                      'The URL for the dependency paths that introduce this issue',
                                  }),
                                ),
                              },
                              {
                                description:
                                  'Onward links from this record (Non-IaC projects only)',
                              },
                            ),
                          ),
                          pkgName: Type.String({
                            description: 'The package name (Non-IaC projects only)',
                          }),
                          pkgVersions: Type.Array(Type.String(), {
                            description:
                              'List of affected package versions (Non-IaC projects only)',
                          }),
                          priority: Type.Optional(
                            Type.Object(
                              {
                                factors: Type.Optional(
                                  Type.Array(Type.Any(), {
                                    description:
                                      'The list of factors that contributed to the priority of the issue',
                                  }),
                                ),
                                score: Type.Optional(
                                  Type.Number({ description: 'The priority score of the issue' }),
                                ),
                              },
                              {
                                description:
                                  'Information about the priority of the issue (Non-IaC projects only)',
                              },
                            ),
                          ),
                        }),
                        { description: 'An array of identified issues' },
                      ),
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
      toStandardSchemaV1(
        Type.Object({ orgId: Type.String(), projectId: Type.String(), snapshotId: Type.String() }),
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
                    description:
                      'The exploit maturity levels of issues to filter the results by (Non-IaC projects only)',
                  }),
                ),
                ignored: Type.Optional(
                  Type.Boolean({
                    description:
                      'If set to `true`, only include issues which are ignored, if set to `false`, only include issues which are not ignored',
                  }),
                ),
                patched: Type.Optional(
                  Type.Boolean({
                    description:
                      'If set to `true`, only include issues which are patched, if set to `false`, only include issues which are not patched (Non-IaC projects only)',
                  }),
                ),
                priority: Type.Optional(
                  Type.Object(
                    {
                      score: Type.Optional(
                        Type.Object(
                          { max: Type.Optional(Type.Number()), min: Type.Optional(Type.Number()) },
                          {
                            description:
                              'Include issues where the priority score is between min and max',
                          },
                        ),
                      ),
                    },
                    { description: 'The priority to filter the issues by (Non-IaC projects only)' },
                  ),
                ),
                severities: Type.Optional(
                  Type.Array(Type.Any(), {
                    description: 'The severity levels of issues to filter the results by',
                  }),
                ),
                types: Type.Optional(
                  Type.Array(Type.Any(), {
                    description:
                      'The type of issues to filter the results by (Non-IaC projects only)',
                  }),
                ),
              }),
            ),
            includeDescription: Type.Optional(
              Type.Boolean({
                description:
                  "If set to `true`, Include issue's description, if set to `false` (by default), it won't (Non-IaC projects only)",
              }),
            ),
            includeIntroducedThrough: Type.Optional(
              Type.Boolean({
                description:
                  "If set to `true`, Include issue's introducedThrough, if set to `false` (by default), it won't. It's for container only projects (Non-IaC projects only)",
              }),
            ),
          },
          { examples: [{ includeDescription: false, includeIntroducedThrough: false }] },
        ),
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
                toStandardSchemaV1(
                  Type.Object({
                    links: Type.Optional(
                      Type.Object(
                        {
                          last: Type.Optional(
                            Type.String({
                              description: 'The URL of the last page of paths for the issue',
                            }),
                          ),
                          next: Type.Optional(
                            Type.String({
                              description:
                                'The URL of the next page of paths for the issue, if not on the last page',
                            }),
                          ),
                          prev: Type.Optional(
                            Type.String({
                              description:
                                'The URL of the previous page of paths for the issue, if not on the first page',
                            }),
                          ),
                        },
                        { description: 'Onward links from this record' },
                      ),
                    ),
                    paths: Type.Optional(
                      Type.Array(
                        Type.Array(
                          Type.Object({
                            fixVersion: Type.Optional(
                              Type.String({
                                description:
                                  'The version to upgrade the package to in order to resolve the issue. This will only appear on the first element of the path, and only if the issue can be fixed by upgrading packages. Note that if the fix requires upgrading transitive dependencies, `fixVersion` will be the same as `version`.',
                              }),
                            ),
                            name: Type.Optional(Type.String({ description: 'The package name' })),
                            version: Type.Optional(
                              Type.String({ description: 'The package version' }),
                            ),
                          }),
                        ),
                        { description: 'A list of the dependency paths that introduce the issue' },
                      ),
                    ),
                    snapshotId: Type.Optional(
                      Type.String({
                        description:
                          'The identifier of the snapshot for which the paths have been found',
                      }),
                    ),
                    total: Type.Optional(
                      Type.Number({ description: 'The total number of results' }),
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
      toStandardSchemaV1(
        Type.Object({
          orgId: Type.String(),
          projectId: Type.String(),
          snapshotId: Type.String(),
          issueId: Type.String(),
        }),
      ),
    ),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          perPage: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({
                  pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$',
                  default: '100',
                }),
                (value) => Number.isFinite(Number(value)),
                () => 'must be a finite number',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          page: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({
                  pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$',
                  default: '1',
                }),
                (value) => Number.isFinite(Number(value)),
                () => 'must be a finite number',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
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
              schema: resolver(toStandardSchemaV1(IgnorePathSchema)),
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
      toStandardSchemaV1(
        Type.Object({ orgId: Type.String(), projectId: Type.String(), issueId: Type.String() }),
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
              schema: resolver(toStandardSchemaV1(Type.Array(Type.Any()))),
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
      toStandardSchemaV1(
        Type.Object({ orgId: Type.String(), projectId: Type.String(), issueId: Type.String() }),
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
              schema: resolver(toStandardSchemaV1(IgnorePathSchema)),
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
      toStandardSchemaV1(
        Type.Object({ orgId: Type.String(), projectId: Type.String(), issueId: Type.String() }),
      ),
    ),
    validator(
      'json',
      toStandardSchemaV1(
        Type.Object(
          {
            disregardIfFixable: Type.Boolean({
              description: 'Only ignore the issue if no upgrade or patch is available.',
            }),
            expires: Type.Optional(
              Type.String({
                description: 'The timestamp that the issue will no longer be ignored.',
              }),
            ),
            ignorePath: Type.Optional(
              Type.String({
                description: 'The path to ignore (default is `*` which represents all paths).',
              }),
            ),
            reason: Type.Optional(
              Type.String({ description: 'The reason that the issue was ignored.' }),
            ),
            reasonType: Type.Union(
              [
                Type.Literal('not-vulnerable'),
                Type.Literal('wont-fix'),
                Type.Literal('temporary-ignore'),
              ],
              { description: 'The classification of the ignore.' },
            ),
          },
          {
            examples: [
              {
                disregardIfFixable: false,
                expires: '',
                ignorePath: '',
                reason: '',
                reasonType: 'not-vulnerable',
              },
            ],
          },
        ),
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
      toStandardSchemaV1(
        Type.Object({ orgId: Type.String(), projectId: Type.String(), issueId: Type.String() }),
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
              schema: resolver(toStandardSchemaV1(IssueIdSchema)),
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
      toStandardSchemaV1(Type.Object({ orgId: Type.String(), projectId: Type.String() })),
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
                toStandardSchemaV1(
                  Type.Object({
                    jiraIssue: Type.Optional(
                      Type.Object(
                        {
                          id: Type.Optional(
                            Type.String({ description: 'The id of the issue in Jira.' }),
                          ),
                          key: Type.Optional(
                            Type.String({ description: 'The key of the issue in Jira.' }),
                          ),
                        },
                        { description: 'The details about the jira issue.' },
                      ),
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
      toStandardSchemaV1(
        Type.Object({ issueId: Type.String(), orgId: Type.String(), projectId: Type.String() }),
      ),
    ),
    validator(
      'json',
      toStandardSchemaV1(
        Type.Object(
          {
            fields: Type.Optional(
              Type.Object({
                issuetype: Type.Optional(
                  Type.Object(
                    {},
                    {
                      description:
                        'See https://developer.atlassian.com/cloud/jira/platform/rest/v3/api-group-issues/#api-rest-api-3-issue-post for details of what to send as fields.',
                    },
                  ),
                ),
                project: Type.Optional(
                  Type.Object(
                    {},
                    {
                      description:
                        'See https://developer.atlassian.com/cloud/jira/platform/rest/v3/api-group-issues/#api-rest-api-3-issue-post for details of what to send as fields.',
                    },
                  ),
                ),
                summary: Type.Optional(
                  Type.String({
                    description:
                      'See https://developer.atlassian.com/cloud/jira/platform/rest/v3/api-group-issues/#api-rest-api-3-issue-post for details of what to send as fields.',
                  }),
                ),
              }),
            ),
          },
          { examples: [{ fields: { issuetype: {}, project: {}, summary: '' } }] },
        ),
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
                toStandardSchemaV1(
                  Type.Object({
                    links: Type.Optional(
                      Type.Object(
                        {
                          last: Type.Optional(
                            Type.String({
                              description: 'The URL of the last page of paths for the issue',
                            }),
                          ),
                          next: Type.Optional(
                            Type.String({
                              description:
                                'The URL of the next page of paths for the issue, if not on the last page',
                            }),
                          ),
                          prev: Type.Optional(
                            Type.String({
                              description:
                                'The URL of the previous page of paths for the issue, if not on the first page',
                            }),
                          ),
                        },
                        { description: 'Onward links from this record' },
                      ),
                    ),
                    paths: Type.Optional(
                      Type.Array(
                        Type.Array(
                          Type.Object({
                            fixVersion: Type.Optional(
                              Type.String({
                                description:
                                  'The version to upgrade the package to in order to resolve the issue. This will only appear on the first element of the path, and only if the issue can be fixed by upgrading packages. Note that if the fix requires upgrading transitive dependencies, `fixVersion` will be the same as `version`.',
                              }),
                            ),
                            name: Type.Optional(Type.String({ description: 'The package name' })),
                            version: Type.Optional(
                              Type.String({ description: 'The package version' }),
                            ),
                          }),
                        ),
                        { description: 'A list of the dependency paths that introduce the issue' },
                      ),
                    ),
                    snapshotId: Type.Optional(
                      Type.String({
                        description:
                          'The identifier of the snapshot for which the paths have been found',
                      }),
                    ),
                    total: Type.Optional(
                      Type.Number({ description: 'The total number of results' }),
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
      toStandardSchemaV1(
        Type.Object({ orgId: Type.String(), projectId: Type.String(), issueId: Type.String() }),
      ),
    ),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          snapshotId: Type.Optional(Type.String({ default: 'latest' })),
          perPage: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({
                  pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$',
                  default: '100',
                }),
                (value) => Number.isFinite(Number(value)),
                () => 'must be a finite number',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          page: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({
                  pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$',
                  default: '1',
                }),
                (value) => Number.isFinite(Number(value)),
                () => 'must be a finite number',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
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
          content: { '*/*': { schema: resolver(toStandardSchemaV1(IssueIdSchema)) } },
          description: 'OK',
          headers: {},
        },
      },
      summary: 'List all jira issues',
      tags: ['Projects'],
    }),
    validator(
      'param',
      toStandardSchemaV1(Type.Object({ orgId: Type.String(), projectId: Type.String() })),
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
      toStandardSchemaV1(Type.Object({ orgId: Type.String(), projectId: Type.String() })),
    ),
    validator(
      'json',
      toStandardSchemaV1(
        Type.Object(
          {
            targetOrgId: Type.Optional(
              Type.String({
                description:
                  'The ID of the organization that the project should be moved to. The API_KEY must have group admin permissions. If the project is moved to a new group, a personal level API key is needed.',
              }),
            ),
          },
          { examples: [{ targetOrgId: '4a18d42f-0706-4ad0-b127-24078731fbed' }] },
        ),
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
                toStandardSchemaV1(
                  Type.Object({
                    autoDepUpgradeEnabled: Type.Optional(
                      Type.Boolean({
                        description:
                          'If set to `true`, Snyk will raise dependency upgrade PRs automatically.',
                      }),
                    ),
                    autoDepUpgradeIgnoredDependencies: Type.Optional(
                      Type.Array(Type.Any(), {
                        description:
                          'An array of comma-separated strings with names of dependencies you wish Snyk to ignore to upgrade.',
                      }),
                    ),
                    autoDepUpgradeLimit: Type.Optional(
                      Type.Number({ description: 'The limit on auto dependency upgrade PRs.' }),
                    ),
                    autoDepUpgradeMinAge: Type.Optional(
                      Type.Number({
                        description:
                          'The age (in days) that an automatic dependency check is valid for',
                      }),
                    ),
                    autoRemediationPrs: Type.Optional(
                      Type.Object(
                        {
                          backlogPrsEnabled: Type.Optional(
                            Type.Boolean({
                              description:
                                'If true, allows automatic remediation of newly identified issues, or older issues where a fix has been identified',
                            }),
                          ),
                          freshPrsEnabled: Type.Optional(
                            Type.Boolean({
                              description:
                                'If true, allows automatic remediation of prioritized backlog issues',
                            }),
                          ),
                          usePatchRemediation: Type.Optional(
                            Type.Boolean({
                              description: 'If true, allows using patched remediation',
                            }),
                          ),
                        },
                        { description: 'Defines automatic remediation policies' },
                      ),
                    ),
                    pullRequestAssignment: Type.Optional(
                      Type.Object(
                        {
                          assignees: Type.Optional(
                            Type.Array(Type.Any(), {
                              description:
                                "an array of usernames that have contributed to the organization's project(s).",
                            }),
                          ),
                          enabled: Type.Optional(
                            Type.Boolean({
                              description:
                                "if the organization's project(s) will assign Snyk pull requests.",
                            }),
                          ),
                          type: Type.Optional(
                            Type.Union([Type.Literal('auto'), Type.Literal('manual')], {
                              description:
                                'a string representing the type of assignment your projects require.',
                            }),
                          ),
                        },
                        { description: 'assign Snyk pull requests' },
                      ),
                    ),
                    pullRequestFailOnAnyVulns: Type.Optional(
                      Type.Boolean({
                        description:
                          'If set to `true`, fail Snyk Test if the repo has any vulnerabilities. Otherwise, fail only when the PR is adding a vulnerable dependency.',
                      }),
                    ),
                    pullRequestFailOnlyForHighSeverity: Type.Optional(
                      Type.Boolean({
                        description:
                          'If set to `true`, fail Snyk Test only for high and critical severity vulnerabilities',
                      }),
                    ),
                    pullRequestTestEnabled: Type.Optional(
                      Type.Boolean({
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
      toStandardSchemaV1(Type.Object({ orgId: Type.String(), projectId: Type.String() })),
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
                toStandardSchemaV1(
                  Type.Object({
                    autoDepUpgradeEnabled: Type.Optional(
                      Type.Boolean({
                        description:
                          'If set to `true`, Snyk will raise dependency upgrade PRs automatically.',
                      }),
                    ),
                    autoDepUpgradeIgnoredDependencies: Type.Optional(
                      Type.Array(Type.Any(), {
                        description:
                          'An array of comma-separated strings with names of dependencies you wish Snyk to ignore to upgrade.',
                      }),
                    ),
                    autoDepUpgradeLimit: Type.Optional(
                      Type.Number({ description: 'The limit on auto dependency upgrade PRs.' }),
                    ),
                    autoDepUpgradeMinAge: Type.Optional(
                      Type.Number({
                        description:
                          'The age (in days) that an automatic dependency check is valid for',
                      }),
                    ),
                    autoRemediationPrs: Type.Optional(
                      Type.Object(
                        {
                          backlogPrsEnabled: Type.Optional(
                            Type.Boolean({
                              description:
                                'If true, allows automatic remediation of newly identified issues, or older issues where a fix has been identified',
                            }),
                          ),
                          freshPrsEnabled: Type.Optional(
                            Type.Boolean({
                              description:
                                'If true, allows automatic remediation of prioritized backlog issues',
                            }),
                          ),
                          usePatchRemediation: Type.Optional(
                            Type.Boolean({
                              description: 'If true, allows using patched remediation',
                            }),
                          ),
                        },
                        { description: 'Defines automatic remediation policies' },
                      ),
                    ),
                    pullRequestAssignment: Type.Optional(
                      Type.Object(
                        {
                          assignees: Type.Optional(
                            Type.Array(Type.Any(), {
                              description:
                                "an array of usernames that have contributed to the organization's project(s).",
                            }),
                          ),
                          enabled: Type.Optional(
                            Type.Boolean({
                              description:
                                "if the organization's project(s) will assign Snyk pull requests.",
                            }),
                          ),
                          type: Type.Optional(
                            Type.Union([Type.Literal('auto'), Type.Literal('manual')], {
                              description:
                                'a string representing the type of assignment your projects require.',
                            }),
                          ),
                        },
                        { description: 'assign Snyk pull requests' },
                      ),
                    ),
                    pullRequestFailOnAnyVulns: Type.Optional(
                      Type.Boolean({
                        description:
                          'If set to `true`, fail Snyk Test if the repo has any vulnerabilities. Otherwise, fail only when the PR is adding a vulnerable dependency.',
                      }),
                    ),
                    pullRequestFailOnlyForHighSeverity: Type.Optional(
                      Type.Boolean({
                        description:
                          'If set to `true`, fail Snyk Test only for high and critical severity vulnerabilities',
                      }),
                    ),
                    pullRequestTestEnabled: Type.Optional(
                      Type.Boolean({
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
      toStandardSchemaV1(Type.Object({ orgId: Type.String(), projectId: Type.String() })),
    ),
    validator(
      'json',
      toStandardSchemaV1(
        Type.Object(
          {
            autoDepUpgradeEnabled: Type.Optional(
              Type.Boolean({
                description:
                  'If set to `true`, Snyk will raise dependency upgrade PRs automatically.',
              }),
            ),
            autoDepUpgradeIgnoredDependencies: Type.Optional(
              Type.Array(Type.Any(), {
                description:
                  'An array of comma-separated strings with names of dependencies you wish Snyk to ignore to upgrade.',
              }),
            ),
            autoDepUpgradeLimit: Type.Optional(
              Type.Number({ description: 'The limit on auto dependency upgrade PRs.' }),
            ),
            autoDepUpgradeMinAge: Type.Optional(
              Type.Number({
                description: 'The age (in days) that an automatic dependency check is valid for',
              }),
            ),
            autoRemediationPrs: Type.Optional(
              Type.Object(
                {
                  backlogPrsEnabled: Type.Optional(
                    Type.Boolean({
                      description:
                        'If true, allows automatic remediation of newly identified issues, or older issues where a fix has been identified',
                    }),
                  ),
                  freshPrsEnabled: Type.Optional(
                    Type.Boolean({
                      description:
                        'If true, allows automatic remediation of prioritized backlog issues',
                    }),
                  ),
                  usePatchRemediation: Type.Optional(
                    Type.Boolean({ description: 'If true, allows using patched remediation' }),
                  ),
                },
                { description: 'Defines automatic remediation policies' },
              ),
            ),
            pullRequestAssignment: Type.Optional(
              Type.Object(
                {
                  assignees: Type.Optional(
                    Type.Array(Type.Any(), {
                      description:
                        "an array of usernames that have contributed to the organization's project(s).",
                    }),
                  ),
                  enabled: Type.Optional(
                    Type.Boolean({
                      description:
                        "if the organization's project(s) will assign Snyk pull requests.",
                    }),
                  ),
                  type: Type.Optional(
                    Type.Union([Type.Literal('auto'), Type.Literal('manual')], {
                      description:
                        'a string representing the type of assignment your projects require.',
                    }),
                  ),
                },
                { description: 'assign Snyk pull requests' },
              ),
            ),
            pullRequestFailOnAnyVulns: Type.Optional(
              Type.Boolean({
                description:
                  'If set to `true`, fail Snyk Test if the repo has any vulnerabilities. Otherwise, fail only when the PR is adding a vulnerable dependency.',
              }),
            ),
            pullRequestFailOnlyForHighSeverity: Type.Optional(
              Type.Boolean({
                description:
                  'If set to `true`, fail Snyk Test only for high and critical severity vulnerabilities',
              }),
            ),
            pullRequestTestEnabled: Type.Optional(
              Type.Boolean({
                description: 'If set to `true`, Snyk Test checks PRs for vulnerabilities.:cq',
              }),
            ),
          },
          {
            examples: [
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
          },
        ),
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
      toStandardSchemaV1(Type.Object({ orgId: Type.String(), projectId: Type.String() })),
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
                toStandardSchemaV1(
                  Type.Object({
                    tags: Type.Optional(
                      Type.Array(Type.Any(), { description: 'Tags now applied to the project' }),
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
      toStandardSchemaV1(Type.Object({ orgId: Type.String(), projectId: Type.String() })),
    ),
    validator(
      'json',
      toStandardSchemaV1(
        Type.Object(
          {
            key: Type.Optional(
              Type.String({
                description: 'Alphanumeric including - and _ with a limit of 30 characters',
              }),
            ),
            value: Type.Optional(
              Type.String({
                description: 'Alphanumeric including - and _ with a limit of 50 characters',
              }),
            ),
          },
          { examples: [{ key: 'example-tag-key', value: 'example-tag-value' }] },
        ),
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
                toStandardSchemaV1(
                  Type.Object({
                    tags: Type.Optional(
                      Type.Array(Type.Any(), { description: 'Tags now applied to the project' }),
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
      toStandardSchemaV1(Type.Object({ orgId: Type.String(), projectId: Type.String() })),
    ),
    validator(
      'json',
      toStandardSchemaV1(
        Type.Object(
          {
            key: Type.Optional(
              Type.String({
                description: 'Alphanumeric including - and _ with a limit of 30 characters',
              }),
            ),
            value: Type.Optional(
              Type.String({
                description: 'Alphanumeric including - and _ with a limit of 50 characters',
              }),
            ),
          },
          { examples: [{ key: 'example-tag-key', value: 'example-tag-value' }] },
        ),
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
                toStandardSchemaV1(
                  Type.Object({
                    org: Type.Optional(
                      Type.Object({
                        id: Type.Optional(
                          Type.String({ description: 'The identifier of the org' }),
                        ),
                        name: Type.Optional(Type.String()),
                      }),
                    ),
                    projects: Type.Optional(
                      Type.Array(
                        Type.Object({
                          attributes: Type.Optional(
                            Type.Object(
                              {
                                criticality: Type.Optional(Type.Array(Type.Any())),
                                environment: Type.Optional(Type.Array(Type.Any())),
                                lifecycle: Type.Optional(Type.Array(Type.Any())),
                              },
                              { description: 'Applied project attributes' },
                            ),
                          ),
                          branch: Type.Optional(
                            Type.Union([
                              Type.String({ description: 'The monitored branch (if available)' }),
                              Type.Null(),
                            ]),
                          ),
                          browseUrl: Type.Optional(
                            Type.String({ description: 'URL with project overview' }),
                          ),
                          created: Type.Optional(
                            Type.String({
                              description: 'The date that the project was created on',
                            }),
                          ),
                          id: Type.Optional(Type.String({ description: 'The project identifier' })),
                          imageBaseImage: Type.Optional(
                            Type.String({
                              description: 'For docker projects shows the base image',
                            }),
                          ),
                          imageCluster: Type.Optional(
                            Type.String({
                              description: 'For Kubernetes projects shows the origin cluster name',
                            }),
                          ),
                          imageId: Type.Optional(
                            Type.String({
                              description: 'For docker projects shows the ID of the image',
                            }),
                          ),
                          imagePlatform: Type.Optional(
                            Type.String({
                              description: 'For docker projects shows the platform of the image',
                            }),
                          ),
                          imageTag: Type.Optional(
                            Type.String({
                              description: 'For docker projects shows the tag of the image',
                            }),
                          ),
                          importingUser: Type.Optional(
                            Type.Object(
                              {
                                email: Type.Optional(
                                  Type.String({ description: 'The email of the user.' }),
                                ),
                                id: Type.Optional(
                                  Type.String({ description: 'The ID of the user.' }),
                                ),
                                name: Type.Optional(
                                  Type.String({ description: 'The name of the user.' }),
                                ),
                                username: Type.Optional(
                                  Type.String({ description: 'The username of the user.' }),
                                ),
                              },
                              { description: 'The user who imported the project' },
                            ),
                          ),
                          isMonitored: Type.Optional(
                            Type.Boolean({
                              description:
                                'Describes if a project is currently monitored or it is de-activated',
                            }),
                          ),
                          issueCountsBySeverity: Type.Optional(
                            Type.Object(
                              {
                                critical: Type.Optional(
                                  Type.Number({
                                    description: 'Number of critical severity vulnerabilities',
                                  }),
                                ),
                                high: Type.Optional(
                                  Type.Number({
                                    description: 'Number of high severity vulnerabilities',
                                  }),
                                ),
                                low: Type.Optional(
                                  Type.Number({
                                    description: 'Number of low severity vulnerabilities',
                                  }),
                                ),
                                medium: Type.Optional(
                                  Type.Number({
                                    description: 'Number of medium severity vulnerabilities',
                                  }),
                                ),
                              },
                              {
                                description:
                                  'Number of known vulnerabilities in the project, not including ignored issues',
                              },
                            ),
                          ),
                          lastTestedDate: Type.Optional(
                            Type.String({
                              description:
                                'The date on which the most recent test was conducted for this project',
                            }),
                          ),
                          name: Type.Optional(Type.String()),
                          origin: Type.Optional(
                            Type.String({ description: 'The origin the project was added from' }),
                          ),
                          owner: Type.Optional(
                            Type.Union([
                              Type.Object(
                                {},
                                {
                                  description:
                                    'The user who owns the project, null if not set\n\n{\n    "id": "e713cf94-bb02-4ea0-89d9-613cce0caed2",\n    "name": "example-user@snyk.io",\n    "username": "exampleUser",\n    "email": "example-user@snyk.io"\n}',
                                },
                              ),
                              Type.Null(),
                            ]),
                          ),
                          readOnly: Type.Optional(
                            Type.Boolean({ description: 'Whether the project is read-only' }),
                          ),
                          remoteRepoUrl: Type.Optional(
                            Type.String({
                              description:
                                'The project remote repository url. Only set for projects imported via the Snyk CLI tool.',
                            }),
                          ),
                          tags: Type.Optional(
                            Type.Array(Type.Any(), { description: 'List of applied tags' }),
                          ),
                          targetReference: Type.Optional(
                            Type.Union([
                              Type.String({
                                description:
                                  'The identifier for which revision of the resource is scanned by Snyk. For example this may be a branch for SCM project, or a tag for a container image',
                              }),
                              Type.Null(),
                            ]),
                          ),
                          testFrequency: Type.Optional(
                            Type.String({
                              description:
                                "The frequency of automated Snyk re-test. Can be 'daily', 'weekly or 'never'",
                            }),
                          ),
                          totalDependencies: Type.Optional(
                            Type.Number({ description: 'Number of dependencies of the project' }),
                          ),
                          type: Type.Optional(
                            Type.String({ description: 'The package manager of the project' }),
                          ),
                        }),
                        { description: "A list of org's projects" },
                      ),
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
    validator('param', toStandardSchemaV1(Type.Object({ orgId: Type.String() }))),
    validator(
      'json',
      toStandardSchemaV1(
        Type.Object(
          {
            filters: Type.Optional(
              Type.Object({
                attributes: Type.Optional(
                  Type.Object(
                    {
                      criticality: Type.Optional(Type.Array(Type.Any())),
                      environment: Type.Optional(Type.Array(Type.Any())),
                      lifecycle: Type.Optional(Type.Array(Type.Any())),
                    },
                    {
                      description:
                        'When you filter by multiple values on a single attribute, you will return projects that have been assigned one or more of the values in the filter.\n\nWhen you filter by multiple attributes, you will return projects which have been assigned values of both attributes in the filter.',
                    },
                  ),
                ),
                isMonitored: Type.Optional(
                  Type.Boolean({
                    description:
                      'If set to `true`, only include projects which are monitored, if set to `false`, only include projects which are not monitored',
                  }),
                ),
                name: Type.Optional(
                  Type.String({
                    description:
                      'If supplied, only projects that have a name that **starts with** this value will be returned',
                  }),
                ),
                origin: Type.Optional(
                  Type.String({
                    description:
                      'If supplied, only projects that exactly match this origin will be returned',
                  }),
                ),
                tags: Type.Optional(
                  Type.Object({
                    includes: Type.Optional(
                      Type.Array(Type.Any(), {
                        description:
                          'A project must have all provided tags in order to be included in the response. A maximum of 3 tags can be supplied.',
                      }),
                    ),
                  }),
                ),
                type: Type.Optional(
                  Type.String({
                    description:
                      'If supplied, only projects that exactly match this type will be returned',
                  }),
                ),
              }),
            ),
          },
          {
            examples: [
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
          },
        ),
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
              schema: resolver(toStandardSchemaV1(Type.Array(Type.Any()))),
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
    validator('param', toStandardSchemaV1(Type.Object({ orgId: Type.String() }))),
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
                toStandardSchemaV1(
                  Type.Object({
                    created: Type.Optional(
                      Type.String({
                        description: 'Timestamp of when this provision record was created.',
                      }),
                    ),
                    email: Type.Optional(Type.String({ description: 'The email of the user.' })),
                    role: Type.Optional(
                      Type.String({ description: 'Name of the role granted for this user.' }),
                    ),
                    rolePublicId: Type.Optional(
                      Type.String({ description: 'ID of the role to granted for this user.' }),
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
    validator('param', toStandardSchemaV1(Type.Object({ orgId: Type.String() }))),
    validator(
      'json',
      toStandardSchemaV1(
        Type.Object(
          {
            email: Type.String({ description: 'The email of the user.' }),
            role: Type.Optional(
              Type.String({
                description:
                  'Deprecated. Name of the role to grant this user. Must be one of `ADMIN`, `COLLABORATOR`, or `RESTRICTED_COLLABORATOR`. This field is invalid if `rolePublicId` is supplied with the request.',
              }),
            ),
            rolePublicId: Type.Optional(
              Type.String({ description: 'ID of the role to grant this user.' }),
            ),
          },
          { examples: [{ email: '', role: '', rolePublicId: '' }] },
        ),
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
                toStandardSchemaV1(
                  Type.Object({
                    ok: Type.Optional(Type.Boolean({ description: 'Deletion succeeded.' })),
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
    validator('param', toStandardSchemaV1(Type.Object({ orgId: Type.String() }))),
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
                toStandardSchemaV1(
                  Type.Object({
                    requestAccess: Type.Optional(
                      Type.Object(
                        {
                          enabled: Type.Boolean({
                            description:
                              'Whether requesting access to the organization is enabled.',
                          }),
                        },
                        {
                          description:
                            'Will only be returned if `API_KEY` has read access to request access settings.',
                        },
                      ),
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
    validator('param', toStandardSchemaV1(Type.Object({ orgId: Type.String() }))),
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
                toStandardSchemaV1(
                  Type.Object({
                    requestAccess: Type.Optional(
                      Type.Object(
                        {
                          enabled: Type.Boolean({
                            description:
                              'Whether requesting access to the organization is enabled.',
                          }),
                        },
                        {
                          description:
                            'Will only be returned if `API_KEY` has read access to request access settings.',
                        },
                      ),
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
    validator('param', toStandardSchemaV1(Type.Object({ orgId: Type.String() }))),
    validator(
      'json',
      toStandardSchemaV1(
        Type.Object(
          {
            requestAccess: Type.Optional(
              Type.Object(
                {
                  enabled: Type.Boolean({
                    description: 'Whether requesting access to the organization is enabled.',
                  }),
                },
                {
                  description:
                    'Can only be updated if `API_KEY` has edit access to request access settings.',
                },
              ),
            ),
          },
          { examples: [{ requestAccess: { enabled: true } }] },
        ),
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
    validator('param', toStandardSchemaV1(Type.Object({ orgId: Type.String() }))),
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
    validator('param', toStandardSchemaV1(Type.Object({ orgId: Type.String() }))),
    validator(
      'json',
      toStandardSchemaV1(
        Type.Object({
          secret: Type.Optional(
            Type.String({
              description:
                'This is a password you create, that Snyk uses to sign our transports to you, so you be sure the notification is authentic. Your `secret` should: Be a random string with high entropy; Not be used for anything else; Only known to Snyk and your webhook transport consuming code;',
            }),
          ),
          url: Type.Optional(
            Type.String({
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
      toStandardSchemaV1(Type.Object({ orgId: Type.String(), webhookId: Type.String() })),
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
      toStandardSchemaV1(Type.Object({ orgId: Type.String(), webhookId: Type.String() })),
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
      toStandardSchemaV1(Type.Object({ orgId: Type.String(), webhookId: Type.String() })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
