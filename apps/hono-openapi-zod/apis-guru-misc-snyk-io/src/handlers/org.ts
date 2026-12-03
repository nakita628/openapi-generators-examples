import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'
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
                z.object({
                  errorRef: z
                    .string()
                    .meta({ description: '[UUID] An error ref to contact Snyk with' })
                    .exactOptional(),
                  message: z.string().meta({ description: 'The error message' }).exactOptional(),
                }),
              ),
            },
            'application/json; charset=utf-8': {
              schema: resolver(
                z.object({
                  errorRef: z
                    .string()
                    .meta({ description: '[UUID] An error ref to contact Snyk with' })
                    .exactOptional(),
                  message: z.string().meta({ description: 'The error message' }).exactOptional(),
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
                z.object({
                  errorRef: z
                    .string()
                    .meta({ description: '[UUID] An error ref to contact Snyk with' })
                    .exactOptional(),
                  message: z.string().meta({ description: 'The error message' }).exactOptional(),
                }),
              ),
            },
            'application/json; charset=utf-8': {
              schema: resolver(
                z.object({
                  errorRef: z
                    .string()
                    .meta({ description: '[UUID] An error ref to contact Snyk with' })
                    .exactOptional(),
                  message: z.string().meta({ description: 'The error message' }).exactOptional(),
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
                z.object({
                  errorRef: z
                    .string()
                    .meta({ description: '[UUID] An error ref to contact Snyk with' })
                    .exactOptional(),
                  message: z.string().meta({ description: 'The error message' }).exactOptional(),
                }),
              ),
            },
            'application/json; charset=utf-8': {
              schema: resolver(
                z.object({
                  errorRef: z
                    .string()
                    .meta({ description: '[UUID] An error ref to contact Snyk with' })
                    .exactOptional(),
                  message: z.string().meta({ description: 'The error message' }).exactOptional(),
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
      z
        .object({
          groupId: z
            .string()
            .meta({ description: 'The group ID. The `API_KEY` must have access to this group.' })
            .exactOptional(),
          name: z.string().meta({ description: 'The name of the new organization' }),
          sourceOrgId: z
            .string()
            .meta({
              description:
                'The id of an organization to copy settings from.\n\nIf provided, this organization must be associated with the same group.\n\nThe items that will be copied are: \nSource control integrations (GitHub, GitLab, BitBucket)\n\\+ Container registries integrations (ACR, Docker Hub, ECR, GCR)\n\\+ Container orchestrators integrations (Kubernetes)\n\\+ PaaS and Serverless Integrations (Heroku, AWS Lambda)\n\\+ Notification integrations (Slack, Jira)\n\\+ Policies\n\\+ Ignore settings\n\\+ Language settings\n\\+ Infrastructure as Code settings\n\\+ Snyk Code settings\n\nThe following will not be copied across:\nService accounts\n\\+ Members\n\\+ Projects\n\\+ Notification preferences',
            })
            .exactOptional(),
        })
        .meta({
          examples: [
            {
              groupId: '4a18d42f-0706-4ad0-b127-24078731fbed',
              name: 'new-org',
              sourceOrgId: '6b4a3261-b68f-43a0-9218-1f082e77f879',
            },
          ],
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
    validator('param', z.object({ orgId: z.string() })),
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
    validator('param', z.object({ orgId: z.string() })),
    validator(
      'query',
      z.object({
        from: z.string().exactOptional(),
        to: z.string().exactOptional(),
        page: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.number(),
          )
          .exactOptional(),
        sortOrder: z.string().exactOptional(),
      }),
    ),
    validator(
      'json',
      z
        .object({
          filters: z
            .object({
              email: z
                .string()
                .meta({
                  description:
                    "User email address. Will fetch only audit logs originated from this user's actions. Ignored if the userId filter is set.",
                })
                .exactOptional(),
              event: z
                .enum([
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
                ])
                .meta({
                  description:
                    'Will return only logs for this specific event. Only one of event and excludeEvent may be specified in a request.',
                })
                .exactOptional(),
              excludeEvent: z
                .enum([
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
                ])
                .meta({
                  description:
                    'Will return logs except logs for this event. Only one of event and excludeEvent may be specified in a request.',
                })
                .exactOptional(),
              projectId: z
                .string()
                .meta({ description: 'Will return only logs for this specific project.' })
                .exactOptional(),
              userId: z
                .string()
                .meta({
                  description:
                    "User public ID. Will fetch only audit logs originated from this user's actions.",
                })
                .exactOptional(),
            })
            .exactOptional(),
        })
        .meta({ examples: [{ filters: { event: 'api.access', excludeEvent: 'api.access' } }] }),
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
                z.object({
                  results: z
                    .array(
                      z.object({
                        copyright: z
                          .array(z.any())
                          .meta({ description: 'The copyright notices for the package' })
                          .exactOptional(),
                        dependenciesWithIssues: z
                          .array(z.any())
                          .meta({
                            description:
                              'The identifiers of dependencies with issues that are depended upon as a result of this dependency',
                          })
                          .exactOptional(),
                        deprecatedVersions: z
                          .array(z.any())
                          .meta({
                            description:
                              'The numbers for those versions that are marked as deprecated',
                          })
                          .exactOptional(),
                        firstPublishedDate: z
                          .string()
                          .meta({
                            description:
                              'The timestamp for when the specified package was first published.',
                          })
                          .exactOptional(),
                        id: z.string().meta({ description: 'The identifier of the package' }),
                        isDeprecated: z
                          .boolean()
                          .meta({
                            description:
                              'True if the latest version of the package is marked as deprecated; False otherwise.',
                          })
                          .exactOptional(),
                        issuesCritical: z
                          .number()
                          .meta({
                            description:
                              'The number of critical severity issues in this dependency',
                          })
                          .exactOptional(),
                        issuesHigh: z
                          .number()
                          .meta({
                            description: 'The number of high severity issues in this dependency',
                          })
                          .exactOptional(),
                        issuesLow: z
                          .number()
                          .meta({
                            description: 'The number of low severity issues in this dependency',
                          })
                          .exactOptional(),
                        issuesMedium: z
                          .number()
                          .meta({
                            description: 'The number of medium severity issues in this dependency',
                          })
                          .exactOptional(),
                        latestVersion: z
                          .string()
                          .meta({
                            description: 'The latest version available for the specified package',
                          })
                          .exactOptional(),
                        latestVersionPublishedDate: z
                          .string()
                          .meta({
                            description:
                              'The timestamp for when the latest version of the specified package was published.',
                          })
                          .exactOptional(),
                        licenses: z
                          .array(
                            z.object({
                              id: z.string().meta({ description: 'The identifier of the license' }),
                              license: z.string().meta({ description: 'The type of the license' }),
                              title: z.string().meta({ description: 'The title of the license' }),
                            }),
                          )
                          .meta({ description: 'The licenses of the dependency' }),
                        name: z.string().meta({ description: 'The name of the package' }),
                        projects: z
                          .array(
                            z.object({
                              id: z.string().meta({ description: 'The identifier of the project' }),
                              name: z.string().meta({ description: 'The name of the project' }),
                            }),
                          )
                          .meta({ description: 'The projects which depend on the dependency' }),
                        type: z
                          .string()
                          .meta({ description: 'The package type of the dependency' }),
                        version: z.string().meta({ description: 'The version of the package' }),
                      }),
                    )
                    .meta({ description: 'A list of issues' }),
                  total: z
                    .number()
                    .meta({ description: 'The number of results returned' })
                    .exactOptional(),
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
    validator('param', z.object({ orgId: z.string() })),
    validator(
      'query',
      z.object({
        sortBy: z
          .enum(['projects', 'dependency', 'severity', 'dependenciesWithIssues'])
          .default('dependency')
          .exactOptional(),
        order: z.enum(['asc', 'desc']).default('asc').exactOptional(),
        page: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.number(),
          )
          .default(1)
          .exactOptional(),
        perPage: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.number(),
          )
          .default(20)
          .exactOptional(),
      }),
    ),
    validator(
      'json',
      z
        .object({
          filters: z
            .object({
              depStatus: z
                .string()
                .meta({
                  description:
                    'Status of the dependency. Requires reporting entitlement. Options: `deprecated` - Include only deprecated packages; `notDeprecated` - Include all packages that are not marked as deprecated; `any` - Include all packages (default)',
                })
                .exactOptional(),
              dependencies: z
                .any()
                .meta({
                  description:
                    'The list of dependency IDs to filter the results by (i.e amdefine@1.0.1 or org.javassist:javassist@3.18.1-GA)',
                })
                .exactOptional(),
              languages: z
                .array(z.any())
                .meta({ description: 'The type of languages to filter the results by' })
                .exactOptional(),
              licenses: z
                .any()
                .meta({ description: 'The list of license IDs to filter the results by' })
                .exactOptional(),
              projects: z
                .any()
                .meta({ description: 'The list of project IDs to filter the results by' })
                .exactOptional(),
              severity: z
                .array(z.any())
                .meta({ description: 'The severities to filter the results by' })
                .exactOptional(),
            })
            .exactOptional(),
        })
        .meta({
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
      z.object({
        orgId: z.string(),
        entitlementKey: z.enum(['licenses', 'reports', 'fullVulnDB']),
      }),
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
    validator('param', z.object({ orgId: z.string() })),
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
              schema: resolver(z.object({})),
            },
          },
          description: 'OK',
          headers: {},
        },
      },
      summary: 'List',
      tags: ['Integrations'],
    }),
    validator('param', z.object({ orgId: z.string() })),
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
    validator('param', z.object({ orgId: z.string() })),
    validator(
      'json',
      z.union([
        z
          .object({
            credentials: z
              .xor([
                z.object({
                  AcrCredentials: z
                    .object({
                      password: z.string(),
                      registryBase: z.string().meta({ description: 'e.g.: `name.azurecr.io`' }),
                      username: z.string(),
                    })
                    .exactOptional(),
                }),
                z.object({
                  ArtifactoryCrCredentials: z
                    .object({
                      password: z.string(),
                      registryBase: z.string().meta({ description: 'e.g.: `name.jfrog.io`' }),
                      username: z.string(),
                    })
                    .exactOptional(),
                }),
                z.object({
                  AzureReposCredentials: z
                    .object({ url: z.string(), username: z.string() })
                    .exactOptional(),
                }),
                z.object({
                  BitbucketCloudCredentials: z
                    .object({ password: z.string(), username: z.string() })
                    .exactOptional(),
                }),
                z.object({
                  BitbucketServerCredentials: z
                    .object({ password: z.string(), url: z.string(), username: z.string() })
                    .exactOptional(),
                }),
                z.object({
                  DigitalOceanCrCredentials: z
                    .object({ token: z.string().meta({ description: 'Personal Access Token' }) })
                    .exactOptional(),
                }),
                z.object({
                  DockerHubCredentials: z
                    .object({
                      password: z.string().meta({ description: 'Access Token' }),
                      username: z.string(),
                    })
                    .exactOptional(),
                }),
                z.object({
                  EcrCredentials: z
                    .object({
                      region: z.string().meta({ description: 'e.g.: `eu-west-3`' }),
                      roleArn: z
                        .string()
                        .meta({ description: 'e.g.: `arn:aws:iam::<account-id>:role/<newRole>`' }),
                    })
                    .exactOptional(),
                }),
                z.object({
                  GcrCredentials: z
                    .object({
                      password: z.string().meta({ description: 'JSON key file' }),
                      registryBase: z
                        .string()
                        .meta({
                          description: 'e.g.: `gcr.io`, `us.gcr.io`, `eu.gcr.io`, `asia.gcr.io`',
                        }),
                    })
                    .exactOptional(),
                }),
                z.object({ GitHubCredentials: z.object({ token: z.string() }).exactOptional() }),
                z.object({
                  GitHubCrCredentials: z
                    .object({
                      password: z.string(),
                      registryBase: z.string().meta({ description: 'e.g.: `ghcr.io`' }),
                      username: z.string(),
                    })
                    .exactOptional(),
                }),
                z.object({
                  GitHubEnterpriseCredentials: z
                    .object({ token: z.string(), url: z.string() })
                    .exactOptional(),
                }),
                z.object({
                  GitLabCredentials: z
                    .object({
                      token: z.string(),
                      url: z
                        .string()
                        .meta({ description: 'for self-hosted GitLab only' })
                        .exactOptional(),
                    })
                    .exactOptional(),
                }),
                z.object({
                  GitLabCrCredentials: z
                    .object({
                      password: z.string(),
                      registryBase: z.string().meta({ description: 'e.g.: `your.gitlab.host`' }),
                      username: z.string(),
                    })
                    .exactOptional(),
                }),
                z.object({
                  GoogleArtifactCrCredentials: z
                    .object({
                      password: z.string().meta({ description: 'JSON key file' }),
                      registryBase: z
                        .string()
                        .meta({
                          description:
                            'e.g.: `us-east1-docker.pkg.dev`, `europe-west1-docker.pkg.dev`',
                        }),
                    })
                    .exactOptional(),
                }),
                z.object({
                  HarborCrCredentials: z
                    .object({
                      password: z.string(),
                      registryBase: z.string().meta({ description: 'e.g.: `your.harbor.host`' }),
                      username: z.string(),
                    })
                    .exactOptional(),
                }),
                z.object({
                  NexusCrCredentials: z
                    .object({
                      password: z.string(),
                      registryBase: z.string().meta({ description: 'e.g.: `your.nexus.host`' }),
                      username: z.string(),
                    })
                    .exactOptional(),
                }),
                z.object({
                  QuayCrCredentials: z
                    .object({
                      password: z.string(),
                      registryBase: z
                        .string()
                        .meta({ description: 'e.g.: `quay.io`, `your.quay.host`' }),
                      username: z.string(),
                    })
                    .exactOptional(),
                }),
              ])
              .meta({ description: 'credentials for given integration' }),
            type: z
              .enum([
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
              ])
              .meta({ description: 'integration type' }),
          })
          .meta({ examples: [{ credentials: { token: 'GITHUB_TOKEN' }, type: 'github' }] }),
        z
          .object({
            broker: z
              .object({ enabled: z.boolean().exactOptional() })
              .meta({ description: 'brokered integration settings' }),
            type: z
              .enum([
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
              ])
              .meta({ description: 'integration type' }),
          })
          .meta({ examples: [{ broker: { enabled: true }, type: 'bitbucket-server' }] }),
      ]),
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
    validator('param', z.object({ orgId: z.string(), integrationId: z.string() })),
    validator(
      'json',
      z.union([
        z
          .object({
            broker: z
              .object({ enabled: z.boolean().exactOptional() })
              .meta({ description: 'brokered integration settings' }),
            type: z
              .enum([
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
              ])
              .meta({ description: 'integration type' }),
          })
          .meta({ examples: [{ broker: { enabled: true }, type: 'github' }] }),
        z
          .object({
            credentials: z
              .xor([
                z.object({
                  AcrCredentials: z
                    .object({
                      password: z.string(),
                      registryBase: z.string().meta({ description: 'e.g.: `name.azurecr.io`' }),
                      username: z.string(),
                    })
                    .exactOptional(),
                }),
                z.object({
                  ArtifactoryCrCredentials: z
                    .object({
                      password: z.string(),
                      registryBase: z.string().meta({ description: 'e.g.: `name.jfrog.io`' }),
                      username: z.string(),
                    })
                    .exactOptional(),
                }),
                z.object({
                  AzureReposCredentials: z
                    .object({ url: z.string(), username: z.string() })
                    .exactOptional(),
                }),
                z.object({
                  BitbucketCloudCredentials: z
                    .object({ password: z.string(), username: z.string() })
                    .exactOptional(),
                }),
                z.object({
                  BitbucketServerCredentials: z
                    .object({ password: z.string(), url: z.string(), username: z.string() })
                    .exactOptional(),
                }),
                z.object({
                  DigitalOceanCrCredentials: z
                    .object({ token: z.string().meta({ description: 'Personal Access Token' }) })
                    .exactOptional(),
                }),
                z.object({
                  DockerHubCredentials: z
                    .object({
                      password: z.string().meta({ description: 'Access Token' }),
                      username: z.string(),
                    })
                    .exactOptional(),
                }),
                z.object({
                  EcrCredentials: z
                    .object({
                      region: z.string().meta({ description: 'e.g.: `eu-west-3`' }),
                      roleArn: z
                        .string()
                        .meta({ description: 'e.g.: `arn:aws:iam::<account-id>:role/<newRole>`' }),
                    })
                    .exactOptional(),
                }),
                z.object({
                  GcrCredentials: z
                    .object({
                      password: z.string().meta({ description: 'JSON key file' }),
                      registryBase: z
                        .string()
                        .meta({
                          description: 'e.g.: `gcr.io`, `us.gcr.io`, `eu.gcr.io`, `asia.gcr.io`',
                        }),
                    })
                    .exactOptional(),
                }),
                z.object({ GitHubCredentials: z.object({ token: z.string() }).exactOptional() }),
                z.object({
                  GitHubCrCredentials: z
                    .object({
                      password: z.string(),
                      registryBase: z.string().meta({ description: 'e.g.: `ghcr.io`' }),
                      username: z.string(),
                    })
                    .exactOptional(),
                }),
                z.object({
                  GitHubEnterpriseCredentials: z
                    .object({ token: z.string(), url: z.string() })
                    .exactOptional(),
                }),
                z.object({
                  GitLabCredentials: z
                    .object({
                      token: z.string(),
                      url: z
                        .string()
                        .meta({ description: 'for self-hosted GitLab only' })
                        .exactOptional(),
                    })
                    .exactOptional(),
                }),
                z.object({
                  GitLabCrCredentials: z
                    .object({
                      password: z.string(),
                      registryBase: z.string().meta({ description: 'e.g.: `your.gitlab.host`' }),
                      username: z.string(),
                    })
                    .exactOptional(),
                }),
                z.object({
                  GoogleArtifactCrCredentials: z
                    .object({
                      password: z.string().meta({ description: 'JSON key file' }),
                      registryBase: z
                        .string()
                        .meta({
                          description:
                            'e.g.: `us-east1-docker.pkg.dev`, `europe-west1-docker.pkg.dev`',
                        }),
                    })
                    .exactOptional(),
                }),
                z.object({
                  HarborCrCredentials: z
                    .object({
                      password: z.string(),
                      registryBase: z.string().meta({ description: 'e.g.: `your.harbor.host`' }),
                      username: z.string(),
                    })
                    .exactOptional(),
                }),
                z.object({
                  NexusCrCredentials: z
                    .object({
                      password: z.string(),
                      registryBase: z.string().meta({ description: 'e.g.: `your.nexus.host`' }),
                      username: z.string(),
                    })
                    .exactOptional(),
                }),
                z.object({
                  QuayCrCredentials: z
                    .object({
                      password: z.string(),
                      registryBase: z
                        .string()
                        .meta({ description: 'e.g.: `quay.io`, `your.quay.host`' }),
                      username: z.string(),
                    })
                    .exactOptional(),
                }),
              ])
              .meta({ description: 'credentials for given integration' }),
            type: z
              .enum([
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
              ])
              .meta({ description: 'integration type' }),
          })
          .meta({ examples: [{ credentials: { token: 'GITLAB_TOKEN' }, type: 'gitlab' }] }),
        z
          .object({
            broker: z
              .object({ enabled: z.boolean().exactOptional() })
              .meta({ description: 'brokered integration settings' }),
            credentials: z
              .xor([
                z.object({
                  AcrCredentials: z
                    .object({
                      password: z.string(),
                      registryBase: z.string().meta({ description: 'e.g.: `name.azurecr.io`' }),
                      username: z.string(),
                    })
                    .exactOptional(),
                }),
                z.object({
                  ArtifactoryCrCredentials: z
                    .object({
                      password: z.string(),
                      registryBase: z.string().meta({ description: 'e.g.: `name.jfrog.io`' }),
                      username: z.string(),
                    })
                    .exactOptional(),
                }),
                z.object({
                  AzureReposCredentials: z
                    .object({ url: z.string(), username: z.string() })
                    .exactOptional(),
                }),
                z.object({
                  BitbucketCloudCredentials: z
                    .object({ password: z.string(), username: z.string() })
                    .exactOptional(),
                }),
                z.object({
                  BitbucketServerCredentials: z
                    .object({ password: z.string(), url: z.string(), username: z.string() })
                    .exactOptional(),
                }),
                z.object({
                  DigitalOceanCrCredentials: z
                    .object({ token: z.string().meta({ description: 'Personal Access Token' }) })
                    .exactOptional(),
                }),
                z.object({
                  DockerHubCredentials: z
                    .object({
                      password: z.string().meta({ description: 'Access Token' }),
                      username: z.string(),
                    })
                    .exactOptional(),
                }),
                z.object({
                  EcrCredentials: z
                    .object({
                      region: z.string().meta({ description: 'e.g.: `eu-west-3`' }),
                      roleArn: z
                        .string()
                        .meta({ description: 'e.g.: `arn:aws:iam::<account-id>:role/<newRole>`' }),
                    })
                    .exactOptional(),
                }),
                z.object({
                  GcrCredentials: z
                    .object({
                      password: z.string().meta({ description: 'JSON key file' }),
                      registryBase: z
                        .string()
                        .meta({
                          description: 'e.g.: `gcr.io`, `us.gcr.io`, `eu.gcr.io`, `asia.gcr.io`',
                        }),
                    })
                    .exactOptional(),
                }),
                z.object({ GitHubCredentials: z.object({ token: z.string() }).exactOptional() }),
                z.object({
                  GitHubCrCredentials: z
                    .object({
                      password: z.string(),
                      registryBase: z.string().meta({ description: 'e.g.: `ghcr.io`' }),
                      username: z.string(),
                    })
                    .exactOptional(),
                }),
                z.object({
                  GitHubEnterpriseCredentials: z
                    .object({ token: z.string(), url: z.string() })
                    .exactOptional(),
                }),
                z.object({
                  GitLabCredentials: z
                    .object({
                      token: z.string(),
                      url: z
                        .string()
                        .meta({ description: 'for self-hosted GitLab only' })
                        .exactOptional(),
                    })
                    .exactOptional(),
                }),
                z.object({
                  GitLabCrCredentials: z
                    .object({
                      password: z.string(),
                      registryBase: z.string().meta({ description: 'e.g.: `your.gitlab.host`' }),
                      username: z.string(),
                    })
                    .exactOptional(),
                }),
                z.object({
                  GoogleArtifactCrCredentials: z
                    .object({
                      password: z.string().meta({ description: 'JSON key file' }),
                      registryBase: z
                        .string()
                        .meta({
                          description:
                            'e.g.: `us-east1-docker.pkg.dev`, `europe-west1-docker.pkg.dev`',
                        }),
                    })
                    .exactOptional(),
                }),
                z.object({
                  HarborCrCredentials: z
                    .object({
                      password: z.string(),
                      registryBase: z.string().meta({ description: 'e.g.: `your.harbor.host`' }),
                      username: z.string(),
                    })
                    .exactOptional(),
                }),
                z.object({
                  NexusCrCredentials: z
                    .object({
                      password: z.string(),
                      registryBase: z.string().meta({ description: 'e.g.: `your.nexus.host`' }),
                      username: z.string(),
                    })
                    .exactOptional(),
                }),
                z.object({
                  QuayCrCredentials: z
                    .object({
                      password: z.string(),
                      registryBase: z
                        .string()
                        .meta({ description: 'e.g.: `quay.io`, `your.quay.host`' }),
                      username: z.string(),
                    })
                    .exactOptional(),
                }),
              ])
              .meta({ description: 'credentials for given integration' }),
            type: z
              .enum([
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
              ])
              .meta({ description: 'integration type' }),
          })
          .meta({
            examples: [
              {
                broker: { enabled: false },
                credentials: { token: 'GITHUB_TOKEN' },
                type: 'github',
              },
            ],
          }),
      ]),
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
    validator('param', z.object({ orgId: z.string(), integrationId: z.string() })),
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
    validator('param', z.object({ orgId: z.string(), integrationId: z.string() })),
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
    validator('param', z.object({ orgId: z.string(), integrationId: z.string() })),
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
    validator('param', z.object({ orgId: z.string(), integrationId: z.string() })),
    validator(
      'json',
      z
        .object({
          destinationOrgPublicId: z
            .string()
            .meta({
              description:
                'The organization public ID. The `API_KEY` must have access to this organization.',
            }),
        })
        .meta({ examples: [{ destinationOrgPublicId: '9a3e5d90-b782-468a-a042-9a2073736f0b1' }] }),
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
    validator('param', z.object({ orgId: z.string(), integrationId: z.string() })),
    validator(
      'json',
      z.union([
        z
          .object({
            exclusionGlobs: z
              .string()
              .meta({
                description:
                  'a comma-separated list of up to 10 folder names to exclude from scanning (each folder name must not exceed 100 characters). If not specified, it will default to "fixtures, tests, \\_\\_tests\\_\\_, node_modules". If an empty string is provided - no folders will be excluded. This attribute is only respected with Open Source and Container scan targets.',
              })
              .exactOptional(),
            files: z
              .array(z.any())
              .meta({ description: 'an array of file objects' })
              .exactOptional(),
            target: z
              .object({
                branch: z
                  .string()
                  .meta({
                    description:
                      'default branch of the repo (Please contact support if you want to import a non default repo branch)',
                  }),
                name: z.string().meta({ description: 'name of the repo' }),
                owner: z
                  .string()
                  .meta({
                    description:
                      'for Github: account owner of the repository; for Azure Repos, this is `Project ID`; for Bitbucket Cloud, this is the `Workspace ID`',
                  }),
              })
              .exactOptional(),
          })
          .meta({
            examples: [
              {
                files: [{ path: 'example/package.json' }],
                target: { branch: 'main', name: 'goof', owner: 'org-security' },
              },
            ],
          }),
        z
          .object({
            exclusionGlobs: z
              .string()
              .meta({
                description:
                  'a comma-separated list of up to 10 folder names to exclude from scanning. If not specified, it will default to "fixtures, tests, \\_\\_tests\\_\\_, node_modules". If an empty string is provided - no folders will be excluded. This attribute is only respected with Open Source and Container scan targets.',
              })
              .exactOptional(),
            files: z
              .array(z.any())
              .meta({ description: 'an array of file objects' })
              .exactOptional(),
            target: z
              .object({
                branch: z.string().meta({ description: 'repo branch' }),
                id: z.number().meta({ description: 'id of the repo' }),
              })
              .exactOptional(),
          })
          .meta({
            examples: [
              { files: [{ path: 'example/package.json' }], target: { branch: 'develop', id: 11 } },
            ],
          }),
        z
          .object({
            exclusionGlobs: z
              .string()
              .meta({
                description:
                  'a comma-separated list of up to 10 folder names to exclude from scanning. If not specified, it will default to "fixtures, tests, \\_\\_tests\\_\\_, node_modules". If an empty string is provided - no folders will be excluded. This attribute is only respected with Open Source and Container scan targets.',
              })
              .exactOptional(),
            files: z
              .array(z.any())
              .meta({ description: 'an array of file objects' })
              .exactOptional(),
            target: z
              .object({
                branch: z.string().meta({ description: 'target branch name' }).exactOptional(),
                name: z
                  .string()
                  .meta({ description: 'custom name for the project' })
                  .exactOptional(),
                projectKey: z.string().meta({ description: 'project key' }),
                repoSlug: z.string().meta({ description: 'slug of the repo' }),
              })
              .exactOptional(),
          })
          .meta({
            examples: [
              {
                files: [{ path: 'example/package.json' }],
                target: { projectKey: 'SNYK_REPOS', repoSlug: 'test' },
              },
            ],
          }),
        z
          .object({
            files: z
              .array(z.any())
              .meta({ description: 'an array of file objects' })
              .exactOptional(),
            target: z
              .object({
                appId: z.string().meta({ description: 'ID of the app' }),
                slugId: z.string().meta({ description: 'ID of the slug' }),
              })
              .exactOptional(),
          })
          .meta({ examples: [{ files: [{ path: '' }], target: { appId: '', slugId: '' } }] }),
        z
          .object({
            files: z
              .array(z.any())
              .meta({ description: 'an array of file objects' })
              .exactOptional(),
            target: z
              .object({ functionId: z.string().meta({ description: 'ID of the app' }) })
              .exactOptional(),
          })
          .meta({ examples: [{ files: [{ path: '' }], target: { functionId: '' } }] }),
        z
          .object({
            files: z
              .array(z.any())
              .meta({ description: 'an array of file objects' })
              .exactOptional(),
            target: z
              .object({ appId: z.string().meta({ description: 'ID of the app' }) })
              .exactOptional(),
          })
          .meta({ examples: [{ files: [{ path: '' }], target: { appId: '' } }] }),
        z
          .object({
            target: z
              .object({
                name: z
                  .string()
                  .meta({ description: 'image name including tag prefixed by organization name' }),
              })
              .exactOptional(),
          })
          .meta({ examples: [{ target: { name: 'organization/repository:tag' } }] }),
        z
          .object({
            target: z
              .object({ name: z.string().meta({ description: 'image name including tag' }) })
              .exactOptional(),
          })
          .meta({ examples: [{ target: { name: 'repository:tag' } }] }),
        z
          .object({
            target: z
              .object({
                name: z
                  .string()
                  .meta({
                    description: 'image name including tag prefixed by project id or project name',
                  }),
              })
              .exactOptional(),
          })
          .meta({ examples: [{ target: { name: 'project/repository:tag' } }] }),
      ]),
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
                z.object({
                  created: z
                    .string()
                    .meta({
                      description:
                        'the time when an import job was created represented as a [UTC (ISO-8601)](https://tools.ietf.org/html/rfc3339) string',
                    })
                    .exactOptional(),
                  id: z
                    .string()
                    .meta({ description: "A uuid representing the job's id" })
                    .exactOptional(),
                  logs: z
                    .array(z.any())
                    .meta({ description: 'all organizations imported by the job' })
                    .exactOptional(),
                  status: z
                    .string()
                    .meta({
                      description:
                        'a string representing the status of a job.\n\nOne of: pending, failed, aborted or complete.',
                    })
                    .exactOptional(),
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
    validator(
      'param',
      z.object({ orgId: z.string(), integrationId: z.string(), jobId: z.string() }),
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
                z.object({
                  autoDepUpgradeEnabled: z
                    .boolean()
                    .meta({ description: 'Defines if the functionality is enabled' })
                    .exactOptional(),
                  autoDepUpgradeIgnoredDependencies: z
                    .array(z.any())
                    .meta({
                      description: 'A list of strings defining what dependencies should be ignored',
                    })
                    .exactOptional(),
                  autoDepUpgradeLimit: z
                    .number()
                    .meta({
                      description:
                        'A limit on how many automatic dependency upgrade PRs can be opened simultaneously',
                    })
                    .exactOptional(),
                  autoDepUpgradeMinAge: z
                    .number()
                    .meta({
                      description:
                        'The age (in days) that an automatic dependency check is valid for',
                    })
                    .exactOptional(),
                  autoRemediationPrs: z
                    .object({
                      backlogPrsEnabled: z
                        .boolean()
                        .meta({
                          description:
                            'If true, allows automatic remediation of prioritized backlog issues',
                        })
                        .exactOptional(),
                      freshPrsEnabled: z
                        .boolean()
                        .meta({
                          description:
                            'If true, allows automatic remediation of newly identified issues, or older issues where a fix has been identified',
                        })
                        .exactOptional(),
                      usePatchRemediation: z
                        .boolean()
                        .meta({ description: 'If true, allows using patched remediation' })
                        .exactOptional(),
                    })
                    .meta({ description: 'Defines automatic remediation policies' })
                    .exactOptional(),
                  dockerfileSCMEnabled: z
                    .boolean()
                    .meta({
                      description:
                        'If true, will automatically detect and scan Dockerfiles in your Git repositories, surface base image vulnerabilities and recommend possible fixes',
                    })
                    .exactOptional(),
                  manualRemediationPrs: z
                    .object({
                      usePatchRemediation: z
                        .boolean()
                        .meta({ description: 'If true, allows using patched remediation' })
                        .exactOptional(),
                    })
                    .meta({ description: 'Defines manual remediation policies' })
                    .exactOptional(),
                  pullRequestAssignment: z
                    .object({
                      assignees: z
                        .array(z.any())
                        .meta({
                          description:
                            "an array of usernames that have contributed to the organization's project(s).",
                        })
                        .exactOptional(),
                      enabled: z
                        .boolean()
                        .meta({
                          description:
                            "if the organization's project(s) will assign Snyk pull requests.",
                        })
                        .exactOptional(),
                      type: z
                        .enum(['auto', 'manual'])
                        .meta({
                          description:
                            'a string representing the type of assignment your projects require.',
                        })
                        .exactOptional(),
                    })
                    .meta({ description: 'assign Snyk pull requests' })
                    .exactOptional(),
                  pullRequestFailOnAnyVulns: z
                    .boolean()
                    .meta({
                      description:
                        'If an opened PR should fail to be validated if any vulnerable dependencies have been detected',
                    })
                    .exactOptional(),
                  pullRequestFailOnlyForHighSeverity: z
                    .boolean()
                    .meta({
                      description:
                        'If an opened PR only should fail its validation if any dependencies are marked as being of high severity',
                    })
                    .exactOptional(),
                  pullRequestTestEnabled: z
                    .boolean()
                    .meta({ description: 'If opened PRs should be tested' })
                    .exactOptional(),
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
    validator('param', z.object({ orgId: z.string(), integrationId: z.string() })),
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
                z.object({
                  autoDepUpgradeEnabled: z
                    .boolean()
                    .meta({ description: 'Defines if the functionality is enabled' })
                    .exactOptional(),
                  autoDepUpgradeIgnoredDependencies: z
                    .array(z.any())
                    .meta({
                      description: 'A list of strings defining what dependencies should be ignored',
                    })
                    .exactOptional(),
                  autoDepUpgradeLimit: z
                    .number()
                    .meta({
                      description:
                        'A limit on how many automatic dependency upgrade PRs can be opened simultaneously',
                    })
                    .exactOptional(),
                  autoDepUpgradeMinAge: z
                    .number()
                    .meta({
                      description:
                        'The age (in days) that an automatic dependency check is valid for',
                    })
                    .exactOptional(),
                  autoRemediationPrs: z
                    .object({
                      backlogPrsEnabled: z
                        .boolean()
                        .meta({
                          description:
                            'If true, allows automatic remediation of prioritized backlog issues',
                        })
                        .exactOptional(),
                      freshPrsEnabled: z
                        .boolean()
                        .meta({
                          description:
                            'If true, allows automatic remediation of newly identified issues, or older issues where a fix has been identified',
                        })
                        .exactOptional(),
                      usePatchRemediation: z
                        .boolean()
                        .meta({ description: 'If true, allows using patched remediation' })
                        .exactOptional(),
                    })
                    .meta({ description: 'Defines automatic remediation policies' })
                    .exactOptional(),
                  dockerfileSCMEnabled: z
                    .boolean()
                    .meta({
                      description:
                        'If true, will automatically detect and scan Dockerfiles in your Git repositories, surface base image vulnerabilities and recommend possible fixes',
                    })
                    .exactOptional(),
                  manualRemediationPrs: z
                    .object({
                      usePatchRemediation: z
                        .boolean()
                        .meta({ description: 'If true, allows using patched remediation' })
                        .exactOptional(),
                    })
                    .meta({ description: 'Defines manual remediation policies' })
                    .exactOptional(),
                  pullRequestAssignment: z
                    .object({
                      assignees: z
                        .array(z.any())
                        .meta({
                          description:
                            "an array of usernames that have contributed to the organization's project(s).",
                        })
                        .exactOptional(),
                      enabled: z
                        .boolean()
                        .meta({
                          description:
                            "if the organization's project(s) will assign Snyk pull requests.",
                        })
                        .exactOptional(),
                      type: z
                        .enum(['auto', 'manual'])
                        .meta({
                          description:
                            'a string representing the type of assignment your projects require.',
                        })
                        .exactOptional(),
                    })
                    .meta({ description: 'assign Snyk pull requests' })
                    .exactOptional(),
                  pullRequestFailOnAnyVulns: z
                    .boolean()
                    .meta({
                      description:
                        'If an opened PR should fail to be validated if any vulnerable dependencies have been detected',
                    })
                    .exactOptional(),
                  pullRequestFailOnlyForHighSeverity: z
                    .boolean()
                    .meta({
                      description:
                        'If an opened PR only should fail its validation if any dependencies are marked as being of high severity',
                    })
                    .exactOptional(),
                  pullRequestTestEnabled: z
                    .boolean()
                    .meta({ description: 'If opened PRs should be tested' })
                    .exactOptional(),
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
    validator('param', z.object({ orgId: z.string(), integrationId: z.string() })),
    validator(
      'json',
      z
        .object({
          autoDepUpgradeEnabled: z
            .boolean()
            .meta({ description: 'Defines if the functionality is enabled' })
            .exactOptional(),
          autoDepUpgradeIgnoredDependencies: z
            .array(z.any())
            .meta({ description: 'A list of strings defining what dependencies should be ignored' })
            .exactOptional(),
          autoDepUpgradeLimit: z
            .number()
            .meta({
              description:
                'A limit on how many automatic dependency upgrade PRs can be opened simultaneously',
            })
            .exactOptional(),
          autoDepUpgradeMinAge: z
            .number()
            .meta({
              description: 'The age (in days) that an automatic dependency check is valid for',
            })
            .exactOptional(),
          autoRemediationPrs: z
            .object({
              backlogPrsEnabled: z
                .boolean()
                .meta({
                  description:
                    'If true, allows automatic remediation of prioritized backlog issues',
                })
                .exactOptional(),
              freshPrsEnabled: z
                .boolean()
                .meta({
                  description:
                    'If true, allows automatic remediation of newly identified issues, or older issues where a fix has been identified',
                })
                .exactOptional(),
              usePatchRemediation: z
                .boolean()
                .meta({ description: 'If true, allows using patched remediation' })
                .exactOptional(),
            })
            .meta({ description: 'Defines automatic remediation policies' })
            .exactOptional(),
          dockerfileSCMEnabled: z
            .boolean()
            .meta({
              description:
                'If true, will automatically detect and scan Dockerfiles in your Git repositories, surface base image vulnerabilities and recommend possible fixes',
            })
            .exactOptional(),
          manualRemediationPrs: z
            .object({
              usePatchRemediation: z
                .boolean()
                .meta({ description: 'If true, allows using patched remediation' })
                .exactOptional(),
            })
            .meta({ description: 'Defines manual remediation policies' })
            .exactOptional(),
          pullRequestAssignment: z
            .object({
              assignees: z
                .array(z.any())
                .meta({
                  description:
                    "an array of usernames that have contributed to the organization's project(s).",
                })
                .exactOptional(),
              enabled: z
                .boolean()
                .meta({
                  description: "if the organization's project(s) will assign Snyk pull requests.",
                })
                .exactOptional(),
              type: z
                .enum(['auto', 'manual'])
                .meta({
                  description:
                    'a string representing the type of assignment your projects require.',
                })
                .exactOptional(),
            })
            .meta({ description: 'assign Snyk pull requests' })
            .exactOptional(),
          pullRequestFailOnAnyVulns: z
            .boolean()
            .meta({
              description:
                'If an opened PR should fail to be validated if any vulnerable dependencies have been detected',
            })
            .exactOptional(),
          pullRequestFailOnlyForHighSeverity: z
            .boolean()
            .meta({
              description:
                'If an opened PR only should fail its validation if any dependencies are marked as being of high severity',
            })
            .exactOptional(),
          pullRequestTestEnabled: z
            .boolean()
            .meta({ description: 'If opened PRs should be tested' })
            .exactOptional(),
        })
        .meta({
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
                z.object({
                  id: z
                    .string()
                    .meta({
                      description: 'Alphanumeric UUID including - with a limit of 36 characters',
                    })
                    .exactOptional(),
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
    validator('param', z.object({ orgId: z.string(), type: z.string() })),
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
    validator('param', z.object({ orgId: z.string() })),
    validator(
      'json',
      z
        .object({
          email: z.string().meta({ description: 'The email of the user.' }).exactOptional(),
          isAdmin: z
            .boolean()
            .meta({ description: '(optional) Set the role as admin.' })
            .exactOptional(),
        })
        .meta({ examples: [{ email: '' }] }),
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
                z.object({
                  results: z
                    .array(
                      z.object({
                        dependencies: z
                          .array(
                            z.object({
                              id: z.string().meta({ description: 'The identifier of the package' }),
                              name: z.string().meta({ description: 'The name of the package' }),
                              packageManager: z
                                .string()
                                .meta({ description: 'The package manager of the dependency' }),
                              version: z
                                .string()
                                .meta({ description: 'The version of the package' }),
                            }),
                          )
                          .meta({
                            description:
                              'The dependencies of projects in the organization which have the license',
                          }),
                        id: z.string().meta({ description: 'The identifier of the license' }),
                        instructions: z
                          .string()
                          .meta({ description: 'Custom instructions assigned to this license' })
                          .exactOptional(),
                        projects: z
                          .array(
                            z.object({
                              id: z.string().meta({ description: 'The identifier of the project' }),
                              name: z.string().meta({ description: 'The name of the project' }),
                            }),
                          )
                          .meta({ description: 'The projects which contain the license' }),
                        severity: z
                          .enum(['none', 'high', 'medium', 'low'])
                          .meta({ description: 'The severity assigned to this license' })
                          .exactOptional(),
                      }),
                    )
                    .meta({ description: 'A list of licenses' }),
                  total: z
                    .number()
                    .meta({ description: 'The number of results returned' })
                    .exactOptional(),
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
    validator('param', z.object({ orgId: z.string() })),
    validator(
      'query',
      z.object({
        sortBy: z
          .enum(['license', 'dependencies', 'projects', 'severity'])
          .default('license')
          .exactOptional(),
        order: z.enum(['asc', 'desc']).default('asc').exactOptional(),
      }),
    ),
    validator(
      'json',
      z
        .object({
          filters: z
            .object({
              dependencies: z
                .any()
                .meta({ description: 'The list of dependency IDs to filter the results by' })
                .exactOptional(),
              languages: z
                .array(z.any())
                .meta({ description: 'The type of languages to filter the results by' })
                .exactOptional(),
              licenses: z
                .any()
                .meta({ description: 'The list of license IDs to filter the results by' })
                .exactOptional(),
              projects: z
                .any()
                .meta({ description: 'The list of project IDs to filter the results by' })
                .exactOptional(),
              severity: z
                .array(z.any())
                .meta({ description: 'The severities to filter the results by' })
                .exactOptional(),
            })
            .exactOptional(),
        })
        .meta({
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
              schema: resolver(z.array(z.any())),
            },
          },
          description: 'OK',
          headers: {},
        },
      },
      summary: 'List Members',
      tags: ['Organizations'],
    }),
    validator('param', z.object({ orgId: z.string() })),
    validator(
      'query',
      z.object({ includeGroupAdmins: z.stringbool().default(false).exactOptional() }),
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
    validator('param', z.object({ orgId: z.string(), userId: z.string() })),
    validator(
      'json',
      z
        .object({
          rolePublicId: z
            .string()
            .meta({ description: 'The new role public ID to update the user to.' })
            .exactOptional(),
        })
        .meta({ examples: [{ rolePublicId: '' }] }),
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
    validator('param', z.object({ orgId: z.string(), userId: z.string() })),
    validator(
      'json',
      z
        .object({
          role: z
            .string()
            .meta({ description: 'The new role of the user, "admin" or "collaborator".' })
            .exactOptional(),
        })
        .meta({ examples: [{ role: '' }] }),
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
    validator('param', z.object({ orgId: z.string(), userId: z.string() })),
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
                z.object({
                  'new-issues-remediations': z
                    .object({
                      enabled: z
                        .boolean()
                        .meta({ description: 'Whether notifications should be sent' }),
                      inherited: z
                        .boolean()
                        .meta({
                          description:
                            'Whether the setting was found on the requested context directly or inherited from a parent',
                        })
                        .exactOptional(),
                      issueSeverity: z
                        .enum(['all', 'high'])
                        .meta({
                          description:
                            'The severity levels of issues to send notifications for (only applicable for `new-remediations-vulnerabilities` notificationType)',
                        }),
                      issueType: z
                        .enum(['all', 'vuln', 'license', 'none'])
                        .meta({
                          description:
                            'Filter the types of issue to include in notifications (only applicable for `new-remediations-vulnerabilities` notificationType)',
                        }),
                    })
                    .exactOptional(),
                  'project-imported': z
                    .object({
                      enabled: z
                        .boolean()
                        .meta({ description: 'Whether notifications should be sent' }),
                      inherited: z
                        .boolean()
                        .meta({
                          description:
                            'Whether the setting was found on the requested context directly or inherited from a parent',
                        })
                        .exactOptional(),
                    })
                    .exactOptional(),
                  'test-limit': z
                    .object({
                      enabled: z
                        .boolean()
                        .meta({ description: 'Whether notifications should be sent' }),
                      inherited: z
                        .boolean()
                        .meta({
                          description:
                            'Whether the setting was found on the requested context directly or inherited from a parent',
                        })
                        .exactOptional(),
                    })
                    .exactOptional(),
                  'weekly-report': z
                    .object({
                      enabled: z
                        .boolean()
                        .meta({ description: 'Whether notifications should be sent' }),
                      inherited: z
                        .boolean()
                        .meta({
                          description:
                            'Whether the setting was found on the requested context directly or inherited from a parent',
                        })
                        .exactOptional(),
                    })
                    .exactOptional(),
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
    validator('param', z.object({ orgId: z.string() })),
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
                z.object({
                  'new-issues-remediations': z
                    .object({
                      enabled: z
                        .boolean()
                        .meta({ description: 'Whether notifications should be sent' }),
                      inherited: z
                        .boolean()
                        .meta({
                          description:
                            'Whether the setting was found on the requested context directly or inherited from a parent',
                        })
                        .exactOptional(),
                      issueSeverity: z
                        .enum(['all', 'high'])
                        .meta({
                          description:
                            'The severity levels of issues to send notifications for (only applicable for `new-remediations-vulnerabilities` notificationType)',
                        }),
                      issueType: z
                        .enum(['all', 'vuln', 'license', 'none'])
                        .meta({
                          description:
                            'Filter the types of issue to include in notifications (only applicable for `new-remediations-vulnerabilities` notificationType)',
                        }),
                    })
                    .exactOptional(),
                  'project-imported': z
                    .object({
                      enabled: z
                        .boolean()
                        .meta({ description: 'Whether notifications should be sent' }),
                      inherited: z
                        .boolean()
                        .meta({
                          description:
                            'Whether the setting was found on the requested context directly or inherited from a parent',
                        })
                        .exactOptional(),
                    })
                    .exactOptional(),
                  'test-limit': z
                    .object({
                      enabled: z
                        .boolean()
                        .meta({ description: 'Whether notifications should be sent' }),
                      inherited: z
                        .boolean()
                        .meta({
                          description:
                            'Whether the setting was found on the requested context directly or inherited from a parent',
                        })
                        .exactOptional(),
                    })
                    .exactOptional(),
                  'weekly-report': z
                    .object({
                      enabled: z
                        .boolean()
                        .meta({ description: 'Whether notifications should be sent' }),
                      inherited: z
                        .boolean()
                        .meta({
                          description:
                            'Whether the setting was found on the requested context directly or inherited from a parent',
                        })
                        .exactOptional(),
                    })
                    .exactOptional(),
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
    validator('param', z.object({ orgId: z.string() })),
    validator(
      'json',
      z
        .object({
          'new-issues-remediations': z
            .object({
              enabled: z.boolean().meta({ description: 'Whether notifications should be sent' }),
              issueSeverity: z
                .enum(['all', 'high'])
                .meta({
                  description:
                    'The severity levels of issues to send notifications for (only applicable for `new-remediations-vulnerabilities` notificationType)',
                }),
              issueType: z
                .enum(['all', 'vuln', 'license', 'none'])
                .meta({
                  description:
                    'Filter the types of issue to include in notifications (only applicable for `new-remediations-vulnerabilities` notificationType)',
                }),
            })
            .exactOptional(),
          'project-imported': z
            .object({
              enabled: z.boolean().meta({ description: 'Whether notifications should be sent' }),
            })
            .exactOptional(),
          'test-limit': z
            .object({
              enabled: z.boolean().meta({ description: 'Whether notifications should be sent' }),
            })
            .exactOptional(),
          'weekly-report': z
            .object({
              enabled: z.boolean().meta({ description: 'Whether notifications should be sent' }),
            })
            .exactOptional(),
        })
        .meta({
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
                z.object({
                  attributes: z
                    .object({
                      criticality: z.array(z.any()).exactOptional(),
                      environment: z.array(z.any()).exactOptional(),
                      lifecycle: z.array(z.any()).exactOptional(),
                    })
                    .meta({ description: 'Applied project attributes' })
                    .exactOptional(),
                  branch: z
                    .string()
                    .nullable()
                    .meta({ description: 'The monitored branch (if available)' })
                    .exactOptional(),
                  browseUrl: z
                    .string()
                    .meta({ description: 'URL with project overview' })
                    .exactOptional(),
                  created: z
                    .string()
                    .meta({ description: 'The date that the project was created on' })
                    .exactOptional(),
                  hostname: z
                    .string()
                    .nullable()
                    .meta({ description: 'The hostname for a CLI project, null if not set' })
                    .exactOptional(),
                  id: z.string().meta({ description: 'The project identifier' }).exactOptional(),
                  imageBaseImage: z
                    .string()
                    .meta({ description: 'For docker projects shows the base image' })
                    .exactOptional(),
                  imageCluster: z
                    .string()
                    .meta({ description: 'For Kubernetes projects shows the origin cluster name' })
                    .exactOptional(),
                  imageId: z
                    .string()
                    .meta({ description: 'For docker projects shows the ID of the image' })
                    .exactOptional(),
                  imagePlatform: z
                    .string()
                    .meta({ description: 'For docker projects shows the platform of the image' })
                    .exactOptional(),
                  imageTag: z
                    .string()
                    .meta({ description: 'For docker projects shows the tag of the image' })
                    .exactOptional(),
                  importingUser: z
                    .object({
                      email: z
                        .string()
                        .meta({ description: 'The email of the user.' })
                        .exactOptional(),
                      id: z.string().meta({ description: 'The ID of the user.' }).exactOptional(),
                      name: z
                        .string()
                        .meta({ description: 'The name of the user.' })
                        .exactOptional(),
                      username: z
                        .string()
                        .meta({ description: 'The username of the user.' })
                        .exactOptional(),
                    })
                    .meta({ description: 'The user who imported the project' })
                    .exactOptional(),
                  isMonitored: z
                    .boolean()
                    .meta({
                      description:
                        'Describes if a project is currently monitored or it is de-activated',
                    })
                    .exactOptional(),
                  issueCountsBySeverity: z
                    .object({
                      critical: z
                        .number()
                        .meta({ description: 'Number of critical severity vulnerabilities' })
                        .exactOptional(),
                      high: z
                        .number()
                        .meta({ description: 'Number of high severity vulnerabilities' })
                        .exactOptional(),
                      low: z
                        .number()
                        .meta({ description: 'Number of low severity vulnerabilities' })
                        .exactOptional(),
                      medium: z
                        .number()
                        .meta({ description: 'Number of medium severity vulnerabilities' })
                        .exactOptional(),
                    })
                    .meta({
                      description:
                        'Number of known vulnerabilities in the project, not including ignored issues',
                    })
                    .exactOptional(),
                  lastTestedDate: z
                    .string()
                    .meta({
                      description:
                        'The date on which the most recent test was conducted for this project',
                    })
                    .exactOptional(),
                  name: z.string().exactOptional(),
                  origin: z
                    .string()
                    .meta({ description: 'The origin the project was added from' })
                    .exactOptional(),
                  owner: z
                    .object({})
                    .nullable()
                    .meta({
                      description:
                        'The user who owns the project, null if not set\n\n{\n    "id": "e713cf94-bb02-4ea0-89d9-613cce0caed2",\n    "name": "example-user@snyk.io",\n    "username": "exampleUser",\n    "email": "example-user@snyk.io"\n}',
                    })
                    .exactOptional(),
                  readOnly: z
                    .boolean()
                    .meta({ description: 'Whether the project is read-only' })
                    .exactOptional(),
                  remediation: z
                    .object({
                      patch: z
                        .object({})
                        .meta({
                          description:
                            'Recommended patches to apply to the project\n\n(object)\n   paths (array) - List of paths to the vulnerable dependency that can be patched',
                        })
                        .exactOptional(),
                      pin: z
                        .object({})
                        .meta({
                          description:
                            'Recommended pins to apply to the project (Python only)\n\n(object)\n    + upgradeTo (string, required) - `package@version` to upgrade to\n    + vulns (array[string], required) - List of vulnerability ids that will be fixed as part of this upgrade\n    + isTransitive (boolean) - Describes if the dependency to be pinned is a transitive dependency',
                        })
                        .exactOptional(),
                      upgrade: z
                        .object({})
                        .meta({
                          description:
                            'Recommended upgrades to apply to the project\n\n(object)\n    + upgradeTo (string, required) - `package@version` to upgrade to\n    + upgrades (array[string], required) -  List of `package@version` that will be upgraded as part of this upgrade\n    + vulns (array[string], required) - List of vulnerability ids that will be fixed as part of this upgrade',
                        })
                        .exactOptional(),
                    })
                    .meta({ description: 'Remediation data (if available)' })
                    .exactOptional(),
                  remoteRepoUrl: z
                    .string()
                    .meta({
                      description:
                        'The project remote repository url. Only set for projects imported via the Snyk CLI tool.',
                    })
                    .exactOptional(),
                  tags: z
                    .array(z.any())
                    .meta({ description: 'List of applied tags' })
                    .exactOptional(),
                  targetReference: z
                    .string()
                    .nullable()
                    .meta({
                      description:
                        'The identifier for which revision of the resource is scanned by Snyk. For example this may be a branch for SCM project, or a tag for a container image',
                    })
                    .exactOptional(),
                  testFrequency: z
                    .string()
                    .meta({
                      description:
                        "The frequency of automated Snyk re-test. Can be 'daily', 'weekly or 'never'",
                    })
                    .exactOptional(),
                  totalDependencies: z
                    .number()
                    .meta({ description: 'Number of dependencies of the project' })
                    .exactOptional(),
                  type: z
                    .string()
                    .meta({ description: 'The package manager of the project' })
                    .exactOptional(),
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
    validator('param', z.object({ orgId: z.string(), projectId: z.string() })),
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
                z.object({
                  attributes: z
                    .object({
                      criticality: z.array(z.any()).exactOptional(),
                      environment: z.array(z.any()).exactOptional(),
                      lifecycle: z.array(z.any()).exactOptional(),
                    })
                    .meta({ description: 'Applied project attributes' })
                    .exactOptional(),
                  branch: z
                    .string()
                    .nullable()
                    .meta({ description: 'The monitored branch (if available)' })
                    .exactOptional(),
                  browseUrl: z
                    .string()
                    .meta({ description: 'URL with project overview' })
                    .exactOptional(),
                  created: z
                    .string()
                    .meta({ description: 'The date that the project was created on' })
                    .exactOptional(),
                  hostname: z
                    .string()
                    .nullable()
                    .meta({ description: 'The hostname for a CLI project, null if not set' })
                    .exactOptional(),
                  id: z.string().meta({ description: 'The project identifier' }).exactOptional(),
                  imageBaseImage: z
                    .string()
                    .meta({ description: 'For docker projects shows the base image' })
                    .exactOptional(),
                  imageCluster: z
                    .string()
                    .meta({ description: 'For Kubernetes projects shows the origin cluster name' })
                    .exactOptional(),
                  imageId: z
                    .string()
                    .meta({ description: 'For docker projects shows the ID of the image' })
                    .exactOptional(),
                  imagePlatform: z
                    .string()
                    .meta({ description: 'For docker projects shows the platform of the image' })
                    .exactOptional(),
                  imageTag: z
                    .string()
                    .meta({ description: 'For docker projects shows the tag of the image' })
                    .exactOptional(),
                  importingUser: z
                    .object({
                      email: z
                        .string()
                        .meta({ description: 'The email of the user.' })
                        .exactOptional(),
                      id: z.string().meta({ description: 'The ID of the user.' }).exactOptional(),
                      name: z
                        .string()
                        .meta({ description: 'The name of the user.' })
                        .exactOptional(),
                      username: z
                        .string()
                        .meta({ description: 'The username of the user.' })
                        .exactOptional(),
                    })
                    .meta({ description: 'The user who imported the project' })
                    .exactOptional(),
                  isMonitored: z
                    .boolean()
                    .meta({
                      description:
                        'Describes if a project is currently monitored or it is de-activated',
                    })
                    .exactOptional(),
                  issueCountsBySeverity: z
                    .object({
                      critical: z
                        .number()
                        .meta({ description: 'Number of critical severity vulnerabilities' })
                        .exactOptional(),
                      high: z
                        .number()
                        .meta({ description: 'Number of high severity vulnerabilities' })
                        .exactOptional(),
                      low: z
                        .number()
                        .meta({ description: 'Number of low severity vulnerabilities' })
                        .exactOptional(),
                      medium: z
                        .number()
                        .meta({ description: 'Number of medium severity vulnerabilities' })
                        .exactOptional(),
                    })
                    .meta({
                      description:
                        'Number of known vulnerabilities in the project, not including ignored issues',
                    })
                    .exactOptional(),
                  lastTestedDate: z
                    .string()
                    .meta({
                      description:
                        'The date on which the most recent test was conducted for this project',
                    })
                    .exactOptional(),
                  name: z.string().exactOptional(),
                  origin: z
                    .string()
                    .meta({ description: 'The origin the project was added from' })
                    .exactOptional(),
                  owner: z
                    .object({})
                    .nullable()
                    .meta({
                      description:
                        'The user who owns the project, null if not set\n\n{\n    "id": "e713cf94-bb02-4ea0-89d9-613cce0caed2",\n    "name": "example-user@snyk.io",\n    "username": "exampleUser",\n    "email": "example-user@snyk.io"\n}',
                    })
                    .exactOptional(),
                  readOnly: z
                    .boolean()
                    .meta({ description: 'Whether the project is read-only' })
                    .exactOptional(),
                  remediation: z
                    .object({
                      patch: z
                        .object({})
                        .meta({
                          description:
                            'Recommended patches to apply to the project\n\n(object)\n   paths (array) - List of paths to the vulnerable dependency that can be patched',
                        })
                        .exactOptional(),
                      pin: z
                        .object({})
                        .meta({
                          description:
                            'Recommended pins to apply to the project (Python only)\n\n(object)\n    + upgradeTo (string, required) - `package@version` to upgrade to\n    + vulns (array[string], required) - List of vulnerability ids that will be fixed as part of this upgrade\n    + isTransitive (boolean) - Describes if the dependency to be pinned is a transitive dependency',
                        })
                        .exactOptional(),
                      upgrade: z
                        .object({})
                        .meta({
                          description:
                            'Recommended upgrades to apply to the project\n\n(object)\n    + upgradeTo (string, required) - `package@version` to upgrade to\n    + upgrades (array[string], required) -  List of `package@version` that will be upgraded as part of this upgrade\n    + vulns (array[string], required) - List of vulnerability ids that will be fixed as part of this upgrade',
                        })
                        .exactOptional(),
                    })
                    .meta({ description: 'Remediation data (if available)' })
                    .exactOptional(),
                  remoteRepoUrl: z
                    .string()
                    .meta({
                      description:
                        'The project remote repository url. Only set for projects imported via the Snyk CLI tool.',
                    })
                    .exactOptional(),
                  tags: z
                    .array(z.any())
                    .meta({ description: 'List of applied tags' })
                    .exactOptional(),
                  targetReference: z
                    .string()
                    .nullable()
                    .meta({
                      description:
                        'The identifier for which revision of the resource is scanned by Snyk. For example this may be a branch for SCM project, or a tag for a container image',
                    })
                    .exactOptional(),
                  testFrequency: z
                    .string()
                    .meta({
                      description:
                        "The frequency of automated Snyk re-test. Can be 'daily', 'weekly or 'never'",
                    })
                    .exactOptional(),
                  totalDependencies: z
                    .number()
                    .meta({ description: 'Number of dependencies of the project' })
                    .exactOptional(),
                  type: z
                    .string()
                    .meta({ description: 'The package manager of the project' })
                    .exactOptional(),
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
    validator('param', z.object({ orgId: z.string(), projectId: z.string() })),
    validator(
      'json',
      z
        .object({
          branch: z
            .string()
            .meta({ description: 'The branch that this project should be monitoring' })
            .exactOptional(),
          owner: z
            .object({
              id: z
                .string()
                .meta({ description: 'A user to assign as the project owner.' })
                .exactOptional(),
            })
            .meta({
              description:
                'Set to `null` to remove all ownership. User must be a member of the same organization as the project.',
            })
            .exactOptional(),
        })
        .meta({
          examples: [{ branch: 'main', owner: { id: '1acd4d09-5602-4d04-9640-045fe928aaea' } }],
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
    validator('param', z.object({ orgId: z.string(), projectId: z.string() })),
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
    validator('param', z.object({ orgId: z.string(), projectId: z.string() })),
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
                z.object({
                  issues: z
                    .array(
                      z.object({
                        fixInfo: z
                          .object({
                            fixedIn: z
                              .array(z.any())
                              .meta({
                                description:
                                  'The set of versions in which this issue has been fixed. If the issue spanned multiple versions (i.e. `1.x` and `2.x`) then there will be multiple `fixedIn` entries',
                              })
                              .exactOptional(),
                            isFixable: z
                              .boolean()
                              .meta({
                                description:
                                  "Whether all of the issue's paths are fixable. Paths that are already patched are not considered fixable unless they have an alternative remediation (e.g. pinning or upgrading). An upgrade path where the only changes are in transitive dependencies is only considered fixable if the package manager supports it.",
                              })
                              .exactOptional(),
                            isPartiallyFixable: z
                              .boolean()
                              .meta({
                                description:
                                  "Whether any of the issue's paths can be fixed. Paths that are already patched are not considered fixable unless they have an alternative remediation (e.g. pinning or upgrading).  An upgrade path where the only changes are in transitive dependencies is only considered fixable if the package manager supports it.",
                              })
                              .exactOptional(),
                            isPatchable: z
                              .boolean()
                              .meta({
                                description: "Whether all the of issue's paths are patchable",
                              })
                              .exactOptional(),
                            isPinnable: z
                              .boolean()
                              .meta({
                                description:
                                  'Whether the issue can be fixed by pinning a transitive',
                              })
                              .exactOptional(),
                            isUpgradable: z
                              .boolean()
                              .meta({
                                description: "Whether all of the issue's paths are upgradable",
                              })
                              .exactOptional(),
                            nearestFixedInVersion: z
                              .string()
                              .meta({
                                description:
                                  'Nearest version which includes a fix for the issue. This is populated for container projects only.',
                              })
                              .exactOptional(),
                          })
                          .meta({
                            description:
                              'Information about fix/upgrade/pinnable options for the issue (Non-IaC projects only)',
                          })
                          .exactOptional(),
                        id: z.string().meta({ description: 'The identifier of the issue' }),
                        ignoreReasons: z
                          .array(z.any())
                          .meta({ description: 'The list of reasons why the issue was ignored' })
                          .exactOptional(),
                        introducedThrough: z
                          .array(z.any())
                          .meta({
                            description:
                              'The list of what introduced the issue (it is available only for container project with Dockerfile)',
                          })
                          .exactOptional(),
                        isIgnored: z
                          .boolean()
                          .meta({ description: 'Whether the issue has been ignored' }),
                        isPatched: z
                          .boolean()
                          .meta({
                            description:
                              'Whether the issue has been patched (Non-IaC projects only)',
                          }),
                        issueData: z
                          .strictObject({
                            CVSSv3: z
                              .string()
                              .meta({
                                description:
                                  'The CVSS v3 string that signifies how the CVSS score was calculated (Non-IaC projects only)',
                              }),
                            credit: z
                              .array(z.any())
                              .meta({
                                description:
                                  'The list of people responsible for first uncovering or reporting the issue (Non-IaC projects only)',
                              }),
                            cvssScore: z
                              .number()
                              .meta({
                                description:
                                  'The CVSS score that results from running the CVSSv3 string (Non-IaC projects only)',
                              }),
                            description: z.string(),
                            disclosureTime: z
                              .string()
                              .meta({
                                description: 'The date that the vulnerability was first disclosed',
                              }),
                            exploitMaturity: z
                              .string()
                              .meta({ description: 'The exploit maturity of the issue' }),
                            id: z.string().meta({ description: 'The identifier of the issue' }),
                            identifiers: z
                              .object({
                                CVE: z
                                  .array(z.any())
                                  .meta({
                                    description: 'Common Vulnerability Enumeration identifiers',
                                  })
                                  .exactOptional(),
                                CWE: z
                                  .array(z.any())
                                  .meta({ description: 'Common Weakness Enumeration identifiers' })
                                  .exactOptional(),
                                OSVDB: z
                                  .array(z.any())
                                  .meta({
                                    description:
                                      'Identifiers assigned by the Open Source Vulnerability Database (OSVDB)',
                                  })
                                  .exactOptional(),
                              })
                              .meta({
                                description:
                                  'External identifiers assigned to the issue (Non-IaC projects only)',
                              }),
                            isMaliciousPackage: z
                              .boolean()
                              .meta({
                                description:
                                  'Whether the issue is intentional, indicating a malicious package',
                              }),
                            language: z
                              .string()
                              .meta({
                                description: 'The language of the issue (Non-IaC projects only)',
                              }),
                            nearestFixedInVersion: z
                              .string()
                              .meta({
                                description:
                                  'Nearest version which includes a fix for the issue. This is populated for container projects only. (Non-IaC projects only)',
                              }),
                            originalSeverity: z
                              .string()
                              .meta({
                                description:
                                  'The original severity status of the issue, as retrieved from Snyk Vulnerability database, before policies are applied',
                              }),
                            patches: z
                              .array(z.any())
                              .meta({
                                description:
                                  'A list of patches available for the given issue (Non-IaC projects only)',
                              }),
                            path: z
                              .string()
                              .meta({
                                description:
                                  'Path to the resource property violating the policy within the scanned project. (IaC projects only)',
                              }),
                            publicationTime: z
                              .string()
                              .meta({
                                description:
                                  'The date that the vulnerability was first published by Snyk (Non-IaC projects only)',
                              }),
                            semver: z
                              .object({
                                unaffected: z
                                  .string()
                                  .meta({
                                    description: 'The ranges that are unaffected by the issue',
                                  })
                                  .exactOptional(),
                                vulnerable: z
                                  .array(z.any())
                                  .meta({
                                    description:
                                      'The ranges that are vulnerable to the issue. May be an array or a string.',
                                  })
                                  .exactOptional(),
                              })
                              .meta({
                                description:
                                  'The ranges that are vulnerable and unaffected by the issue (Non-IaC projects only)',
                              }),
                            severity: z
                              .string()
                              .meta({
                                description:
                                  'The severity status of the issue, after policies are applied',
                              }),
                            title: z.string().meta({ description: 'The issue title' }),
                            url: z
                              .string()
                              .meta({
                                description: 'URL to a page containing information about the issue',
                              }),
                            violatedPolicyPublicId: z
                              .string()
                              .meta({
                                description:
                                  'The ID of the violated policy in the issue (IaC projects only)',
                              }),
                          })
                          .meta({ description: 'The details of the issue' }),
                        issueType: z
                          .string()
                          .meta({
                            description: "type of the issue ('vuln', 'license' or 'configuration')",
                          }),
                        links: z
                          .object({
                            paths: z
                              .string()
                              .meta({
                                description:
                                  'The URL for the dependency paths that introduce this issue',
                              })
                              .exactOptional(),
                          })
                          .meta({
                            description: 'Onward links from this record (Non-IaC projects only)',
                          })
                          .exactOptional(),
                        pkgName: z
                          .string()
                          .meta({ description: 'The package name (Non-IaC projects only)' }),
                        pkgVersions: z
                          .array(z.string())
                          .meta({
                            description:
                              'List of affected package versions (Non-IaC projects only)',
                          }),
                        priority: z
                          .object({
                            factors: z
                              .array(z.any())
                              .meta({
                                description:
                                  'The list of factors that contributed to the priority of the issue',
                              })
                              .exactOptional(),
                            score: z
                              .number()
                              .meta({ description: 'The priority score of the issue' })
                              .exactOptional(),
                          })
                          .meta({
                            description:
                              'Information about the priority of the issue (Non-IaC projects only)',
                          })
                          .exactOptional(),
                      }),
                    )
                    .meta({ description: 'An array of identified issues' })
                    .exactOptional(),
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
    validator('param', z.object({ orgId: z.string(), projectId: z.string() })),
    validator(
      'json',
      z
        .object({
          filters: z
            .object({
              exploitMaturity: z
                .array(z.any())
                .meta({
                  description:
                    'The exploit maturity levels of issues to filter the results by (Non-IaC projects only)',
                })
                .exactOptional(),
              ignored: z
                .boolean()
                .meta({
                  description:
                    'If set to `true`, only include issues which are ignored, if set to `false`, only include issues which are not ignored',
                })
                .exactOptional(),
              patched: z
                .boolean()
                .meta({
                  description:
                    'If set to `true`, only include issues which are patched, if set to `false`, only include issues which are not patched (Non-IaC projects only)',
                })
                .exactOptional(),
              priority: z
                .object({
                  score: z
                    .object({ max: z.number().exactOptional(), min: z.number().exactOptional() })
                    .meta({
                      description: 'Include issues where the priority score is between min and max',
                    })
                    .exactOptional(),
                })
                .meta({
                  description: 'The priority to filter the issues by (Non-IaC projects only)',
                })
                .exactOptional(),
              severities: z
                .array(z.any())
                .meta({ description: 'The severity levels of issues to filter the results by' })
                .exactOptional(),
              types: z
                .array(z.any())
                .meta({
                  description:
                    'The type of issues to filter the results by (Non-IaC projects only)',
                })
                .exactOptional(),
            })
            .exactOptional(),
          includeDescription: z
            .boolean()
            .meta({
              description:
                "If set to `true`, Include issue's description, if set to `false` (by default), it won't (Non-IaC projects only)",
            })
            .exactOptional(),
          includeIntroducedThrough: z
            .boolean()
            .meta({
              description:
                "If set to `true`, Include issue's introducedThrough, if set to `false` (by default), it won't. It's for container only projects (Non-IaC projects only)",
            })
            .exactOptional(),
        })
        .meta({ examples: [{ includeDescription: false, includeIntroducedThrough: false }] }),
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
                z.object({
                  attributes: z
                    .object({
                      criticality: z.array(z.any()).exactOptional(),
                      environment: z.array(z.any()).exactOptional(),
                      lifecycle: z.array(z.any()).exactOptional(),
                    })
                    .meta({ description: 'Attributes now applied to the project' })
                    .exactOptional(),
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
    validator('param', z.object({ orgId: z.string(), projectId: z.string() })),
    validator(
      'json',
      z
        .object({
          criticality: z.array(z.any()).exactOptional(),
          environment: z.array(z.any()).exactOptional(),
          lifecycle: z.array(z.any()).exactOptional(),
        })
        .meta({
          examples: [
            { criticality: ['high'], environment: ['backend'], lifecycle: ['development'] },
          ],
        }),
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
    validator('param', z.object({ orgId: z.string(), projectId: z.string() })),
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
                z.object({
                  depGraph: z
                    .object({
                      graph: z
                        .object({
                          nodes: z
                            .array(
                              z.object({
                                deps: z
                                  .array(
                                    z.object({
                                      nodeId: z
                                        .string()
                                        .meta({ description: 'The id of the node' }),
                                    }),
                                  )
                                  .meta({
                                    description: 'A list of the direct dependencies of the package',
                                  }),
                                nodeId: z
                                  .string()
                                  .meta({ description: 'The internal id of the node' }),
                                pkgId: z.string().meta({ description: 'The id of the package' }),
                              }),
                            )
                            .meta({ description: 'A list of the first-level packages' })
                            .exactOptional(),
                          rootNodeId: z
                            .string()
                            .meta({ description: 'The internal id of the root node' }),
                        })
                        .meta({
                          description: 'A directional graph of the packages in the project',
                        }),
                      pkgManager: z
                        .object({
                          name: z.string().meta({ description: 'The name of the package manager' }),
                          repositories: z.array(z.object({ alias: z.string() })).exactOptional(),
                          version: z
                            .string()
                            .meta({ description: 'The version of the package manager' })
                            .exactOptional(),
                        })
                        .meta({ description: 'The package manager of the project' }),
                      pkgs: z
                        .array(
                          z.object({
                            id: z.string().meta({ description: 'The internal id of the package' }),
                            info: z.object({
                              name: z.string().meta({ description: 'The name of the package' }),
                              version: z
                                .string()
                                .meta({ description: 'The version of the package' })
                                .exactOptional(),
                            }),
                          }),
                        )
                        .meta({ description: 'A list of dependencies in the project' }),
                      schemaVersion: z
                        .string()
                        .meta({ description: 'The scheme version of the depGraph object' }),
                    })
                    .meta({ description: 'The dependency-graph object' }),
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
    validator('param', z.object({ orgId: z.string(), projectId: z.string() })),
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
                z.object({
                  snapshots: z
                    .array(
                      z.object({
                        created: z
                          .string()
                          .meta({ description: 'The date that the snapshot was taken' }),
                        id: z.string().meta({ description: 'The snapshot identifier' }),
                        imageBaseImage: z.string().exactOptional(),
                        imageId: z.string().exactOptional(),
                        imagePlatform: z.string().exactOptional(),
                        imageTag: z.string().exactOptional(),
                        issueCounts: z
                          .object({
                            license: z
                              .object({
                                critical: z
                                  .number()
                                  .meta({
                                    description: 'Number of critical severity vulnerabilities',
                                  }),
                                high: z
                                  .number()
                                  .meta({ description: 'Number of high severity vulnerabilities' }),
                                low: z
                                  .number()
                                  .meta({ description: 'Number of low severity vulnerabilities' }),
                                medium: z
                                  .number()
                                  .meta({
                                    description: 'Number of medium severity vulnerabilities',
                                  }),
                              })
                              .exactOptional(),
                            sast: z
                              .object({
                                critical: z
                                  .number()
                                  .meta({
                                    description: 'Number of critical severity vulnerabilities',
                                  }),
                                high: z
                                  .number()
                                  .meta({ description: 'Number of high severity vulnerabilities' }),
                                low: z
                                  .number()
                                  .meta({ description: 'Number of low severity vulnerabilities' }),
                                medium: z
                                  .number()
                                  .meta({
                                    description: 'Number of medium severity vulnerabilities',
                                  }),
                              })
                              .exactOptional(),
                            vuln: z
                              .object({
                                critical: z
                                  .number()
                                  .meta({
                                    description: 'Number of critical severity vulnerabilities',
                                  }),
                                high: z
                                  .number()
                                  .meta({ description: 'Number of high severity vulnerabilities' }),
                                low: z
                                  .number()
                                  .meta({ description: 'Number of low severity vulnerabilities' }),
                                medium: z
                                  .number()
                                  .meta({
                                    description: 'Number of medium severity vulnerabilities',
                                  }),
                              })
                              .exactOptional(),
                          })
                          .meta({
                            description:
                              'Number of known vulnerabilities in the project, not including ignored issues',
                          }),
                        method: z
                          .enum(['api', 'cli', 'recurring', 'web', 'web-test', 'wizard'])
                          .meta({ description: 'The method by which this snapshot was created.' })
                          .exactOptional(),
                        totalDependencies: z
                          .number()
                          .meta({ description: 'Number of dependencies of the project' }),
                      }),
                    )
                    .meta({
                      description:
                        "A list of the project's snapshots, ordered according to date (latest first).",
                    })
                    .exactOptional(),
                  total: z
                    .number()
                    .meta({ description: 'The total number of results' })
                    .exactOptional(),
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
    validator('param', z.object({ orgId: z.string(), projectId: z.string() })),
    validator(
      'query',
      z.object({
        perPage: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.number(),
          )
          .exactOptional(),
        page: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.number(),
          )
          .exactOptional(),
      }),
    ),
    validator(
      'json',
      z
        .object({
          filters: z
            .object({
              imageId: z
                .string()
                .meta({ description: 'For container projects, filter by the ID of the image' })
                .exactOptional(),
            })
            .exactOptional(),
        })
        .meta({
          examples: [
            {
              filters: {
                imageId: 'sha256:a368cbcfa6789bc347345f6d78902afe138b62ff5373d2aa5f37120277c90a67',
              },
            },
          ],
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
                z.object({
                  issues: z
                    .array(
                      z.object({
                        fixInfo: z
                          .object({
                            fixedIn: z
                              .array(z.any())
                              .meta({
                                description:
                                  'The set of versions in which this issue has been fixed. If the issue spanned multiple versions (i.e. `1.x` and `2.x`) then there will be multiple `fixedIn` entries',
                              })
                              .exactOptional(),
                            isFixable: z
                              .boolean()
                              .meta({
                                description:
                                  "Whether all of the issue's paths are fixable. Paths that are already patched are not considered fixable unless they have an alternative remediation (e.g. pinning or upgrading). An upgrade path where the only changes are in transitive dependencies is only considered fixable if the package manager supports it.",
                              })
                              .exactOptional(),
                            isPartiallyFixable: z
                              .boolean()
                              .meta({
                                description:
                                  "Whether any of the issue's paths can be fixed. Paths that are already patched are not considered fixable unless they have an alternative remediation (e.g. pinning or upgrading).  An upgrade path where the only changes are in transitive dependencies is only considered fixable if the package manager supports it.",
                              })
                              .exactOptional(),
                            isPatchable: z
                              .boolean()
                              .meta({
                                description: "Whether all the of issue's paths are patchable",
                              })
                              .exactOptional(),
                            isPinnable: z
                              .boolean()
                              .meta({
                                description:
                                  'Whether the issue can be fixed by pinning a transitive',
                              })
                              .exactOptional(),
                            isUpgradable: z
                              .boolean()
                              .meta({
                                description: "Whether all of the issue's paths are upgradable",
                              })
                              .exactOptional(),
                            nearestFixedInVersion: z
                              .string()
                              .meta({
                                description:
                                  'Nearest version which includes a fix for the issue. This is populated for container projects only.',
                              })
                              .exactOptional(),
                          })
                          .meta({
                            description:
                              'Information about fix/upgrade/pinnable options for the issue (Non-IaC projects only)',
                          })
                          .exactOptional(),
                        id: z.string().meta({ description: 'The identifier of the issue' }),
                        ignoreReasons: z
                          .array(z.any())
                          .meta({ description: 'The list of reasons why the issue was ignored' })
                          .exactOptional(),
                        introducedThrough: z
                          .array(z.any())
                          .meta({
                            description:
                              'The list of what introduced the issue (it is available only for container project with Dockerfile)',
                          })
                          .exactOptional(),
                        isIgnored: z
                          .boolean()
                          .meta({ description: 'Whether the issue has been ignored' }),
                        isPatched: z
                          .boolean()
                          .meta({
                            description:
                              'Whether the issue has been patched (Non-IaC projects only)',
                          }),
                        issueData: z
                          .strictObject({
                            CVSSv3: z
                              .string()
                              .meta({
                                description:
                                  'The CVSS v3 string that signifies how the CVSS score was calculated (Non-IaC projects only)',
                              }),
                            credit: z
                              .array(z.any())
                              .meta({
                                description:
                                  'The list of people responsible for first uncovering or reporting the issue (Non-IaC projects only)',
                              }),
                            cvssScore: z
                              .number()
                              .meta({
                                description:
                                  'The CVSS score that results from running the CVSSv3 string (Non-IaC projects only)',
                              }),
                            description: z.string(),
                            disclosureTime: z
                              .string()
                              .meta({
                                description: 'The date that the vulnerability was first disclosed',
                              }),
                            exploitMaturity: z
                              .string()
                              .meta({ description: 'The exploit maturity of the issue' }),
                            id: z.string().meta({ description: 'The identifier of the issue' }),
                            identifiers: z
                              .object({
                                CVE: z
                                  .array(z.any())
                                  .meta({
                                    description: 'Common Vulnerability Enumeration identifiers',
                                  })
                                  .exactOptional(),
                                CWE: z
                                  .array(z.any())
                                  .meta({ description: 'Common Weakness Enumeration identifiers' })
                                  .exactOptional(),
                                OSVDB: z
                                  .array(z.any())
                                  .meta({
                                    description:
                                      'Identifiers assigned by the Open Source Vulnerability Database (OSVDB)',
                                  })
                                  .exactOptional(),
                              })
                              .meta({
                                description:
                                  'External identifiers assigned to the issue (Non-IaC projects only)',
                              }),
                            isMaliciousPackage: z
                              .boolean()
                              .meta({
                                description:
                                  'Whether the issue is intentional, indicating a malicious package',
                              }),
                            language: z
                              .string()
                              .meta({
                                description: 'The language of the issue (Non-IaC projects only)',
                              }),
                            nearestFixedInVersion: z
                              .string()
                              .meta({
                                description:
                                  'Nearest version which includes a fix for the issue. This is populated for container projects only. (Non-IaC projects only)',
                              }),
                            originalSeverity: z
                              .string()
                              .meta({
                                description:
                                  'The original severity status of the issue, as retrieved from Snyk Vulnerability database, before policies are applied',
                              }),
                            patches: z
                              .array(z.any())
                              .meta({
                                description:
                                  'A list of patches available for the given issue (Non-IaC projects only)',
                              }),
                            path: z
                              .string()
                              .meta({
                                description:
                                  'Path to the resource property violating the policy within the scanned project. (IaC projects only)',
                              }),
                            publicationTime: z
                              .string()
                              .meta({
                                description:
                                  'The date that the vulnerability was first published by Snyk (Non-IaC projects only)',
                              }),
                            semver: z
                              .object({
                                unaffected: z
                                  .string()
                                  .meta({
                                    description: 'The ranges that are unaffected by the issue',
                                  })
                                  .exactOptional(),
                                vulnerable: z
                                  .array(z.any())
                                  .meta({
                                    description:
                                      'The ranges that are vulnerable to the issue. May be an array or a string.',
                                  })
                                  .exactOptional(),
                              })
                              .meta({
                                description:
                                  'The ranges that are vulnerable and unaffected by the issue (Non-IaC projects only)',
                              }),
                            severity: z
                              .string()
                              .meta({
                                description:
                                  'The severity status of the issue, after policies are applied',
                              }),
                            title: z.string().meta({ description: 'The issue title' }),
                            url: z
                              .string()
                              .meta({
                                description: 'URL to a page containing information about the issue',
                              }),
                            violatedPolicyPublicId: z
                              .string()
                              .meta({
                                description:
                                  'The ID of the violated policy in the issue (IaC projects only)',
                              }),
                          })
                          .meta({ description: 'The details of the issue' }),
                        issueType: z
                          .string()
                          .meta({
                            description: "type of the issue ('vuln', 'license' or 'configuration')",
                          }),
                        links: z
                          .object({
                            paths: z
                              .string()
                              .meta({
                                description:
                                  'The URL for the dependency paths that introduce this issue',
                              })
                              .exactOptional(),
                          })
                          .meta({
                            description: 'Onward links from this record (Non-IaC projects only)',
                          })
                          .exactOptional(),
                        pkgName: z
                          .string()
                          .meta({ description: 'The package name (Non-IaC projects only)' }),
                        pkgVersions: z
                          .array(z.string())
                          .meta({
                            description:
                              'List of affected package versions (Non-IaC projects only)',
                          }),
                        priority: z
                          .object({
                            factors: z
                              .array(z.any())
                              .meta({
                                description:
                                  'The list of factors that contributed to the priority of the issue',
                              })
                              .exactOptional(),
                            score: z
                              .number()
                              .meta({ description: 'The priority score of the issue' })
                              .exactOptional(),
                          })
                          .meta({
                            description:
                              'Information about the priority of the issue (Non-IaC projects only)',
                          })
                          .exactOptional(),
                      }),
                    )
                    .meta({ description: 'An array of identified issues' })
                    .exactOptional(),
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
    validator(
      'param',
      z.object({ orgId: z.string(), projectId: z.string(), snapshotId: z.string() }),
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
                  description:
                    'The exploit maturity levels of issues to filter the results by (Non-IaC projects only)',
                })
                .exactOptional(),
              ignored: z
                .boolean()
                .meta({
                  description:
                    'If set to `true`, only include issues which are ignored, if set to `false`, only include issues which are not ignored',
                })
                .exactOptional(),
              patched: z
                .boolean()
                .meta({
                  description:
                    'If set to `true`, only include issues which are patched, if set to `false`, only include issues which are not patched (Non-IaC projects only)',
                })
                .exactOptional(),
              priority: z
                .object({
                  score: z
                    .object({ max: z.number().exactOptional(), min: z.number().exactOptional() })
                    .meta({
                      description: 'Include issues where the priority score is between min and max',
                    })
                    .exactOptional(),
                })
                .meta({
                  description: 'The priority to filter the issues by (Non-IaC projects only)',
                })
                .exactOptional(),
              severities: z
                .array(z.any())
                .meta({ description: 'The severity levels of issues to filter the results by' })
                .exactOptional(),
              types: z
                .array(z.any())
                .meta({
                  description:
                    'The type of issues to filter the results by (Non-IaC projects only)',
                })
                .exactOptional(),
            })
            .exactOptional(),
          includeDescription: z
            .boolean()
            .meta({
              description:
                "If set to `true`, Include issue's description, if set to `false` (by default), it won't (Non-IaC projects only)",
            })
            .exactOptional(),
          includeIntroducedThrough: z
            .boolean()
            .meta({
              description:
                "If set to `true`, Include issue's introducedThrough, if set to `false` (by default), it won't. It's for container only projects (Non-IaC projects only)",
            })
            .exactOptional(),
        })
        .meta({ examples: [{ includeDescription: false, includeIntroducedThrough: false }] }),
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
                z.object({
                  links: z
                    .object({
                      last: z
                        .string()
                        .meta({ description: 'The URL of the last page of paths for the issue' })
                        .exactOptional(),
                      next: z
                        .string()
                        .meta({
                          description:
                            'The URL of the next page of paths for the issue, if not on the last page',
                        })
                        .exactOptional(),
                      prev: z
                        .string()
                        .meta({
                          description:
                            'The URL of the previous page of paths for the issue, if not on the first page',
                        })
                        .exactOptional(),
                    })
                    .meta({ description: 'Onward links from this record' })
                    .exactOptional(),
                  paths: z
                    .array(
                      z.array(
                        z.object({
                          fixVersion: z
                            .string()
                            .meta({
                              description:
                                'The version to upgrade the package to in order to resolve the issue. This will only appear on the first element of the path, and only if the issue can be fixed by upgrading packages. Note that if the fix requires upgrading transitive dependencies, `fixVersion` will be the same as `version`.',
                            })
                            .exactOptional(),
                          name: z
                            .string()
                            .meta({ description: 'The package name' })
                            .exactOptional(),
                          version: z
                            .string()
                            .meta({ description: 'The package version' })
                            .exactOptional(),
                        }),
                      ),
                    )
                    .meta({
                      description: 'A list of the dependency paths that introduce the issue',
                    })
                    .exactOptional(),
                  snapshotId: z
                    .string()
                    .meta({
                      description:
                        'The identifier of the snapshot for which the paths have been found',
                    })
                    .exactOptional(),
                  total: z
                    .number()
                    .meta({ description: 'The total number of results' })
                    .exactOptional(),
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
      z.object({
        orgId: z.string(),
        projectId: z.string(),
        snapshotId: z.string(),
        issueId: z.string(),
      }),
    ),
    validator(
      'query',
      z.object({
        perPage: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.number(),
          )
          .default(100)
          .exactOptional(),
        page: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.number(),
          )
          .default(1)
          .exactOptional(),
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
    validator('param', z.object({ orgId: z.string(), projectId: z.string(), issueId: z.string() })),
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
              schema: resolver(z.array(z.any())),
            },
          },
          description: 'OK',
          headers: {},
        },
      },
      summary: 'Replace ignores',
      tags: ['Projects'],
    }),
    validator('param', z.object({ orgId: z.string(), projectId: z.string(), issueId: z.string() })),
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
    validator('param', z.object({ orgId: z.string(), projectId: z.string(), issueId: z.string() })),
    validator(
      'json',
      z
        .object({
          disregardIfFixable: z
            .boolean()
            .meta({ description: 'Only ignore the issue if no upgrade or patch is available.' }),
          expires: z
            .string()
            .meta({ description: 'The timestamp that the issue will no longer be ignored.' })
            .exactOptional(),
          ignorePath: z
            .string()
            .meta({
              description: 'The path to ignore (default is `*` which represents all paths).',
            })
            .exactOptional(),
          reason: z
            .string()
            .meta({ description: 'The reason that the issue was ignored.' })
            .exactOptional(),
          reasonType: z
            .enum(['not-vulnerable', 'wont-fix', 'temporary-ignore'])
            .meta({ description: 'The classification of the ignore.' }),
        })
        .meta({
          examples: [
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
    validator('param', z.object({ orgId: z.string(), projectId: z.string(), issueId: z.string() })),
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
    validator('param', z.object({ orgId: z.string(), projectId: z.string() })),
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
                z.object({
                  jiraIssue: z
                    .object({
                      id: z
                        .string()
                        .meta({ description: 'The id of the issue in Jira.' })
                        .exactOptional(),
                      key: z
                        .string()
                        .meta({ description: 'The key of the issue in Jira.' })
                        .exactOptional(),
                    })
                    .meta({ description: 'The details about the jira issue.' })
                    .exactOptional(),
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
    validator('param', z.object({ issueId: z.string(), orgId: z.string(), projectId: z.string() })),
    validator(
      'json',
      z
        .object({
          fields: z
            .object({
              issuetype: z
                .object({})
                .meta({
                  description:
                    'See https://developer.atlassian.com/cloud/jira/platform/rest/v3/api-group-issues/#api-rest-api-3-issue-post for details of what to send as fields.',
                })
                .exactOptional(),
              project: z
                .object({})
                .meta({
                  description:
                    'See https://developer.atlassian.com/cloud/jira/platform/rest/v3/api-group-issues/#api-rest-api-3-issue-post for details of what to send as fields.',
                })
                .exactOptional(),
              summary: z
                .string()
                .meta({
                  description:
                    'See https://developer.atlassian.com/cloud/jira/platform/rest/v3/api-group-issues/#api-rest-api-3-issue-post for details of what to send as fields.',
                })
                .exactOptional(),
            })
            .exactOptional(),
        })
        .meta({ examples: [{ fields: { issuetype: {}, project: {}, summary: '' } }] }),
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
                z.object({
                  links: z
                    .object({
                      last: z
                        .string()
                        .meta({ description: 'The URL of the last page of paths for the issue' })
                        .exactOptional(),
                      next: z
                        .string()
                        .meta({
                          description:
                            'The URL of the next page of paths for the issue, if not on the last page',
                        })
                        .exactOptional(),
                      prev: z
                        .string()
                        .meta({
                          description:
                            'The URL of the previous page of paths for the issue, if not on the first page',
                        })
                        .exactOptional(),
                    })
                    .meta({ description: 'Onward links from this record' })
                    .exactOptional(),
                  paths: z
                    .array(
                      z.array(
                        z.object({
                          fixVersion: z
                            .string()
                            .meta({
                              description:
                                'The version to upgrade the package to in order to resolve the issue. This will only appear on the first element of the path, and only if the issue can be fixed by upgrading packages. Note that if the fix requires upgrading transitive dependencies, `fixVersion` will be the same as `version`.',
                            })
                            .exactOptional(),
                          name: z
                            .string()
                            .meta({ description: 'The package name' })
                            .exactOptional(),
                          version: z
                            .string()
                            .meta({ description: 'The package version' })
                            .exactOptional(),
                        }),
                      ),
                    )
                    .meta({
                      description: 'A list of the dependency paths that introduce the issue',
                    })
                    .exactOptional(),
                  snapshotId: z
                    .string()
                    .meta({
                      description:
                        'The identifier of the snapshot for which the paths have been found',
                    })
                    .exactOptional(),
                  total: z
                    .number()
                    .meta({ description: 'The total number of results' })
                    .exactOptional(),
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
    validator('param', z.object({ orgId: z.string(), projectId: z.string(), issueId: z.string() })),
    validator(
      'query',
      z.object({
        snapshotId: z.string().default('latest').exactOptional(),
        perPage: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.number(),
          )
          .default(100)
          .exactOptional(),
        page: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.number(),
          )
          .default(1)
          .exactOptional(),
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
    validator('param', z.object({ orgId: z.string(), projectId: z.string() })),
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
    validator('param', z.object({ orgId: z.string(), projectId: z.string() })),
    validator(
      'json',
      z
        .object({
          targetOrgId: z
            .string()
            .meta({
              description:
                'The ID of the organization that the project should be moved to. The API_KEY must have group admin permissions. If the project is moved to a new group, a personal level API key is needed.',
            })
            .exactOptional(),
        })
        .meta({ examples: [{ targetOrgId: '4a18d42f-0706-4ad0-b127-24078731fbed' }] }),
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
                z.object({
                  autoDepUpgradeEnabled: z
                    .boolean()
                    .meta({
                      description:
                        'If set to `true`, Snyk will raise dependency upgrade PRs automatically.',
                    })
                    .exactOptional(),
                  autoDepUpgradeIgnoredDependencies: z
                    .array(z.any())
                    .meta({
                      description:
                        'An array of comma-separated strings with names of dependencies you wish Snyk to ignore to upgrade.',
                    })
                    .exactOptional(),
                  autoDepUpgradeLimit: z
                    .number()
                    .meta({ description: 'The limit on auto dependency upgrade PRs.' })
                    .exactOptional(),
                  autoDepUpgradeMinAge: z
                    .number()
                    .meta({
                      description:
                        'The age (in days) that an automatic dependency check is valid for',
                    })
                    .exactOptional(),
                  autoRemediationPrs: z
                    .object({
                      backlogPrsEnabled: z
                        .boolean()
                        .meta({
                          description:
                            'If true, allows automatic remediation of newly identified issues, or older issues where a fix has been identified',
                        })
                        .exactOptional(),
                      freshPrsEnabled: z
                        .boolean()
                        .meta({
                          description:
                            'If true, allows automatic remediation of prioritized backlog issues',
                        })
                        .exactOptional(),
                      usePatchRemediation: z
                        .boolean()
                        .meta({ description: 'If true, allows using patched remediation' })
                        .exactOptional(),
                    })
                    .meta({ description: 'Defines automatic remediation policies' })
                    .exactOptional(),
                  pullRequestAssignment: z
                    .object({
                      assignees: z
                        .array(z.any())
                        .meta({
                          description:
                            "an array of usernames that have contributed to the organization's project(s).",
                        })
                        .exactOptional(),
                      enabled: z
                        .boolean()
                        .meta({
                          description:
                            "if the organization's project(s) will assign Snyk pull requests.",
                        })
                        .exactOptional(),
                      type: z
                        .enum(['auto', 'manual'])
                        .meta({
                          description:
                            'a string representing the type of assignment your projects require.',
                        })
                        .exactOptional(),
                    })
                    .meta({ description: 'assign Snyk pull requests' })
                    .exactOptional(),
                  pullRequestFailOnAnyVulns: z
                    .boolean()
                    .meta({
                      description:
                        'If set to `true`, fail Snyk Test if the repo has any vulnerabilities. Otherwise, fail only when the PR is adding a vulnerable dependency.',
                    })
                    .exactOptional(),
                  pullRequestFailOnlyForHighSeverity: z
                    .boolean()
                    .meta({
                      description:
                        'If set to `true`, fail Snyk Test only for high and critical severity vulnerabilities',
                    })
                    .exactOptional(),
                  pullRequestTestEnabled: z
                    .boolean()
                    .meta({
                      description: 'If set to `true`, Snyk Test checks PRs for vulnerabilities.:cq',
                    })
                    .exactOptional(),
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
    validator('param', z.object({ orgId: z.string(), projectId: z.string() })),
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
                z.object({
                  autoDepUpgradeEnabled: z
                    .boolean()
                    .meta({
                      description:
                        'If set to `true`, Snyk will raise dependency upgrade PRs automatically.',
                    })
                    .exactOptional(),
                  autoDepUpgradeIgnoredDependencies: z
                    .array(z.any())
                    .meta({
                      description:
                        'An array of comma-separated strings with names of dependencies you wish Snyk to ignore to upgrade.',
                    })
                    .exactOptional(),
                  autoDepUpgradeLimit: z
                    .number()
                    .meta({ description: 'The limit on auto dependency upgrade PRs.' })
                    .exactOptional(),
                  autoDepUpgradeMinAge: z
                    .number()
                    .meta({
                      description:
                        'The age (in days) that an automatic dependency check is valid for',
                    })
                    .exactOptional(),
                  autoRemediationPrs: z
                    .object({
                      backlogPrsEnabled: z
                        .boolean()
                        .meta({
                          description:
                            'If true, allows automatic remediation of newly identified issues, or older issues where a fix has been identified',
                        })
                        .exactOptional(),
                      freshPrsEnabled: z
                        .boolean()
                        .meta({
                          description:
                            'If true, allows automatic remediation of prioritized backlog issues',
                        })
                        .exactOptional(),
                      usePatchRemediation: z
                        .boolean()
                        .meta({ description: 'If true, allows using patched remediation' })
                        .exactOptional(),
                    })
                    .meta({ description: 'Defines automatic remediation policies' })
                    .exactOptional(),
                  pullRequestAssignment: z
                    .object({
                      assignees: z
                        .array(z.any())
                        .meta({
                          description:
                            "an array of usernames that have contributed to the organization's project(s).",
                        })
                        .exactOptional(),
                      enabled: z
                        .boolean()
                        .meta({
                          description:
                            "if the organization's project(s) will assign Snyk pull requests.",
                        })
                        .exactOptional(),
                      type: z
                        .enum(['auto', 'manual'])
                        .meta({
                          description:
                            'a string representing the type of assignment your projects require.',
                        })
                        .exactOptional(),
                    })
                    .meta({ description: 'assign Snyk pull requests' })
                    .exactOptional(),
                  pullRequestFailOnAnyVulns: z
                    .boolean()
                    .meta({
                      description:
                        'If set to `true`, fail Snyk Test if the repo has any vulnerabilities. Otherwise, fail only when the PR is adding a vulnerable dependency.',
                    })
                    .exactOptional(),
                  pullRequestFailOnlyForHighSeverity: z
                    .boolean()
                    .meta({
                      description:
                        'If set to `true`, fail Snyk Test only for high and critical severity vulnerabilities',
                    })
                    .exactOptional(),
                  pullRequestTestEnabled: z
                    .boolean()
                    .meta({
                      description: 'If set to `true`, Snyk Test checks PRs for vulnerabilities.:cq',
                    })
                    .exactOptional(),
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
    validator('param', z.object({ orgId: z.string(), projectId: z.string() })),
    validator(
      'json',
      z
        .object({
          autoDepUpgradeEnabled: z
            .boolean()
            .meta({
              description:
                'If set to `true`, Snyk will raise dependency upgrade PRs automatically.',
            })
            .exactOptional(),
          autoDepUpgradeIgnoredDependencies: z
            .array(z.any())
            .meta({
              description:
                'An array of comma-separated strings with names of dependencies you wish Snyk to ignore to upgrade.',
            })
            .exactOptional(),
          autoDepUpgradeLimit: z
            .number()
            .meta({ description: 'The limit on auto dependency upgrade PRs.' })
            .exactOptional(),
          autoDepUpgradeMinAge: z
            .number()
            .meta({
              description: 'The age (in days) that an automatic dependency check is valid for',
            })
            .exactOptional(),
          autoRemediationPrs: z
            .object({
              backlogPrsEnabled: z
                .boolean()
                .meta({
                  description:
                    'If true, allows automatic remediation of newly identified issues, or older issues where a fix has been identified',
                })
                .exactOptional(),
              freshPrsEnabled: z
                .boolean()
                .meta({
                  description:
                    'If true, allows automatic remediation of prioritized backlog issues',
                })
                .exactOptional(),
              usePatchRemediation: z
                .boolean()
                .meta({ description: 'If true, allows using patched remediation' })
                .exactOptional(),
            })
            .meta({ description: 'Defines automatic remediation policies' })
            .exactOptional(),
          pullRequestAssignment: z
            .object({
              assignees: z
                .array(z.any())
                .meta({
                  description:
                    "an array of usernames that have contributed to the organization's project(s).",
                })
                .exactOptional(),
              enabled: z
                .boolean()
                .meta({
                  description: "if the organization's project(s) will assign Snyk pull requests.",
                })
                .exactOptional(),
              type: z
                .enum(['auto', 'manual'])
                .meta({
                  description:
                    'a string representing the type of assignment your projects require.',
                })
                .exactOptional(),
            })
            .meta({ description: 'assign Snyk pull requests' })
            .exactOptional(),
          pullRequestFailOnAnyVulns: z
            .boolean()
            .meta({
              description:
                'If set to `true`, fail Snyk Test if the repo has any vulnerabilities. Otherwise, fail only when the PR is adding a vulnerable dependency.',
            })
            .exactOptional(),
          pullRequestFailOnlyForHighSeverity: z
            .boolean()
            .meta({
              description:
                'If set to `true`, fail Snyk Test only for high and critical severity vulnerabilities',
            })
            .exactOptional(),
          pullRequestTestEnabled: z
            .boolean()
            .meta({ description: 'If set to `true`, Snyk Test checks PRs for vulnerabilities.:cq' })
            .exactOptional(),
        })
        .meta({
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
    validator('param', z.object({ orgId: z.string(), projectId: z.string() })),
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
                z.object({
                  tags: z
                    .array(z.any())
                    .meta({ description: 'Tags now applied to the project' })
                    .exactOptional(),
                }),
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
    validator('param', z.object({ orgId: z.string(), projectId: z.string() })),
    validator(
      'json',
      z
        .object({
          key: z
            .string()
            .meta({ description: 'Alphanumeric including - and _ with a limit of 30 characters' })
            .exactOptional(),
          value: z
            .string()
            .meta({ description: 'Alphanumeric including - and _ with a limit of 50 characters' })
            .exactOptional(),
        })
        .meta({ examples: [{ key: 'example-tag-key', value: 'example-tag-value' }] }),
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
                z.object({
                  tags: z
                    .array(z.any())
                    .meta({ description: 'Tags now applied to the project' })
                    .exactOptional(),
                }),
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
    validator('param', z.object({ orgId: z.string(), projectId: z.string() })),
    validator(
      'json',
      z
        .object({
          key: z
            .string()
            .meta({ description: 'Alphanumeric including - and _ with a limit of 30 characters' })
            .exactOptional(),
          value: z
            .string()
            .meta({ description: 'Alphanumeric including - and _ with a limit of 50 characters' })
            .exactOptional(),
        })
        .meta({ examples: [{ key: 'example-tag-key', value: 'example-tag-value' }] }),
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
                z.object({
                  org: z
                    .object({
                      id: z
                        .string()
                        .meta({ description: 'The identifier of the org' })
                        .exactOptional(),
                      name: z.string().exactOptional(),
                    })
                    .exactOptional(),
                  projects: z
                    .array(
                      z.object({
                        attributes: z
                          .object({
                            criticality: z.array(z.any()).exactOptional(),
                            environment: z.array(z.any()).exactOptional(),
                            lifecycle: z.array(z.any()).exactOptional(),
                          })
                          .meta({ description: 'Applied project attributes' })
                          .exactOptional(),
                        branch: z
                          .string()
                          .nullable()
                          .meta({ description: 'The monitored branch (if available)' })
                          .exactOptional(),
                        browseUrl: z
                          .string()
                          .meta({ description: 'URL with project overview' })
                          .exactOptional(),
                        created: z
                          .string()
                          .meta({ description: 'The date that the project was created on' })
                          .exactOptional(),
                        id: z
                          .string()
                          .meta({ description: 'The project identifier' })
                          .exactOptional(),
                        imageBaseImage: z
                          .string()
                          .meta({ description: 'For docker projects shows the base image' })
                          .exactOptional(),
                        imageCluster: z
                          .string()
                          .meta({
                            description: 'For Kubernetes projects shows the origin cluster name',
                          })
                          .exactOptional(),
                        imageId: z
                          .string()
                          .meta({ description: 'For docker projects shows the ID of the image' })
                          .exactOptional(),
                        imagePlatform: z
                          .string()
                          .meta({
                            description: 'For docker projects shows the platform of the image',
                          })
                          .exactOptional(),
                        imageTag: z
                          .string()
                          .meta({ description: 'For docker projects shows the tag of the image' })
                          .exactOptional(),
                        importingUser: z
                          .object({
                            email: z
                              .string()
                              .meta({ description: 'The email of the user.' })
                              .exactOptional(),
                            id: z
                              .string()
                              .meta({ description: 'The ID of the user.' })
                              .exactOptional(),
                            name: z
                              .string()
                              .meta({ description: 'The name of the user.' })
                              .exactOptional(),
                            username: z
                              .string()
                              .meta({ description: 'The username of the user.' })
                              .exactOptional(),
                          })
                          .meta({ description: 'The user who imported the project' })
                          .exactOptional(),
                        isMonitored: z
                          .boolean()
                          .meta({
                            description:
                              'Describes if a project is currently monitored or it is de-activated',
                          })
                          .exactOptional(),
                        issueCountsBySeverity: z
                          .object({
                            critical: z
                              .number()
                              .meta({ description: 'Number of critical severity vulnerabilities' })
                              .exactOptional(),
                            high: z
                              .number()
                              .meta({ description: 'Number of high severity vulnerabilities' })
                              .exactOptional(),
                            low: z
                              .number()
                              .meta({ description: 'Number of low severity vulnerabilities' })
                              .exactOptional(),
                            medium: z
                              .number()
                              .meta({ description: 'Number of medium severity vulnerabilities' })
                              .exactOptional(),
                          })
                          .meta({
                            description:
                              'Number of known vulnerabilities in the project, not including ignored issues',
                          })
                          .exactOptional(),
                        lastTestedDate: z
                          .string()
                          .meta({
                            description:
                              'The date on which the most recent test was conducted for this project',
                          })
                          .exactOptional(),
                        name: z.string().exactOptional(),
                        origin: z
                          .string()
                          .meta({ description: 'The origin the project was added from' })
                          .exactOptional(),
                        owner: z
                          .object({})
                          .nullable()
                          .meta({
                            description:
                              'The user who owns the project, null if not set\n\n{\n    "id": "e713cf94-bb02-4ea0-89d9-613cce0caed2",\n    "name": "example-user@snyk.io",\n    "username": "exampleUser",\n    "email": "example-user@snyk.io"\n}',
                          })
                          .exactOptional(),
                        readOnly: z
                          .boolean()
                          .meta({ description: 'Whether the project is read-only' })
                          .exactOptional(),
                        remoteRepoUrl: z
                          .string()
                          .meta({
                            description:
                              'The project remote repository url. Only set for projects imported via the Snyk CLI tool.',
                          })
                          .exactOptional(),
                        tags: z
                          .array(z.any())
                          .meta({ description: 'List of applied tags' })
                          .exactOptional(),
                        targetReference: z
                          .string()
                          .nullable()
                          .meta({
                            description:
                              'The identifier for which revision of the resource is scanned by Snyk. For example this may be a branch for SCM project, or a tag for a container image',
                          })
                          .exactOptional(),
                        testFrequency: z
                          .string()
                          .meta({
                            description:
                              "The frequency of automated Snyk re-test. Can be 'daily', 'weekly or 'never'",
                          })
                          .exactOptional(),
                        totalDependencies: z
                          .number()
                          .meta({ description: 'Number of dependencies of the project' })
                          .exactOptional(),
                        type: z
                          .string()
                          .meta({ description: 'The package manager of the project' })
                          .exactOptional(),
                      }),
                    )
                    .meta({ description: "A list of org's projects" })
                    .exactOptional(),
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
    validator('param', z.object({ orgId: z.string() })),
    validator(
      'json',
      z
        .object({
          filters: z
            .object({
              attributes: z
                .object({
                  criticality: z.array(z.any()).exactOptional(),
                  environment: z.array(z.any()).exactOptional(),
                  lifecycle: z.array(z.any()).exactOptional(),
                })
                .meta({
                  description:
                    'When you filter by multiple values on a single attribute, you will return projects that have been assigned one or more of the values in the filter.\n\nWhen you filter by multiple attributes, you will return projects which have been assigned values of both attributes in the filter.',
                })
                .exactOptional(),
              isMonitored: z
                .boolean()
                .meta({
                  description:
                    'If set to `true`, only include projects which are monitored, if set to `false`, only include projects which are not monitored',
                })
                .exactOptional(),
              name: z
                .string()
                .meta({
                  description:
                    'If supplied, only projects that have a name that **starts with** this value will be returned',
                })
                .exactOptional(),
              origin: z
                .string()
                .meta({
                  description:
                    'If supplied, only projects that exactly match this origin will be returned',
                })
                .exactOptional(),
              tags: z
                .object({
                  includes: z
                    .array(z.any())
                    .meta({
                      description:
                        'A project must have all provided tags in order to be included in the response. A maximum of 3 tags can be supplied.',
                    })
                    .exactOptional(),
                })
                .exactOptional(),
              type: z
                .string()
                .meta({
                  description:
                    'If supplied, only projects that exactly match this type will be returned',
                })
                .exactOptional(),
            })
            .exactOptional(),
        })
        .meta({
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
              schema: resolver(z.array(z.any())),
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
    validator('param', z.object({ orgId: z.string() })),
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
                z.object({
                  created: z
                    .string()
                    .meta({ description: 'Timestamp of when this provision record was created.' })
                    .exactOptional(),
                  email: z.string().meta({ description: 'The email of the user.' }).exactOptional(),
                  role: z
                    .string()
                    .meta({ description: 'Name of the role granted for this user.' })
                    .exactOptional(),
                  rolePublicId: z
                    .string()
                    .meta({ description: 'ID of the role to granted for this user.' })
                    .exactOptional(),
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
    validator('param', z.object({ orgId: z.string() })),
    validator(
      'json',
      z
        .object({
          email: z.string().meta({ description: 'The email of the user.' }),
          role: z
            .string()
            .meta({
              description:
                'Deprecated. Name of the role to grant this user. Must be one of `ADMIN`, `COLLABORATOR`, or `RESTRICTED_COLLABORATOR`. This field is invalid if `rolePublicId` is supplied with the request.',
            })
            .exactOptional(),
          rolePublicId: z
            .string()
            .meta({ description: 'ID of the role to grant this user.' })
            .exactOptional(),
        })
        .meta({ examples: [{ email: '', role: '', rolePublicId: '' }] }),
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
                z.object({
                  ok: z.boolean().meta({ description: 'Deletion succeeded.' }).exactOptional(),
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
      summary: 'Delete pending user provision',
      tags: ['Organizations'],
    }),
    validator('param', z.object({ orgId: z.string() })),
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
                z.object({
                  requestAccess: z
                    .object({
                      enabled: z
                        .boolean()
                        .meta({
                          description: 'Whether requesting access to the organization is enabled.',
                        }),
                    })
                    .meta({
                      description:
                        'Will only be returned if `API_KEY` has read access to request access settings.',
                    })
                    .exactOptional(),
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
    validator('param', z.object({ orgId: z.string() })),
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
                z.object({
                  requestAccess: z
                    .object({
                      enabled: z
                        .boolean()
                        .meta({
                          description: 'Whether requesting access to the organization is enabled.',
                        }),
                    })
                    .meta({
                      description:
                        'Will only be returned if `API_KEY` has read access to request access settings.',
                    })
                    .exactOptional(),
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
    validator('param', z.object({ orgId: z.string() })),
    validator(
      'json',
      z
        .object({
          requestAccess: z
            .object({
              enabled: z
                .boolean()
                .meta({ description: 'Whether requesting access to the organization is enabled.' }),
            })
            .meta({
              description:
                'Can only be updated if `API_KEY` has edit access to request access settings.',
            })
            .exactOptional(),
        })
        .meta({ examples: [{ requestAccess: { enabled: true } }] }),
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
    validator('param', z.object({ orgId: z.string() })),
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
    validator('param', z.object({ orgId: z.string() })),
    validator(
      'json',
      z.object({
        secret: z
          .string()
          .meta({
            description:
              'This is a password you create, that Snyk uses to sign our transports to you, so you be sure the notification is authentic. Your `secret` should: Be a random string with high entropy; Not be used for anything else; Only known to Snyk and your webhook transport consuming code;',
          })
          .exactOptional(),
        url: z
          .string()
          .meta({
            description:
              'Webhooks can only be configured for URLs using the `https` protocol. `http` is not allowed.',
          })
          .exactOptional(),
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
    validator('param', z.object({ orgId: z.string(), webhookId: z.string() })),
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
    validator('param', z.object({ orgId: z.string(), webhookId: z.string() })),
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
    validator('param', z.object({ orgId: z.string(), webhookId: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
