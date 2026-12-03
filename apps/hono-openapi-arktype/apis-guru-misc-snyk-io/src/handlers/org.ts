import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { type } from 'arktype'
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
                type({
                  'errorRef?': type('string').describe('[UUID] An error ref to contact Snyk with'),
                  'message?': type('string').describe('The error message'),
                }),
              ),
            },
            'application/json; charset=utf-8': {
              schema: resolver(
                type({
                  'errorRef?': type('string').describe('[UUID] An error ref to contact Snyk with'),
                  'message?': type('string').describe('The error message'),
                }),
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
                type({
                  'errorRef?': type('string').describe('[UUID] An error ref to contact Snyk with'),
                  'message?': type('string').describe('The error message'),
                }),
              ),
            },
            'application/json; charset=utf-8': {
              schema: resolver(
                type({
                  'errorRef?': type('string').describe('[UUID] An error ref to contact Snyk with'),
                  'message?': type('string').describe('The error message'),
                }),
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
                type({
                  'errorRef?': type('string').describe('[UUID] An error ref to contact Snyk with'),
                  'message?': type('string').describe('The error message'),
                }),
              ),
            },
            'application/json; charset=utf-8': {
              schema: resolver(
                type({
                  'errorRef?': type('string').describe('[UUID] An error ref to contact Snyk with'),
                  'message?': type('string').describe('The error message'),
                }),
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
      type({
        'groupId?': type('string').describe(
          'The group ID. The `API_KEY` must have access to this group.',
        ),
        name: type('string').describe('The name of the new organization'),
        'sourceOrgId?': type('string').describe(
          'The id of an organization to copy settings from.\n\nIf provided, this organization must be associated with the same group.\n\nThe items that will be copied are: \nSource control integrations (GitHub, GitLab, BitBucket)\n\\+ Container registries integrations (ACR, Docker Hub, ECR, GCR)\n\\+ Container orchestrators integrations (Kubernetes)\n\\+ PaaS and Serverless Integrations (Heroku, AWS Lambda)\n\\+ Notification integrations (Slack, Jira)\n\\+ Policies\n\\+ Ignore settings\n\\+ Language settings\n\\+ Infrastructure as Code settings\n\\+ Snyk Code settings\n\nThe following will not be copied across:\nService accounts\n\\+ Members\n\\+ Projects\n\\+ Notification preferences',
        ),
      }),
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
    validator('param', type({ orgId: 'string' })),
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
    validator('param', type({ orgId: 'string' })),
    validator(
      'query',
      type({
        'from?': 'string',
        'to?': 'string',
        'page?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
            ? Number(data)
            : Number.NaN
          return Number.isFinite(value) ? value : ctx.error('a number')
        }),
        'sortOrder?': 'string',
      }),
    ),
    validator(
      'json',
      type({
        'filters?': type({
          'email?': type('string').describe(
            "User email address. Will fetch only audit logs originated from this user's actions. Ignored if the userId filter is set.",
          ),
          'event?': type
            .enumerated(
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
            )
            .describe(
              'Will return only logs for this specific event. Only one of event and excludeEvent may be specified in a request.',
            ),
          'excludeEvent?': type
            .enumerated(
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
            )
            .describe(
              'Will return logs except logs for this event. Only one of event and excludeEvent may be specified in a request.',
            ),
          'projectId?': type('string').describe('Will return only logs for this specific project.'),
          'userId?': type('string').describe(
            "User public ID. Will fetch only audit logs originated from this user's actions.",
          ),
        }),
      }),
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
                type({
                  results: type(
                    type({
                      'copyright?': type('unknown[]').describe(
                        'The copyright notices for the package',
                      ),
                      'dependenciesWithIssues?': type('unknown[]').describe(
                        'The identifiers of dependencies with issues that are depended upon as a result of this dependency',
                      ),
                      'deprecatedVersions?': type('unknown[]').describe(
                        'The numbers for those versions that are marked as deprecated',
                      ),
                      'firstPublishedDate?': type('string').describe(
                        'The timestamp for when the specified package was first published.',
                      ),
                      id: type('string').describe('The identifier of the package'),
                      'isDeprecated?': type('boolean').describe(
                        'True if the latest version of the package is marked as deprecated; False otherwise.',
                      ),
                      'issuesCritical?': type('number').describe(
                        'The number of critical severity issues in this dependency',
                      ),
                      'issuesHigh?': type('number').describe(
                        'The number of high severity issues in this dependency',
                      ),
                      'issuesLow?': type('number').describe(
                        'The number of low severity issues in this dependency',
                      ),
                      'issuesMedium?': type('number').describe(
                        'The number of medium severity issues in this dependency',
                      ),
                      'latestVersion?': type('string').describe(
                        'The latest version available for the specified package',
                      ),
                      'latestVersionPublishedDate?': type('string').describe(
                        'The timestamp for when the latest version of the specified package was published.',
                      ),
                      licenses: type(
                        type({
                          id: type('string').describe('The identifier of the license'),
                          license: type('string').describe('The type of the license'),
                          title: type('string').describe('The title of the license'),
                        }),
                      )
                        .array()
                        .describe('The licenses of the dependency'),
                      name: type('string').describe('The name of the package'),
                      projects: type(
                        type({
                          id: type('string').describe('The identifier of the project'),
                          name: type('string').describe('The name of the project'),
                        }),
                      )
                        .array()
                        .describe('The projects which depend on the dependency'),
                      type: type('string').describe('The package type of the dependency'),
                      version: type('string').describe('The version of the package'),
                    }),
                  )
                    .array()
                    .describe('A list of issues'),
                  'total?': type('number').describe('The number of results returned'),
                }),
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
    validator('param', type({ orgId: 'string' })),
    validator(
      'query',
      type({
        'sortBy?': "'projects' | 'dependency' | 'severity' | 'dependenciesWithIssues'",
        'order?': "'asc' | 'desc'",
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
      }),
    ),
    validator(
      'json',
      type({
        'filters?': type({
          'depStatus?': type('string').describe(
            'Status of the dependency. Requires reporting entitlement. Options: `deprecated` - Include only deprecated packages; `notDeprecated` - Include all packages that are not marked as deprecated; `any` - Include all packages (default)',
          ),
          'dependencies?': type('unknown').describe(
            'The list of dependency IDs to filter the results by (i.e amdefine@1.0.1 or org.javassist:javassist@3.18.1-GA)',
          ),
          'languages?': type('unknown[]').describe(
            'The type of languages to filter the results by',
          ),
          'licenses?': type('unknown').describe('The list of license IDs to filter the results by'),
          'projects?': type('unknown').describe('The list of project IDs to filter the results by'),
          'severity?': type('unknown[]').describe('The severities to filter the results by'),
        }),
      }),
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
      type({ orgId: 'string', entitlementKey: "'licenses' | 'reports' | 'fullVulnDB'" }),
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
    validator('param', type({ orgId: 'string' })),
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
              schema: resolver(type({})),
            },
          },
          description: 'OK',
          headers: {},
        },
      },
      summary: 'List',
      tags: ['Integrations'],
    }),
    validator('param', type({ orgId: 'string' })),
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
    validator('param', type({ orgId: 'string' })),
    validator(
      'json',
      type(
        type({
          credentials: type(
            type(
              type(
                type(
                  type(
                    type(
                      type(
                        type(
                          type(
                            type(
                              type(
                                type(
                                  type(
                                    type(
                                      type(
                                        type(
                                          type(
                                            type({
                                              'AcrCredentials?': type({
                                                password: 'string',
                                                registryBase:
                                                  type('string').describe(
                                                    'e.g.: `name.azurecr.io`',
                                                  ),
                                                username: 'string',
                                              }),
                                            }),
                                          ).or(
                                            type({
                                              'ArtifactoryCrCredentials?': type({
                                                password: 'string',
                                                registryBase:
                                                  type('string').describe('e.g.: `name.jfrog.io`'),
                                                username: 'string',
                                              }),
                                            }),
                                          ),
                                        ).or(
                                          type({
                                            'AzureReposCredentials?': type({
                                              url: 'string',
                                              username: 'string',
                                            }),
                                          }),
                                        ),
                                      ).or(
                                        type({
                                          'BitbucketCloudCredentials?': type({
                                            password: 'string',
                                            username: 'string',
                                          }),
                                        }),
                                      ),
                                    ).or(
                                      type({
                                        'BitbucketServerCredentials?': type({
                                          password: 'string',
                                          url: 'string',
                                          username: 'string',
                                        }),
                                      }),
                                    ),
                                  ).or(
                                    type({
                                      'DigitalOceanCrCredentials?': type({
                                        token: type('string').describe('Personal Access Token'),
                                      }),
                                    }),
                                  ),
                                ).or(
                                  type({
                                    'DockerHubCredentials?': type({
                                      password: type('string').describe('Access Token'),
                                      username: 'string',
                                    }),
                                  }),
                                ),
                              ).or(
                                type({
                                  'EcrCredentials?': type({
                                    region: type('string').describe('e.g.: `eu-west-3`'),
                                    roleArn: type('string').describe(
                                      'e.g.: `arn:aws:iam::<account-id>:role/<newRole>`',
                                    ),
                                  }),
                                }),
                              ),
                            ).or(
                              type({
                                'GcrCredentials?': type({
                                  password: type('string').describe('JSON key file'),
                                  registryBase: type('string').describe(
                                    'e.g.: `gcr.io`, `us.gcr.io`, `eu.gcr.io`, `asia.gcr.io`',
                                  ),
                                }),
                              }),
                            ),
                          ).or(type({ 'GitHubCredentials?': type({ token: 'string' }) })),
                        ).or(
                          type({
                            'GitHubCrCredentials?': type({
                              password: 'string',
                              registryBase: type('string').describe('e.g.: `ghcr.io`'),
                              username: 'string',
                            }),
                          }),
                        ),
                      ).or(
                        type({
                          'GitHubEnterpriseCredentials?': type({ token: 'string', url: 'string' }),
                        }),
                      ),
                    ).or(
                      type({
                        'GitLabCredentials?': type({
                          token: 'string',
                          'url?': type('string').describe('for self-hosted GitLab only'),
                        }),
                      }),
                    ),
                  ).or(
                    type({
                      'GitLabCrCredentials?': type({
                        password: 'string',
                        registryBase: type('string').describe('e.g.: `your.gitlab.host`'),
                        username: 'string',
                      }),
                    }),
                  ),
                ).or(
                  type({
                    'GoogleArtifactCrCredentials?': type({
                      password: type('string').describe('JSON key file'),
                      registryBase: type('string').describe(
                        'e.g.: `us-east1-docker.pkg.dev`, `europe-west1-docker.pkg.dev`',
                      ),
                    }),
                  }),
                ),
              ).or(
                type({
                  'HarborCrCredentials?': type({
                    password: 'string',
                    registryBase: type('string').describe('e.g.: `your.harbor.host`'),
                    username: 'string',
                  }),
                }),
              ),
            ).or(
              type({
                'NexusCrCredentials?': type({
                  password: 'string',
                  registryBase: type('string').describe('e.g.: `your.nexus.host`'),
                  username: 'string',
                }),
              }),
            ),
          )
            .or(
              type({
                'QuayCrCredentials?': type({
                  password: 'string',
                  registryBase: type('string').describe('e.g.: `quay.io`, `your.quay.host`'),
                  username: 'string',
                }),
              }),
            )
            .describe('credentials for given integration'),
          type: type
            .enumerated(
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
            )
            .describe('integration type'),
        }),
      ).or(
        type({
          broker: type({ 'enabled?': 'boolean' }).describe('brokered integration settings'),
          type: type
            .enumerated(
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
            )
            .describe('integration type'),
        }),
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
    validator('param', type({ orgId: 'string', integrationId: 'string' })),
    validator(
      'json',
      type(
        type(
          type({
            broker: type({ 'enabled?': 'boolean' }).describe('brokered integration settings'),
            type: type
              .enumerated(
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
              )
              .describe('integration type'),
          }),
        ).or(
          type({
            credentials: type(
              type(
                type(
                  type(
                    type(
                      type(
                        type(
                          type(
                            type(
                              type(
                                type(
                                  type(
                                    type(
                                      type(
                                        type(
                                          type(
                                            type(
                                              type({
                                                'AcrCredentials?': type({
                                                  password: 'string',
                                                  registryBase:
                                                    type('string').describe(
                                                      'e.g.: `name.azurecr.io`',
                                                    ),
                                                  username: 'string',
                                                }),
                                              }),
                                            ).or(
                                              type({
                                                'ArtifactoryCrCredentials?': type({
                                                  password: 'string',
                                                  registryBase:
                                                    type('string').describe(
                                                      'e.g.: `name.jfrog.io`',
                                                    ),
                                                  username: 'string',
                                                }),
                                              }),
                                            ),
                                          ).or(
                                            type({
                                              'AzureReposCredentials?': type({
                                                url: 'string',
                                                username: 'string',
                                              }),
                                            }),
                                          ),
                                        ).or(
                                          type({
                                            'BitbucketCloudCredentials?': type({
                                              password: 'string',
                                              username: 'string',
                                            }),
                                          }),
                                        ),
                                      ).or(
                                        type({
                                          'BitbucketServerCredentials?': type({
                                            password: 'string',
                                            url: 'string',
                                            username: 'string',
                                          }),
                                        }),
                                      ),
                                    ).or(
                                      type({
                                        'DigitalOceanCrCredentials?': type({
                                          token: type('string').describe('Personal Access Token'),
                                        }),
                                      }),
                                    ),
                                  ).or(
                                    type({
                                      'DockerHubCredentials?': type({
                                        password: type('string').describe('Access Token'),
                                        username: 'string',
                                      }),
                                    }),
                                  ),
                                ).or(
                                  type({
                                    'EcrCredentials?': type({
                                      region: type('string').describe('e.g.: `eu-west-3`'),
                                      roleArn: type('string').describe(
                                        'e.g.: `arn:aws:iam::<account-id>:role/<newRole>`',
                                      ),
                                    }),
                                  }),
                                ),
                              ).or(
                                type({
                                  'GcrCredentials?': type({
                                    password: type('string').describe('JSON key file'),
                                    registryBase: type('string').describe(
                                      'e.g.: `gcr.io`, `us.gcr.io`, `eu.gcr.io`, `asia.gcr.io`',
                                    ),
                                  }),
                                }),
                              ),
                            ).or(type({ 'GitHubCredentials?': type({ token: 'string' }) })),
                          ).or(
                            type({
                              'GitHubCrCredentials?': type({
                                password: 'string',
                                registryBase: type('string').describe('e.g.: `ghcr.io`'),
                                username: 'string',
                              }),
                            }),
                          ),
                        ).or(
                          type({
                            'GitHubEnterpriseCredentials?': type({
                              token: 'string',
                              url: 'string',
                            }),
                          }),
                        ),
                      ).or(
                        type({
                          'GitLabCredentials?': type({
                            token: 'string',
                            'url?': type('string').describe('for self-hosted GitLab only'),
                          }),
                        }),
                      ),
                    ).or(
                      type({
                        'GitLabCrCredentials?': type({
                          password: 'string',
                          registryBase: type('string').describe('e.g.: `your.gitlab.host`'),
                          username: 'string',
                        }),
                      }),
                    ),
                  ).or(
                    type({
                      'GoogleArtifactCrCredentials?': type({
                        password: type('string').describe('JSON key file'),
                        registryBase: type('string').describe(
                          'e.g.: `us-east1-docker.pkg.dev`, `europe-west1-docker.pkg.dev`',
                        ),
                      }),
                    }),
                  ),
                ).or(
                  type({
                    'HarborCrCredentials?': type({
                      password: 'string',
                      registryBase: type('string').describe('e.g.: `your.harbor.host`'),
                      username: 'string',
                    }),
                  }),
                ),
              ).or(
                type({
                  'NexusCrCredentials?': type({
                    password: 'string',
                    registryBase: type('string').describe('e.g.: `your.nexus.host`'),
                    username: 'string',
                  }),
                }),
              ),
            )
              .or(
                type({
                  'QuayCrCredentials?': type({
                    password: 'string',
                    registryBase: type('string').describe('e.g.: `quay.io`, `your.quay.host`'),
                    username: 'string',
                  }),
                }),
              )
              .describe('credentials for given integration'),
            type: type
              .enumerated(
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
              )
              .describe('integration type'),
          }),
        ),
      ).or(
        type({
          broker: type({ 'enabled?': 'boolean' }).describe('brokered integration settings'),
          credentials: type(
            type(
              type(
                type(
                  type(
                    type(
                      type(
                        type(
                          type(
                            type(
                              type(
                                type(
                                  type(
                                    type(
                                      type(
                                        type(
                                          type(
                                            type({
                                              'AcrCredentials?': type({
                                                password: 'string',
                                                registryBase:
                                                  type('string').describe(
                                                    'e.g.: `name.azurecr.io`',
                                                  ),
                                                username: 'string',
                                              }),
                                            }),
                                          ).or(
                                            type({
                                              'ArtifactoryCrCredentials?': type({
                                                password: 'string',
                                                registryBase:
                                                  type('string').describe('e.g.: `name.jfrog.io`'),
                                                username: 'string',
                                              }),
                                            }),
                                          ),
                                        ).or(
                                          type({
                                            'AzureReposCredentials?': type({
                                              url: 'string',
                                              username: 'string',
                                            }),
                                          }),
                                        ),
                                      ).or(
                                        type({
                                          'BitbucketCloudCredentials?': type({
                                            password: 'string',
                                            username: 'string',
                                          }),
                                        }),
                                      ),
                                    ).or(
                                      type({
                                        'BitbucketServerCredentials?': type({
                                          password: 'string',
                                          url: 'string',
                                          username: 'string',
                                        }),
                                      }),
                                    ),
                                  ).or(
                                    type({
                                      'DigitalOceanCrCredentials?': type({
                                        token: type('string').describe('Personal Access Token'),
                                      }),
                                    }),
                                  ),
                                ).or(
                                  type({
                                    'DockerHubCredentials?': type({
                                      password: type('string').describe('Access Token'),
                                      username: 'string',
                                    }),
                                  }),
                                ),
                              ).or(
                                type({
                                  'EcrCredentials?': type({
                                    region: type('string').describe('e.g.: `eu-west-3`'),
                                    roleArn: type('string').describe(
                                      'e.g.: `arn:aws:iam::<account-id>:role/<newRole>`',
                                    ),
                                  }),
                                }),
                              ),
                            ).or(
                              type({
                                'GcrCredentials?': type({
                                  password: type('string').describe('JSON key file'),
                                  registryBase: type('string').describe(
                                    'e.g.: `gcr.io`, `us.gcr.io`, `eu.gcr.io`, `asia.gcr.io`',
                                  ),
                                }),
                              }),
                            ),
                          ).or(type({ 'GitHubCredentials?': type({ token: 'string' }) })),
                        ).or(
                          type({
                            'GitHubCrCredentials?': type({
                              password: 'string',
                              registryBase: type('string').describe('e.g.: `ghcr.io`'),
                              username: 'string',
                            }),
                          }),
                        ),
                      ).or(
                        type({
                          'GitHubEnterpriseCredentials?': type({ token: 'string', url: 'string' }),
                        }),
                      ),
                    ).or(
                      type({
                        'GitLabCredentials?': type({
                          token: 'string',
                          'url?': type('string').describe('for self-hosted GitLab only'),
                        }),
                      }),
                    ),
                  ).or(
                    type({
                      'GitLabCrCredentials?': type({
                        password: 'string',
                        registryBase: type('string').describe('e.g.: `your.gitlab.host`'),
                        username: 'string',
                      }),
                    }),
                  ),
                ).or(
                  type({
                    'GoogleArtifactCrCredentials?': type({
                      password: type('string').describe('JSON key file'),
                      registryBase: type('string').describe(
                        'e.g.: `us-east1-docker.pkg.dev`, `europe-west1-docker.pkg.dev`',
                      ),
                    }),
                  }),
                ),
              ).or(
                type({
                  'HarborCrCredentials?': type({
                    password: 'string',
                    registryBase: type('string').describe('e.g.: `your.harbor.host`'),
                    username: 'string',
                  }),
                }),
              ),
            ).or(
              type({
                'NexusCrCredentials?': type({
                  password: 'string',
                  registryBase: type('string').describe('e.g.: `your.nexus.host`'),
                  username: 'string',
                }),
              }),
            ),
          )
            .or(
              type({
                'QuayCrCredentials?': type({
                  password: 'string',
                  registryBase: type('string').describe('e.g.: `quay.io`, `your.quay.host`'),
                  username: 'string',
                }),
              }),
            )
            .describe('credentials for given integration'),
          type: type
            .enumerated(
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
            )
            .describe('integration type'),
        }),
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
    validator('param', type({ orgId: 'string', integrationId: 'string' })),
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
    validator('param', type({ orgId: 'string', integrationId: 'string' })),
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
    validator('param', type({ orgId: 'string', integrationId: 'string' })),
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
    validator('param', type({ orgId: 'string', integrationId: 'string' })),
    validator(
      'json',
      type({
        destinationOrgPublicId: type('string').describe(
          'The organization public ID. The `API_KEY` must have access to this organization.',
        ),
      }),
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
    validator('param', type({ orgId: 'string', integrationId: 'string' })),
    validator(
      'json',
      type(
        type(
          type(
            type(
              type(
                type(
                  type(
                    type(
                      type({
                        'exclusionGlobs?': type('string').describe(
                          'a comma-separated list of up to 10 folder names to exclude from scanning (each folder name must not exceed 100 characters). If not specified, it will default to "fixtures, tests, \\_\\_tests\\_\\_, node_modules". If an empty string is provided - no folders will be excluded. This attribute is only respected with Open Source and Container scan targets.',
                        ),
                        'files?': type('unknown[]').describe('an array of file objects'),
                        'target?': type({
                          branch: type('string').describe(
                            'default branch of the repo (Please contact support if you want to import a non default repo branch)',
                          ),
                          name: type('string').describe('name of the repo'),
                          owner: type('string').describe(
                            'for Github: account owner of the repository; for Azure Repos, this is `Project ID`; for Bitbucket Cloud, this is the `Workspace ID`',
                          ),
                        }),
                      }),
                    ).or(
                      type({
                        'exclusionGlobs?': type('string').describe(
                          'a comma-separated list of up to 10 folder names to exclude from scanning. If not specified, it will default to "fixtures, tests, \\_\\_tests\\_\\_, node_modules". If an empty string is provided - no folders will be excluded. This attribute is only respected with Open Source and Container scan targets.',
                        ),
                        'files?': type('unknown[]').describe('an array of file objects'),
                        'target?': type({
                          branch: type('string').describe('repo branch'),
                          id: type('number').describe('id of the repo'),
                        }),
                      }),
                    ),
                  ).or(
                    type({
                      'exclusionGlobs?': type('string').describe(
                        'a comma-separated list of up to 10 folder names to exclude from scanning. If not specified, it will default to "fixtures, tests, \\_\\_tests\\_\\_, node_modules". If an empty string is provided - no folders will be excluded. This attribute is only respected with Open Source and Container scan targets.',
                      ),
                      'files?': type('unknown[]').describe('an array of file objects'),
                      'target?': type({
                        'branch?': type('string').describe('target branch name'),
                        'name?': type('string').describe('custom name for the project'),
                        projectKey: type('string').describe('project key'),
                        repoSlug: type('string').describe('slug of the repo'),
                      }),
                    }),
                  ),
                ).or(
                  type({
                    'files?': type('unknown[]').describe('an array of file objects'),
                    'target?': type({
                      appId: type('string').describe('ID of the app'),
                      slugId: type('string').describe('ID of the slug'),
                    }),
                  }),
                ),
              ).or(
                type({
                  'files?': type('unknown[]').describe('an array of file objects'),
                  'target?': type({ functionId: type('string').describe('ID of the app') }),
                }),
              ),
            ).or(
              type({
                'files?': type('unknown[]').describe('an array of file objects'),
                'target?': type({ appId: type('string').describe('ID of the app') }),
              }),
            ),
          ).or(
            type({
              'target?': type({
                name: type('string').describe(
                  'image name including tag prefixed by organization name',
                ),
              }),
            }),
          ),
        ).or(
          type({ 'target?': type({ name: type('string').describe('image name including tag') }) }),
        ),
      ).or(
        type({
          'target?': type({
            name: type('string').describe(
              'image name including tag prefixed by project id or project name',
            ),
          }),
        }),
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
                type({
                  'created?': type('string').describe(
                    'the time when an import job was created represented as a [UTC (ISO-8601)](https://tools.ietf.org/html/rfc3339) string',
                  ),
                  'id?': type('string').describe("A uuid representing the job's id"),
                  'logs?': type('unknown[]').describe('all organizations imported by the job'),
                  'status?': type('string').describe(
                    'a string representing the status of a job.\n\nOne of: pending, failed, aborted or complete.',
                  ),
                }),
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
    validator('param', type({ orgId: 'string', integrationId: 'string', jobId: 'string' })),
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
                type({
                  'autoDepUpgradeEnabled?': type('boolean').describe(
                    'Defines if the functionality is enabled',
                  ),
                  'autoDepUpgradeIgnoredDependencies?': type('unknown[]').describe(
                    'A list of strings defining what dependencies should be ignored',
                  ),
                  'autoDepUpgradeLimit?': type('number').describe(
                    'A limit on how many automatic dependency upgrade PRs can be opened simultaneously',
                  ),
                  'autoDepUpgradeMinAge?': type('number').describe(
                    'The age (in days) that an automatic dependency check is valid for',
                  ),
                  'autoRemediationPrs?': type({
                    'backlogPrsEnabled?': type('boolean').describe(
                      'If true, allows automatic remediation of prioritized backlog issues',
                    ),
                    'freshPrsEnabled?': type('boolean').describe(
                      'If true, allows automatic remediation of newly identified issues, or older issues where a fix has been identified',
                    ),
                    'usePatchRemediation?': type('boolean').describe(
                      'If true, allows using patched remediation',
                    ),
                  }).describe('Defines automatic remediation policies'),
                  'dockerfileSCMEnabled?': type('boolean').describe(
                    'If true, will automatically detect and scan Dockerfiles in your Git repositories, surface base image vulnerabilities and recommend possible fixes',
                  ),
                  'manualRemediationPrs?': type({
                    'usePatchRemediation?': type('boolean').describe(
                      'If true, allows using patched remediation',
                    ),
                  }).describe('Defines manual remediation policies'),
                  'pullRequestAssignment?': type({
                    'assignees?': type('unknown[]').describe(
                      "an array of usernames that have contributed to the organization's project(s).",
                    ),
                    'enabled?': type('boolean').describe(
                      "if the organization's project(s) will assign Snyk pull requests.",
                    ),
                    'type?': type("'auto' | 'manual'").describe(
                      'a string representing the type of assignment your projects require.',
                    ),
                  }).describe('assign Snyk pull requests'),
                  'pullRequestFailOnAnyVulns?': type('boolean').describe(
                    'If an opened PR should fail to be validated if any vulnerable dependencies have been detected',
                  ),
                  'pullRequestFailOnlyForHighSeverity?': type('boolean').describe(
                    'If an opened PR only should fail its validation if any dependencies are marked as being of high severity',
                  ),
                  'pullRequestTestEnabled?': type('boolean').describe(
                    'If opened PRs should be tested',
                  ),
                }),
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
    validator('param', type({ orgId: 'string', integrationId: 'string' })),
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
                type({
                  'autoDepUpgradeEnabled?': type('boolean').describe(
                    'Defines if the functionality is enabled',
                  ),
                  'autoDepUpgradeIgnoredDependencies?': type('unknown[]').describe(
                    'A list of strings defining what dependencies should be ignored',
                  ),
                  'autoDepUpgradeLimit?': type('number').describe(
                    'A limit on how many automatic dependency upgrade PRs can be opened simultaneously',
                  ),
                  'autoDepUpgradeMinAge?': type('number').describe(
                    'The age (in days) that an automatic dependency check is valid for',
                  ),
                  'autoRemediationPrs?': type({
                    'backlogPrsEnabled?': type('boolean').describe(
                      'If true, allows automatic remediation of prioritized backlog issues',
                    ),
                    'freshPrsEnabled?': type('boolean').describe(
                      'If true, allows automatic remediation of newly identified issues, or older issues where a fix has been identified',
                    ),
                    'usePatchRemediation?': type('boolean').describe(
                      'If true, allows using patched remediation',
                    ),
                  }).describe('Defines automatic remediation policies'),
                  'dockerfileSCMEnabled?': type('boolean').describe(
                    'If true, will automatically detect and scan Dockerfiles in your Git repositories, surface base image vulnerabilities and recommend possible fixes',
                  ),
                  'manualRemediationPrs?': type({
                    'usePatchRemediation?': type('boolean').describe(
                      'If true, allows using patched remediation',
                    ),
                  }).describe('Defines manual remediation policies'),
                  'pullRequestAssignment?': type({
                    'assignees?': type('unknown[]').describe(
                      "an array of usernames that have contributed to the organization's project(s).",
                    ),
                    'enabled?': type('boolean').describe(
                      "if the organization's project(s) will assign Snyk pull requests.",
                    ),
                    'type?': type("'auto' | 'manual'").describe(
                      'a string representing the type of assignment your projects require.',
                    ),
                  }).describe('assign Snyk pull requests'),
                  'pullRequestFailOnAnyVulns?': type('boolean').describe(
                    'If an opened PR should fail to be validated if any vulnerable dependencies have been detected',
                  ),
                  'pullRequestFailOnlyForHighSeverity?': type('boolean').describe(
                    'If an opened PR only should fail its validation if any dependencies are marked as being of high severity',
                  ),
                  'pullRequestTestEnabled?': type('boolean').describe(
                    'If opened PRs should be tested',
                  ),
                }),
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
    validator('param', type({ orgId: 'string', integrationId: 'string' })),
    validator(
      'json',
      type({
        'autoDepUpgradeEnabled?': type('boolean').describe(
          'Defines if the functionality is enabled',
        ),
        'autoDepUpgradeIgnoredDependencies?': type('unknown[]').describe(
          'A list of strings defining what dependencies should be ignored',
        ),
        'autoDepUpgradeLimit?': type('number').describe(
          'A limit on how many automatic dependency upgrade PRs can be opened simultaneously',
        ),
        'autoDepUpgradeMinAge?': type('number').describe(
          'The age (in days) that an automatic dependency check is valid for',
        ),
        'autoRemediationPrs?': type({
          'backlogPrsEnabled?': type('boolean').describe(
            'If true, allows automatic remediation of prioritized backlog issues',
          ),
          'freshPrsEnabled?': type('boolean').describe(
            'If true, allows automatic remediation of newly identified issues, or older issues where a fix has been identified',
          ),
          'usePatchRemediation?': type('boolean').describe(
            'If true, allows using patched remediation',
          ),
        }).describe('Defines automatic remediation policies'),
        'dockerfileSCMEnabled?': type('boolean').describe(
          'If true, will automatically detect and scan Dockerfiles in your Git repositories, surface base image vulnerabilities and recommend possible fixes',
        ),
        'manualRemediationPrs?': type({
          'usePatchRemediation?': type('boolean').describe(
            'If true, allows using patched remediation',
          ),
        }).describe('Defines manual remediation policies'),
        'pullRequestAssignment?': type({
          'assignees?': type('unknown[]').describe(
            "an array of usernames that have contributed to the organization's project(s).",
          ),
          'enabled?': type('boolean').describe(
            "if the organization's project(s) will assign Snyk pull requests.",
          ),
          'type?': type("'auto' | 'manual'").describe(
            'a string representing the type of assignment your projects require.',
          ),
        }).describe('assign Snyk pull requests'),
        'pullRequestFailOnAnyVulns?': type('boolean').describe(
          'If an opened PR should fail to be validated if any vulnerable dependencies have been detected',
        ),
        'pullRequestFailOnlyForHighSeverity?': type('boolean').describe(
          'If an opened PR only should fail its validation if any dependencies are marked as being of high severity',
        ),
        'pullRequestTestEnabled?': type('boolean').describe('If opened PRs should be tested'),
      }),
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
                type({
                  'id?': type('string').describe(
                    'Alphanumeric UUID including - with a limit of 36 characters',
                  ),
                }),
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
    validator('param', type({ orgId: 'string', type: 'string' })),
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
    validator('param', type({ orgId: 'string' })),
    validator(
      'json',
      type({
        'email?': type('string').describe('The email of the user.'),
        'isAdmin?': type('boolean').describe('(optional) Set the role as admin.'),
      }),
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
                type({
                  results: type(
                    type({
                      dependencies: type(
                        type({
                          id: type('string').describe('The identifier of the package'),
                          name: type('string').describe('The name of the package'),
                          packageManager: type('string').describe(
                            'The package manager of the dependency',
                          ),
                          version: type('string').describe('The version of the package'),
                        }),
                      )
                        .array()
                        .describe(
                          'The dependencies of projects in the organization which have the license',
                        ),
                      id: type('string').describe('The identifier of the license'),
                      'instructions?': type('string').describe(
                        'Custom instructions assigned to this license',
                      ),
                      projects: type(
                        type({
                          id: type('string').describe('The identifier of the project'),
                          name: type('string').describe('The name of the project'),
                        }),
                      )
                        .array()
                        .describe('The projects which contain the license'),
                      'severity?': type("'none' | 'high' | 'medium' | 'low'").describe(
                        'The severity assigned to this license',
                      ),
                    }),
                  )
                    .array()
                    .describe('A list of licenses'),
                  'total?': type('number').describe('The number of results returned'),
                }),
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
    validator('param', type({ orgId: 'string' })),
    validator(
      'query',
      type({
        'sortBy?': "'license' | 'dependencies' | 'projects' | 'severity'",
        'order?': "'asc' | 'desc'",
      }),
    ),
    validator(
      'json',
      type({
        'filters?': type({
          'dependencies?': type('unknown').describe(
            'The list of dependency IDs to filter the results by',
          ),
          'languages?': type('unknown[]').describe(
            'The type of languages to filter the results by',
          ),
          'licenses?': type('unknown').describe('The list of license IDs to filter the results by'),
          'projects?': type('unknown').describe('The list of project IDs to filter the results by'),
          'severity?': type('unknown[]').describe('The severities to filter the results by'),
        }),
      }),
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
              schema: resolver(type('unknown[]')),
            },
          },
          description: 'OK',
          headers: {},
        },
      },
      summary: 'List Members',
      tags: ['Organizations'],
    }),
    validator('param', type({ orgId: 'string' })),
    validator(
      'query',
      type({
        'includeGroupAdmins?': type(
          /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
        ).pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data)),
      }),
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
    validator('param', type({ orgId: 'string', userId: 'string' })),
    validator(
      'json',
      type({
        'rolePublicId?': type('string').describe('The new role public ID to update the user to.'),
      }),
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
    validator('param', type({ orgId: 'string', userId: 'string' })),
    validator(
      'json',
      type({
        'role?': type('string').describe('The new role of the user, "admin" or "collaborator".'),
      }),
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
    validator('param', type({ orgId: 'string', userId: 'string' })),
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
                type({
                  'new-issues-remediations?': type({
                    enabled: type('boolean').describe('Whether notifications should be sent'),
                    'inherited?': type('boolean').describe(
                      'Whether the setting was found on the requested context directly or inherited from a parent',
                    ),
                    issueSeverity: type("'all' | 'high'").describe(
                      'The severity levels of issues to send notifications for (only applicable for `new-remediations-vulnerabilities` notificationType)',
                    ),
                    issueType: type("'all' | 'vuln' | 'license' | 'none'").describe(
                      'Filter the types of issue to include in notifications (only applicable for `new-remediations-vulnerabilities` notificationType)',
                    ),
                  }),
                  'project-imported?': type({
                    enabled: type('boolean').describe('Whether notifications should be sent'),
                    'inherited?': type('boolean').describe(
                      'Whether the setting was found on the requested context directly or inherited from a parent',
                    ),
                  }),
                  'test-limit?': type({
                    enabled: type('boolean').describe('Whether notifications should be sent'),
                    'inherited?': type('boolean').describe(
                      'Whether the setting was found on the requested context directly or inherited from a parent',
                    ),
                  }),
                  'weekly-report?': type({
                    enabled: type('boolean').describe('Whether notifications should be sent'),
                    'inherited?': type('boolean').describe(
                      'Whether the setting was found on the requested context directly or inherited from a parent',
                    ),
                  }),
                }),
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
    validator('param', type({ orgId: 'string' })),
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
                type({
                  'new-issues-remediations?': type({
                    enabled: type('boolean').describe('Whether notifications should be sent'),
                    'inherited?': type('boolean').describe(
                      'Whether the setting was found on the requested context directly or inherited from a parent',
                    ),
                    issueSeverity: type("'all' | 'high'").describe(
                      'The severity levels of issues to send notifications for (only applicable for `new-remediations-vulnerabilities` notificationType)',
                    ),
                    issueType: type("'all' | 'vuln' | 'license' | 'none'").describe(
                      'Filter the types of issue to include in notifications (only applicable for `new-remediations-vulnerabilities` notificationType)',
                    ),
                  }),
                  'project-imported?': type({
                    enabled: type('boolean').describe('Whether notifications should be sent'),
                    'inherited?': type('boolean').describe(
                      'Whether the setting was found on the requested context directly or inherited from a parent',
                    ),
                  }),
                  'test-limit?': type({
                    enabled: type('boolean').describe('Whether notifications should be sent'),
                    'inherited?': type('boolean').describe(
                      'Whether the setting was found on the requested context directly or inherited from a parent',
                    ),
                  }),
                  'weekly-report?': type({
                    enabled: type('boolean').describe('Whether notifications should be sent'),
                    'inherited?': type('boolean').describe(
                      'Whether the setting was found on the requested context directly or inherited from a parent',
                    ),
                  }),
                }),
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
    validator('param', type({ orgId: 'string' })),
    validator(
      'json',
      type({
        'new-issues-remediations?': type({
          enabled: type('boolean').describe('Whether notifications should be sent'),
          issueSeverity: type("'all' | 'high'").describe(
            'The severity levels of issues to send notifications for (only applicable for `new-remediations-vulnerabilities` notificationType)',
          ),
          issueType: type("'all' | 'vuln' | 'license' | 'none'").describe(
            'Filter the types of issue to include in notifications (only applicable for `new-remediations-vulnerabilities` notificationType)',
          ),
        }),
        'project-imported?': type({
          enabled: type('boolean').describe('Whether notifications should be sent'),
        }),
        'test-limit?': type({
          enabled: type('boolean').describe('Whether notifications should be sent'),
        }),
        'weekly-report?': type({
          enabled: type('boolean').describe('Whether notifications should be sent'),
        }),
      }),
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
                type({
                  'attributes?': type({
                    'criticality?': 'unknown[]',
                    'environment?': 'unknown[]',
                    'lifecycle?': 'unknown[]',
                  }).describe('Applied project attributes'),
                  'branch?': type('string | null').describe('The monitored branch (if available)'),
                  'browseUrl?': type('string').describe('URL with project overview'),
                  'created?': type('string').describe('The date that the project was created on'),
                  'hostname?': type('string | null').describe(
                    'The hostname for a CLI project, null if not set',
                  ),
                  'id?': type('string').describe('The project identifier'),
                  'imageBaseImage?': type('string').describe(
                    'For docker projects shows the base image',
                  ),
                  'imageCluster?': type('string').describe(
                    'For Kubernetes projects shows the origin cluster name',
                  ),
                  'imageId?': type('string').describe(
                    'For docker projects shows the ID of the image',
                  ),
                  'imagePlatform?': type('string').describe(
                    'For docker projects shows the platform of the image',
                  ),
                  'imageTag?': type('string').describe(
                    'For docker projects shows the tag of the image',
                  ),
                  'importingUser?': type({
                    'email?': type('string').describe('The email of the user.'),
                    'id?': type('string').describe('The ID of the user.'),
                    'name?': type('string').describe('The name of the user.'),
                    'username?': type('string').describe('The username of the user.'),
                  }).describe('The user who imported the project'),
                  'isMonitored?': type('boolean').describe(
                    'Describes if a project is currently monitored or it is de-activated',
                  ),
                  'issueCountsBySeverity?': type({
                    'critical?': type('number').describe(
                      'Number of critical severity vulnerabilities',
                    ),
                    'high?': type('number').describe('Number of high severity vulnerabilities'),
                    'low?': type('number').describe('Number of low severity vulnerabilities'),
                    'medium?': type('number').describe('Number of medium severity vulnerabilities'),
                  }).describe(
                    'Number of known vulnerabilities in the project, not including ignored issues',
                  ),
                  'lastTestedDate?': type('string').describe(
                    'The date on which the most recent test was conducted for this project',
                  ),
                  'name?': 'string',
                  'origin?': type('string').describe('The origin the project was added from'),
                  'owner?': type(type({}))
                    .or('null')
                    .describe(
                      'The user who owns the project, null if not set\n\n{\n    "id": "e713cf94-bb02-4ea0-89d9-613cce0caed2",\n    "name": "example-user@snyk.io",\n    "username": "exampleUser",\n    "email": "example-user@snyk.io"\n}',
                    ),
                  'readOnly?': type('boolean').describe('Whether the project is read-only'),
                  'remediation?': type({
                    'patch?': type({}).describe(
                      'Recommended patches to apply to the project\n\n(object)\n   paths (array) - List of paths to the vulnerable dependency that can be patched',
                    ),
                    'pin?': type({}).describe(
                      'Recommended pins to apply to the project (Python only)\n\n(object)\n    + upgradeTo (string, required) - `package@version` to upgrade to\n    + vulns (array[string], required) - List of vulnerability ids that will be fixed as part of this upgrade\n    + isTransitive (boolean) - Describes if the dependency to be pinned is a transitive dependency',
                    ),
                    'upgrade?': type({}).describe(
                      'Recommended upgrades to apply to the project\n\n(object)\n    + upgradeTo (string, required) - `package@version` to upgrade to\n    + upgrades (array[string], required) -  List of `package@version` that will be upgraded as part of this upgrade\n    + vulns (array[string], required) - List of vulnerability ids that will be fixed as part of this upgrade',
                    ),
                  }).describe('Remediation data (if available)'),
                  'remoteRepoUrl?': type('string').describe(
                    'The project remote repository url. Only set for projects imported via the Snyk CLI tool.',
                  ),
                  'tags?': type('unknown[]').describe('List of applied tags'),
                  'targetReference?': type('string | null').describe(
                    'The identifier for which revision of the resource is scanned by Snyk. For example this may be a branch for SCM project, or a tag for a container image',
                  ),
                  'testFrequency?': type('string').describe(
                    "The frequency of automated Snyk re-test. Can be 'daily', 'weekly or 'never'",
                  ),
                  'totalDependencies?': type('number').describe(
                    'Number of dependencies of the project',
                  ),
                  'type?': type('string').describe('The package manager of the project'),
                }),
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
    validator('param', type({ orgId: 'string', projectId: 'string' })),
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
                type({
                  'attributes?': type({
                    'criticality?': 'unknown[]',
                    'environment?': 'unknown[]',
                    'lifecycle?': 'unknown[]',
                  }).describe('Applied project attributes'),
                  'branch?': type('string | null').describe('The monitored branch (if available)'),
                  'browseUrl?': type('string').describe('URL with project overview'),
                  'created?': type('string').describe('The date that the project was created on'),
                  'hostname?': type('string | null').describe(
                    'The hostname for a CLI project, null if not set',
                  ),
                  'id?': type('string').describe('The project identifier'),
                  'imageBaseImage?': type('string').describe(
                    'For docker projects shows the base image',
                  ),
                  'imageCluster?': type('string').describe(
                    'For Kubernetes projects shows the origin cluster name',
                  ),
                  'imageId?': type('string').describe(
                    'For docker projects shows the ID of the image',
                  ),
                  'imagePlatform?': type('string').describe(
                    'For docker projects shows the platform of the image',
                  ),
                  'imageTag?': type('string').describe(
                    'For docker projects shows the tag of the image',
                  ),
                  'importingUser?': type({
                    'email?': type('string').describe('The email of the user.'),
                    'id?': type('string').describe('The ID of the user.'),
                    'name?': type('string').describe('The name of the user.'),
                    'username?': type('string').describe('The username of the user.'),
                  }).describe('The user who imported the project'),
                  'isMonitored?': type('boolean').describe(
                    'Describes if a project is currently monitored or it is de-activated',
                  ),
                  'issueCountsBySeverity?': type({
                    'critical?': type('number').describe(
                      'Number of critical severity vulnerabilities',
                    ),
                    'high?': type('number').describe('Number of high severity vulnerabilities'),
                    'low?': type('number').describe('Number of low severity vulnerabilities'),
                    'medium?': type('number').describe('Number of medium severity vulnerabilities'),
                  }).describe(
                    'Number of known vulnerabilities in the project, not including ignored issues',
                  ),
                  'lastTestedDate?': type('string').describe(
                    'The date on which the most recent test was conducted for this project',
                  ),
                  'name?': 'string',
                  'origin?': type('string').describe('The origin the project was added from'),
                  'owner?': type(type({}))
                    .or('null')
                    .describe(
                      'The user who owns the project, null if not set\n\n{\n    "id": "e713cf94-bb02-4ea0-89d9-613cce0caed2",\n    "name": "example-user@snyk.io",\n    "username": "exampleUser",\n    "email": "example-user@snyk.io"\n}',
                    ),
                  'readOnly?': type('boolean').describe('Whether the project is read-only'),
                  'remediation?': type({
                    'patch?': type({}).describe(
                      'Recommended patches to apply to the project\n\n(object)\n   paths (array) - List of paths to the vulnerable dependency that can be patched',
                    ),
                    'pin?': type({}).describe(
                      'Recommended pins to apply to the project (Python only)\n\n(object)\n    + upgradeTo (string, required) - `package@version` to upgrade to\n    + vulns (array[string], required) - List of vulnerability ids that will be fixed as part of this upgrade\n    + isTransitive (boolean) - Describes if the dependency to be pinned is a transitive dependency',
                    ),
                    'upgrade?': type({}).describe(
                      'Recommended upgrades to apply to the project\n\n(object)\n    + upgradeTo (string, required) - `package@version` to upgrade to\n    + upgrades (array[string], required) -  List of `package@version` that will be upgraded as part of this upgrade\n    + vulns (array[string], required) - List of vulnerability ids that will be fixed as part of this upgrade',
                    ),
                  }).describe('Remediation data (if available)'),
                  'remoteRepoUrl?': type('string').describe(
                    'The project remote repository url. Only set for projects imported via the Snyk CLI tool.',
                  ),
                  'tags?': type('unknown[]').describe('List of applied tags'),
                  'targetReference?': type('string | null').describe(
                    'The identifier for which revision of the resource is scanned by Snyk. For example this may be a branch for SCM project, or a tag for a container image',
                  ),
                  'testFrequency?': type('string').describe(
                    "The frequency of automated Snyk re-test. Can be 'daily', 'weekly or 'never'",
                  ),
                  'totalDependencies?': type('number').describe(
                    'Number of dependencies of the project',
                  ),
                  'type?': type('string').describe('The package manager of the project'),
                }),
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
    validator('param', type({ orgId: 'string', projectId: 'string' })),
    validator(
      'json',
      type({
        'branch?': type('string').describe('The branch that this project should be monitoring'),
        'owner?': type({
          'id?': type('string').describe('A user to assign as the project owner.'),
        }).describe(
          'Set to `null` to remove all ownership. User must be a member of the same organization as the project.',
        ),
      }),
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
    validator('param', type({ orgId: 'string', projectId: 'string' })),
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
    validator('param', type({ orgId: 'string', projectId: 'string' })),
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
                type({
                  'issues?': type(
                    type({
                      'fixInfo?': type({
                        'fixedIn?': type('unknown[]').describe(
                          'The set of versions in which this issue has been fixed. If the issue spanned multiple versions (i.e. `1.x` and `2.x`) then there will be multiple `fixedIn` entries',
                        ),
                        'isFixable?': type('boolean').describe(
                          "Whether all of the issue's paths are fixable. Paths that are already patched are not considered fixable unless they have an alternative remediation (e.g. pinning or upgrading). An upgrade path where the only changes are in transitive dependencies is only considered fixable if the package manager supports it.",
                        ),
                        'isPartiallyFixable?': type('boolean').describe(
                          "Whether any of the issue's paths can be fixed. Paths that are already patched are not considered fixable unless they have an alternative remediation (e.g. pinning or upgrading).  An upgrade path where the only changes are in transitive dependencies is only considered fixable if the package manager supports it.",
                        ),
                        'isPatchable?': type('boolean').describe(
                          "Whether all the of issue's paths are patchable",
                        ),
                        'isPinnable?': type('boolean').describe(
                          'Whether the issue can be fixed by pinning a transitive',
                        ),
                        'isUpgradable?': type('boolean').describe(
                          "Whether all of the issue's paths are upgradable",
                        ),
                        'nearestFixedInVersion?': type('string').describe(
                          'Nearest version which includes a fix for the issue. This is populated for container projects only.',
                        ),
                      }).describe(
                        'Information about fix/upgrade/pinnable options for the issue (Non-IaC projects only)',
                      ),
                      id: type('string').describe('The identifier of the issue'),
                      'ignoreReasons?': type('unknown[]').describe(
                        'The list of reasons why the issue was ignored',
                      ),
                      'introducedThrough?': type('unknown[]').describe(
                        'The list of what introduced the issue (it is available only for container project with Dockerfile)',
                      ),
                      isIgnored: type('boolean').describe('Whether the issue has been ignored'),
                      isPatched: type('boolean').describe(
                        'Whether the issue has been patched (Non-IaC projects only)',
                      ),
                      issueData: type({
                        CVSSv3: type('string').describe(
                          'The CVSS v3 string that signifies how the CVSS score was calculated (Non-IaC projects only)',
                        ),
                        credit: type('unknown[]').describe(
                          'The list of people responsible for first uncovering or reporting the issue (Non-IaC projects only)',
                        ),
                        cvssScore: type('number').describe(
                          'The CVSS score that results from running the CVSSv3 string (Non-IaC projects only)',
                        ),
                        description: 'string',
                        disclosureTime: type('string').describe(
                          'The date that the vulnerability was first disclosed',
                        ),
                        exploitMaturity: type('string').describe(
                          'The exploit maturity of the issue',
                        ),
                        id: type('string').describe('The identifier of the issue'),
                        identifiers: type({
                          'CVE?': type('unknown[]').describe(
                            'Common Vulnerability Enumeration identifiers',
                          ),
                          'CWE?': type('unknown[]').describe(
                            'Common Weakness Enumeration identifiers',
                          ),
                          'OSVDB?': type('unknown[]').describe(
                            'Identifiers assigned by the Open Source Vulnerability Database (OSVDB)',
                          ),
                        }).describe(
                          'External identifiers assigned to the issue (Non-IaC projects only)',
                        ),
                        isMaliciousPackage: type('boolean').describe(
                          'Whether the issue is intentional, indicating a malicious package',
                        ),
                        language: type('string').describe(
                          'The language of the issue (Non-IaC projects only)',
                        ),
                        nearestFixedInVersion: type('string').describe(
                          'Nearest version which includes a fix for the issue. This is populated for container projects only. (Non-IaC projects only)',
                        ),
                        originalSeverity: type('string').describe(
                          'The original severity status of the issue, as retrieved from Snyk Vulnerability database, before policies are applied',
                        ),
                        patches: type('unknown[]').describe(
                          'A list of patches available for the given issue (Non-IaC projects only)',
                        ),
                        path: type('string').describe(
                          'Path to the resource property violating the policy within the scanned project. (IaC projects only)',
                        ),
                        publicationTime: type('string').describe(
                          'The date that the vulnerability was first published by Snyk (Non-IaC projects only)',
                        ),
                        semver: type({
                          'unaffected?': type('string').describe(
                            'The ranges that are unaffected by the issue',
                          ),
                          'vulnerable?': type('unknown[]').describe(
                            'The ranges that are vulnerable to the issue. May be an array or a string.',
                          ),
                        }).describe(
                          'The ranges that are vulnerable and unaffected by the issue (Non-IaC projects only)',
                        ),
                        severity: type('string').describe(
                          'The severity status of the issue, after policies are applied',
                        ),
                        title: type('string').describe('The issue title'),
                        url: type('string').describe(
                          'URL to a page containing information about the issue',
                        ),
                        violatedPolicyPublicId: type('string').describe(
                          'The ID of the violated policy in the issue (IaC projects only)',
                        ),
                        '+': 'reject',
                      }).describe('The details of the issue'),
                      issueType: type('string').describe(
                        "type of the issue ('vuln', 'license' or 'configuration')",
                      ),
                      'links?': type({
                        'paths?': type('string').describe(
                          'The URL for the dependency paths that introduce this issue',
                        ),
                      }).describe('Onward links from this record (Non-IaC projects only)'),
                      pkgName: type('string').describe('The package name (Non-IaC projects only)'),
                      pkgVersions: type('string[]').describe(
                        'List of affected package versions (Non-IaC projects only)',
                      ),
                      'priority?': type({
                        'factors?': type('unknown[]').describe(
                          'The list of factors that contributed to the priority of the issue',
                        ),
                        'score?': type('number').describe('The priority score of the issue'),
                      }).describe(
                        'Information about the priority of the issue (Non-IaC projects only)',
                      ),
                    }),
                  )
                    .array()
                    .describe('An array of identified issues'),
                }),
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
    validator('param', type({ orgId: 'string', projectId: 'string' })),
    validator(
      'json',
      type({
        'filters?': type({
          'exploitMaturity?': type('unknown[]').describe(
            'The exploit maturity levels of issues to filter the results by (Non-IaC projects only)',
          ),
          'ignored?': type('boolean').describe(
            'If set to `true`, only include issues which are ignored, if set to `false`, only include issues which are not ignored',
          ),
          'patched?': type('boolean').describe(
            'If set to `true`, only include issues which are patched, if set to `false`, only include issues which are not patched (Non-IaC projects only)',
          ),
          'priority?': type({
            'score?': type({ 'max?': 'number', 'min?': 'number' }).describe(
              'Include issues where the priority score is between min and max',
            ),
          }).describe('The priority to filter the issues by (Non-IaC projects only)'),
          'severities?': type('unknown[]').describe(
            'The severity levels of issues to filter the results by',
          ),
          'types?': type('unknown[]').describe(
            'The type of issues to filter the results by (Non-IaC projects only)',
          ),
        }),
        'includeDescription?': type('boolean').describe(
          "If set to `true`, Include issue's description, if set to `false` (by default), it won't (Non-IaC projects only)",
        ),
        'includeIntroducedThrough?': type('boolean').describe(
          "If set to `true`, Include issue's introducedThrough, if set to `false` (by default), it won't. It's for container only projects (Non-IaC projects only)",
        ),
      }),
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
                type({
                  'attributes?': type({
                    'criticality?': 'unknown[]',
                    'environment?': 'unknown[]',
                    'lifecycle?': 'unknown[]',
                  }).describe('Attributes now applied to the project'),
                }),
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
    validator('param', type({ orgId: 'string', projectId: 'string' })),
    validator(
      'json',
      type({ 'criticality?': 'unknown[]', 'environment?': 'unknown[]', 'lifecycle?': 'unknown[]' }),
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
    validator('param', type({ orgId: 'string', projectId: 'string' })),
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
                type({
                  depGraph: type({
                    graph: type({
                      'nodes?': type(
                        type({
                          deps: type(
                            type({ nodeId: type('string').describe('The id of the node') }),
                          )
                            .array()
                            .describe('A list of the direct dependencies of the package'),
                          nodeId: type('string').describe('The internal id of the node'),
                          pkgId: type('string').describe('The id of the package'),
                        }),
                      )
                        .array()
                        .describe('A list of the first-level packages'),
                      rootNodeId: type('string').describe('The internal id of the root node'),
                    }).describe('A directional graph of the packages in the project'),
                    pkgManager: type({
                      name: type('string').describe('The name of the package manager'),
                      'repositories?': type(type({ alias: 'string' })).array(),
                      'version?': type('string').describe('The version of the package manager'),
                    }).describe('The package manager of the project'),
                    pkgs: type(
                      type({
                        id: type('string').describe('The internal id of the package'),
                        info: type({
                          name: type('string').describe('The name of the package'),
                          'version?': type('string').describe('The version of the package'),
                        }),
                      }),
                    )
                      .array()
                      .describe('A list of dependencies in the project'),
                    schemaVersion: type('string').describe(
                      'The scheme version of the depGraph object',
                    ),
                  }).describe('The dependency-graph object'),
                }),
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
    validator('param', type({ orgId: 'string', projectId: 'string' })),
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
                type({
                  'snapshots?': type(
                    type({
                      created: type('string').describe('The date that the snapshot was taken'),
                      id: type('string').describe('The snapshot identifier'),
                      'imageBaseImage?': 'string',
                      'imageId?': 'string',
                      'imagePlatform?': 'string',
                      'imageTag?': 'string',
                      issueCounts: type({
                        'license?': type({
                          critical: type('number').describe(
                            'Number of critical severity vulnerabilities',
                          ),
                          high: type('number').describe('Number of high severity vulnerabilities'),
                          low: type('number').describe('Number of low severity vulnerabilities'),
                          medium: type('number').describe(
                            'Number of medium severity vulnerabilities',
                          ),
                        }),
                        'sast?': type({
                          critical: type('number').describe(
                            'Number of critical severity vulnerabilities',
                          ),
                          high: type('number').describe('Number of high severity vulnerabilities'),
                          low: type('number').describe('Number of low severity vulnerabilities'),
                          medium: type('number').describe(
                            'Number of medium severity vulnerabilities',
                          ),
                        }),
                        'vuln?': type({
                          critical: type('number').describe(
                            'Number of critical severity vulnerabilities',
                          ),
                          high: type('number').describe('Number of high severity vulnerabilities'),
                          low: type('number').describe('Number of low severity vulnerabilities'),
                          medium: type('number').describe(
                            'Number of medium severity vulnerabilities',
                          ),
                        }),
                      }).describe(
                        'Number of known vulnerabilities in the project, not including ignored issues',
                      ),
                      'method?': type(
                        "'api' | 'cli' | 'recurring' | 'web' | 'web-test' | 'wizard'",
                      ).describe('The method by which this snapshot was created.'),
                      totalDependencies: type('number').describe(
                        'Number of dependencies of the project',
                      ),
                    }),
                  )
                    .array()
                    .describe(
                      "A list of the project's snapshots, ordered according to date (latest first).",
                    ),
                  'total?': type('number').describe('The total number of results'),
                }),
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
    validator('param', type({ orgId: 'string', projectId: 'string' })),
    validator(
      'query',
      type({
        'perPage?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
            ? Number(data)
            : Number.NaN
          return Number.isFinite(value) ? value : ctx.error('a number')
        }),
        'page?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
            ? Number(data)
            : Number.NaN
          return Number.isFinite(value) ? value : ctx.error('a number')
        }),
      }),
    ),
    validator(
      'json',
      type({
        'filters?': type({
          'imageId?': type('string').describe(
            'For container projects, filter by the ID of the image',
          ),
        }),
      }),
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
                type({
                  'issues?': type(
                    type({
                      'fixInfo?': type({
                        'fixedIn?': type('unknown[]').describe(
                          'The set of versions in which this issue has been fixed. If the issue spanned multiple versions (i.e. `1.x` and `2.x`) then there will be multiple `fixedIn` entries',
                        ),
                        'isFixable?': type('boolean').describe(
                          "Whether all of the issue's paths are fixable. Paths that are already patched are not considered fixable unless they have an alternative remediation (e.g. pinning or upgrading). An upgrade path where the only changes are in transitive dependencies is only considered fixable if the package manager supports it.",
                        ),
                        'isPartiallyFixable?': type('boolean').describe(
                          "Whether any of the issue's paths can be fixed. Paths that are already patched are not considered fixable unless they have an alternative remediation (e.g. pinning or upgrading).  An upgrade path where the only changes are in transitive dependencies is only considered fixable if the package manager supports it.",
                        ),
                        'isPatchable?': type('boolean').describe(
                          "Whether all the of issue's paths are patchable",
                        ),
                        'isPinnable?': type('boolean').describe(
                          'Whether the issue can be fixed by pinning a transitive',
                        ),
                        'isUpgradable?': type('boolean').describe(
                          "Whether all of the issue's paths are upgradable",
                        ),
                        'nearestFixedInVersion?': type('string').describe(
                          'Nearest version which includes a fix for the issue. This is populated for container projects only.',
                        ),
                      }).describe(
                        'Information about fix/upgrade/pinnable options for the issue (Non-IaC projects only)',
                      ),
                      id: type('string').describe('The identifier of the issue'),
                      'ignoreReasons?': type('unknown[]').describe(
                        'The list of reasons why the issue was ignored',
                      ),
                      'introducedThrough?': type('unknown[]').describe(
                        'The list of what introduced the issue (it is available only for container project with Dockerfile)',
                      ),
                      isIgnored: type('boolean').describe('Whether the issue has been ignored'),
                      isPatched: type('boolean').describe(
                        'Whether the issue has been patched (Non-IaC projects only)',
                      ),
                      issueData: type({
                        CVSSv3: type('string').describe(
                          'The CVSS v3 string that signifies how the CVSS score was calculated (Non-IaC projects only)',
                        ),
                        credit: type('unknown[]').describe(
                          'The list of people responsible for first uncovering or reporting the issue (Non-IaC projects only)',
                        ),
                        cvssScore: type('number').describe(
                          'The CVSS score that results from running the CVSSv3 string (Non-IaC projects only)',
                        ),
                        description: 'string',
                        disclosureTime: type('string').describe(
                          'The date that the vulnerability was first disclosed',
                        ),
                        exploitMaturity: type('string').describe(
                          'The exploit maturity of the issue',
                        ),
                        id: type('string').describe('The identifier of the issue'),
                        identifiers: type({
                          'CVE?': type('unknown[]').describe(
                            'Common Vulnerability Enumeration identifiers',
                          ),
                          'CWE?': type('unknown[]').describe(
                            'Common Weakness Enumeration identifiers',
                          ),
                          'OSVDB?': type('unknown[]').describe(
                            'Identifiers assigned by the Open Source Vulnerability Database (OSVDB)',
                          ),
                        }).describe(
                          'External identifiers assigned to the issue (Non-IaC projects only)',
                        ),
                        isMaliciousPackage: type('boolean').describe(
                          'Whether the issue is intentional, indicating a malicious package',
                        ),
                        language: type('string').describe(
                          'The language of the issue (Non-IaC projects only)',
                        ),
                        nearestFixedInVersion: type('string').describe(
                          'Nearest version which includes a fix for the issue. This is populated for container projects only. (Non-IaC projects only)',
                        ),
                        originalSeverity: type('string').describe(
                          'The original severity status of the issue, as retrieved from Snyk Vulnerability database, before policies are applied',
                        ),
                        patches: type('unknown[]').describe(
                          'A list of patches available for the given issue (Non-IaC projects only)',
                        ),
                        path: type('string').describe(
                          'Path to the resource property violating the policy within the scanned project. (IaC projects only)',
                        ),
                        publicationTime: type('string').describe(
                          'The date that the vulnerability was first published by Snyk (Non-IaC projects only)',
                        ),
                        semver: type({
                          'unaffected?': type('string').describe(
                            'The ranges that are unaffected by the issue',
                          ),
                          'vulnerable?': type('unknown[]').describe(
                            'The ranges that are vulnerable to the issue. May be an array or a string.',
                          ),
                        }).describe(
                          'The ranges that are vulnerable and unaffected by the issue (Non-IaC projects only)',
                        ),
                        severity: type('string').describe(
                          'The severity status of the issue, after policies are applied',
                        ),
                        title: type('string').describe('The issue title'),
                        url: type('string').describe(
                          'URL to a page containing information about the issue',
                        ),
                        violatedPolicyPublicId: type('string').describe(
                          'The ID of the violated policy in the issue (IaC projects only)',
                        ),
                        '+': 'reject',
                      }).describe('The details of the issue'),
                      issueType: type('string').describe(
                        "type of the issue ('vuln', 'license' or 'configuration')",
                      ),
                      'links?': type({
                        'paths?': type('string').describe(
                          'The URL for the dependency paths that introduce this issue',
                        ),
                      }).describe('Onward links from this record (Non-IaC projects only)'),
                      pkgName: type('string').describe('The package name (Non-IaC projects only)'),
                      pkgVersions: type('string[]').describe(
                        'List of affected package versions (Non-IaC projects only)',
                      ),
                      'priority?': type({
                        'factors?': type('unknown[]').describe(
                          'The list of factors that contributed to the priority of the issue',
                        ),
                        'score?': type('number').describe('The priority score of the issue'),
                      }).describe(
                        'Information about the priority of the issue (Non-IaC projects only)',
                      ),
                    }),
                  )
                    .array()
                    .describe('An array of identified issues'),
                }),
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
    validator('param', type({ orgId: 'string', projectId: 'string', snapshotId: 'string' })),
    validator(
      'json',
      type({
        'filters?': type({
          'exploitMaturity?': type('unknown[]').describe(
            'The exploit maturity levels of issues to filter the results by (Non-IaC projects only)',
          ),
          'ignored?': type('boolean').describe(
            'If set to `true`, only include issues which are ignored, if set to `false`, only include issues which are not ignored',
          ),
          'patched?': type('boolean').describe(
            'If set to `true`, only include issues which are patched, if set to `false`, only include issues which are not patched (Non-IaC projects only)',
          ),
          'priority?': type({
            'score?': type({ 'max?': 'number', 'min?': 'number' }).describe(
              'Include issues where the priority score is between min and max',
            ),
          }).describe('The priority to filter the issues by (Non-IaC projects only)'),
          'severities?': type('unknown[]').describe(
            'The severity levels of issues to filter the results by',
          ),
          'types?': type('unknown[]').describe(
            'The type of issues to filter the results by (Non-IaC projects only)',
          ),
        }),
        'includeDescription?': type('boolean').describe(
          "If set to `true`, Include issue's description, if set to `false` (by default), it won't (Non-IaC projects only)",
        ),
        'includeIntroducedThrough?': type('boolean').describe(
          "If set to `true`, Include issue's introducedThrough, if set to `false` (by default), it won't. It's for container only projects (Non-IaC projects only)",
        ),
      }),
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
                type({
                  'links?': type({
                    'last?': type('string').describe(
                      'The URL of the last page of paths for the issue',
                    ),
                    'next?': type('string').describe(
                      'The URL of the next page of paths for the issue, if not on the last page',
                    ),
                    'prev?': type('string').describe(
                      'The URL of the previous page of paths for the issue, if not on the first page',
                    ),
                  }).describe('Onward links from this record'),
                  'paths?': type(
                    type(
                      type({
                        'fixVersion?': type('string').describe(
                          'The version to upgrade the package to in order to resolve the issue. This will only appear on the first element of the path, and only if the issue can be fixed by upgrading packages. Note that if the fix requires upgrading transitive dependencies, `fixVersion` will be the same as `version`.',
                        ),
                        'name?': type('string').describe('The package name'),
                        'version?': type('string').describe('The package version'),
                      }),
                    ).array(),
                  )
                    .array()
                    .describe('A list of the dependency paths that introduce the issue'),
                  'snapshotId?': type('string').describe(
                    'The identifier of the snapshot for which the paths have been found',
                  ),
                  'total?': type('number').describe('The total number of results'),
                }),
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
      type({ orgId: 'string', projectId: 'string', snapshotId: 'string', issueId: 'string' }),
    ),
    validator(
      'query',
      type({
        'perPage?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
            ? Number(data)
            : Number.NaN
          return Number.isFinite(value) ? value : ctx.error('a number')
        }),
        'page?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
            ? Number(data)
            : Number.NaN
          return Number.isFinite(value) ? value : ctx.error('a number')
        }),
      }),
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
              schema: resolver(IgnorePathSchema),
            },
          },
          description: 'OK',
          headers: {},
        },
      },
      summary: 'Retrieve ignore',
      tags: ['Projects'],
    }),
    validator('param', type({ orgId: 'string', projectId: 'string', issueId: 'string' })),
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
              schema: resolver(type('unknown[]')),
            },
          },
          description: 'OK',
          headers: {},
        },
      },
      summary: 'Replace ignores',
      tags: ['Projects'],
    }),
    validator('param', type({ orgId: 'string', projectId: 'string', issueId: 'string' })),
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
              schema: resolver(IgnorePathSchema),
            },
          },
          description: 'OK',
          headers: {},
        },
      },
      summary: 'Add ignore',
      tags: ['Projects'],
    }),
    validator('param', type({ orgId: 'string', projectId: 'string', issueId: 'string' })),
    validator(
      'json',
      type({
        disregardIfFixable: type('boolean').describe(
          'Only ignore the issue if no upgrade or patch is available.',
        ),
        'expires?': type('string').describe(
          'The timestamp that the issue will no longer be ignored.',
        ),
        'ignorePath?': type('string').describe(
          'The path to ignore (default is `*` which represents all paths).',
        ),
        'reason?': type('string').describe('The reason that the issue was ignored.'),
        reasonType: type("'not-vulnerable' | 'wont-fix' | 'temporary-ignore'").describe(
          'The classification of the ignore.',
        ),
      }),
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
    validator('param', type({ orgId: 'string', projectId: 'string', issueId: 'string' })),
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
              schema: resolver(IssueIdSchema),
            },
          },
          description: 'OK',
          headers: {},
        },
      },
      summary: 'List all ignores',
      tags: ['Projects'],
    }),
    validator('param', type({ orgId: 'string', projectId: 'string' })),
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
                type({
                  'jiraIssue?': type({
                    'id?': type('string').describe('The id of the issue in Jira.'),
                    'key?': type('string').describe('The key of the issue in Jira.'),
                  }).describe('The details about the jira issue.'),
                }),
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
    validator('param', type({ issueId: 'string', orgId: 'string', projectId: 'string' })),
    validator(
      'json',
      type({
        'fields?': type({
          'issuetype?': type({}).describe(
            'See https://developer.atlassian.com/cloud/jira/platform/rest/v3/api-group-issues/#api-rest-api-3-issue-post for details of what to send as fields.',
          ),
          'project?': type({}).describe(
            'See https://developer.atlassian.com/cloud/jira/platform/rest/v3/api-group-issues/#api-rest-api-3-issue-post for details of what to send as fields.',
          ),
          'summary?': type('string').describe(
            'See https://developer.atlassian.com/cloud/jira/platform/rest/v3/api-group-issues/#api-rest-api-3-issue-post for details of what to send as fields.',
          ),
        }),
      }),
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
                type({
                  'links?': type({
                    'last?': type('string').describe(
                      'The URL of the last page of paths for the issue',
                    ),
                    'next?': type('string').describe(
                      'The URL of the next page of paths for the issue, if not on the last page',
                    ),
                    'prev?': type('string').describe(
                      'The URL of the previous page of paths for the issue, if not on the first page',
                    ),
                  }).describe('Onward links from this record'),
                  'paths?': type(
                    type(
                      type({
                        'fixVersion?': type('string').describe(
                          'The version to upgrade the package to in order to resolve the issue. This will only appear on the first element of the path, and only if the issue can be fixed by upgrading packages. Note that if the fix requires upgrading transitive dependencies, `fixVersion` will be the same as `version`.',
                        ),
                        'name?': type('string').describe('The package name'),
                        'version?': type('string').describe('The package version'),
                      }),
                    ).array(),
                  )
                    .array()
                    .describe('A list of the dependency paths that introduce the issue'),
                  'snapshotId?': type('string').describe(
                    'The identifier of the snapshot for which the paths have been found',
                  ),
                  'total?': type('number').describe('The total number of results'),
                }),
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
    validator('param', type({ orgId: 'string', projectId: 'string', issueId: 'string' })),
    validator(
      'query',
      type({
        'snapshotId?': 'string',
        'perPage?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
            ? Number(data)
            : Number.NaN
          return Number.isFinite(value) ? value : ctx.error('a number')
        }),
        'page?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
            ? Number(data)
            : Number.NaN
          return Number.isFinite(value) ? value : ctx.error('a number')
        }),
      }),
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
          content: { '*/*': { schema: resolver(IssueIdSchema) } },
          description: 'OK',
          headers: {},
        },
      },
      summary: 'List all jira issues',
      tags: ['Projects'],
    }),
    validator('param', type({ orgId: 'string', projectId: 'string' })),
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
    validator('param', type({ orgId: 'string', projectId: 'string' })),
    validator(
      'json',
      type({
        'targetOrgId?': type('string').describe(
          'The ID of the organization that the project should be moved to. The API_KEY must have group admin permissions. If the project is moved to a new group, a personal level API key is needed.',
        ),
      }),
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
                type({
                  'autoDepUpgradeEnabled?': type('boolean').describe(
                    'If set to `true`, Snyk will raise dependency upgrade PRs automatically.',
                  ),
                  'autoDepUpgradeIgnoredDependencies?': type('unknown[]').describe(
                    'An array of comma-separated strings with names of dependencies you wish Snyk to ignore to upgrade.',
                  ),
                  'autoDepUpgradeLimit?': type('number').describe(
                    'The limit on auto dependency upgrade PRs.',
                  ),
                  'autoDepUpgradeMinAge?': type('number').describe(
                    'The age (in days) that an automatic dependency check is valid for',
                  ),
                  'autoRemediationPrs?': type({
                    'backlogPrsEnabled?': type('boolean').describe(
                      'If true, allows automatic remediation of newly identified issues, or older issues where a fix has been identified',
                    ),
                    'freshPrsEnabled?': type('boolean').describe(
                      'If true, allows automatic remediation of prioritized backlog issues',
                    ),
                    'usePatchRemediation?': type('boolean').describe(
                      'If true, allows using patched remediation',
                    ),
                  }).describe('Defines automatic remediation policies'),
                  'pullRequestAssignment?': type({
                    'assignees?': type('unknown[]').describe(
                      "an array of usernames that have contributed to the organization's project(s).",
                    ),
                    'enabled?': type('boolean').describe(
                      "if the organization's project(s) will assign Snyk pull requests.",
                    ),
                    'type?': type("'auto' | 'manual'").describe(
                      'a string representing the type of assignment your projects require.',
                    ),
                  }).describe('assign Snyk pull requests'),
                  'pullRequestFailOnAnyVulns?': type('boolean').describe(
                    'If set to `true`, fail Snyk Test if the repo has any vulnerabilities. Otherwise, fail only when the PR is adding a vulnerable dependency.',
                  ),
                  'pullRequestFailOnlyForHighSeverity?': type('boolean').describe(
                    'If set to `true`, fail Snyk Test only for high and critical severity vulnerabilities',
                  ),
                  'pullRequestTestEnabled?': type('boolean').describe(
                    'If set to `true`, Snyk Test checks PRs for vulnerabilities.:cq',
                  ),
                }),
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
    validator('param', type({ orgId: 'string', projectId: 'string' })),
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
                type({
                  'autoDepUpgradeEnabled?': type('boolean').describe(
                    'If set to `true`, Snyk will raise dependency upgrade PRs automatically.',
                  ),
                  'autoDepUpgradeIgnoredDependencies?': type('unknown[]').describe(
                    'An array of comma-separated strings with names of dependencies you wish Snyk to ignore to upgrade.',
                  ),
                  'autoDepUpgradeLimit?': type('number').describe(
                    'The limit on auto dependency upgrade PRs.',
                  ),
                  'autoDepUpgradeMinAge?': type('number').describe(
                    'The age (in days) that an automatic dependency check is valid for',
                  ),
                  'autoRemediationPrs?': type({
                    'backlogPrsEnabled?': type('boolean').describe(
                      'If true, allows automatic remediation of newly identified issues, or older issues where a fix has been identified',
                    ),
                    'freshPrsEnabled?': type('boolean').describe(
                      'If true, allows automatic remediation of prioritized backlog issues',
                    ),
                    'usePatchRemediation?': type('boolean').describe(
                      'If true, allows using patched remediation',
                    ),
                  }).describe('Defines automatic remediation policies'),
                  'pullRequestAssignment?': type({
                    'assignees?': type('unknown[]').describe(
                      "an array of usernames that have contributed to the organization's project(s).",
                    ),
                    'enabled?': type('boolean').describe(
                      "if the organization's project(s) will assign Snyk pull requests.",
                    ),
                    'type?': type("'auto' | 'manual'").describe(
                      'a string representing the type of assignment your projects require.',
                    ),
                  }).describe('assign Snyk pull requests'),
                  'pullRequestFailOnAnyVulns?': type('boolean').describe(
                    'If set to `true`, fail Snyk Test if the repo has any vulnerabilities. Otherwise, fail only when the PR is adding a vulnerable dependency.',
                  ),
                  'pullRequestFailOnlyForHighSeverity?': type('boolean').describe(
                    'If set to `true`, fail Snyk Test only for high and critical severity vulnerabilities',
                  ),
                  'pullRequestTestEnabled?': type('boolean').describe(
                    'If set to `true`, Snyk Test checks PRs for vulnerabilities.:cq',
                  ),
                }),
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
    validator('param', type({ orgId: 'string', projectId: 'string' })),
    validator(
      'json',
      type({
        'autoDepUpgradeEnabled?': type('boolean').describe(
          'If set to `true`, Snyk will raise dependency upgrade PRs automatically.',
        ),
        'autoDepUpgradeIgnoredDependencies?': type('unknown[]').describe(
          'An array of comma-separated strings with names of dependencies you wish Snyk to ignore to upgrade.',
        ),
        'autoDepUpgradeLimit?': type('number').describe(
          'The limit on auto dependency upgrade PRs.',
        ),
        'autoDepUpgradeMinAge?': type('number').describe(
          'The age (in days) that an automatic dependency check is valid for',
        ),
        'autoRemediationPrs?': type({
          'backlogPrsEnabled?': type('boolean').describe(
            'If true, allows automatic remediation of newly identified issues, or older issues where a fix has been identified',
          ),
          'freshPrsEnabled?': type('boolean').describe(
            'If true, allows automatic remediation of prioritized backlog issues',
          ),
          'usePatchRemediation?': type('boolean').describe(
            'If true, allows using patched remediation',
          ),
        }).describe('Defines automatic remediation policies'),
        'pullRequestAssignment?': type({
          'assignees?': type('unknown[]').describe(
            "an array of usernames that have contributed to the organization's project(s).",
          ),
          'enabled?': type('boolean').describe(
            "if the organization's project(s) will assign Snyk pull requests.",
          ),
          'type?': type("'auto' | 'manual'").describe(
            'a string representing the type of assignment your projects require.',
          ),
        }).describe('assign Snyk pull requests'),
        'pullRequestFailOnAnyVulns?': type('boolean').describe(
          'If set to `true`, fail Snyk Test if the repo has any vulnerabilities. Otherwise, fail only when the PR is adding a vulnerable dependency.',
        ),
        'pullRequestFailOnlyForHighSeverity?': type('boolean').describe(
          'If set to `true`, fail Snyk Test only for high and critical severity vulnerabilities',
        ),
        'pullRequestTestEnabled?': type('boolean').describe(
          'If set to `true`, Snyk Test checks PRs for vulnerabilities.:cq',
        ),
      }),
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
    validator('param', type({ orgId: 'string', projectId: 'string' })),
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
                type({ 'tags?': type('unknown[]').describe('Tags now applied to the project') }),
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
    validator('param', type({ orgId: 'string', projectId: 'string' })),
    validator(
      'json',
      type({
        'key?': type('string').describe(
          'Alphanumeric including - and _ with a limit of 30 characters',
        ),
        'value?': type('string').describe(
          'Alphanumeric including - and _ with a limit of 50 characters',
        ),
      }),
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
                type({ 'tags?': type('unknown[]').describe('Tags now applied to the project') }),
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
    validator('param', type({ orgId: 'string', projectId: 'string' })),
    validator(
      'json',
      type({
        'key?': type('string').describe(
          'Alphanumeric including - and _ with a limit of 30 characters',
        ),
        'value?': type('string').describe(
          'Alphanumeric including - and _ with a limit of 50 characters',
        ),
      }),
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
                type({
                  'org?': type({
                    'id?': type('string').describe('The identifier of the org'),
                    'name?': 'string',
                  }),
                  'projects?': type(
                    type({
                      'attributes?': type({
                        'criticality?': 'unknown[]',
                        'environment?': 'unknown[]',
                        'lifecycle?': 'unknown[]',
                      }).describe('Applied project attributes'),
                      'branch?': type('string | null').describe(
                        'The monitored branch (if available)',
                      ),
                      'browseUrl?': type('string').describe('URL with project overview'),
                      'created?': type('string').describe(
                        'The date that the project was created on',
                      ),
                      'id?': type('string').describe('The project identifier'),
                      'imageBaseImage?': type('string').describe(
                        'For docker projects shows the base image',
                      ),
                      'imageCluster?': type('string').describe(
                        'For Kubernetes projects shows the origin cluster name',
                      ),
                      'imageId?': type('string').describe(
                        'For docker projects shows the ID of the image',
                      ),
                      'imagePlatform?': type('string').describe(
                        'For docker projects shows the platform of the image',
                      ),
                      'imageTag?': type('string').describe(
                        'For docker projects shows the tag of the image',
                      ),
                      'importingUser?': type({
                        'email?': type('string').describe('The email of the user.'),
                        'id?': type('string').describe('The ID of the user.'),
                        'name?': type('string').describe('The name of the user.'),
                        'username?': type('string').describe('The username of the user.'),
                      }).describe('The user who imported the project'),
                      'isMonitored?': type('boolean').describe(
                        'Describes if a project is currently monitored or it is de-activated',
                      ),
                      'issueCountsBySeverity?': type({
                        'critical?': type('number').describe(
                          'Number of critical severity vulnerabilities',
                        ),
                        'high?': type('number').describe('Number of high severity vulnerabilities'),
                        'low?': type('number').describe('Number of low severity vulnerabilities'),
                        'medium?': type('number').describe(
                          'Number of medium severity vulnerabilities',
                        ),
                      }).describe(
                        'Number of known vulnerabilities in the project, not including ignored issues',
                      ),
                      'lastTestedDate?': type('string').describe(
                        'The date on which the most recent test was conducted for this project',
                      ),
                      'name?': 'string',
                      'origin?': type('string').describe('The origin the project was added from'),
                      'owner?': type(type({}))
                        .or('null')
                        .describe(
                          'The user who owns the project, null if not set\n\n{\n    "id": "e713cf94-bb02-4ea0-89d9-613cce0caed2",\n    "name": "example-user@snyk.io",\n    "username": "exampleUser",\n    "email": "example-user@snyk.io"\n}',
                        ),
                      'readOnly?': type('boolean').describe('Whether the project is read-only'),
                      'remoteRepoUrl?': type('string').describe(
                        'The project remote repository url. Only set for projects imported via the Snyk CLI tool.',
                      ),
                      'tags?': type('unknown[]').describe('List of applied tags'),
                      'targetReference?': type('string | null').describe(
                        'The identifier for which revision of the resource is scanned by Snyk. For example this may be a branch for SCM project, or a tag for a container image',
                      ),
                      'testFrequency?': type('string').describe(
                        "The frequency of automated Snyk re-test. Can be 'daily', 'weekly or 'never'",
                      ),
                      'totalDependencies?': type('number').describe(
                        'Number of dependencies of the project',
                      ),
                      'type?': type('string').describe('The package manager of the project'),
                    }),
                  )
                    .array()
                    .describe("A list of org's projects"),
                }),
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
    validator('param', type({ orgId: 'string' })),
    validator(
      'json',
      type({
        'filters?': type({
          'attributes?': type({
            'criticality?': 'unknown[]',
            'environment?': 'unknown[]',
            'lifecycle?': 'unknown[]',
          }).describe(
            'When you filter by multiple values on a single attribute, you will return projects that have been assigned one or more of the values in the filter.\n\nWhen you filter by multiple attributes, you will return projects which have been assigned values of both attributes in the filter.',
          ),
          'isMonitored?': type('boolean').describe(
            'If set to `true`, only include projects which are monitored, if set to `false`, only include projects which are not monitored',
          ),
          'name?': type('string').describe(
            'If supplied, only projects that have a name that **starts with** this value will be returned',
          ),
          'origin?': type('string').describe(
            'If supplied, only projects that exactly match this origin will be returned',
          ),
          'tags?': type({
            'includes?': type('unknown[]').describe(
              'A project must have all provided tags in order to be included in the response. A maximum of 3 tags can be supplied.',
            ),
          }),
          'type?': type('string').describe(
            'If supplied, only projects that exactly match this type will be returned',
          ),
        }),
      }),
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
              schema: resolver(type('unknown[]')),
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
    validator('param', type({ orgId: 'string' })),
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
                type({
                  'created?': type('string').describe(
                    'Timestamp of when this provision record was created.',
                  ),
                  'email?': type('string').describe('The email of the user.'),
                  'role?': type('string').describe('Name of the role granted for this user.'),
                  'rolePublicId?': type('string').describe(
                    'ID of the role to granted for this user.',
                  ),
                }),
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
    validator('param', type({ orgId: 'string' })),
    validator(
      'json',
      type({
        email: type('string').describe('The email of the user.'),
        'role?': type('string').describe(
          'Deprecated. Name of the role to grant this user. Must be one of `ADMIN`, `COLLABORATOR`, or `RESTRICTED_COLLABORATOR`. This field is invalid if `rolePublicId` is supplied with the request.',
        ),
        'rolePublicId?': type('string').describe('ID of the role to grant this user.'),
      }),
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
              schema: resolver(type({ 'ok?': type('boolean').describe('Deletion succeeded.') })),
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
    validator('param', type({ orgId: 'string' })),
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
                type({
                  'requestAccess?': type({
                    enabled: type('boolean').describe(
                      'Whether requesting access to the organization is enabled.',
                    ),
                  }).describe(
                    'Will only be returned if `API_KEY` has read access to request access settings.',
                  ),
                }),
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
    validator('param', type({ orgId: 'string' })),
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
                type({
                  'requestAccess?': type({
                    enabled: type('boolean').describe(
                      'Whether requesting access to the organization is enabled.',
                    ),
                  }).describe(
                    'Will only be returned if `API_KEY` has read access to request access settings.',
                  ),
                }),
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
    validator('param', type({ orgId: 'string' })),
    validator(
      'json',
      type({
        'requestAccess?': type({
          enabled: type('boolean').describe(
            'Whether requesting access to the organization is enabled.',
          ),
        }).describe('Can only be updated if `API_KEY` has edit access to request access settings.'),
      }),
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
    validator('param', type({ orgId: 'string' })),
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
    validator('param', type({ orgId: 'string' })),
    validator(
      'json',
      type({
        'secret?': type('string').describe(
          'This is a password you create, that Snyk uses to sign our transports to you, so you be sure the notification is authentic. Your `secret` should: Be a random string with high entropy; Not be used for anything else; Only known to Snyk and your webhook transport consuming code;',
        ),
        'url?': type('string').describe(
          'Webhooks can only be configured for URLs using the `https` protocol. `http` is not allowed.',
        ),
      }),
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
    validator('param', type({ orgId: 'string', webhookId: 'string' })),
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
    validator('param', type({ orgId: 'string', webhookId: 'string' })),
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
    validator('param', type({ orgId: 'string', webhookId: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
