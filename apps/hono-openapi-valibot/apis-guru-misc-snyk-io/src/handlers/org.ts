import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'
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
                v.partial(
                  v.object({
                    errorRef: v.pipe(
                      v.string(),
                      v.description('[UUID] An error ref to contact Snyk with'),
                    ),
                    message: v.pipe(v.string(), v.description('The error message')),
                  }),
                ),
              ),
            },
            'application/json; charset=utf-8': {
              schema: resolver(
                v.partial(
                  v.object({
                    errorRef: v.pipe(
                      v.string(),
                      v.description('[UUID] An error ref to contact Snyk with'),
                    ),
                    message: v.pipe(v.string(), v.description('The error message')),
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
                v.partial(
                  v.object({
                    errorRef: v.pipe(
                      v.string(),
                      v.description('[UUID] An error ref to contact Snyk with'),
                    ),
                    message: v.pipe(v.string(), v.description('The error message')),
                  }),
                ),
              ),
            },
            'application/json; charset=utf-8': {
              schema: resolver(
                v.partial(
                  v.object({
                    errorRef: v.pipe(
                      v.string(),
                      v.description('[UUID] An error ref to contact Snyk with'),
                    ),
                    message: v.pipe(v.string(), v.description('The error message')),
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
                v.partial(
                  v.object({
                    errorRef: v.pipe(
                      v.string(),
                      v.description('[UUID] An error ref to contact Snyk with'),
                    ),
                    message: v.pipe(v.string(), v.description('The error message')),
                  }),
                ),
              ),
            },
            'application/json; charset=utf-8': {
              schema: resolver(
                v.partial(
                  v.object({
                    errorRef: v.pipe(
                      v.string(),
                      v.description('[UUID] An error ref to contact Snyk with'),
                    ),
                    message: v.pipe(v.string(), v.description('The error message')),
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
      v.pipe(
        v.object({
          groupId: v.optional(
            v.pipe(
              v.string(),
              v.description('The group ID. The `API_KEY` must have access to this group.'),
            ),
          ),
          name: v.pipe(v.string(), v.description('The name of the new organization')),
          sourceOrgId: v.optional(
            v.pipe(
              v.string(),
              v.description(
                'The id of an organization to copy settings from.\n\nIf provided, this organization must be associated with the same group.\n\nThe items that will be copied are: \nSource control integrations (GitHub, GitLab, BitBucket)\n\\+ Container registries integrations (ACR, Docker Hub, ECR, GCR)\n\\+ Container orchestrators integrations (Kubernetes)\n\\+ PaaS and Serverless Integrations (Heroku, AWS Lambda)\n\\+ Notification integrations (Slack, Jira)\n\\+ Policies\n\\+ Ignore settings\n\\+ Language settings\n\\+ Infrastructure as Code settings\n\\+ Snyk Code settings\n\nThe following will not be copied across:\nService accounts\n\\+ Members\n\\+ Projects\n\\+ Notification preferences',
              ),
            ),
          ),
        }),
        v.metadata({
          examples: [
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
    validator('param', v.object({ orgId: v.string() })),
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
    validator('param', v.object({ orgId: v.string() })),
    validator(
      'query',
      v.partial(
        v.object({
          from: v.string(),
          to: v.string(),
          page: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
            v.metadata({ type: 'number' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.finite(),
          ),
          sortOrder: v.string(),
        }),
      ),
    ),
    validator(
      'json',
      v.pipe(
        v.partial(
          v.object({
            filters: v.partial(
              v.object({
                email: v.pipe(
                  v.string(),
                  v.description(
                    "User email address. Will fetch only audit logs originated from this user's actions. Ignored if the userId filter is set.",
                  ),
                ),
                event: v.pipe(
                  v.picklist([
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
                  ]),
                  v.description(
                    'Will return only logs for this specific event. Only one of event and excludeEvent may be specified in a request.',
                  ),
                ),
                excludeEvent: v.pipe(
                  v.picklist([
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
                  ]),
                  v.description(
                    'Will return logs except logs for this event. Only one of event and excludeEvent may be specified in a request.',
                  ),
                ),
                projectId: v.pipe(
                  v.string(),
                  v.description('Will return only logs for this specific project.'),
                ),
                userId: v.pipe(
                  v.string(),
                  v.description(
                    "User public ID. Will fetch only audit logs originated from this user's actions.",
                  ),
                ),
              }),
            ),
          }),
        ),
        v.metadata({
          examples: [{ filters: { event: 'api.access', excludeEvent: 'api.access' } }],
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
                v.object({
                  results: v.pipe(
                    v.array(
                      v.object({
                        copyright: v.optional(
                          v.pipe(
                            v.array(v.any()),
                            v.description('The copyright notices for the package'),
                          ),
                        ),
                        dependenciesWithIssues: v.optional(
                          v.pipe(
                            v.array(v.any()),
                            v.description(
                              'The identifiers of dependencies with issues that are depended upon as a result of this dependency',
                            ),
                          ),
                        ),
                        deprecatedVersions: v.optional(
                          v.pipe(
                            v.array(v.any()),
                            v.description(
                              'The numbers for those versions that are marked as deprecated',
                            ),
                          ),
                        ),
                        firstPublishedDate: v.optional(
                          v.pipe(
                            v.string(),
                            v.description(
                              'The timestamp for when the specified package was first published.',
                            ),
                          ),
                        ),
                        id: v.pipe(v.string(), v.description('The identifier of the package')),
                        isDeprecated: v.optional(
                          v.pipe(
                            v.boolean(),
                            v.description(
                              'True if the latest version of the package is marked as deprecated; False otherwise.',
                            ),
                          ),
                        ),
                        issuesCritical: v.optional(
                          v.pipe(
                            v.number(),
                            v.description(
                              'The number of critical severity issues in this dependency',
                            ),
                          ),
                        ),
                        issuesHigh: v.optional(
                          v.pipe(
                            v.number(),
                            v.description('The number of high severity issues in this dependency'),
                          ),
                        ),
                        issuesLow: v.optional(
                          v.pipe(
                            v.number(),
                            v.description('The number of low severity issues in this dependency'),
                          ),
                        ),
                        issuesMedium: v.optional(
                          v.pipe(
                            v.number(),
                            v.description(
                              'The number of medium severity issues in this dependency',
                            ),
                          ),
                        ),
                        latestVersion: v.optional(
                          v.pipe(
                            v.string(),
                            v.description('The latest version available for the specified package'),
                          ),
                        ),
                        latestVersionPublishedDate: v.optional(
                          v.pipe(
                            v.string(),
                            v.description(
                              'The timestamp for when the latest version of the specified package was published.',
                            ),
                          ),
                        ),
                        licenses: v.pipe(
                          v.array(
                            v.object({
                              id: v.pipe(
                                v.string(),
                                v.description('The identifier of the license'),
                              ),
                              license: v.pipe(v.string(), v.description('The type of the license')),
                              title: v.pipe(v.string(), v.description('The title of the license')),
                            }),
                          ),
                          v.description('The licenses of the dependency'),
                        ),
                        name: v.pipe(v.string(), v.description('The name of the package')),
                        projects: v.pipe(
                          v.array(
                            v.object({
                              id: v.pipe(
                                v.string(),
                                v.description('The identifier of the project'),
                              ),
                              name: v.pipe(v.string(), v.description('The name of the project')),
                            }),
                          ),
                          v.description('The projects which depend on the dependency'),
                        ),
                        type: v.pipe(
                          v.string(),
                          v.description('The package type of the dependency'),
                        ),
                        version: v.pipe(v.string(), v.description('The version of the package')),
                      }),
                    ),
                    v.description('A list of issues'),
                  ),
                  total: v.optional(
                    v.pipe(v.number(), v.description('The number of results returned')),
                  ),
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
    validator('param', v.object({ orgId: v.string() })),
    validator(
      'query',
      v.object({
        sortBy: v.optional(
          v.picklist(['projects', 'dependency', 'severity', 'dependenciesWithIssues']),
          'dependency',
        ),
        order: v.optional(v.picklist(['asc', 'desc']), 'asc'),
        page: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
              v.metadata({ type: 'number' }),
              v.transform((input) => Number(input)),
              v.number(),
              v.finite(),
            ),
            '1',
          ),
          v.metadata({ default: 1 }),
        ),
        perPage: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
              v.metadata({ type: 'number' }),
              v.transform((input) => Number(input)),
              v.number(),
              v.finite(),
            ),
            '20',
          ),
          v.metadata({ default: 20 }),
        ),
      }),
    ),
    validator(
      'json',
      v.pipe(
        v.partial(
          v.object({
            filters: v.partial(
              v.object({
                depStatus: v.pipe(
                  v.string(),
                  v.description(
                    'Status of the dependency. Requires reporting entitlement. Options: `deprecated` - Include only deprecated packages; `notDeprecated` - Include all packages that are not marked as deprecated; `any` - Include all packages (default)',
                  ),
                ),
                dependencies: v.pipe(
                  v.any(),
                  v.description(
                    'The list of dependency IDs to filter the results by (i.e amdefine@1.0.1 or org.javassist:javassist@3.18.1-GA)',
                  ),
                ),
                languages: v.pipe(
                  v.array(v.any()),
                  v.description('The type of languages to filter the results by'),
                ),
                licenses: v.pipe(
                  v.any(),
                  v.description('The list of license IDs to filter the results by'),
                ),
                projects: v.pipe(
                  v.any(),
                  v.description('The list of project IDs to filter the results by'),
                ),
                severity: v.pipe(
                  v.array(v.any()),
                  v.description('The severities to filter the results by'),
                ),
              }),
            ),
          }),
        ),
        v.metadata({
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
      v.object({
        orgId: v.string(),
        entitlementKey: v.picklist(['licenses', 'reports', 'fullVulnDB']),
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
    validator('param', v.object({ orgId: v.string() })),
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
              schema: resolver(v.partial(v.object({}))),
            },
          },
          description: 'OK',
          headers: {},
        },
      },
      summary: 'List',
      tags: ['Integrations'],
    }),
    validator('param', v.object({ orgId: v.string() })),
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
    validator('param', v.object({ orgId: v.string() })),
    validator(
      'json',
      v.union([
        v.pipe(
          v.object({
            credentials: v.pipe(
              v.union([
                v.partial(
                  v.object({
                    AcrCredentials: v.object({
                      password: v.string(),
                      registryBase: v.pipe(v.string(), v.description('e.g.: `name.azurecr.io`')),
                      username: v.string(),
                    }),
                  }),
                ),
                v.partial(
                  v.object({
                    ArtifactoryCrCredentials: v.object({
                      password: v.string(),
                      registryBase: v.pipe(v.string(), v.description('e.g.: `name.jfrog.io`')),
                      username: v.string(),
                    }),
                  }),
                ),
                v.partial(
                  v.object({
                    AzureReposCredentials: v.object({ url: v.string(), username: v.string() }),
                  }),
                ),
                v.partial(
                  v.object({
                    BitbucketCloudCredentials: v.object({
                      password: v.string(),
                      username: v.string(),
                    }),
                  }),
                ),
                v.partial(
                  v.object({
                    BitbucketServerCredentials: v.object({
                      password: v.string(),
                      url: v.string(),
                      username: v.string(),
                    }),
                  }),
                ),
                v.partial(
                  v.object({
                    DigitalOceanCrCredentials: v.object({
                      token: v.pipe(v.string(), v.description('Personal Access Token')),
                    }),
                  }),
                ),
                v.partial(
                  v.object({
                    DockerHubCredentials: v.object({
                      password: v.pipe(v.string(), v.description('Access Token')),
                      username: v.string(),
                    }),
                  }),
                ),
                v.partial(
                  v.object({
                    EcrCredentials: v.object({
                      region: v.pipe(v.string(), v.description('e.g.: `eu-west-3`')),
                      roleArn: v.pipe(
                        v.string(),
                        v.description('e.g.: `arn:aws:iam::<account-id>:role/<newRole>`'),
                      ),
                    }),
                  }),
                ),
                v.partial(
                  v.object({
                    GcrCredentials: v.object({
                      password: v.pipe(v.string(), v.description('JSON key file')),
                      registryBase: v.pipe(
                        v.string(),
                        v.description('e.g.: `gcr.io`, `us.gcr.io`, `eu.gcr.io`, `asia.gcr.io`'),
                      ),
                    }),
                  }),
                ),
                v.partial(v.object({ GitHubCredentials: v.object({ token: v.string() }) })),
                v.partial(
                  v.object({
                    GitHubCrCredentials: v.object({
                      password: v.string(),
                      registryBase: v.pipe(v.string(), v.description('e.g.: `ghcr.io`')),
                      username: v.string(),
                    }),
                  }),
                ),
                v.partial(
                  v.object({
                    GitHubEnterpriseCredentials: v.object({ token: v.string(), url: v.string() }),
                  }),
                ),
                v.partial(
                  v.object({
                    GitLabCredentials: v.object({
                      token: v.string(),
                      url: v.optional(
                        v.pipe(v.string(), v.description('for self-hosted GitLab only')),
                      ),
                    }),
                  }),
                ),
                v.partial(
                  v.object({
                    GitLabCrCredentials: v.object({
                      password: v.string(),
                      registryBase: v.pipe(v.string(), v.description('e.g.: `your.gitlab.host`')),
                      username: v.string(),
                    }),
                  }),
                ),
                v.partial(
                  v.object({
                    GoogleArtifactCrCredentials: v.object({
                      password: v.pipe(v.string(), v.description('JSON key file')),
                      registryBase: v.pipe(
                        v.string(),
                        v.description(
                          'e.g.: `us-east1-docker.pkg.dev`, `europe-west1-docker.pkg.dev`',
                        ),
                      ),
                    }),
                  }),
                ),
                v.partial(
                  v.object({
                    HarborCrCredentials: v.object({
                      password: v.string(),
                      registryBase: v.pipe(v.string(), v.description('e.g.: `your.harbor.host`')),
                      username: v.string(),
                    }),
                  }),
                ),
                v.partial(
                  v.object({
                    NexusCrCredentials: v.object({
                      password: v.string(),
                      registryBase: v.pipe(v.string(), v.description('e.g.: `your.nexus.host`')),
                      username: v.string(),
                    }),
                  }),
                ),
                v.partial(
                  v.object({
                    QuayCrCredentials: v.object({
                      password: v.string(),
                      registryBase: v.pipe(
                        v.string(),
                        v.description('e.g.: `quay.io`, `your.quay.host`'),
                      ),
                      username: v.string(),
                    }),
                  }),
                ),
              ]),
              v.description('credentials for given integration'),
            ),
            type: v.pipe(
              v.picklist([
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
              ]),
              v.description('integration type'),
            ),
          }),
          v.metadata({ examples: [{ credentials: { token: 'GITHUB_TOKEN' }, type: 'github' }] }),
        ),
        v.pipe(
          v.object({
            broker: v.pipe(
              v.partial(v.object({ enabled: v.boolean() })),
              v.description('brokered integration settings'),
            ),
            type: v.pipe(
              v.picklist([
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
              ]),
              v.description('integration type'),
            ),
          }),
          v.metadata({ examples: [{ broker: { enabled: true }, type: 'bitbucket-server' }] }),
        ),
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
    validator('param', v.object({ orgId: v.string(), integrationId: v.string() })),
    validator(
      'json',
      v.union([
        v.pipe(
          v.object({
            broker: v.pipe(
              v.partial(v.object({ enabled: v.boolean() })),
              v.description('brokered integration settings'),
            ),
            type: v.pipe(
              v.picklist([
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
              ]),
              v.description('integration type'),
            ),
          }),
          v.metadata({ examples: [{ broker: { enabled: true }, type: 'github' }] }),
        ),
        v.pipe(
          v.object({
            credentials: v.pipe(
              v.union([
                v.partial(
                  v.object({
                    AcrCredentials: v.object({
                      password: v.string(),
                      registryBase: v.pipe(v.string(), v.description('e.g.: `name.azurecr.io`')),
                      username: v.string(),
                    }),
                  }),
                ),
                v.partial(
                  v.object({
                    ArtifactoryCrCredentials: v.object({
                      password: v.string(),
                      registryBase: v.pipe(v.string(), v.description('e.g.: `name.jfrog.io`')),
                      username: v.string(),
                    }),
                  }),
                ),
                v.partial(
                  v.object({
                    AzureReposCredentials: v.object({ url: v.string(), username: v.string() }),
                  }),
                ),
                v.partial(
                  v.object({
                    BitbucketCloudCredentials: v.object({
                      password: v.string(),
                      username: v.string(),
                    }),
                  }),
                ),
                v.partial(
                  v.object({
                    BitbucketServerCredentials: v.object({
                      password: v.string(),
                      url: v.string(),
                      username: v.string(),
                    }),
                  }),
                ),
                v.partial(
                  v.object({
                    DigitalOceanCrCredentials: v.object({
                      token: v.pipe(v.string(), v.description('Personal Access Token')),
                    }),
                  }),
                ),
                v.partial(
                  v.object({
                    DockerHubCredentials: v.object({
                      password: v.pipe(v.string(), v.description('Access Token')),
                      username: v.string(),
                    }),
                  }),
                ),
                v.partial(
                  v.object({
                    EcrCredentials: v.object({
                      region: v.pipe(v.string(), v.description('e.g.: `eu-west-3`')),
                      roleArn: v.pipe(
                        v.string(),
                        v.description('e.g.: `arn:aws:iam::<account-id>:role/<newRole>`'),
                      ),
                    }),
                  }),
                ),
                v.partial(
                  v.object({
                    GcrCredentials: v.object({
                      password: v.pipe(v.string(), v.description('JSON key file')),
                      registryBase: v.pipe(
                        v.string(),
                        v.description('e.g.: `gcr.io`, `us.gcr.io`, `eu.gcr.io`, `asia.gcr.io`'),
                      ),
                    }),
                  }),
                ),
                v.partial(v.object({ GitHubCredentials: v.object({ token: v.string() }) })),
                v.partial(
                  v.object({
                    GitHubCrCredentials: v.object({
                      password: v.string(),
                      registryBase: v.pipe(v.string(), v.description('e.g.: `ghcr.io`')),
                      username: v.string(),
                    }),
                  }),
                ),
                v.partial(
                  v.object({
                    GitHubEnterpriseCredentials: v.object({ token: v.string(), url: v.string() }),
                  }),
                ),
                v.partial(
                  v.object({
                    GitLabCredentials: v.object({
                      token: v.string(),
                      url: v.optional(
                        v.pipe(v.string(), v.description('for self-hosted GitLab only')),
                      ),
                    }),
                  }),
                ),
                v.partial(
                  v.object({
                    GitLabCrCredentials: v.object({
                      password: v.string(),
                      registryBase: v.pipe(v.string(), v.description('e.g.: `your.gitlab.host`')),
                      username: v.string(),
                    }),
                  }),
                ),
                v.partial(
                  v.object({
                    GoogleArtifactCrCredentials: v.object({
                      password: v.pipe(v.string(), v.description('JSON key file')),
                      registryBase: v.pipe(
                        v.string(),
                        v.description(
                          'e.g.: `us-east1-docker.pkg.dev`, `europe-west1-docker.pkg.dev`',
                        ),
                      ),
                    }),
                  }),
                ),
                v.partial(
                  v.object({
                    HarborCrCredentials: v.object({
                      password: v.string(),
                      registryBase: v.pipe(v.string(), v.description('e.g.: `your.harbor.host`')),
                      username: v.string(),
                    }),
                  }),
                ),
                v.partial(
                  v.object({
                    NexusCrCredentials: v.object({
                      password: v.string(),
                      registryBase: v.pipe(v.string(), v.description('e.g.: `your.nexus.host`')),
                      username: v.string(),
                    }),
                  }),
                ),
                v.partial(
                  v.object({
                    QuayCrCredentials: v.object({
                      password: v.string(),
                      registryBase: v.pipe(
                        v.string(),
                        v.description('e.g.: `quay.io`, `your.quay.host`'),
                      ),
                      username: v.string(),
                    }),
                  }),
                ),
              ]),
              v.description('credentials for given integration'),
            ),
            type: v.pipe(
              v.picklist([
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
              ]),
              v.description('integration type'),
            ),
          }),
          v.metadata({ examples: [{ credentials: { token: 'GITLAB_TOKEN' }, type: 'gitlab' }] }),
        ),
        v.pipe(
          v.object({
            broker: v.pipe(
              v.partial(v.object({ enabled: v.boolean() })),
              v.description('brokered integration settings'),
            ),
            credentials: v.pipe(
              v.union([
                v.partial(
                  v.object({
                    AcrCredentials: v.object({
                      password: v.string(),
                      registryBase: v.pipe(v.string(), v.description('e.g.: `name.azurecr.io`')),
                      username: v.string(),
                    }),
                  }),
                ),
                v.partial(
                  v.object({
                    ArtifactoryCrCredentials: v.object({
                      password: v.string(),
                      registryBase: v.pipe(v.string(), v.description('e.g.: `name.jfrog.io`')),
                      username: v.string(),
                    }),
                  }),
                ),
                v.partial(
                  v.object({
                    AzureReposCredentials: v.object({ url: v.string(), username: v.string() }),
                  }),
                ),
                v.partial(
                  v.object({
                    BitbucketCloudCredentials: v.object({
                      password: v.string(),
                      username: v.string(),
                    }),
                  }),
                ),
                v.partial(
                  v.object({
                    BitbucketServerCredentials: v.object({
                      password: v.string(),
                      url: v.string(),
                      username: v.string(),
                    }),
                  }),
                ),
                v.partial(
                  v.object({
                    DigitalOceanCrCredentials: v.object({
                      token: v.pipe(v.string(), v.description('Personal Access Token')),
                    }),
                  }),
                ),
                v.partial(
                  v.object({
                    DockerHubCredentials: v.object({
                      password: v.pipe(v.string(), v.description('Access Token')),
                      username: v.string(),
                    }),
                  }),
                ),
                v.partial(
                  v.object({
                    EcrCredentials: v.object({
                      region: v.pipe(v.string(), v.description('e.g.: `eu-west-3`')),
                      roleArn: v.pipe(
                        v.string(),
                        v.description('e.g.: `arn:aws:iam::<account-id>:role/<newRole>`'),
                      ),
                    }),
                  }),
                ),
                v.partial(
                  v.object({
                    GcrCredentials: v.object({
                      password: v.pipe(v.string(), v.description('JSON key file')),
                      registryBase: v.pipe(
                        v.string(),
                        v.description('e.g.: `gcr.io`, `us.gcr.io`, `eu.gcr.io`, `asia.gcr.io`'),
                      ),
                    }),
                  }),
                ),
                v.partial(v.object({ GitHubCredentials: v.object({ token: v.string() }) })),
                v.partial(
                  v.object({
                    GitHubCrCredentials: v.object({
                      password: v.string(),
                      registryBase: v.pipe(v.string(), v.description('e.g.: `ghcr.io`')),
                      username: v.string(),
                    }),
                  }),
                ),
                v.partial(
                  v.object({
                    GitHubEnterpriseCredentials: v.object({ token: v.string(), url: v.string() }),
                  }),
                ),
                v.partial(
                  v.object({
                    GitLabCredentials: v.object({
                      token: v.string(),
                      url: v.optional(
                        v.pipe(v.string(), v.description('for self-hosted GitLab only')),
                      ),
                    }),
                  }),
                ),
                v.partial(
                  v.object({
                    GitLabCrCredentials: v.object({
                      password: v.string(),
                      registryBase: v.pipe(v.string(), v.description('e.g.: `your.gitlab.host`')),
                      username: v.string(),
                    }),
                  }),
                ),
                v.partial(
                  v.object({
                    GoogleArtifactCrCredentials: v.object({
                      password: v.pipe(v.string(), v.description('JSON key file')),
                      registryBase: v.pipe(
                        v.string(),
                        v.description(
                          'e.g.: `us-east1-docker.pkg.dev`, `europe-west1-docker.pkg.dev`',
                        ),
                      ),
                    }),
                  }),
                ),
                v.partial(
                  v.object({
                    HarborCrCredentials: v.object({
                      password: v.string(),
                      registryBase: v.pipe(v.string(), v.description('e.g.: `your.harbor.host`')),
                      username: v.string(),
                    }),
                  }),
                ),
                v.partial(
                  v.object({
                    NexusCrCredentials: v.object({
                      password: v.string(),
                      registryBase: v.pipe(v.string(), v.description('e.g.: `your.nexus.host`')),
                      username: v.string(),
                    }),
                  }),
                ),
                v.partial(
                  v.object({
                    QuayCrCredentials: v.object({
                      password: v.string(),
                      registryBase: v.pipe(
                        v.string(),
                        v.description('e.g.: `quay.io`, `your.quay.host`'),
                      ),
                      username: v.string(),
                    }),
                  }),
                ),
              ]),
              v.description('credentials for given integration'),
            ),
            type: v.pipe(
              v.picklist([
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
              ]),
              v.description('integration type'),
            ),
          }),
          v.metadata({
            examples: [
              {
                broker: { enabled: false },
                credentials: { token: 'GITHUB_TOKEN' },
                type: 'github',
              },
            ],
          }),
        ),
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
    validator('param', v.object({ orgId: v.string(), integrationId: v.string() })),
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
    validator('param', v.object({ orgId: v.string(), integrationId: v.string() })),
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
    validator('param', v.object({ orgId: v.string(), integrationId: v.string() })),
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
    validator('param', v.object({ orgId: v.string(), integrationId: v.string() })),
    validator(
      'json',
      v.pipe(
        v.object({
          destinationOrgPublicId: v.pipe(
            v.string(),
            v.description(
              'The organization public ID. The `API_KEY` must have access to this organization.',
            ),
          ),
        }),
        v.metadata({
          examples: [{ destinationOrgPublicId: '9a3e5d90-b782-468a-a042-9a2073736f0b1' }],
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
    validator('param', v.object({ orgId: v.string(), integrationId: v.string() })),
    validator(
      'json',
      v.union([
        v.pipe(
          v.partial(
            v.object({
              exclusionGlobs: v.pipe(
                v.string(),
                v.description(
                  'a comma-separated list of up to 10 folder names to exclude from scanning (each folder name must not exceed 100 characters). If not specified, it will default to "fixtures, tests, \\_\\_tests\\_\\_, node_modules". If an empty string is provided - no folders will be excluded. This attribute is only respected with Open Source and Container scan targets.',
                ),
              ),
              files: v.pipe(v.array(v.any()), v.description('an array of file objects')),
              target: v.object({
                branch: v.pipe(
                  v.string(),
                  v.description(
                    'default branch of the repo (Please contact support if you want to import a non default repo branch)',
                  ),
                ),
                name: v.pipe(v.string(), v.description('name of the repo')),
                owner: v.pipe(
                  v.string(),
                  v.description(
                    'for Github: account owner of the repository; for Azure Repos, this is `Project ID`; for Bitbucket Cloud, this is the `Workspace ID`',
                  ),
                ),
              }),
            }),
          ),
          v.metadata({
            examples: [
              {
                files: [{ path: 'example/package.json' }],
                target: { branch: 'main', name: 'goof', owner: 'org-security' },
              },
            ],
          }),
        ),
        v.pipe(
          v.partial(
            v.object({
              exclusionGlobs: v.pipe(
                v.string(),
                v.description(
                  'a comma-separated list of up to 10 folder names to exclude from scanning. If not specified, it will default to "fixtures, tests, \\_\\_tests\\_\\_, node_modules". If an empty string is provided - no folders will be excluded. This attribute is only respected with Open Source and Container scan targets.',
                ),
              ),
              files: v.pipe(v.array(v.any()), v.description('an array of file objects')),
              target: v.object({
                branch: v.pipe(v.string(), v.description('repo branch')),
                id: v.pipe(v.number(), v.description('id of the repo')),
              }),
            }),
          ),
          v.metadata({
            examples: [
              { files: [{ path: 'example/package.json' }], target: { branch: 'develop', id: 11 } },
            ],
          }),
        ),
        v.pipe(
          v.partial(
            v.object({
              exclusionGlobs: v.pipe(
                v.string(),
                v.description(
                  'a comma-separated list of up to 10 folder names to exclude from scanning. If not specified, it will default to "fixtures, tests, \\_\\_tests\\_\\_, node_modules". If an empty string is provided - no folders will be excluded. This attribute is only respected with Open Source and Container scan targets.',
                ),
              ),
              files: v.pipe(v.array(v.any()), v.description('an array of file objects')),
              target: v.object({
                branch: v.optional(v.pipe(v.string(), v.description('target branch name'))),
                name: v.optional(v.pipe(v.string(), v.description('custom name for the project'))),
                projectKey: v.pipe(v.string(), v.description('project key')),
                repoSlug: v.pipe(v.string(), v.description('slug of the repo')),
              }),
            }),
          ),
          v.metadata({
            examples: [
              {
                files: [{ path: 'example/package.json' }],
                target: { projectKey: 'SNYK_REPOS', repoSlug: 'test' },
              },
            ],
          }),
        ),
        v.pipe(
          v.partial(
            v.object({
              files: v.pipe(v.array(v.any()), v.description('an array of file objects')),
              target: v.object({
                appId: v.pipe(v.string(), v.description('ID of the app')),
                slugId: v.pipe(v.string(), v.description('ID of the slug')),
              }),
            }),
          ),
          v.metadata({ examples: [{ files: [{ path: '' }], target: { appId: '', slugId: '' } }] }),
        ),
        v.pipe(
          v.partial(
            v.object({
              files: v.pipe(v.array(v.any()), v.description('an array of file objects')),
              target: v.object({ functionId: v.pipe(v.string(), v.description('ID of the app')) }),
            }),
          ),
          v.metadata({ examples: [{ files: [{ path: '' }], target: { functionId: '' } }] }),
        ),
        v.pipe(
          v.partial(
            v.object({
              files: v.pipe(v.array(v.any()), v.description('an array of file objects')),
              target: v.object({ appId: v.pipe(v.string(), v.description('ID of the app')) }),
            }),
          ),
          v.metadata({ examples: [{ files: [{ path: '' }], target: { appId: '' } }] }),
        ),
        v.pipe(
          v.partial(
            v.object({
              target: v.object({
                name: v.pipe(
                  v.string(),
                  v.description('image name including tag prefixed by organization name'),
                ),
              }),
            }),
          ),
          v.metadata({ examples: [{ target: { name: 'organization/repository:tag' } }] }),
        ),
        v.pipe(
          v.partial(
            v.object({
              target: v.object({
                name: v.pipe(v.string(), v.description('image name including tag')),
              }),
            }),
          ),
          v.metadata({ examples: [{ target: { name: 'repository:tag' } }] }),
        ),
        v.pipe(
          v.partial(
            v.object({
              target: v.object({
                name: v.pipe(
                  v.string(),
                  v.description('image name including tag prefixed by project id or project name'),
                ),
              }),
            }),
          ),
          v.metadata({ examples: [{ target: { name: 'project/repository:tag' } }] }),
        ),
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
                v.partial(
                  v.object({
                    created: v.pipe(
                      v.string(),
                      v.description(
                        'the time when an import job was created represented as a [UTC (ISO-8601)](https://tools.ietf.org/html/rfc3339) string',
                      ),
                    ),
                    id: v.pipe(v.string(), v.description("A uuid representing the job's id")),
                    logs: v.pipe(
                      v.array(v.any()),
                      v.description('all organizations imported by the job'),
                    ),
                    status: v.pipe(
                      v.string(),
                      v.description(
                        'a string representing the status of a job.\n\nOne of: pending, failed, aborted or complete.',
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
      summary: 'Get import job details',
      tags: ['Import Projects'],
    }),
    validator(
      'param',
      v.object({ orgId: v.string(), integrationId: v.string(), jobId: v.string() }),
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
                v.partial(
                  v.object({
                    autoDepUpgradeEnabled: v.pipe(
                      v.boolean(),
                      v.description('Defines if the functionality is enabled'),
                    ),
                    autoDepUpgradeIgnoredDependencies: v.pipe(
                      v.array(v.any()),
                      v.description(
                        'A list of strings defining what dependencies should be ignored',
                      ),
                    ),
                    autoDepUpgradeLimit: v.pipe(
                      v.number(),
                      v.description(
                        'A limit on how many automatic dependency upgrade PRs can be opened simultaneously',
                      ),
                    ),
                    autoDepUpgradeMinAge: v.pipe(
                      v.number(),
                      v.description(
                        'The age (in days) that an automatic dependency check is valid for',
                      ),
                    ),
                    autoRemediationPrs: v.pipe(
                      v.partial(
                        v.object({
                          backlogPrsEnabled: v.pipe(
                            v.boolean(),
                            v.description(
                              'If true, allows automatic remediation of prioritized backlog issues',
                            ),
                          ),
                          freshPrsEnabled: v.pipe(
                            v.boolean(),
                            v.description(
                              'If true, allows automatic remediation of newly identified issues, or older issues where a fix has been identified',
                            ),
                          ),
                          usePatchRemediation: v.pipe(
                            v.boolean(),
                            v.description('If true, allows using patched remediation'),
                          ),
                        }),
                      ),
                      v.description('Defines automatic remediation policies'),
                    ),
                    dockerfileSCMEnabled: v.pipe(
                      v.boolean(),
                      v.description(
                        'If true, will automatically detect and scan Dockerfiles in your Git repositories, surface base image vulnerabilities and recommend possible fixes',
                      ),
                    ),
                    manualRemediationPrs: v.pipe(
                      v.partial(
                        v.object({
                          usePatchRemediation: v.pipe(
                            v.boolean(),
                            v.description('If true, allows using patched remediation'),
                          ),
                        }),
                      ),
                      v.description('Defines manual remediation policies'),
                    ),
                    pullRequestAssignment: v.pipe(
                      v.partial(
                        v.object({
                          assignees: v.pipe(
                            v.array(v.any()),
                            v.description(
                              "an array of usernames that have contributed to the organization's project(s).",
                            ),
                          ),
                          enabled: v.pipe(
                            v.boolean(),
                            v.description(
                              "if the organization's project(s) will assign Snyk pull requests.",
                            ),
                          ),
                          type: v.pipe(
                            v.picklist(['auto', 'manual']),
                            v.description(
                              'a string representing the type of assignment your projects require.',
                            ),
                          ),
                        }),
                      ),
                      v.description('assign Snyk pull requests'),
                    ),
                    pullRequestFailOnAnyVulns: v.pipe(
                      v.boolean(),
                      v.description(
                        'If an opened PR should fail to be validated if any vulnerable dependencies have been detected',
                      ),
                    ),
                    pullRequestFailOnlyForHighSeverity: v.pipe(
                      v.boolean(),
                      v.description(
                        'If an opened PR only should fail its validation if any dependencies are marked as being of high severity',
                      ),
                    ),
                    pullRequestTestEnabled: v.pipe(
                      v.boolean(),
                      v.description('If opened PRs should be tested'),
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
    validator('param', v.object({ orgId: v.string(), integrationId: v.string() })),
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
                v.partial(
                  v.object({
                    autoDepUpgradeEnabled: v.pipe(
                      v.boolean(),
                      v.description('Defines if the functionality is enabled'),
                    ),
                    autoDepUpgradeIgnoredDependencies: v.pipe(
                      v.array(v.any()),
                      v.description(
                        'A list of strings defining what dependencies should be ignored',
                      ),
                    ),
                    autoDepUpgradeLimit: v.pipe(
                      v.number(),
                      v.description(
                        'A limit on how many automatic dependency upgrade PRs can be opened simultaneously',
                      ),
                    ),
                    autoDepUpgradeMinAge: v.pipe(
                      v.number(),
                      v.description(
                        'The age (in days) that an automatic dependency check is valid for',
                      ),
                    ),
                    autoRemediationPrs: v.pipe(
                      v.partial(
                        v.object({
                          backlogPrsEnabled: v.pipe(
                            v.boolean(),
                            v.description(
                              'If true, allows automatic remediation of prioritized backlog issues',
                            ),
                          ),
                          freshPrsEnabled: v.pipe(
                            v.boolean(),
                            v.description(
                              'If true, allows automatic remediation of newly identified issues, or older issues where a fix has been identified',
                            ),
                          ),
                          usePatchRemediation: v.pipe(
                            v.boolean(),
                            v.description('If true, allows using patched remediation'),
                          ),
                        }),
                      ),
                      v.description('Defines automatic remediation policies'),
                    ),
                    dockerfileSCMEnabled: v.pipe(
                      v.boolean(),
                      v.description(
                        'If true, will automatically detect and scan Dockerfiles in your Git repositories, surface base image vulnerabilities and recommend possible fixes',
                      ),
                    ),
                    manualRemediationPrs: v.pipe(
                      v.partial(
                        v.object({
                          usePatchRemediation: v.pipe(
                            v.boolean(),
                            v.description('If true, allows using patched remediation'),
                          ),
                        }),
                      ),
                      v.description('Defines manual remediation policies'),
                    ),
                    pullRequestAssignment: v.pipe(
                      v.partial(
                        v.object({
                          assignees: v.pipe(
                            v.array(v.any()),
                            v.description(
                              "an array of usernames that have contributed to the organization's project(s).",
                            ),
                          ),
                          enabled: v.pipe(
                            v.boolean(),
                            v.description(
                              "if the organization's project(s) will assign Snyk pull requests.",
                            ),
                          ),
                          type: v.pipe(
                            v.picklist(['auto', 'manual']),
                            v.description(
                              'a string representing the type of assignment your projects require.',
                            ),
                          ),
                        }),
                      ),
                      v.description('assign Snyk pull requests'),
                    ),
                    pullRequestFailOnAnyVulns: v.pipe(
                      v.boolean(),
                      v.description(
                        'If an opened PR should fail to be validated if any vulnerable dependencies have been detected',
                      ),
                    ),
                    pullRequestFailOnlyForHighSeverity: v.pipe(
                      v.boolean(),
                      v.description(
                        'If an opened PR only should fail its validation if any dependencies are marked as being of high severity',
                      ),
                    ),
                    pullRequestTestEnabled: v.pipe(
                      v.boolean(),
                      v.description('If opened PRs should be tested'),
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
    validator('param', v.object({ orgId: v.string(), integrationId: v.string() })),
    validator(
      'json',
      v.pipe(
        v.partial(
          v.object({
            autoDepUpgradeEnabled: v.pipe(
              v.boolean(),
              v.description('Defines if the functionality is enabled'),
            ),
            autoDepUpgradeIgnoredDependencies: v.pipe(
              v.array(v.any()),
              v.description('A list of strings defining what dependencies should be ignored'),
            ),
            autoDepUpgradeLimit: v.pipe(
              v.number(),
              v.description(
                'A limit on how many automatic dependency upgrade PRs can be opened simultaneously',
              ),
            ),
            autoDepUpgradeMinAge: v.pipe(
              v.number(),
              v.description('The age (in days) that an automatic dependency check is valid for'),
            ),
            autoRemediationPrs: v.pipe(
              v.partial(
                v.object({
                  backlogPrsEnabled: v.pipe(
                    v.boolean(),
                    v.description(
                      'If true, allows automatic remediation of prioritized backlog issues',
                    ),
                  ),
                  freshPrsEnabled: v.pipe(
                    v.boolean(),
                    v.description(
                      'If true, allows automatic remediation of newly identified issues, or older issues where a fix has been identified',
                    ),
                  ),
                  usePatchRemediation: v.pipe(
                    v.boolean(),
                    v.description('If true, allows using patched remediation'),
                  ),
                }),
              ),
              v.description('Defines automatic remediation policies'),
            ),
            dockerfileSCMEnabled: v.pipe(
              v.boolean(),
              v.description(
                'If true, will automatically detect and scan Dockerfiles in your Git repositories, surface base image vulnerabilities and recommend possible fixes',
              ),
            ),
            manualRemediationPrs: v.pipe(
              v.partial(
                v.object({
                  usePatchRemediation: v.pipe(
                    v.boolean(),
                    v.description('If true, allows using patched remediation'),
                  ),
                }),
              ),
              v.description('Defines manual remediation policies'),
            ),
            pullRequestAssignment: v.pipe(
              v.partial(
                v.object({
                  assignees: v.pipe(
                    v.array(v.any()),
                    v.description(
                      "an array of usernames that have contributed to the organization's project(s).",
                    ),
                  ),
                  enabled: v.pipe(
                    v.boolean(),
                    v.description(
                      "if the organization's project(s) will assign Snyk pull requests.",
                    ),
                  ),
                  type: v.pipe(
                    v.picklist(['auto', 'manual']),
                    v.description(
                      'a string representing the type of assignment your projects require.',
                    ),
                  ),
                }),
              ),
              v.description('assign Snyk pull requests'),
            ),
            pullRequestFailOnAnyVulns: v.pipe(
              v.boolean(),
              v.description(
                'If an opened PR should fail to be validated if any vulnerable dependencies have been detected',
              ),
            ),
            pullRequestFailOnlyForHighSeverity: v.pipe(
              v.boolean(),
              v.description(
                'If an opened PR only should fail its validation if any dependencies are marked as being of high severity',
              ),
            ),
            pullRequestTestEnabled: v.pipe(
              v.boolean(),
              v.description('If opened PRs should be tested'),
            ),
          }),
        ),
        v.metadata({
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
                v.partial(
                  v.object({
                    id: v.pipe(
                      v.string(),
                      v.description('Alphanumeric UUID including - with a limit of 36 characters'),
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
    validator('param', v.object({ orgId: v.string(), type: v.string() })),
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
    validator('param', v.object({ orgId: v.string() })),
    validator(
      'json',
      v.pipe(
        v.partial(
          v.object({
            email: v.pipe(v.string(), v.description('The email of the user.')),
            isAdmin: v.pipe(v.boolean(), v.description('(optional) Set the role as admin.')),
          }),
        ),
        v.metadata({ examples: [{ email: '' }] }),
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
                v.object({
                  results: v.pipe(
                    v.array(
                      v.object({
                        dependencies: v.pipe(
                          v.array(
                            v.object({
                              id: v.pipe(
                                v.string(),
                                v.description('The identifier of the package'),
                              ),
                              name: v.pipe(v.string(), v.description('The name of the package')),
                              packageManager: v.pipe(
                                v.string(),
                                v.description('The package manager of the dependency'),
                              ),
                              version: v.pipe(
                                v.string(),
                                v.description('The version of the package'),
                              ),
                            }),
                          ),
                          v.description(
                            'The dependencies of projects in the organization which have the license',
                          ),
                        ),
                        id: v.pipe(v.string(), v.description('The identifier of the license')),
                        instructions: v.optional(
                          v.pipe(
                            v.string(),
                            v.description('Custom instructions assigned to this license'),
                          ),
                        ),
                        projects: v.pipe(
                          v.array(
                            v.object({
                              id: v.pipe(
                                v.string(),
                                v.description('The identifier of the project'),
                              ),
                              name: v.pipe(v.string(), v.description('The name of the project')),
                            }),
                          ),
                          v.description('The projects which contain the license'),
                        ),
                        severity: v.optional(
                          v.pipe(
                            v.picklist(['none', 'high', 'medium', 'low']),
                            v.description('The severity assigned to this license'),
                          ),
                        ),
                      }),
                    ),
                    v.description('A list of licenses'),
                  ),
                  total: v.optional(
                    v.pipe(v.number(), v.description('The number of results returned')),
                  ),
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
    validator('param', v.object({ orgId: v.string() })),
    validator(
      'query',
      v.object({
        sortBy: v.optional(
          v.picklist(['license', 'dependencies', 'projects', 'severity']),
          'license',
        ),
        order: v.optional(v.picklist(['asc', 'desc']), 'asc'),
      }),
    ),
    validator(
      'json',
      v.pipe(
        v.partial(
          v.object({
            filters: v.partial(
              v.object({
                dependencies: v.pipe(
                  v.any(),
                  v.description('The list of dependency IDs to filter the results by'),
                ),
                languages: v.pipe(
                  v.array(v.any()),
                  v.description('The type of languages to filter the results by'),
                ),
                licenses: v.pipe(
                  v.any(),
                  v.description('The list of license IDs to filter the results by'),
                ),
                projects: v.pipe(
                  v.any(),
                  v.description('The list of project IDs to filter the results by'),
                ),
                severity: v.pipe(
                  v.array(v.any()),
                  v.description('The severities to filter the results by'),
                ),
              }),
            ),
          }),
        ),
        v.metadata({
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
              schema: resolver(v.array(v.any())),
            },
          },
          description: 'OK',
          headers: {},
        },
      },
      summary: 'List Members',
      tags: ['Organizations'],
    }),
    validator('param', v.object({ orgId: v.string() })),
    validator(
      'query',
      v.object({
        includeGroupAdmins: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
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
    validator('param', v.object({ orgId: v.string(), userId: v.string() })),
    validator(
      'json',
      v.pipe(
        v.partial(
          v.object({
            rolePublicId: v.pipe(
              v.string(),
              v.description('The new role public ID to update the user to.'),
            ),
          }),
        ),
        v.metadata({ examples: [{ rolePublicId: '' }] }),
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
    validator('param', v.object({ orgId: v.string(), userId: v.string() })),
    validator(
      'json',
      v.pipe(
        v.partial(
          v.object({
            role: v.pipe(
              v.string(),
              v.description('The new role of the user, "admin" or "collaborator".'),
            ),
          }),
        ),
        v.metadata({ examples: [{ role: '' }] }),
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
    validator('param', v.object({ orgId: v.string(), userId: v.string() })),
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
                v.partial(
                  v.object({
                    'new-issues-remediations': v.object({
                      enabled: v.pipe(
                        v.boolean(),
                        v.description('Whether notifications should be sent'),
                      ),
                      inherited: v.optional(
                        v.pipe(
                          v.boolean(),
                          v.description(
                            'Whether the setting was found on the requested context directly or inherited from a parent',
                          ),
                        ),
                      ),
                      issueSeverity: v.pipe(
                        v.picklist(['all', 'high']),
                        v.description(
                          'The severity levels of issues to send notifications for (only applicable for `new-remediations-vulnerabilities` notificationType)',
                        ),
                      ),
                      issueType: v.pipe(
                        v.picklist(['all', 'vuln', 'license', 'none']),
                        v.description(
                          'Filter the types of issue to include in notifications (only applicable for `new-remediations-vulnerabilities` notificationType)',
                        ),
                      ),
                    }),
                    'project-imported': v.object({
                      enabled: v.pipe(
                        v.boolean(),
                        v.description('Whether notifications should be sent'),
                      ),
                      inherited: v.optional(
                        v.pipe(
                          v.boolean(),
                          v.description(
                            'Whether the setting was found on the requested context directly or inherited from a parent',
                          ),
                        ),
                      ),
                    }),
                    'test-limit': v.object({
                      enabled: v.pipe(
                        v.boolean(),
                        v.description('Whether notifications should be sent'),
                      ),
                      inherited: v.optional(
                        v.pipe(
                          v.boolean(),
                          v.description(
                            'Whether the setting was found on the requested context directly or inherited from a parent',
                          ),
                        ),
                      ),
                    }),
                    'weekly-report': v.object({
                      enabled: v.pipe(
                        v.boolean(),
                        v.description('Whether notifications should be sent'),
                      ),
                      inherited: v.optional(
                        v.pipe(
                          v.boolean(),
                          v.description(
                            'Whether the setting was found on the requested context directly or inherited from a parent',
                          ),
                        ),
                      ),
                    }),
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
    validator('param', v.object({ orgId: v.string() })),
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
                v.partial(
                  v.object({
                    'new-issues-remediations': v.object({
                      enabled: v.pipe(
                        v.boolean(),
                        v.description('Whether notifications should be sent'),
                      ),
                      inherited: v.optional(
                        v.pipe(
                          v.boolean(),
                          v.description(
                            'Whether the setting was found on the requested context directly or inherited from a parent',
                          ),
                        ),
                      ),
                      issueSeverity: v.pipe(
                        v.picklist(['all', 'high']),
                        v.description(
                          'The severity levels of issues to send notifications for (only applicable for `new-remediations-vulnerabilities` notificationType)',
                        ),
                      ),
                      issueType: v.pipe(
                        v.picklist(['all', 'vuln', 'license', 'none']),
                        v.description(
                          'Filter the types of issue to include in notifications (only applicable for `new-remediations-vulnerabilities` notificationType)',
                        ),
                      ),
                    }),
                    'project-imported': v.object({
                      enabled: v.pipe(
                        v.boolean(),
                        v.description('Whether notifications should be sent'),
                      ),
                      inherited: v.optional(
                        v.pipe(
                          v.boolean(),
                          v.description(
                            'Whether the setting was found on the requested context directly or inherited from a parent',
                          ),
                        ),
                      ),
                    }),
                    'test-limit': v.object({
                      enabled: v.pipe(
                        v.boolean(),
                        v.description('Whether notifications should be sent'),
                      ),
                      inherited: v.optional(
                        v.pipe(
                          v.boolean(),
                          v.description(
                            'Whether the setting was found on the requested context directly or inherited from a parent',
                          ),
                        ),
                      ),
                    }),
                    'weekly-report': v.object({
                      enabled: v.pipe(
                        v.boolean(),
                        v.description('Whether notifications should be sent'),
                      ),
                      inherited: v.optional(
                        v.pipe(
                          v.boolean(),
                          v.description(
                            'Whether the setting was found on the requested context directly or inherited from a parent',
                          ),
                        ),
                      ),
                    }),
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
    validator('param', v.object({ orgId: v.string() })),
    validator(
      'json',
      v.pipe(
        v.partial(
          v.object({
            'new-issues-remediations': v.object({
              enabled: v.pipe(v.boolean(), v.description('Whether notifications should be sent')),
              issueSeverity: v.pipe(
                v.picklist(['all', 'high']),
                v.description(
                  'The severity levels of issues to send notifications for (only applicable for `new-remediations-vulnerabilities` notificationType)',
                ),
              ),
              issueType: v.pipe(
                v.picklist(['all', 'vuln', 'license', 'none']),
                v.description(
                  'Filter the types of issue to include in notifications (only applicable for `new-remediations-vulnerabilities` notificationType)',
                ),
              ),
            }),
            'project-imported': v.object({
              enabled: v.pipe(v.boolean(), v.description('Whether notifications should be sent')),
            }),
            'test-limit': v.object({
              enabled: v.pipe(v.boolean(), v.description('Whether notifications should be sent')),
            }),
            'weekly-report': v.object({
              enabled: v.pipe(v.boolean(), v.description('Whether notifications should be sent')),
            }),
          }),
        ),
        v.metadata({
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
                v.partial(
                  v.object({
                    attributes: v.pipe(
                      v.partial(
                        v.object({
                          criticality: v.array(v.any()),
                          environment: v.array(v.any()),
                          lifecycle: v.array(v.any()),
                        }),
                      ),
                      v.description('Applied project attributes'),
                    ),
                    branch: v.pipe(
                      v.nullable(v.string()),
                      v.description('The monitored branch (if available)'),
                    ),
                    browseUrl: v.pipe(v.string(), v.description('URL with project overview')),
                    created: v.pipe(
                      v.string(),
                      v.description('The date that the project was created on'),
                    ),
                    hostname: v.pipe(
                      v.nullable(v.string()),
                      v.description('The hostname for a CLI project, null if not set'),
                    ),
                    id: v.pipe(v.string(), v.description('The project identifier')),
                    imageBaseImage: v.pipe(
                      v.string(),
                      v.description('For docker projects shows the base image'),
                    ),
                    imageCluster: v.pipe(
                      v.string(),
                      v.description('For Kubernetes projects shows the origin cluster name'),
                    ),
                    imageId: v.pipe(
                      v.string(),
                      v.description('For docker projects shows the ID of the image'),
                    ),
                    imagePlatform: v.pipe(
                      v.string(),
                      v.description('For docker projects shows the platform of the image'),
                    ),
                    imageTag: v.pipe(
                      v.string(),
                      v.description('For docker projects shows the tag of the image'),
                    ),
                    importingUser: v.pipe(
                      v.partial(
                        v.object({
                          email: v.pipe(v.string(), v.description('The email of the user.')),
                          id: v.pipe(v.string(), v.description('The ID of the user.')),
                          name: v.pipe(v.string(), v.description('The name of the user.')),
                          username: v.pipe(v.string(), v.description('The username of the user.')),
                        }),
                      ),
                      v.description('The user who imported the project'),
                    ),
                    isMonitored: v.pipe(
                      v.boolean(),
                      v.description(
                        'Describes if a project is currently monitored or it is de-activated',
                      ),
                    ),
                    issueCountsBySeverity: v.pipe(
                      v.partial(
                        v.object({
                          critical: v.pipe(
                            v.number(),
                            v.description('Number of critical severity vulnerabilities'),
                          ),
                          high: v.pipe(
                            v.number(),
                            v.description('Number of high severity vulnerabilities'),
                          ),
                          low: v.pipe(
                            v.number(),
                            v.description('Number of low severity vulnerabilities'),
                          ),
                          medium: v.pipe(
                            v.number(),
                            v.description('Number of medium severity vulnerabilities'),
                          ),
                        }),
                      ),
                      v.description(
                        'Number of known vulnerabilities in the project, not including ignored issues',
                      ),
                    ),
                    lastTestedDate: v.pipe(
                      v.string(),
                      v.description(
                        'The date on which the most recent test was conducted for this project',
                      ),
                    ),
                    name: v.string(),
                    origin: v.pipe(
                      v.string(),
                      v.description('The origin the project was added from'),
                    ),
                    owner: v.pipe(
                      v.nullable(v.partial(v.object({}))),
                      v.description(
                        'The user who owns the project, null if not set\n\n{\n    "id": "e713cf94-bb02-4ea0-89d9-613cce0caed2",\n    "name": "example-user@snyk.io",\n    "username": "exampleUser",\n    "email": "example-user@snyk.io"\n}',
                      ),
                    ),
                    readOnly: v.pipe(
                      v.boolean(),
                      v.description('Whether the project is read-only'),
                    ),
                    remediation: v.pipe(
                      v.partial(
                        v.object({
                          patch: v.pipe(
                            v.partial(v.object({})),
                            v.description(
                              'Recommended patches to apply to the project\n\n(object)\n   paths (array) - List of paths to the vulnerable dependency that can be patched',
                            ),
                          ),
                          pin: v.pipe(
                            v.partial(v.object({})),
                            v.description(
                              'Recommended pins to apply to the project (Python only)\n\n(object)\n    + upgradeTo (string, required) - `package@version` to upgrade to\n    + vulns (array[string], required) - List of vulnerability ids that will be fixed as part of this upgrade\n    + isTransitive (boolean) - Describes if the dependency to be pinned is a transitive dependency',
                            ),
                          ),
                          upgrade: v.pipe(
                            v.partial(v.object({})),
                            v.description(
                              'Recommended upgrades to apply to the project\n\n(object)\n    + upgradeTo (string, required) - `package@version` to upgrade to\n    + upgrades (array[string], required) -  List of `package@version` that will be upgraded as part of this upgrade\n    + vulns (array[string], required) - List of vulnerability ids that will be fixed as part of this upgrade',
                            ),
                          ),
                        }),
                      ),
                      v.description('Remediation data (if available)'),
                    ),
                    remoteRepoUrl: v.pipe(
                      v.string(),
                      v.description(
                        'The project remote repository url. Only set for projects imported via the Snyk CLI tool.',
                      ),
                    ),
                    tags: v.pipe(v.array(v.any()), v.description('List of applied tags')),
                    targetReference: v.pipe(
                      v.nullable(v.string()),
                      v.description(
                        'The identifier for which revision of the resource is scanned by Snyk. For example this may be a branch for SCM project, or a tag for a container image',
                      ),
                    ),
                    testFrequency: v.pipe(
                      v.string(),
                      v.description(
                        "The frequency of automated Snyk re-test. Can be 'daily', 'weekly or 'never'",
                      ),
                    ),
                    totalDependencies: v.pipe(
                      v.number(),
                      v.description('Number of dependencies of the project'),
                    ),
                    type: v.pipe(v.string(), v.description('The package manager of the project')),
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
    validator('param', v.object({ orgId: v.string(), projectId: v.string() })),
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
                v.partial(
                  v.object({
                    attributes: v.pipe(
                      v.partial(
                        v.object({
                          criticality: v.array(v.any()),
                          environment: v.array(v.any()),
                          lifecycle: v.array(v.any()),
                        }),
                      ),
                      v.description('Applied project attributes'),
                    ),
                    branch: v.pipe(
                      v.nullable(v.string()),
                      v.description('The monitored branch (if available)'),
                    ),
                    browseUrl: v.pipe(v.string(), v.description('URL with project overview')),
                    created: v.pipe(
                      v.string(),
                      v.description('The date that the project was created on'),
                    ),
                    hostname: v.pipe(
                      v.nullable(v.string()),
                      v.description('The hostname for a CLI project, null if not set'),
                    ),
                    id: v.pipe(v.string(), v.description('The project identifier')),
                    imageBaseImage: v.pipe(
                      v.string(),
                      v.description('For docker projects shows the base image'),
                    ),
                    imageCluster: v.pipe(
                      v.string(),
                      v.description('For Kubernetes projects shows the origin cluster name'),
                    ),
                    imageId: v.pipe(
                      v.string(),
                      v.description('For docker projects shows the ID of the image'),
                    ),
                    imagePlatform: v.pipe(
                      v.string(),
                      v.description('For docker projects shows the platform of the image'),
                    ),
                    imageTag: v.pipe(
                      v.string(),
                      v.description('For docker projects shows the tag of the image'),
                    ),
                    importingUser: v.pipe(
                      v.partial(
                        v.object({
                          email: v.pipe(v.string(), v.description('The email of the user.')),
                          id: v.pipe(v.string(), v.description('The ID of the user.')),
                          name: v.pipe(v.string(), v.description('The name of the user.')),
                          username: v.pipe(v.string(), v.description('The username of the user.')),
                        }),
                      ),
                      v.description('The user who imported the project'),
                    ),
                    isMonitored: v.pipe(
                      v.boolean(),
                      v.description(
                        'Describes if a project is currently monitored or it is de-activated',
                      ),
                    ),
                    issueCountsBySeverity: v.pipe(
                      v.partial(
                        v.object({
                          critical: v.pipe(
                            v.number(),
                            v.description('Number of critical severity vulnerabilities'),
                          ),
                          high: v.pipe(
                            v.number(),
                            v.description('Number of high severity vulnerabilities'),
                          ),
                          low: v.pipe(
                            v.number(),
                            v.description('Number of low severity vulnerabilities'),
                          ),
                          medium: v.pipe(
                            v.number(),
                            v.description('Number of medium severity vulnerabilities'),
                          ),
                        }),
                      ),
                      v.description(
                        'Number of known vulnerabilities in the project, not including ignored issues',
                      ),
                    ),
                    lastTestedDate: v.pipe(
                      v.string(),
                      v.description(
                        'The date on which the most recent test was conducted for this project',
                      ),
                    ),
                    name: v.string(),
                    origin: v.pipe(
                      v.string(),
                      v.description('The origin the project was added from'),
                    ),
                    owner: v.pipe(
                      v.nullable(v.partial(v.object({}))),
                      v.description(
                        'The user who owns the project, null if not set\n\n{\n    "id": "e713cf94-bb02-4ea0-89d9-613cce0caed2",\n    "name": "example-user@snyk.io",\n    "username": "exampleUser",\n    "email": "example-user@snyk.io"\n}',
                      ),
                    ),
                    readOnly: v.pipe(
                      v.boolean(),
                      v.description('Whether the project is read-only'),
                    ),
                    remediation: v.pipe(
                      v.partial(
                        v.object({
                          patch: v.pipe(
                            v.partial(v.object({})),
                            v.description(
                              'Recommended patches to apply to the project\n\n(object)\n   paths (array) - List of paths to the vulnerable dependency that can be patched',
                            ),
                          ),
                          pin: v.pipe(
                            v.partial(v.object({})),
                            v.description(
                              'Recommended pins to apply to the project (Python only)\n\n(object)\n    + upgradeTo (string, required) - `package@version` to upgrade to\n    + vulns (array[string], required) - List of vulnerability ids that will be fixed as part of this upgrade\n    + isTransitive (boolean) - Describes if the dependency to be pinned is a transitive dependency',
                            ),
                          ),
                          upgrade: v.pipe(
                            v.partial(v.object({})),
                            v.description(
                              'Recommended upgrades to apply to the project\n\n(object)\n    + upgradeTo (string, required) - `package@version` to upgrade to\n    + upgrades (array[string], required) -  List of `package@version` that will be upgraded as part of this upgrade\n    + vulns (array[string], required) - List of vulnerability ids that will be fixed as part of this upgrade',
                            ),
                          ),
                        }),
                      ),
                      v.description('Remediation data (if available)'),
                    ),
                    remoteRepoUrl: v.pipe(
                      v.string(),
                      v.description(
                        'The project remote repository url. Only set for projects imported via the Snyk CLI tool.',
                      ),
                    ),
                    tags: v.pipe(v.array(v.any()), v.description('List of applied tags')),
                    targetReference: v.pipe(
                      v.nullable(v.string()),
                      v.description(
                        'The identifier for which revision of the resource is scanned by Snyk. For example this may be a branch for SCM project, or a tag for a container image',
                      ),
                    ),
                    testFrequency: v.pipe(
                      v.string(),
                      v.description(
                        "The frequency of automated Snyk re-test. Can be 'daily', 'weekly or 'never'",
                      ),
                    ),
                    totalDependencies: v.pipe(
                      v.number(),
                      v.description('Number of dependencies of the project'),
                    ),
                    type: v.pipe(v.string(), v.description('The package manager of the project')),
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
    validator('param', v.object({ orgId: v.string(), projectId: v.string() })),
    validator(
      'json',
      v.pipe(
        v.partial(
          v.object({
            branch: v.pipe(
              v.string(),
              v.description('The branch that this project should be monitoring'),
            ),
            owner: v.pipe(
              v.partial(
                v.object({
                  id: v.pipe(v.string(), v.description('A user to assign as the project owner.')),
                }),
              ),
              v.description(
                'Set to `null` to remove all ownership. User must be a member of the same organization as the project.',
              ),
            ),
          }),
        ),
        v.metadata({
          examples: [{ branch: 'main', owner: { id: '1acd4d09-5602-4d04-9640-045fe928aaea' } }],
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
    validator('param', v.object({ orgId: v.string(), projectId: v.string() })),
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
    validator('param', v.object({ orgId: v.string(), projectId: v.string() })),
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
                v.partial(
                  v.object({
                    issues: v.pipe(
                      v.array(
                        v.object({
                          fixInfo: v.optional(
                            v.pipe(
                              v.partial(
                                v.object({
                                  fixedIn: v.pipe(
                                    v.array(v.any()),
                                    v.description(
                                      'The set of versions in which this issue has been fixed. If the issue spanned multiple versions (i.e. `1.x` and `2.x`) then there will be multiple `fixedIn` entries',
                                    ),
                                  ),
                                  isFixable: v.pipe(
                                    v.boolean(),
                                    v.description(
                                      "Whether all of the issue's paths are fixable. Paths that are already patched are not considered fixable unless they have an alternative remediation (e.g. pinning or upgrading). An upgrade path where the only changes are in transitive dependencies is only considered fixable if the package manager supports it.",
                                    ),
                                  ),
                                  isPartiallyFixable: v.pipe(
                                    v.boolean(),
                                    v.description(
                                      "Whether any of the issue's paths can be fixed. Paths that are already patched are not considered fixable unless they have an alternative remediation (e.g. pinning or upgrading).  An upgrade path where the only changes are in transitive dependencies is only considered fixable if the package manager supports it.",
                                    ),
                                  ),
                                  isPatchable: v.pipe(
                                    v.boolean(),
                                    v.description("Whether all the of issue's paths are patchable"),
                                  ),
                                  isPinnable: v.pipe(
                                    v.boolean(),
                                    v.description(
                                      'Whether the issue can be fixed by pinning a transitive',
                                    ),
                                  ),
                                  isUpgradable: v.pipe(
                                    v.boolean(),
                                    v.description(
                                      "Whether all of the issue's paths are upgradable",
                                    ),
                                  ),
                                  nearestFixedInVersion: v.pipe(
                                    v.string(),
                                    v.description(
                                      'Nearest version which includes a fix for the issue. This is populated for container projects only.',
                                    ),
                                  ),
                                }),
                              ),
                              v.description(
                                'Information about fix/upgrade/pinnable options for the issue (Non-IaC projects only)',
                              ),
                            ),
                          ),
                          id: v.pipe(v.string(), v.description('The identifier of the issue')),
                          ignoreReasons: v.optional(
                            v.pipe(
                              v.array(v.any()),
                              v.description('The list of reasons why the issue was ignored'),
                            ),
                          ),
                          introducedThrough: v.optional(
                            v.pipe(
                              v.array(v.any()),
                              v.description(
                                'The list of what introduced the issue (it is available only for container project with Dockerfile)',
                              ),
                            ),
                          ),
                          isIgnored: v.pipe(
                            v.boolean(),
                            v.description('Whether the issue has been ignored'),
                          ),
                          isPatched: v.pipe(
                            v.boolean(),
                            v.description(
                              'Whether the issue has been patched (Non-IaC projects only)',
                            ),
                          ),
                          issueData: v.pipe(
                            v.strictObject({
                              CVSSv3: v.pipe(
                                v.string(),
                                v.description(
                                  'The CVSS v3 string that signifies how the CVSS score was calculated (Non-IaC projects only)',
                                ),
                              ),
                              credit: v.pipe(
                                v.array(v.any()),
                                v.description(
                                  'The list of people responsible for first uncovering or reporting the issue (Non-IaC projects only)',
                                ),
                              ),
                              cvssScore: v.pipe(
                                v.number(),
                                v.description(
                                  'The CVSS score that results from running the CVSSv3 string (Non-IaC projects only)',
                                ),
                              ),
                              description: v.string(),
                              disclosureTime: v.pipe(
                                v.string(),
                                v.description(
                                  'The date that the vulnerability was first disclosed',
                                ),
                              ),
                              exploitMaturity: v.pipe(
                                v.string(),
                                v.description('The exploit maturity of the issue'),
                              ),
                              id: v.pipe(v.string(), v.description('The identifier of the issue')),
                              identifiers: v.pipe(
                                v.partial(
                                  v.object({
                                    CVE: v.pipe(
                                      v.array(v.any()),
                                      v.description('Common Vulnerability Enumeration identifiers'),
                                    ),
                                    CWE: v.pipe(
                                      v.array(v.any()),
                                      v.description('Common Weakness Enumeration identifiers'),
                                    ),
                                    OSVDB: v.pipe(
                                      v.array(v.any()),
                                      v.description(
                                        'Identifiers assigned by the Open Source Vulnerability Database (OSVDB)',
                                      ),
                                    ),
                                  }),
                                ),
                                v.description(
                                  'External identifiers assigned to the issue (Non-IaC projects only)',
                                ),
                              ),
                              isMaliciousPackage: v.pipe(
                                v.boolean(),
                                v.description(
                                  'Whether the issue is intentional, indicating a malicious package',
                                ),
                              ),
                              language: v.pipe(
                                v.string(),
                                v.description('The language of the issue (Non-IaC projects only)'),
                              ),
                              nearestFixedInVersion: v.pipe(
                                v.string(),
                                v.description(
                                  'Nearest version which includes a fix for the issue. This is populated for container projects only. (Non-IaC projects only)',
                                ),
                              ),
                              originalSeverity: v.pipe(
                                v.string(),
                                v.description(
                                  'The original severity status of the issue, as retrieved from Snyk Vulnerability database, before policies are applied',
                                ),
                              ),
                              patches: v.pipe(
                                v.array(v.any()),
                                v.description(
                                  'A list of patches available for the given issue (Non-IaC projects only)',
                                ),
                              ),
                              path: v.pipe(
                                v.string(),
                                v.description(
                                  'Path to the resource property violating the policy within the scanned project. (IaC projects only)',
                                ),
                              ),
                              publicationTime: v.pipe(
                                v.string(),
                                v.description(
                                  'The date that the vulnerability was first published by Snyk (Non-IaC projects only)',
                                ),
                              ),
                              semver: v.pipe(
                                v.partial(
                                  v.object({
                                    unaffected: v.pipe(
                                      v.string(),
                                      v.description('The ranges that are unaffected by the issue'),
                                    ),
                                    vulnerable: v.pipe(
                                      v.array(v.any()),
                                      v.description(
                                        'The ranges that are vulnerable to the issue. May be an array or a string.',
                                      ),
                                    ),
                                  }),
                                ),
                                v.description(
                                  'The ranges that are vulnerable and unaffected by the issue (Non-IaC projects only)',
                                ),
                              ),
                              severity: v.pipe(
                                v.string(),
                                v.description(
                                  'The severity status of the issue, after policies are applied',
                                ),
                              ),
                              title: v.pipe(v.string(), v.description('The issue title')),
                              url: v.pipe(
                                v.string(),
                                v.description(
                                  'URL to a page containing information about the issue',
                                ),
                              ),
                              violatedPolicyPublicId: v.pipe(
                                v.string(),
                                v.description(
                                  'The ID of the violated policy in the issue (IaC projects only)',
                                ),
                              ),
                            }),
                            v.description('The details of the issue'),
                          ),
                          issueType: v.pipe(
                            v.string(),
                            v.description(
                              "type of the issue ('vuln', 'license' or 'configuration')",
                            ),
                          ),
                          links: v.optional(
                            v.pipe(
                              v.partial(
                                v.object({
                                  paths: v.pipe(
                                    v.string(),
                                    v.description(
                                      'The URL for the dependency paths that introduce this issue',
                                    ),
                                  ),
                                }),
                              ),
                              v.description(
                                'Onward links from this record (Non-IaC projects only)',
                              ),
                            ),
                          ),
                          pkgName: v.pipe(
                            v.string(),
                            v.description('The package name (Non-IaC projects only)'),
                          ),
                          pkgVersions: v.pipe(
                            v.array(v.string()),
                            v.description(
                              'List of affected package versions (Non-IaC projects only)',
                            ),
                          ),
                          priority: v.optional(
                            v.pipe(
                              v.partial(
                                v.object({
                                  factors: v.pipe(
                                    v.array(v.any()),
                                    v.description(
                                      'The list of factors that contributed to the priority of the issue',
                                    ),
                                  ),
                                  score: v.pipe(
                                    v.number(),
                                    v.description('The priority score of the issue'),
                                  ),
                                }),
                              ),
                              v.description(
                                'Information about the priority of the issue (Non-IaC projects only)',
                              ),
                            ),
                          ),
                        }),
                      ),
                      v.description('An array of identified issues'),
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
    validator('param', v.object({ orgId: v.string(), projectId: v.string() })),
    validator(
      'json',
      v.pipe(
        v.partial(
          v.object({
            filters: v.partial(
              v.object({
                exploitMaturity: v.pipe(
                  v.array(v.any()),
                  v.description(
                    'The exploit maturity levels of issues to filter the results by (Non-IaC projects only)',
                  ),
                ),
                ignored: v.pipe(
                  v.boolean(),
                  v.description(
                    'If set to `true`, only include issues which are ignored, if set to `false`, only include issues which are not ignored',
                  ),
                ),
                patched: v.pipe(
                  v.boolean(),
                  v.description(
                    'If set to `true`, only include issues which are patched, if set to `false`, only include issues which are not patched (Non-IaC projects only)',
                  ),
                ),
                priority: v.pipe(
                  v.partial(
                    v.object({
                      score: v.pipe(
                        v.partial(v.object({ max: v.number(), min: v.number() })),
                        v.description(
                          'Include issues where the priority score is between min and max',
                        ),
                      ),
                    }),
                  ),
                  v.description('The priority to filter the issues by (Non-IaC projects only)'),
                ),
                severities: v.pipe(
                  v.array(v.any()),
                  v.description('The severity levels of issues to filter the results by'),
                ),
                types: v.pipe(
                  v.array(v.any()),
                  v.description(
                    'The type of issues to filter the results by (Non-IaC projects only)',
                  ),
                ),
              }),
            ),
            includeDescription: v.pipe(
              v.boolean(),
              v.description(
                "If set to `true`, Include issue's description, if set to `false` (by default), it won't (Non-IaC projects only)",
              ),
            ),
            includeIntroducedThrough: v.pipe(
              v.boolean(),
              v.description(
                "If set to `true`, Include issue's introducedThrough, if set to `false` (by default), it won't. It's for container only projects (Non-IaC projects only)",
              ),
            ),
          }),
        ),
        v.metadata({ examples: [{ includeDescription: false, includeIntroducedThrough: false }] }),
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
                v.partial(
                  v.object({
                    attributes: v.pipe(
                      v.partial(
                        v.object({
                          criticality: v.array(v.any()),
                          environment: v.array(v.any()),
                          lifecycle: v.array(v.any()),
                        }),
                      ),
                      v.description('Attributes now applied to the project'),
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
    validator('param', v.object({ orgId: v.string(), projectId: v.string() })),
    validator(
      'json',
      v.pipe(
        v.partial(
          v.object({
            criticality: v.array(v.any()),
            environment: v.array(v.any()),
            lifecycle: v.array(v.any()),
          }),
        ),
        v.metadata({
          examples: [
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
    validator('param', v.object({ orgId: v.string(), projectId: v.string() })),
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
                v.object({
                  depGraph: v.pipe(
                    v.object({
                      graph: v.pipe(
                        v.object({
                          nodes: v.optional(
                            v.pipe(
                              v.array(
                                v.object({
                                  deps: v.pipe(
                                    v.array(
                                      v.object({
                                        nodeId: v.pipe(
                                          v.string(),
                                          v.description('The id of the node'),
                                        ),
                                      }),
                                    ),
                                    v.description(
                                      'A list of the direct dependencies of the package',
                                    ),
                                  ),
                                  nodeId: v.pipe(
                                    v.string(),
                                    v.description('The internal id of the node'),
                                  ),
                                  pkgId: v.pipe(v.string(), v.description('The id of the package')),
                                }),
                              ),
                              v.description('A list of the first-level packages'),
                            ),
                          ),
                          rootNodeId: v.pipe(
                            v.string(),
                            v.description('The internal id of the root node'),
                          ),
                        }),
                        v.description('A directional graph of the packages in the project'),
                      ),
                      pkgManager: v.pipe(
                        v.object({
                          name: v.pipe(
                            v.string(),
                            v.description('The name of the package manager'),
                          ),
                          repositories: v.optional(v.array(v.object({ alias: v.string() }))),
                          version: v.optional(
                            v.pipe(v.string(), v.description('The version of the package manager')),
                          ),
                        }),
                        v.description('The package manager of the project'),
                      ),
                      pkgs: v.pipe(
                        v.array(
                          v.object({
                            id: v.pipe(v.string(), v.description('The internal id of the package')),
                            info: v.object({
                              name: v.pipe(v.string(), v.description('The name of the package')),
                              version: v.optional(
                                v.pipe(v.string(), v.description('The version of the package')),
                              ),
                            }),
                          }),
                        ),
                        v.description('A list of dependencies in the project'),
                      ),
                      schemaVersion: v.pipe(
                        v.string(),
                        v.description('The scheme version of the depGraph object'),
                      ),
                    }),
                    v.description('The dependency-graph object'),
                  ),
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
    validator('param', v.object({ orgId: v.string(), projectId: v.string() })),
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
                v.partial(
                  v.object({
                    snapshots: v.pipe(
                      v.array(
                        v.object({
                          created: v.pipe(
                            v.string(),
                            v.description('The date that the snapshot was taken'),
                          ),
                          id: v.pipe(v.string(), v.description('The snapshot identifier')),
                          imageBaseImage: v.optional(v.string()),
                          imageId: v.optional(v.string()),
                          imagePlatform: v.optional(v.string()),
                          imageTag: v.optional(v.string()),
                          issueCounts: v.pipe(
                            v.partial(
                              v.object({
                                license: v.object({
                                  critical: v.pipe(
                                    v.number(),
                                    v.description('Number of critical severity vulnerabilities'),
                                  ),
                                  high: v.pipe(
                                    v.number(),
                                    v.description('Number of high severity vulnerabilities'),
                                  ),
                                  low: v.pipe(
                                    v.number(),
                                    v.description('Number of low severity vulnerabilities'),
                                  ),
                                  medium: v.pipe(
                                    v.number(),
                                    v.description('Number of medium severity vulnerabilities'),
                                  ),
                                }),
                                sast: v.object({
                                  critical: v.pipe(
                                    v.number(),
                                    v.description('Number of critical severity vulnerabilities'),
                                  ),
                                  high: v.pipe(
                                    v.number(),
                                    v.description('Number of high severity vulnerabilities'),
                                  ),
                                  low: v.pipe(
                                    v.number(),
                                    v.description('Number of low severity vulnerabilities'),
                                  ),
                                  medium: v.pipe(
                                    v.number(),
                                    v.description('Number of medium severity vulnerabilities'),
                                  ),
                                }),
                                vuln: v.object({
                                  critical: v.pipe(
                                    v.number(),
                                    v.description('Number of critical severity vulnerabilities'),
                                  ),
                                  high: v.pipe(
                                    v.number(),
                                    v.description('Number of high severity vulnerabilities'),
                                  ),
                                  low: v.pipe(
                                    v.number(),
                                    v.description('Number of low severity vulnerabilities'),
                                  ),
                                  medium: v.pipe(
                                    v.number(),
                                    v.description('Number of medium severity vulnerabilities'),
                                  ),
                                }),
                              }),
                            ),
                            v.description(
                              'Number of known vulnerabilities in the project, not including ignored issues',
                            ),
                          ),
                          method: v.optional(
                            v.pipe(
                              v.picklist(['api', 'cli', 'recurring', 'web', 'web-test', 'wizard']),
                              v.description('The method by which this snapshot was created.'),
                            ),
                          ),
                          totalDependencies: v.pipe(
                            v.number(),
                            v.description('Number of dependencies of the project'),
                          ),
                        }),
                      ),
                      v.description(
                        "A list of the project's snapshots, ordered according to date (latest first).",
                      ),
                    ),
                    total: v.pipe(v.number(), v.description('The total number of results')),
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
    validator('param', v.object({ orgId: v.string(), projectId: v.string() })),
    validator(
      'query',
      v.partial(
        v.object({
          perPage: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
            v.metadata({ type: 'number' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.finite(),
          ),
          page: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
            v.metadata({ type: 'number' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.finite(),
          ),
        }),
      ),
    ),
    validator(
      'json',
      v.pipe(
        v.partial(
          v.object({
            filters: v.partial(
              v.object({
                imageId: v.pipe(
                  v.string(),
                  v.description('For container projects, filter by the ID of the image'),
                ),
              }),
            ),
          }),
        ),
        v.metadata({
          examples: [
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
                v.partial(
                  v.object({
                    issues: v.pipe(
                      v.array(
                        v.object({
                          fixInfo: v.optional(
                            v.pipe(
                              v.partial(
                                v.object({
                                  fixedIn: v.pipe(
                                    v.array(v.any()),
                                    v.description(
                                      'The set of versions in which this issue has been fixed. If the issue spanned multiple versions (i.e. `1.x` and `2.x`) then there will be multiple `fixedIn` entries',
                                    ),
                                  ),
                                  isFixable: v.pipe(
                                    v.boolean(),
                                    v.description(
                                      "Whether all of the issue's paths are fixable. Paths that are already patched are not considered fixable unless they have an alternative remediation (e.g. pinning or upgrading). An upgrade path where the only changes are in transitive dependencies is only considered fixable if the package manager supports it.",
                                    ),
                                  ),
                                  isPartiallyFixable: v.pipe(
                                    v.boolean(),
                                    v.description(
                                      "Whether any of the issue's paths can be fixed. Paths that are already patched are not considered fixable unless they have an alternative remediation (e.g. pinning or upgrading).  An upgrade path where the only changes are in transitive dependencies is only considered fixable if the package manager supports it.",
                                    ),
                                  ),
                                  isPatchable: v.pipe(
                                    v.boolean(),
                                    v.description("Whether all the of issue's paths are patchable"),
                                  ),
                                  isPinnable: v.pipe(
                                    v.boolean(),
                                    v.description(
                                      'Whether the issue can be fixed by pinning a transitive',
                                    ),
                                  ),
                                  isUpgradable: v.pipe(
                                    v.boolean(),
                                    v.description(
                                      "Whether all of the issue's paths are upgradable",
                                    ),
                                  ),
                                  nearestFixedInVersion: v.pipe(
                                    v.string(),
                                    v.description(
                                      'Nearest version which includes a fix for the issue. This is populated for container projects only.',
                                    ),
                                  ),
                                }),
                              ),
                              v.description(
                                'Information about fix/upgrade/pinnable options for the issue (Non-IaC projects only)',
                              ),
                            ),
                          ),
                          id: v.pipe(v.string(), v.description('The identifier of the issue')),
                          ignoreReasons: v.optional(
                            v.pipe(
                              v.array(v.any()),
                              v.description('The list of reasons why the issue was ignored'),
                            ),
                          ),
                          introducedThrough: v.optional(
                            v.pipe(
                              v.array(v.any()),
                              v.description(
                                'The list of what introduced the issue (it is available only for container project with Dockerfile)',
                              ),
                            ),
                          ),
                          isIgnored: v.pipe(
                            v.boolean(),
                            v.description('Whether the issue has been ignored'),
                          ),
                          isPatched: v.pipe(
                            v.boolean(),
                            v.description(
                              'Whether the issue has been patched (Non-IaC projects only)',
                            ),
                          ),
                          issueData: v.pipe(
                            v.strictObject({
                              CVSSv3: v.pipe(
                                v.string(),
                                v.description(
                                  'The CVSS v3 string that signifies how the CVSS score was calculated (Non-IaC projects only)',
                                ),
                              ),
                              credit: v.pipe(
                                v.array(v.any()),
                                v.description(
                                  'The list of people responsible for first uncovering or reporting the issue (Non-IaC projects only)',
                                ),
                              ),
                              cvssScore: v.pipe(
                                v.number(),
                                v.description(
                                  'The CVSS score that results from running the CVSSv3 string (Non-IaC projects only)',
                                ),
                              ),
                              description: v.string(),
                              disclosureTime: v.pipe(
                                v.string(),
                                v.description(
                                  'The date that the vulnerability was first disclosed',
                                ),
                              ),
                              exploitMaturity: v.pipe(
                                v.string(),
                                v.description('The exploit maturity of the issue'),
                              ),
                              id: v.pipe(v.string(), v.description('The identifier of the issue')),
                              identifiers: v.pipe(
                                v.partial(
                                  v.object({
                                    CVE: v.pipe(
                                      v.array(v.any()),
                                      v.description('Common Vulnerability Enumeration identifiers'),
                                    ),
                                    CWE: v.pipe(
                                      v.array(v.any()),
                                      v.description('Common Weakness Enumeration identifiers'),
                                    ),
                                    OSVDB: v.pipe(
                                      v.array(v.any()),
                                      v.description(
                                        'Identifiers assigned by the Open Source Vulnerability Database (OSVDB)',
                                      ),
                                    ),
                                  }),
                                ),
                                v.description(
                                  'External identifiers assigned to the issue (Non-IaC projects only)',
                                ),
                              ),
                              isMaliciousPackage: v.pipe(
                                v.boolean(),
                                v.description(
                                  'Whether the issue is intentional, indicating a malicious package',
                                ),
                              ),
                              language: v.pipe(
                                v.string(),
                                v.description('The language of the issue (Non-IaC projects only)'),
                              ),
                              nearestFixedInVersion: v.pipe(
                                v.string(),
                                v.description(
                                  'Nearest version which includes a fix for the issue. This is populated for container projects only. (Non-IaC projects only)',
                                ),
                              ),
                              originalSeverity: v.pipe(
                                v.string(),
                                v.description(
                                  'The original severity status of the issue, as retrieved from Snyk Vulnerability database, before policies are applied',
                                ),
                              ),
                              patches: v.pipe(
                                v.array(v.any()),
                                v.description(
                                  'A list of patches available for the given issue (Non-IaC projects only)',
                                ),
                              ),
                              path: v.pipe(
                                v.string(),
                                v.description(
                                  'Path to the resource property violating the policy within the scanned project. (IaC projects only)',
                                ),
                              ),
                              publicationTime: v.pipe(
                                v.string(),
                                v.description(
                                  'The date that the vulnerability was first published by Snyk (Non-IaC projects only)',
                                ),
                              ),
                              semver: v.pipe(
                                v.partial(
                                  v.object({
                                    unaffected: v.pipe(
                                      v.string(),
                                      v.description('The ranges that are unaffected by the issue'),
                                    ),
                                    vulnerable: v.pipe(
                                      v.array(v.any()),
                                      v.description(
                                        'The ranges that are vulnerable to the issue. May be an array or a string.',
                                      ),
                                    ),
                                  }),
                                ),
                                v.description(
                                  'The ranges that are vulnerable and unaffected by the issue (Non-IaC projects only)',
                                ),
                              ),
                              severity: v.pipe(
                                v.string(),
                                v.description(
                                  'The severity status of the issue, after policies are applied',
                                ),
                              ),
                              title: v.pipe(v.string(), v.description('The issue title')),
                              url: v.pipe(
                                v.string(),
                                v.description(
                                  'URL to a page containing information about the issue',
                                ),
                              ),
                              violatedPolicyPublicId: v.pipe(
                                v.string(),
                                v.description(
                                  'The ID of the violated policy in the issue (IaC projects only)',
                                ),
                              ),
                            }),
                            v.description('The details of the issue'),
                          ),
                          issueType: v.pipe(
                            v.string(),
                            v.description(
                              "type of the issue ('vuln', 'license' or 'configuration')",
                            ),
                          ),
                          links: v.optional(
                            v.pipe(
                              v.partial(
                                v.object({
                                  paths: v.pipe(
                                    v.string(),
                                    v.description(
                                      'The URL for the dependency paths that introduce this issue',
                                    ),
                                  ),
                                }),
                              ),
                              v.description(
                                'Onward links from this record (Non-IaC projects only)',
                              ),
                            ),
                          ),
                          pkgName: v.pipe(
                            v.string(),
                            v.description('The package name (Non-IaC projects only)'),
                          ),
                          pkgVersions: v.pipe(
                            v.array(v.string()),
                            v.description(
                              'List of affected package versions (Non-IaC projects only)',
                            ),
                          ),
                          priority: v.optional(
                            v.pipe(
                              v.partial(
                                v.object({
                                  factors: v.pipe(
                                    v.array(v.any()),
                                    v.description(
                                      'The list of factors that contributed to the priority of the issue',
                                    ),
                                  ),
                                  score: v.pipe(
                                    v.number(),
                                    v.description('The priority score of the issue'),
                                  ),
                                }),
                              ),
                              v.description(
                                'Information about the priority of the issue (Non-IaC projects only)',
                              ),
                            ),
                          ),
                        }),
                      ),
                      v.description('An array of identified issues'),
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
      v.object({ orgId: v.string(), projectId: v.string(), snapshotId: v.string() }),
    ),
    validator(
      'json',
      v.pipe(
        v.partial(
          v.object({
            filters: v.partial(
              v.object({
                exploitMaturity: v.pipe(
                  v.array(v.any()),
                  v.description(
                    'The exploit maturity levels of issues to filter the results by (Non-IaC projects only)',
                  ),
                ),
                ignored: v.pipe(
                  v.boolean(),
                  v.description(
                    'If set to `true`, only include issues which are ignored, if set to `false`, only include issues which are not ignored',
                  ),
                ),
                patched: v.pipe(
                  v.boolean(),
                  v.description(
                    'If set to `true`, only include issues which are patched, if set to `false`, only include issues which are not patched (Non-IaC projects only)',
                  ),
                ),
                priority: v.pipe(
                  v.partial(
                    v.object({
                      score: v.pipe(
                        v.partial(v.object({ max: v.number(), min: v.number() })),
                        v.description(
                          'Include issues where the priority score is between min and max',
                        ),
                      ),
                    }),
                  ),
                  v.description('The priority to filter the issues by (Non-IaC projects only)'),
                ),
                severities: v.pipe(
                  v.array(v.any()),
                  v.description('The severity levels of issues to filter the results by'),
                ),
                types: v.pipe(
                  v.array(v.any()),
                  v.description(
                    'The type of issues to filter the results by (Non-IaC projects only)',
                  ),
                ),
              }),
            ),
            includeDescription: v.pipe(
              v.boolean(),
              v.description(
                "If set to `true`, Include issue's description, if set to `false` (by default), it won't (Non-IaC projects only)",
              ),
            ),
            includeIntroducedThrough: v.pipe(
              v.boolean(),
              v.description(
                "If set to `true`, Include issue's introducedThrough, if set to `false` (by default), it won't. It's for container only projects (Non-IaC projects only)",
              ),
            ),
          }),
        ),
        v.metadata({ examples: [{ includeDescription: false, includeIntroducedThrough: false }] }),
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
                v.partial(
                  v.object({
                    links: v.pipe(
                      v.partial(
                        v.object({
                          last: v.pipe(
                            v.string(),
                            v.description('The URL of the last page of paths for the issue'),
                          ),
                          next: v.pipe(
                            v.string(),
                            v.description(
                              'The URL of the next page of paths for the issue, if not on the last page',
                            ),
                          ),
                          prev: v.pipe(
                            v.string(),
                            v.description(
                              'The URL of the previous page of paths for the issue, if not on the first page',
                            ),
                          ),
                        }),
                      ),
                      v.description('Onward links from this record'),
                    ),
                    paths: v.pipe(
                      v.array(
                        v.array(
                          v.partial(
                            v.object({
                              fixVersion: v.pipe(
                                v.string(),
                                v.description(
                                  'The version to upgrade the package to in order to resolve the issue. This will only appear on the first element of the path, and only if the issue can be fixed by upgrading packages. Note that if the fix requires upgrading transitive dependencies, `fixVersion` will be the same as `version`.',
                                ),
                              ),
                              name: v.pipe(v.string(), v.description('The package name')),
                              version: v.pipe(v.string(), v.description('The package version')),
                            }),
                          ),
                        ),
                      ),
                      v.description('A list of the dependency paths that introduce the issue'),
                    ),
                    snapshotId: v.pipe(
                      v.string(),
                      v.description(
                        'The identifier of the snapshot for which the paths have been found',
                      ),
                    ),
                    total: v.pipe(v.number(), v.description('The total number of results')),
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
      v.object({
        orgId: v.string(),
        projectId: v.string(),
        snapshotId: v.string(),
        issueId: v.string(),
      }),
    ),
    validator(
      'query',
      v.object({
        perPage: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
              v.metadata({ type: 'number' }),
              v.transform((input) => Number(input)),
              v.number(),
              v.finite(),
            ),
            '100',
          ),
          v.metadata({ default: 100 }),
        ),
        page: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
              v.metadata({ type: 'number' }),
              v.transform((input) => Number(input)),
              v.number(),
              v.finite(),
            ),
            '1',
          ),
          v.metadata({ default: 1 }),
        ),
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
    validator('param', v.object({ orgId: v.string(), projectId: v.string(), issueId: v.string() })),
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
              schema: resolver(v.array(v.any())),
            },
          },
          description: 'OK',
          headers: {},
        },
      },
      summary: 'Replace ignores',
      tags: ['Projects'],
    }),
    validator('param', v.object({ orgId: v.string(), projectId: v.string(), issueId: v.string() })),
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
    validator('param', v.object({ orgId: v.string(), projectId: v.string(), issueId: v.string() })),
    validator(
      'json',
      v.pipe(
        v.object({
          disregardIfFixable: v.pipe(
            v.boolean(),
            v.description('Only ignore the issue if no upgrade or patch is available.'),
          ),
          expires: v.optional(
            v.pipe(
              v.string(),
              v.description('The timestamp that the issue will no longer be ignored.'),
            ),
          ),
          ignorePath: v.optional(
            v.pipe(
              v.string(),
              v.description('The path to ignore (default is `*` which represents all paths).'),
            ),
          ),
          reason: v.optional(
            v.pipe(v.string(), v.description('The reason that the issue was ignored.')),
          ),
          reasonType: v.pipe(
            v.picklist(['not-vulnerable', 'wont-fix', 'temporary-ignore']),
            v.description('The classification of the ignore.'),
          ),
        }),
        v.metadata({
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
    validator('param', v.object({ orgId: v.string(), projectId: v.string(), issueId: v.string() })),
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
    validator('param', v.object({ orgId: v.string(), projectId: v.string() })),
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
                v.partial(
                  v.object({
                    jiraIssue: v.pipe(
                      v.partial(
                        v.object({
                          id: v.pipe(v.string(), v.description('The id of the issue in Jira.')),
                          key: v.pipe(v.string(), v.description('The key of the issue in Jira.')),
                        }),
                      ),
                      v.description('The details about the jira issue.'),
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
    validator('param', v.object({ issueId: v.string(), orgId: v.string(), projectId: v.string() })),
    validator(
      'json',
      v.pipe(
        v.partial(
          v.object({
            fields: v.partial(
              v.object({
                issuetype: v.pipe(
                  v.partial(v.object({})),
                  v.description(
                    'See https://developer.atlassian.com/cloud/jira/platform/rest/v3/api-group-issues/#api-rest-api-3-issue-post for details of what to send as fields.',
                  ),
                ),
                project: v.pipe(
                  v.partial(v.object({})),
                  v.description(
                    'See https://developer.atlassian.com/cloud/jira/platform/rest/v3/api-group-issues/#api-rest-api-3-issue-post for details of what to send as fields.',
                  ),
                ),
                summary: v.pipe(
                  v.string(),
                  v.description(
                    'See https://developer.atlassian.com/cloud/jira/platform/rest/v3/api-group-issues/#api-rest-api-3-issue-post for details of what to send as fields.',
                  ),
                ),
              }),
            ),
          }),
        ),
        v.metadata({ examples: [{ fields: { issuetype: {}, project: {}, summary: '' } }] }),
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
                v.partial(
                  v.object({
                    links: v.pipe(
                      v.partial(
                        v.object({
                          last: v.pipe(
                            v.string(),
                            v.description('The URL of the last page of paths for the issue'),
                          ),
                          next: v.pipe(
                            v.string(),
                            v.description(
                              'The URL of the next page of paths for the issue, if not on the last page',
                            ),
                          ),
                          prev: v.pipe(
                            v.string(),
                            v.description(
                              'The URL of the previous page of paths for the issue, if not on the first page',
                            ),
                          ),
                        }),
                      ),
                      v.description('Onward links from this record'),
                    ),
                    paths: v.pipe(
                      v.array(
                        v.array(
                          v.partial(
                            v.object({
                              fixVersion: v.pipe(
                                v.string(),
                                v.description(
                                  'The version to upgrade the package to in order to resolve the issue. This will only appear on the first element of the path, and only if the issue can be fixed by upgrading packages. Note that if the fix requires upgrading transitive dependencies, `fixVersion` will be the same as `version`.',
                                ),
                              ),
                              name: v.pipe(v.string(), v.description('The package name')),
                              version: v.pipe(v.string(), v.description('The package version')),
                            }),
                          ),
                        ),
                      ),
                      v.description('A list of the dependency paths that introduce the issue'),
                    ),
                    snapshotId: v.pipe(
                      v.string(),
                      v.description(
                        'The identifier of the snapshot for which the paths have been found',
                      ),
                    ),
                    total: v.pipe(v.number(), v.description('The total number of results')),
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
    validator('param', v.object({ orgId: v.string(), projectId: v.string(), issueId: v.string() })),
    validator(
      'query',
      v.object({
        snapshotId: v.optional(v.string(), 'latest'),
        perPage: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
              v.metadata({ type: 'number' }),
              v.transform((input) => Number(input)),
              v.number(),
              v.finite(),
            ),
            '100',
          ),
          v.metadata({ default: 100 }),
        ),
        page: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
              v.metadata({ type: 'number' }),
              v.transform((input) => Number(input)),
              v.number(),
              v.finite(),
            ),
            '1',
          ),
          v.metadata({ default: 1 }),
        ),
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
    validator('param', v.object({ orgId: v.string(), projectId: v.string() })),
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
    validator('param', v.object({ orgId: v.string(), projectId: v.string() })),
    validator(
      'json',
      v.pipe(
        v.partial(
          v.object({
            targetOrgId: v.pipe(
              v.string(),
              v.description(
                'The ID of the organization that the project should be moved to. The API_KEY must have group admin permissions. If the project is moved to a new group, a personal level API key is needed.',
              ),
            ),
          }),
        ),
        v.metadata({ examples: [{ targetOrgId: '4a18d42f-0706-4ad0-b127-24078731fbed' }] }),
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
                v.partial(
                  v.object({
                    autoDepUpgradeEnabled: v.pipe(
                      v.boolean(),
                      v.description(
                        'If set to `true`, Snyk will raise dependency upgrade PRs automatically.',
                      ),
                    ),
                    autoDepUpgradeIgnoredDependencies: v.pipe(
                      v.array(v.any()),
                      v.description(
                        'An array of comma-separated strings with names of dependencies you wish Snyk to ignore to upgrade.',
                      ),
                    ),
                    autoDepUpgradeLimit: v.pipe(
                      v.number(),
                      v.description('The limit on auto dependency upgrade PRs.'),
                    ),
                    autoDepUpgradeMinAge: v.pipe(
                      v.number(),
                      v.description(
                        'The age (in days) that an automatic dependency check is valid for',
                      ),
                    ),
                    autoRemediationPrs: v.pipe(
                      v.partial(
                        v.object({
                          backlogPrsEnabled: v.pipe(
                            v.boolean(),
                            v.description(
                              'If true, allows automatic remediation of newly identified issues, or older issues where a fix has been identified',
                            ),
                          ),
                          freshPrsEnabled: v.pipe(
                            v.boolean(),
                            v.description(
                              'If true, allows automatic remediation of prioritized backlog issues',
                            ),
                          ),
                          usePatchRemediation: v.pipe(
                            v.boolean(),
                            v.description('If true, allows using patched remediation'),
                          ),
                        }),
                      ),
                      v.description('Defines automatic remediation policies'),
                    ),
                    pullRequestAssignment: v.pipe(
                      v.partial(
                        v.object({
                          assignees: v.pipe(
                            v.array(v.any()),
                            v.description(
                              "an array of usernames that have contributed to the organization's project(s).",
                            ),
                          ),
                          enabled: v.pipe(
                            v.boolean(),
                            v.description(
                              "if the organization's project(s) will assign Snyk pull requests.",
                            ),
                          ),
                          type: v.pipe(
                            v.picklist(['auto', 'manual']),
                            v.description(
                              'a string representing the type of assignment your projects require.',
                            ),
                          ),
                        }),
                      ),
                      v.description('assign Snyk pull requests'),
                    ),
                    pullRequestFailOnAnyVulns: v.pipe(
                      v.boolean(),
                      v.description(
                        'If set to `true`, fail Snyk Test if the repo has any vulnerabilities. Otherwise, fail only when the PR is adding a vulnerable dependency.',
                      ),
                    ),
                    pullRequestFailOnlyForHighSeverity: v.pipe(
                      v.boolean(),
                      v.description(
                        'If set to `true`, fail Snyk Test only for high and critical severity vulnerabilities',
                      ),
                    ),
                    pullRequestTestEnabled: v.pipe(
                      v.boolean(),
                      v.description(
                        'If set to `true`, Snyk Test checks PRs for vulnerabilities.:cq',
                      ),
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
    validator('param', v.object({ orgId: v.string(), projectId: v.string() })),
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
                v.partial(
                  v.object({
                    autoDepUpgradeEnabled: v.pipe(
                      v.boolean(),
                      v.description(
                        'If set to `true`, Snyk will raise dependency upgrade PRs automatically.',
                      ),
                    ),
                    autoDepUpgradeIgnoredDependencies: v.pipe(
                      v.array(v.any()),
                      v.description(
                        'An array of comma-separated strings with names of dependencies you wish Snyk to ignore to upgrade.',
                      ),
                    ),
                    autoDepUpgradeLimit: v.pipe(
                      v.number(),
                      v.description('The limit on auto dependency upgrade PRs.'),
                    ),
                    autoDepUpgradeMinAge: v.pipe(
                      v.number(),
                      v.description(
                        'The age (in days) that an automatic dependency check is valid for',
                      ),
                    ),
                    autoRemediationPrs: v.pipe(
                      v.partial(
                        v.object({
                          backlogPrsEnabled: v.pipe(
                            v.boolean(),
                            v.description(
                              'If true, allows automatic remediation of newly identified issues, or older issues where a fix has been identified',
                            ),
                          ),
                          freshPrsEnabled: v.pipe(
                            v.boolean(),
                            v.description(
                              'If true, allows automatic remediation of prioritized backlog issues',
                            ),
                          ),
                          usePatchRemediation: v.pipe(
                            v.boolean(),
                            v.description('If true, allows using patched remediation'),
                          ),
                        }),
                      ),
                      v.description('Defines automatic remediation policies'),
                    ),
                    pullRequestAssignment: v.pipe(
                      v.partial(
                        v.object({
                          assignees: v.pipe(
                            v.array(v.any()),
                            v.description(
                              "an array of usernames that have contributed to the organization's project(s).",
                            ),
                          ),
                          enabled: v.pipe(
                            v.boolean(),
                            v.description(
                              "if the organization's project(s) will assign Snyk pull requests.",
                            ),
                          ),
                          type: v.pipe(
                            v.picklist(['auto', 'manual']),
                            v.description(
                              'a string representing the type of assignment your projects require.',
                            ),
                          ),
                        }),
                      ),
                      v.description('assign Snyk pull requests'),
                    ),
                    pullRequestFailOnAnyVulns: v.pipe(
                      v.boolean(),
                      v.description(
                        'If set to `true`, fail Snyk Test if the repo has any vulnerabilities. Otherwise, fail only when the PR is adding a vulnerable dependency.',
                      ),
                    ),
                    pullRequestFailOnlyForHighSeverity: v.pipe(
                      v.boolean(),
                      v.description(
                        'If set to `true`, fail Snyk Test only for high and critical severity vulnerabilities',
                      ),
                    ),
                    pullRequestTestEnabled: v.pipe(
                      v.boolean(),
                      v.description(
                        'If set to `true`, Snyk Test checks PRs for vulnerabilities.:cq',
                      ),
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
    validator('param', v.object({ orgId: v.string(), projectId: v.string() })),
    validator(
      'json',
      v.pipe(
        v.partial(
          v.object({
            autoDepUpgradeEnabled: v.pipe(
              v.boolean(),
              v.description(
                'If set to `true`, Snyk will raise dependency upgrade PRs automatically.',
              ),
            ),
            autoDepUpgradeIgnoredDependencies: v.pipe(
              v.array(v.any()),
              v.description(
                'An array of comma-separated strings with names of dependencies you wish Snyk to ignore to upgrade.',
              ),
            ),
            autoDepUpgradeLimit: v.pipe(
              v.number(),
              v.description('The limit on auto dependency upgrade PRs.'),
            ),
            autoDepUpgradeMinAge: v.pipe(
              v.number(),
              v.description('The age (in days) that an automatic dependency check is valid for'),
            ),
            autoRemediationPrs: v.pipe(
              v.partial(
                v.object({
                  backlogPrsEnabled: v.pipe(
                    v.boolean(),
                    v.description(
                      'If true, allows automatic remediation of newly identified issues, or older issues where a fix has been identified',
                    ),
                  ),
                  freshPrsEnabled: v.pipe(
                    v.boolean(),
                    v.description(
                      'If true, allows automatic remediation of prioritized backlog issues',
                    ),
                  ),
                  usePatchRemediation: v.pipe(
                    v.boolean(),
                    v.description('If true, allows using patched remediation'),
                  ),
                }),
              ),
              v.description('Defines automatic remediation policies'),
            ),
            pullRequestAssignment: v.pipe(
              v.partial(
                v.object({
                  assignees: v.pipe(
                    v.array(v.any()),
                    v.description(
                      "an array of usernames that have contributed to the organization's project(s).",
                    ),
                  ),
                  enabled: v.pipe(
                    v.boolean(),
                    v.description(
                      "if the organization's project(s) will assign Snyk pull requests.",
                    ),
                  ),
                  type: v.pipe(
                    v.picklist(['auto', 'manual']),
                    v.description(
                      'a string representing the type of assignment your projects require.',
                    ),
                  ),
                }),
              ),
              v.description('assign Snyk pull requests'),
            ),
            pullRequestFailOnAnyVulns: v.pipe(
              v.boolean(),
              v.description(
                'If set to `true`, fail Snyk Test if the repo has any vulnerabilities. Otherwise, fail only when the PR is adding a vulnerable dependency.',
              ),
            ),
            pullRequestFailOnlyForHighSeverity: v.pipe(
              v.boolean(),
              v.description(
                'If set to `true`, fail Snyk Test only for high and critical severity vulnerabilities',
              ),
            ),
            pullRequestTestEnabled: v.pipe(
              v.boolean(),
              v.description('If set to `true`, Snyk Test checks PRs for vulnerabilities.:cq'),
            ),
          }),
        ),
        v.metadata({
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
    validator('param', v.object({ orgId: v.string(), projectId: v.string() })),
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
                v.partial(
                  v.object({
                    tags: v.pipe(
                      v.array(v.any()),
                      v.description('Tags now applied to the project'),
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
    validator('param', v.object({ orgId: v.string(), projectId: v.string() })),
    validator(
      'json',
      v.pipe(
        v.partial(
          v.object({
            key: v.pipe(
              v.string(),
              v.description('Alphanumeric including - and _ with a limit of 30 characters'),
            ),
            value: v.pipe(
              v.string(),
              v.description('Alphanumeric including - and _ with a limit of 50 characters'),
            ),
          }),
        ),
        v.metadata({ examples: [{ key: 'example-tag-key', value: 'example-tag-value' }] }),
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
                v.partial(
                  v.object({
                    tags: v.pipe(
                      v.array(v.any()),
                      v.description('Tags now applied to the project'),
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
    validator('param', v.object({ orgId: v.string(), projectId: v.string() })),
    validator(
      'json',
      v.pipe(
        v.partial(
          v.object({
            key: v.pipe(
              v.string(),
              v.description('Alphanumeric including - and _ with a limit of 30 characters'),
            ),
            value: v.pipe(
              v.string(),
              v.description('Alphanumeric including - and _ with a limit of 50 characters'),
            ),
          }),
        ),
        v.metadata({ examples: [{ key: 'example-tag-key', value: 'example-tag-value' }] }),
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
                v.partial(
                  v.object({
                    org: v.partial(
                      v.object({
                        id: v.pipe(v.string(), v.description('The identifier of the org')),
                        name: v.string(),
                      }),
                    ),
                    projects: v.pipe(
                      v.array(
                        v.partial(
                          v.object({
                            attributes: v.pipe(
                              v.partial(
                                v.object({
                                  criticality: v.array(v.any()),
                                  environment: v.array(v.any()),
                                  lifecycle: v.array(v.any()),
                                }),
                              ),
                              v.description('Applied project attributes'),
                            ),
                            branch: v.pipe(
                              v.nullable(v.string()),
                              v.description('The monitored branch (if available)'),
                            ),
                            browseUrl: v.pipe(
                              v.string(),
                              v.description('URL with project overview'),
                            ),
                            created: v.pipe(
                              v.string(),
                              v.description('The date that the project was created on'),
                            ),
                            id: v.pipe(v.string(), v.description('The project identifier')),
                            imageBaseImage: v.pipe(
                              v.string(),
                              v.description('For docker projects shows the base image'),
                            ),
                            imageCluster: v.pipe(
                              v.string(),
                              v.description(
                                'For Kubernetes projects shows the origin cluster name',
                              ),
                            ),
                            imageId: v.pipe(
                              v.string(),
                              v.description('For docker projects shows the ID of the image'),
                            ),
                            imagePlatform: v.pipe(
                              v.string(),
                              v.description('For docker projects shows the platform of the image'),
                            ),
                            imageTag: v.pipe(
                              v.string(),
                              v.description('For docker projects shows the tag of the image'),
                            ),
                            importingUser: v.pipe(
                              v.partial(
                                v.object({
                                  email: v.pipe(
                                    v.string(),
                                    v.description('The email of the user.'),
                                  ),
                                  id: v.pipe(v.string(), v.description('The ID of the user.')),
                                  name: v.pipe(v.string(), v.description('The name of the user.')),
                                  username: v.pipe(
                                    v.string(),
                                    v.description('The username of the user.'),
                                  ),
                                }),
                              ),
                              v.description('The user who imported the project'),
                            ),
                            isMonitored: v.pipe(
                              v.boolean(),
                              v.description(
                                'Describes if a project is currently monitored or it is de-activated',
                              ),
                            ),
                            issueCountsBySeverity: v.pipe(
                              v.partial(
                                v.object({
                                  critical: v.pipe(
                                    v.number(),
                                    v.description('Number of critical severity vulnerabilities'),
                                  ),
                                  high: v.pipe(
                                    v.number(),
                                    v.description('Number of high severity vulnerabilities'),
                                  ),
                                  low: v.pipe(
                                    v.number(),
                                    v.description('Number of low severity vulnerabilities'),
                                  ),
                                  medium: v.pipe(
                                    v.number(),
                                    v.description('Number of medium severity vulnerabilities'),
                                  ),
                                }),
                              ),
                              v.description(
                                'Number of known vulnerabilities in the project, not including ignored issues',
                              ),
                            ),
                            lastTestedDate: v.pipe(
                              v.string(),
                              v.description(
                                'The date on which the most recent test was conducted for this project',
                              ),
                            ),
                            name: v.string(),
                            origin: v.pipe(
                              v.string(),
                              v.description('The origin the project was added from'),
                            ),
                            owner: v.pipe(
                              v.nullable(v.partial(v.object({}))),
                              v.description(
                                'The user who owns the project, null if not set\n\n{\n    "id": "e713cf94-bb02-4ea0-89d9-613cce0caed2",\n    "name": "example-user@snyk.io",\n    "username": "exampleUser",\n    "email": "example-user@snyk.io"\n}',
                              ),
                            ),
                            readOnly: v.pipe(
                              v.boolean(),
                              v.description('Whether the project is read-only'),
                            ),
                            remoteRepoUrl: v.pipe(
                              v.string(),
                              v.description(
                                'The project remote repository url. Only set for projects imported via the Snyk CLI tool.',
                              ),
                            ),
                            tags: v.pipe(v.array(v.any()), v.description('List of applied tags')),
                            targetReference: v.pipe(
                              v.nullable(v.string()),
                              v.description(
                                'The identifier for which revision of the resource is scanned by Snyk. For example this may be a branch for SCM project, or a tag for a container image',
                              ),
                            ),
                            testFrequency: v.pipe(
                              v.string(),
                              v.description(
                                "The frequency of automated Snyk re-test. Can be 'daily', 'weekly or 'never'",
                              ),
                            ),
                            totalDependencies: v.pipe(
                              v.number(),
                              v.description('Number of dependencies of the project'),
                            ),
                            type: v.pipe(
                              v.string(),
                              v.description('The package manager of the project'),
                            ),
                          }),
                        ),
                      ),
                      v.description("A list of org's projects"),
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
    validator('param', v.object({ orgId: v.string() })),
    validator(
      'json',
      v.pipe(
        v.partial(
          v.object({
            filters: v.partial(
              v.object({
                attributes: v.pipe(
                  v.partial(
                    v.object({
                      criticality: v.array(v.any()),
                      environment: v.array(v.any()),
                      lifecycle: v.array(v.any()),
                    }),
                  ),
                  v.description(
                    'When you filter by multiple values on a single attribute, you will return projects that have been assigned one or more of the values in the filter.\n\nWhen you filter by multiple attributes, you will return projects which have been assigned values of both attributes in the filter.',
                  ),
                ),
                isMonitored: v.pipe(
                  v.boolean(),
                  v.description(
                    'If set to `true`, only include projects which are monitored, if set to `false`, only include projects which are not monitored',
                  ),
                ),
                name: v.pipe(
                  v.string(),
                  v.description(
                    'If supplied, only projects that have a name that **starts with** this value will be returned',
                  ),
                ),
                origin: v.pipe(
                  v.string(),
                  v.description(
                    'If supplied, only projects that exactly match this origin will be returned',
                  ),
                ),
                tags: v.partial(
                  v.object({
                    includes: v.pipe(
                      v.array(v.any()),
                      v.description(
                        'A project must have all provided tags in order to be included in the response. A maximum of 3 tags can be supplied.',
                      ),
                    ),
                  }),
                ),
                type: v.pipe(
                  v.string(),
                  v.description(
                    'If supplied, only projects that exactly match this type will be returned',
                  ),
                ),
              }),
            ),
          }),
        ),
        v.metadata({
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
              schema: resolver(v.array(v.any())),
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
    validator('param', v.object({ orgId: v.string() })),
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
                v.partial(
                  v.object({
                    created: v.pipe(
                      v.string(),
                      v.description('Timestamp of when this provision record was created.'),
                    ),
                    email: v.pipe(v.string(), v.description('The email of the user.')),
                    role: v.pipe(
                      v.string(),
                      v.description('Name of the role granted for this user.'),
                    ),
                    rolePublicId: v.pipe(
                      v.string(),
                      v.description('ID of the role to granted for this user.'),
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
    validator('param', v.object({ orgId: v.string() })),
    validator(
      'json',
      v.pipe(
        v.object({
          email: v.pipe(v.string(), v.description('The email of the user.')),
          role: v.optional(
            v.pipe(
              v.string(),
              v.description(
                'Deprecated. Name of the role to grant this user. Must be one of `ADMIN`, `COLLABORATOR`, or `RESTRICTED_COLLABORATOR`. This field is invalid if `rolePublicId` is supplied with the request.',
              ),
            ),
          ),
          rolePublicId: v.optional(
            v.pipe(v.string(), v.description('ID of the role to grant this user.')),
          ),
        }),
        v.metadata({ examples: [{ email: '', role: '', rolePublicId: '' }] }),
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
                v.partial(
                  v.object({ ok: v.pipe(v.boolean(), v.description('Deletion succeeded.')) }),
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
    validator('param', v.object({ orgId: v.string() })),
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
                v.partial(
                  v.object({
                    requestAccess: v.pipe(
                      v.object({
                        enabled: v.pipe(
                          v.boolean(),
                          v.description(
                            'Whether requesting access to the organization is enabled.',
                          ),
                        ),
                      }),
                      v.description(
                        'Will only be returned if `API_KEY` has read access to request access settings.',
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
    validator('param', v.object({ orgId: v.string() })),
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
                v.partial(
                  v.object({
                    requestAccess: v.pipe(
                      v.object({
                        enabled: v.pipe(
                          v.boolean(),
                          v.description(
                            'Whether requesting access to the organization is enabled.',
                          ),
                        ),
                      }),
                      v.description(
                        'Will only be returned if `API_KEY` has read access to request access settings.',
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
    validator('param', v.object({ orgId: v.string() })),
    validator(
      'json',
      v.pipe(
        v.partial(
          v.object({
            requestAccess: v.pipe(
              v.object({
                enabled: v.pipe(
                  v.boolean(),
                  v.description('Whether requesting access to the organization is enabled.'),
                ),
              }),
              v.description(
                'Can only be updated if `API_KEY` has edit access to request access settings.',
              ),
            ),
          }),
        ),
        v.metadata({ examples: [{ requestAccess: { enabled: true } }] }),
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
    validator('param', v.object({ orgId: v.string() })),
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
    validator('param', v.object({ orgId: v.string() })),
    validator(
      'json',
      v.partial(
        v.object({
          secret: v.pipe(
            v.string(),
            v.description(
              'This is a password you create, that Snyk uses to sign our transports to you, so you be sure the notification is authentic. Your `secret` should: Be a random string with high entropy; Not be used for anything else; Only known to Snyk and your webhook transport consuming code;',
            ),
          ),
          url: v.pipe(
            v.string(),
            v.description(
              'Webhooks can only be configured for URLs using the `https` protocol. `http` is not allowed.',
            ),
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
    validator('param', v.object({ orgId: v.string(), webhookId: v.string() })),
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
    validator('param', v.object({ orgId: v.string(), webhookId: v.string() })),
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
    validator('param', v.object({ orgId: v.string(), webhookId: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
