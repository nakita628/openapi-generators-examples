import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { Effect, Schema, SchemaTransformation } from 'effect'

export const orgHandler = new Hono()
  .post(
    '/org',
    sValidator(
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
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ orgId: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/org/:orgId/audit',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ orgId: Schema.String }))),
    sValidator(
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
    sValidator(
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
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ orgId: Schema.String }))),
    sValidator(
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
    sValidator(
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
    sValidator(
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
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ orgId: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/org/:orgId/integrations',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ orgId: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/org/:orgId/integrations',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ orgId: Schema.String }))),
    sValidator(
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
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ orgId: Schema.String, integrationId: Schema.String }),
      ),
    ),
    sValidator(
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
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ orgId: Schema.String, integrationId: Schema.String }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/org/:orgId/integrations/:integrationId/authentication/provision-token',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ orgId: Schema.String, integrationId: Schema.String }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/org/:orgId/integrations/:integrationId/authentication/switch-token',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ orgId: Schema.String, integrationId: Schema.String }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/org/:orgId/integrations/:integrationId/clone',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ orgId: Schema.String, integrationId: Schema.String }),
      ),
    ),
    sValidator(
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
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ orgId: Schema.String, integrationId: Schema.String }),
      ),
    ),
    sValidator(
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
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ orgId: Schema.String, integrationId: Schema.String, jobId: Schema.String }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/org/:orgId/integrations/:integrationId/settings',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ orgId: Schema.String, integrationId: Schema.String }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/org/:orgId/integrations/:integrationId/settings',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ orgId: Schema.String, integrationId: Schema.String }),
      ),
    ),
    sValidator(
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
    sValidator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ orgId: Schema.String, type: Schema.String })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/org/:orgId/invite',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ orgId: Schema.String }))),
    sValidator(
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
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ orgId: Schema.String }))),
    sValidator(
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
    sValidator(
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
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ orgId: Schema.String }))),
    sValidator(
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
    sValidator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ orgId: Schema.String, userId: Schema.String })),
    ),
    sValidator(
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
    sValidator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ orgId: Schema.String, userId: Schema.String })),
    ),
    sValidator(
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
    sValidator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ orgId: Schema.String, userId: Schema.String })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/org/:orgId/notification-settings',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ orgId: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/org/:orgId/notification-settings',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ orgId: Schema.String }))),
    sValidator(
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
    sValidator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ orgId: Schema.String, projectId: Schema.String })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/org/:orgId/project/:projectId',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ orgId: Schema.String, projectId: Schema.String })),
    ),
    sValidator(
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
    sValidator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ orgId: Schema.String, projectId: Schema.String })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/org/:orgId/project/:projectId/activate',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ orgId: Schema.String, projectId: Schema.String })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/org/:orgId/project/:projectId/aggregated-issues',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ orgId: Schema.String, projectId: Schema.String })),
    ),
    sValidator(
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
    sValidator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ orgId: Schema.String, projectId: Schema.String })),
    ),
    sValidator(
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
    sValidator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ orgId: Schema.String, projectId: Schema.String })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/org/:orgId/project/:projectId/dep-graph',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ orgId: Schema.String, projectId: Schema.String })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/org/:orgId/project/:projectId/history',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ orgId: Schema.String, projectId: Schema.String })),
    ),
    sValidator(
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
    sValidator(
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
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          orgId: Schema.String,
          projectId: Schema.String,
          snapshotId: Schema.String,
        }),
      ),
    ),
    sValidator(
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
    sValidator(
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
    sValidator(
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
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ orgId: Schema.String, projectId: Schema.String, issueId: Schema.String }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/org/:orgId/project/:projectId/ignore/:issueId',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ orgId: Schema.String, projectId: Schema.String, issueId: Schema.String }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/org/:orgId/project/:projectId/ignore/:issueId',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ orgId: Schema.String, projectId: Schema.String, issueId: Schema.String }),
      ),
    ),
    sValidator(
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
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ orgId: Schema.String, projectId: Schema.String, issueId: Schema.String }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/org/:orgId/project/:projectId/ignores',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ orgId: Schema.String, projectId: Schema.String })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/org/:orgId/project/:projectId/issue/:issueId/jira-issue',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ issueId: Schema.String, orgId: Schema.String, projectId: Schema.String }),
      ),
    ),
    sValidator(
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
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ orgId: Schema.String, projectId: Schema.String, issueId: Schema.String }),
      ),
    ),
    sValidator(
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
    sValidator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ orgId: Schema.String, projectId: Schema.String })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/org/:orgId/project/:projectId/move',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ orgId: Schema.String, projectId: Schema.String })),
    ),
    sValidator(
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
    sValidator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ orgId: Schema.String, projectId: Schema.String })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/org/:orgId/project/:projectId/settings',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ orgId: Schema.String, projectId: Schema.String })),
    ),
    sValidator(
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
    sValidator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ orgId: Schema.String, projectId: Schema.String })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/org/:orgId/project/:projectId/tags',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ orgId: Schema.String, projectId: Schema.String })),
    ),
    sValidator(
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
    sValidator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ orgId: Schema.String, projectId: Schema.String })),
    ),
    sValidator(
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
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ orgId: Schema.String }))),
    sValidator(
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
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ orgId: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/org/:orgId/provision',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ orgId: Schema.String }))),
    sValidator(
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
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ orgId: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/org/:orgId/settings',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ orgId: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/org/:orgId/settings',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ orgId: Schema.String }))),
    sValidator(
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
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ orgId: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/org/:orgId/webhooks',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ orgId: Schema.String }))),
    sValidator(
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
    sValidator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ orgId: Schema.String, webhookId: Schema.String })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/org/:orgId/webhooks/:webhookId',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ orgId: Schema.String, webhookId: Schema.String })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/org/:orgId/webhooks/:webhookId/ping',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ orgId: Schema.String, webhookId: Schema.String })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
