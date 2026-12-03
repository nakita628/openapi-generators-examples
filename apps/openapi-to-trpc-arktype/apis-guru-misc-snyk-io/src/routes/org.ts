import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import { IgnorePathSchema, IssueIdSchema } from '../components'

const t = initTRPC.create()

export const orgRouter = t.router({
  postOrg: t.procedure
    .input(
      type({
        'groupId?': type('string').describe(
          'The group ID. The `API_KEY` must have access to this group.',
        ),
        name: type('string').describe('The name of the new organization'),
        'sourceOrgId?': type('string').describe(
          'The id of an organization to copy settings from.\n\nIf provided, this organization must be associated with the same group.\n\nThe items that will be copied are: \nSource control integrations (GitHub, GitLab, BitBucket)\n\\+ Container registries integrations (ACR, Docker Hub, ECR, GCR)\n\\+ Container orchestrators integrations (Kubernetes)\n\\+ PaaS and Serverless Integrations (Heroku, AWS Lambda)\n\\+ Notification integrations (Slack, Jira)\n\\+ Policies\n\\+ Ignore settings\n\\+ Language settings\n\\+ Infrastructure as Code settings\n\\+ Snyk Code settings\n\nThe following will not be copied across:\nService accounts\n\\+ Members\n\\+ Projects\n\\+ Notification preferences',
        ),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteOrgOrgId: t.procedure.input(type({ orgId: 'string' })).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postOrgOrgIdAudit: t.procedure
    .input(
      type({
        orgId: 'string',
        'from?': 'string',
        'to?': 'string',
        'page?': 'number',
        'sortOrder?': 'string',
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
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postOrgOrgIdDependencies: t.procedure
    .input(
      type({
        orgId: 'string',
        'sortBy?': "'projects' | 'dependency' | 'severity' | 'dependenciesWithIssues'",
        'order?': "'asc' | 'desc'",
        'page?': 'number',
        'perPage?': 'number',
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
    )
    .output(
      type({
        results: type(
          type({
            'copyright?': type('unknown[]').describe('The copyright notices for the package'),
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
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getOrgOrgIdEntitlementEntitlementKey: t.procedure
    .input(type({ orgId: 'string', entitlementKey: "'licenses' | 'reports' | 'fullVulnDB'" }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getOrgOrgIdEntitlements: t.procedure.input(type({ orgId: 'string' })).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getOrgOrgIdIntegrations: t.procedure
    .input(type({ orgId: 'string' }))
    .output(type({}))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postOrgOrgIdIntegrations: t.procedure
    .input(
      type({
        orgId: 'string',
        body: type(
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
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putOrgOrgIdIntegrationsIntegrationId: t.procedure
    .input(
      type({
        orgId: 'string',
        integrationId: 'string',
        body: type(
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
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteOrgOrgIdIntegrationsIntegrationIdAuthentication: t.procedure
    .input(type({ orgId: 'string', integrationId: 'string' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postOrgOrgIdIntegrationsIntegrationIdAuthenticationProvisionToken: t.procedure
    .input(type({ orgId: 'string', integrationId: 'string' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postOrgOrgIdIntegrationsIntegrationIdAuthenticationSwitchToken: t.procedure
    .input(type({ orgId: 'string', integrationId: 'string' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postOrgOrgIdIntegrationsIntegrationIdClone: t.procedure
    .input(
      type({
        orgId: 'string',
        integrationId: 'string',
        destinationOrgPublicId: type('string').describe(
          'The organization public ID. The `API_KEY` must have access to this organization.',
        ),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postOrgOrgIdIntegrationsIntegrationIdImport: t.procedure
    .input(
      type({
        orgId: 'string',
        integrationId: 'string',
        body: type(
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
            type({
              'target?': type({ name: type('string').describe('image name including tag') }),
            }),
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
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getOrgOrgIdIntegrationsIntegrationIdImportJobId: t.procedure
    .input(type({ orgId: 'string', integrationId: 'string', jobId: 'string' }))
    .output(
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
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getOrgOrgIdIntegrationsIntegrationIdSettings: t.procedure
    .input(type({ orgId: 'string', integrationId: 'string' }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putOrgOrgIdIntegrationsIntegrationIdSettings: t.procedure
    .input(
      type({
        orgId: 'string',
        integrationId: 'string',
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
    )
    .output(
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
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getOrgOrgIdIntegrationsType: t.procedure
    .input(type({ orgId: 'string', type: 'string' }))
    .output(
      type({
        'id?': type('string').describe(
          'Alphanumeric UUID including - with a limit of 36 characters',
        ),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postOrgOrgIdInvite: t.procedure
    .input(
      type({
        orgId: 'string',
        'email?': type('string').describe('The email of the user.'),
        'isAdmin?': type('boolean').describe('(optional) Set the role as admin.'),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postOrgOrgIdLicenses: t.procedure
    .input(
      type({
        orgId: 'string',
        'sortBy?': "'license' | 'dependencies' | 'projects' | 'severity'",
        'order?': "'asc' | 'desc'",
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
    )
    .output(
      type({
        results: type(
          type({
            dependencies: type(
              type({
                id: type('string').describe('The identifier of the package'),
                name: type('string').describe('The name of the package'),
                packageManager: type('string').describe('The package manager of the dependency'),
                version: type('string').describe('The version of the package'),
              }),
            )
              .array()
              .describe('The dependencies of projects in the organization which have the license'),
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
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getOrgOrgIdMembers: t.procedure
    .input(type({ orgId: 'string', 'includeGroupAdmins?': 'boolean' }))
    .output(type('unknown[]'))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putOrgOrgIdMembersUpdateUserId: t.procedure
    .input(
      type({
        orgId: 'string',
        userId: 'string',
        'rolePublicId?': type('string').describe('The new role public ID to update the user to.'),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putOrgOrgIdMembersUserId: t.procedure
    .input(
      type({
        orgId: 'string',
        userId: 'string',
        'role?': type('string').describe('The new role of the user, "admin" or "collaborator".'),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteOrgOrgIdMembersUserId: t.procedure
    .input(type({ orgId: 'string', userId: 'string' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getOrgOrgIdNotificationSettings: t.procedure
    .input(type({ orgId: 'string' }))
    .output(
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
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putOrgOrgIdNotificationSettings: t.procedure
    .input(
      type({
        orgId: 'string',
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
    )
    .output(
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
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getOrgOrgIdProjectProjectId: t.procedure
    .input(type({ orgId: 'string', projectId: 'string' }))
    .output(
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
        'imageBaseImage?': type('string').describe('For docker projects shows the base image'),
        'imageCluster?': type('string').describe(
          'For Kubernetes projects shows the origin cluster name',
        ),
        'imageId?': type('string').describe('For docker projects shows the ID of the image'),
        'imagePlatform?': type('string').describe(
          'For docker projects shows the platform of the image',
        ),
        'imageTag?': type('string').describe('For docker projects shows the tag of the image'),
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
          'critical?': type('number').describe('Number of critical severity vulnerabilities'),
          'high?': type('number').describe('Number of high severity vulnerabilities'),
          'low?': type('number').describe('Number of low severity vulnerabilities'),
          'medium?': type('number').describe('Number of medium severity vulnerabilities'),
        }).describe('Number of known vulnerabilities in the project, not including ignored issues'),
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
        'totalDependencies?': type('number').describe('Number of dependencies of the project'),
        'type?': type('string').describe('The package manager of the project'),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putOrgOrgIdProjectProjectId: t.procedure
    .input(
      type({
        orgId: 'string',
        projectId: 'string',
        'branch?': type('string').describe('The branch that this project should be monitoring'),
        'owner?': type({
          'id?': type('string').describe('A user to assign as the project owner.'),
        }).describe(
          'Set to `null` to remove all ownership. User must be a member of the same organization as the project.',
        ),
      }),
    )
    .output(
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
        'imageBaseImage?': type('string').describe('For docker projects shows the base image'),
        'imageCluster?': type('string').describe(
          'For Kubernetes projects shows the origin cluster name',
        ),
        'imageId?': type('string').describe('For docker projects shows the ID of the image'),
        'imagePlatform?': type('string').describe(
          'For docker projects shows the platform of the image',
        ),
        'imageTag?': type('string').describe('For docker projects shows the tag of the image'),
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
          'critical?': type('number').describe('Number of critical severity vulnerabilities'),
          'high?': type('number').describe('Number of high severity vulnerabilities'),
          'low?': type('number').describe('Number of low severity vulnerabilities'),
          'medium?': type('number').describe('Number of medium severity vulnerabilities'),
        }).describe('Number of known vulnerabilities in the project, not including ignored issues'),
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
        'totalDependencies?': type('number').describe('Number of dependencies of the project'),
        'type?': type('string').describe('The package manager of the project'),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteOrgOrgIdProjectProjectId: t.procedure
    .input(type({ orgId: 'string', projectId: 'string' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postOrgOrgIdProjectProjectIdActivate: t.procedure
    .input(type({ orgId: 'string', projectId: 'string' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postOrgOrgIdProjectProjectIdAggregatedIssues: t.procedure
    .input(
      type({
        orgId: 'string',
        projectId: 'string',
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
    )
    .output(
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
              exploitMaturity: type('string').describe('The exploit maturity of the issue'),
              id: type('string').describe('The identifier of the issue'),
              identifiers: type({
                'CVE?': type('unknown[]').describe('Common Vulnerability Enumeration identifiers'),
                'CWE?': type('unknown[]').describe('Common Weakness Enumeration identifiers'),
                'OSVDB?': type('unknown[]').describe(
                  'Identifiers assigned by the Open Source Vulnerability Database (OSVDB)',
                ),
              }).describe('External identifiers assigned to the issue (Non-IaC projects only)'),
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
              url: type('string').describe('URL to a page containing information about the issue'),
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
            }).describe('Information about the priority of the issue (Non-IaC projects only)'),
          }),
        )
          .array()
          .describe('An array of identified issues'),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postOrgOrgIdProjectProjectIdAttributes: t.procedure
    .input(
      type({
        orgId: 'string',
        projectId: 'string',
        'criticality?': 'unknown[]',
        'environment?': 'unknown[]',
        'lifecycle?': 'unknown[]',
      }),
    )
    .output(
      type({
        'attributes?': type({
          'criticality?': 'unknown[]',
          'environment?': 'unknown[]',
          'lifecycle?': 'unknown[]',
        }).describe('Attributes now applied to the project'),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postOrgOrgIdProjectProjectIdDeactivate: t.procedure
    .input(type({ orgId: 'string', projectId: 'string' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getOrgOrgIdProjectProjectIdDepGraph: t.procedure
    .input(type({ orgId: 'string', projectId: 'string' }))
    .output(
      type({
        depGraph: type({
          graph: type({
            'nodes?': type(
              type({
                deps: type(type({ nodeId: type('string').describe('The id of the node') }))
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
          schemaVersion: type('string').describe('The scheme version of the depGraph object'),
        }).describe('The dependency-graph object'),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postOrgOrgIdProjectProjectIdHistory: t.procedure
    .input(
      type({
        orgId: 'string',
        projectId: 'string',
        'perPage?': 'number',
        'page?': 'number',
        'filters?': type({
          'imageId?': type('string').describe(
            'For container projects, filter by the ID of the image',
          ),
        }),
      }),
    )
    .output(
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
                critical: type('number').describe('Number of critical severity vulnerabilities'),
                high: type('number').describe('Number of high severity vulnerabilities'),
                low: type('number').describe('Number of low severity vulnerabilities'),
                medium: type('number').describe('Number of medium severity vulnerabilities'),
              }),
              'sast?': type({
                critical: type('number').describe('Number of critical severity vulnerabilities'),
                high: type('number').describe('Number of high severity vulnerabilities'),
                low: type('number').describe('Number of low severity vulnerabilities'),
                medium: type('number').describe('Number of medium severity vulnerabilities'),
              }),
              'vuln?': type({
                critical: type('number').describe('Number of critical severity vulnerabilities'),
                high: type('number').describe('Number of high severity vulnerabilities'),
                low: type('number').describe('Number of low severity vulnerabilities'),
                medium: type('number').describe('Number of medium severity vulnerabilities'),
              }),
            }).describe(
              'Number of known vulnerabilities in the project, not including ignored issues',
            ),
            'method?': type("'api' | 'cli' | 'recurring' | 'web' | 'web-test' | 'wizard'").describe(
              'The method by which this snapshot was created.',
            ),
            totalDependencies: type('number').describe('Number of dependencies of the project'),
          }),
        )
          .array()
          .describe("A list of the project's snapshots, ordered according to date (latest first)."),
        'total?': type('number').describe('The total number of results'),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postOrgOrgIdProjectProjectIdHistorySnapshotIdAggregatedIssues: t.procedure
    .input(
      type({
        orgId: 'string',
        projectId: 'string',
        snapshotId: 'string',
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
    )
    .output(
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
              exploitMaturity: type('string').describe('The exploit maturity of the issue'),
              id: type('string').describe('The identifier of the issue'),
              identifiers: type({
                'CVE?': type('unknown[]').describe('Common Vulnerability Enumeration identifiers'),
                'CWE?': type('unknown[]').describe('Common Weakness Enumeration identifiers'),
                'OSVDB?': type('unknown[]').describe(
                  'Identifiers assigned by the Open Source Vulnerability Database (OSVDB)',
                ),
              }).describe('External identifiers assigned to the issue (Non-IaC projects only)'),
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
              url: type('string').describe('URL to a page containing information about the issue'),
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
            }).describe('Information about the priority of the issue (Non-IaC projects only)'),
          }),
        )
          .array()
          .describe('An array of identified issues'),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getOrgOrgIdProjectProjectIdHistorySnapshotIdIssueIssueIdPaths: t.procedure
    .input(
      type({
        orgId: 'string',
        projectId: 'string',
        snapshotId: 'string',
        issueId: 'string',
        'perPage?': 'number',
        'page?': 'number',
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getOrgOrgIdProjectProjectIdIgnoreIssueId: t.procedure
    .input(type({ orgId: 'string', projectId: 'string', issueId: 'string' }))
    .output(IgnorePathSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putOrgOrgIdProjectProjectIdIgnoreIssueId: t.procedure
    .input(type({ orgId: 'string', projectId: 'string', issueId: 'string' }))
    .output(type('unknown[]'))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postOrgOrgIdProjectProjectIdIgnoreIssueId: t.procedure
    .input(
      type({
        orgId: 'string',
        projectId: 'string',
        issueId: 'string',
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
    )
    .output(IgnorePathSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteOrgOrgIdProjectProjectIdIgnoreIssueId: t.procedure
    .input(type({ orgId: 'string', projectId: 'string', issueId: 'string' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getOrgOrgIdProjectProjectIdIgnores: t.procedure
    .input(type({ orgId: 'string', projectId: 'string' }))
    .output(IssueIdSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postOrgOrgIdProjectProjectIdIssueIssueIdJiraIssue: t.procedure
    .input(
      type({
        issueId: 'string',
        orgId: 'string',
        projectId: 'string',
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
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getOrgOrgIdProjectProjectIdIssueIssueIdPaths: t.procedure
    .input(
      type({
        orgId: 'string',
        projectId: 'string',
        issueId: 'string',
        'snapshotId?': 'string',
        'perPage?': 'number',
        'page?': 'number',
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getOrgOrgIdProjectProjectIdJiraIssues: t.procedure
    .input(type({ orgId: 'string', projectId: 'string' }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putOrgOrgIdProjectProjectIdMove: t.procedure
    .input(
      type({
        orgId: 'string',
        projectId: 'string',
        'targetOrgId?': type('string').describe(
          'The ID of the organization that the project should be moved to. The API_KEY must have group admin permissions. If the project is moved to a new group, a personal level API key is needed.',
        ),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getOrgOrgIdProjectProjectIdSettings: t.procedure
    .input(type({ orgId: 'string', projectId: 'string' }))
    .output(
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
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putOrgOrgIdProjectProjectIdSettings: t.procedure
    .input(
      type({
        orgId: 'string',
        projectId: 'string',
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
    )
    .output(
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
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteOrgOrgIdProjectProjectIdSettings: t.procedure
    .input(type({ orgId: 'string', projectId: 'string' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postOrgOrgIdProjectProjectIdTags: t.procedure
    .input(
      type({
        orgId: 'string',
        projectId: 'string',
        'key?': type('string').describe(
          'Alphanumeric including - and _ with a limit of 30 characters',
        ),
        'value?': type('string').describe(
          'Alphanumeric including - and _ with a limit of 50 characters',
        ),
      }),
    )
    .output(type({ 'tags?': type('unknown[]').describe('Tags now applied to the project') }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postOrgOrgIdProjectProjectIdTagsRemove: t.procedure
    .input(
      type({
        orgId: 'string',
        projectId: 'string',
        'key?': type('string').describe(
          'Alphanumeric including - and _ with a limit of 30 characters',
        ),
        'value?': type('string').describe(
          'Alphanumeric including - and _ with a limit of 50 characters',
        ),
      }),
    )
    .output(type({ 'tags?': type('unknown[]').describe('Tags now applied to the project') }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postOrgOrgIdProjects: t.procedure
    .input(
      type({
        orgId: 'string',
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
    )
    .output(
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
            'branch?': type('string | null').describe('The monitored branch (if available)'),
            'browseUrl?': type('string').describe('URL with project overview'),
            'created?': type('string').describe('The date that the project was created on'),
            'id?': type('string').describe('The project identifier'),
            'imageBaseImage?': type('string').describe('For docker projects shows the base image'),
            'imageCluster?': type('string').describe(
              'For Kubernetes projects shows the origin cluster name',
            ),
            'imageId?': type('string').describe('For docker projects shows the ID of the image'),
            'imagePlatform?': type('string').describe(
              'For docker projects shows the platform of the image',
            ),
            'imageTag?': type('string').describe('For docker projects shows the tag of the image'),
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
              'critical?': type('number').describe('Number of critical severity vulnerabilities'),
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
            'totalDependencies?': type('number').describe('Number of dependencies of the project'),
            'type?': type('string').describe('The package manager of the project'),
          }),
        )
          .array()
          .describe("A list of org's projects"),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getOrgOrgIdProvision: t.procedure
    .input(type({ orgId: 'string' }))
    .output(type('unknown[]'))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postOrgOrgIdProvision: t.procedure
    .input(
      type({
        orgId: 'string',
        email: type('string').describe('The email of the user.'),
        'role?': type('string').describe(
          'Deprecated. Name of the role to grant this user. Must be one of `ADMIN`, `COLLABORATOR`, or `RESTRICTED_COLLABORATOR`. This field is invalid if `rolePublicId` is supplied with the request.',
        ),
        'rolePublicId?': type('string').describe('ID of the role to grant this user.'),
      }),
    )
    .output(
      type({
        'created?': type('string').describe('Timestamp of when this provision record was created.'),
        'email?': type('string').describe('The email of the user.'),
        'role?': type('string').describe('Name of the role granted for this user.'),
        'rolePublicId?': type('string').describe('ID of the role to granted for this user.'),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteOrgOrgIdProvision: t.procedure
    .input(type({ orgId: 'string' }))
    .output(type({ 'ok?': type('boolean').describe('Deletion succeeded.') }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getOrgOrgIdSettings: t.procedure
    .input(type({ orgId: 'string' }))
    .output(
      type({
        'requestAccess?': type({
          enabled: type('boolean').describe(
            'Whether requesting access to the organization is enabled.',
          ),
        }).describe(
          'Will only be returned if `API_KEY` has read access to request access settings.',
        ),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putOrgOrgIdSettings: t.procedure
    .input(
      type({
        orgId: 'string',
        'requestAccess?': type({
          enabled: type('boolean').describe(
            'Whether requesting access to the organization is enabled.',
          ),
        }).describe('Can only be updated if `API_KEY` has edit access to request access settings.'),
      }),
    )
    .output(
      type({
        'requestAccess?': type({
          enabled: type('boolean').describe(
            'Whether requesting access to the organization is enabled.',
          ),
        }).describe(
          'Will only be returned if `API_KEY` has read access to request access settings.',
        ),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getOrgOrgIdWebhooks: t.procedure.input(type({ orgId: 'string' })).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postOrgOrgIdWebhooks: t.procedure
    .input(
      type({
        orgId: 'string',
        'secret?': type('string').describe(
          'This is a password you create, that Snyk uses to sign our transports to you, so you be sure the notification is authentic. Your `secret` should: Be a random string with high entropy; Not be used for anything else; Only known to Snyk and your webhook transport consuming code;',
        ),
        'url?': type('string').describe(
          'Webhooks can only be configured for URLs using the `https` protocol. `http` is not allowed.',
        ),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getOrgOrgIdWebhooksWebhookId: t.procedure
    .input(type({ orgId: 'string', webhookId: 'string' }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteOrgOrgIdWebhooksWebhookId: t.procedure
    .input(type({ orgId: 'string', webhookId: 'string' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postOrgOrgIdWebhooksWebhookIdPing: t.procedure
    .input(type({ orgId: 'string', webhookId: 'string' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
