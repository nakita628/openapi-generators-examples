import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'

export const orgHandler = new Hono()
  .post(
    '/org',
    sValidator(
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
  .delete('/org/:orgId', sValidator('param', type({ orgId: 'string' })), (c) => { throw new Error('Not implemented') })
  .post(
    '/org/:orgId/audit',
    sValidator('param', type({ orgId: 'string' })),
    sValidator(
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
    sValidator(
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
    sValidator('param', type({ orgId: 'string' })),
    sValidator(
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
    sValidator(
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
    sValidator(
      'param',
      type({ orgId: 'string', entitlementKey: "'licenses' | 'reports' | 'fullVulnDB'" }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/org/:orgId/entitlements', sValidator('param', type({ orgId: 'string' })), (c) => { throw new Error('Not implemented') })
  .get('/org/:orgId/integrations', sValidator('param', type({ orgId: 'string' })), (c) => { throw new Error('Not implemented') })
  .post(
    '/org/:orgId/integrations',
    sValidator('param', type({ orgId: 'string' })),
    sValidator(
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
    sValidator('param', type({ orgId: 'string', integrationId: 'string' })),
    sValidator(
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
    sValidator('param', type({ orgId: 'string', integrationId: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/org/:orgId/integrations/:integrationId/authentication/provision-token',
    sValidator('param', type({ orgId: 'string', integrationId: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/org/:orgId/integrations/:integrationId/authentication/switch-token',
    sValidator('param', type({ orgId: 'string', integrationId: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/org/:orgId/integrations/:integrationId/clone',
    sValidator('param', type({ orgId: 'string', integrationId: 'string' })),
    sValidator(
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
    sValidator('param', type({ orgId: 'string', integrationId: 'string' })),
    sValidator(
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
    sValidator('param', type({ orgId: 'string', integrationId: 'string', jobId: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/org/:orgId/integrations/:integrationId/settings',
    sValidator('param', type({ orgId: 'string', integrationId: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/org/:orgId/integrations/:integrationId/settings',
    sValidator('param', type({ orgId: 'string', integrationId: 'string' })),
    sValidator(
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
    sValidator('param', type({ orgId: 'string', type: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/org/:orgId/invite',
    sValidator('param', type({ orgId: 'string' })),
    sValidator(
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
    sValidator('param', type({ orgId: 'string' })),
    sValidator(
      'query',
      type({
        'sortBy?': "'license' | 'dependencies' | 'projects' | 'severity'",
        'order?': "'asc' | 'desc'",
      }),
    ),
    sValidator(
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
    sValidator('param', type({ orgId: 'string' })),
    sValidator(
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
    sValidator('param', type({ orgId: 'string', userId: 'string' })),
    sValidator(
      'json',
      type({
        'rolePublicId?': type('string').describe('The new role public ID to update the user to.'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/org/:orgId/members/:userId',
    sValidator('param', type({ orgId: 'string', userId: 'string' })),
    sValidator(
      'json',
      type({
        'role?': type('string').describe('The new role of the user, "admin" or "collaborator".'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/org/:orgId/members/:userId',
    sValidator('param', type({ orgId: 'string', userId: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/org/:orgId/notification-settings',
    sValidator('param', type({ orgId: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/org/:orgId/notification-settings',
    sValidator('param', type({ orgId: 'string' })),
    sValidator(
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
    sValidator('param', type({ orgId: 'string', projectId: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/org/:orgId/project/:projectId',
    sValidator('param', type({ orgId: 'string', projectId: 'string' })),
    sValidator(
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
    sValidator('param', type({ orgId: 'string', projectId: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/org/:orgId/project/:projectId/activate',
    sValidator('param', type({ orgId: 'string', projectId: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/org/:orgId/project/:projectId/aggregated-issues',
    sValidator('param', type({ orgId: 'string', projectId: 'string' })),
    sValidator(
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
    sValidator('param', type({ orgId: 'string', projectId: 'string' })),
    sValidator(
      'json',
      type({ 'criticality?': 'unknown[]', 'environment?': 'unknown[]', 'lifecycle?': 'unknown[]' }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/org/:orgId/project/:projectId/deactivate',
    sValidator('param', type({ orgId: 'string', projectId: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/org/:orgId/project/:projectId/dep-graph',
    sValidator('param', type({ orgId: 'string', projectId: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/org/:orgId/project/:projectId/history',
    sValidator('param', type({ orgId: 'string', projectId: 'string' })),
    sValidator(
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
    sValidator(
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
    sValidator('param', type({ orgId: 'string', projectId: 'string', snapshotId: 'string' })),
    sValidator(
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
    sValidator(
      'param',
      type({ orgId: 'string', projectId: 'string', snapshotId: 'string', issueId: 'string' }),
    ),
    sValidator(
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
    sValidator('param', type({ orgId: 'string', projectId: 'string', issueId: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/org/:orgId/project/:projectId/ignore/:issueId',
    sValidator('param', type({ orgId: 'string', projectId: 'string', issueId: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/org/:orgId/project/:projectId/ignore/:issueId',
    sValidator('param', type({ orgId: 'string', projectId: 'string', issueId: 'string' })),
    sValidator(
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
    sValidator('param', type({ orgId: 'string', projectId: 'string', issueId: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/org/:orgId/project/:projectId/ignores',
    sValidator('param', type({ orgId: 'string', projectId: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/org/:orgId/project/:projectId/issue/:issueId/jira-issue',
    sValidator('param', type({ issueId: 'string', orgId: 'string', projectId: 'string' })),
    sValidator(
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
    sValidator('param', type({ orgId: 'string', projectId: 'string', issueId: 'string' })),
    sValidator(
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
    sValidator('param', type({ orgId: 'string', projectId: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/org/:orgId/project/:projectId/move',
    sValidator('param', type({ orgId: 'string', projectId: 'string' })),
    sValidator(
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
    sValidator('param', type({ orgId: 'string', projectId: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/org/:orgId/project/:projectId/settings',
    sValidator('param', type({ orgId: 'string', projectId: 'string' })),
    sValidator(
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
    sValidator('param', type({ orgId: 'string', projectId: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/org/:orgId/project/:projectId/tags',
    sValidator('param', type({ orgId: 'string', projectId: 'string' })),
    sValidator(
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
    sValidator('param', type({ orgId: 'string', projectId: 'string' })),
    sValidator(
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
    sValidator('param', type({ orgId: 'string' })),
    sValidator(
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
  .get('/org/:orgId/provision', sValidator('param', type({ orgId: 'string' })), (c) => { throw new Error('Not implemented') })
  .post(
    '/org/:orgId/provision',
    sValidator('param', type({ orgId: 'string' })),
    sValidator(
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
  .delete('/org/:orgId/provision', sValidator('param', type({ orgId: 'string' })), (c) => { throw new Error('Not implemented') })
  .get('/org/:orgId/settings', sValidator('param', type({ orgId: 'string' })), (c) => { throw new Error('Not implemented') })
  .put(
    '/org/:orgId/settings',
    sValidator('param', type({ orgId: 'string' })),
    sValidator(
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
  .get('/org/:orgId/webhooks', sValidator('param', type({ orgId: 'string' })), (c) => { throw new Error('Not implemented') })
  .post(
    '/org/:orgId/webhooks',
    sValidator('param', type({ orgId: 'string' })),
    sValidator(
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
    sValidator('param', type({ orgId: 'string', webhookId: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/org/:orgId/webhooks/:webhookId',
    sValidator('param', type({ orgId: 'string', webhookId: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/org/:orgId/webhooks/:webhookId/ping',
    sValidator('param', type({ orgId: 'string', webhookId: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
