import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'

export const orgHandler = new Hono()
  .post(
    '/org',
    sValidator(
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
  .delete('/org/:orgId', sValidator('param', z.object({ orgId: z.string() })), (c) => { throw new Error('Not implemented') })
  .post(
    '/org/:orgId/audit',
    sValidator('param', z.object({ orgId: z.string() })),
    sValidator(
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
    sValidator(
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
    sValidator('param', z.object({ orgId: z.string() })),
    sValidator(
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
    sValidator(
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
    sValidator(
      'param',
      z.object({
        orgId: z.string(),
        entitlementKey: z.enum(['licenses', 'reports', 'fullVulnDB']),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/org/:orgId/entitlements', sValidator('param', z.object({ orgId: z.string() })), (c) => { throw new Error('Not implemented') })
  .get('/org/:orgId/integrations', sValidator('param', z.object({ orgId: z.string() })), (c) => { throw new Error('Not implemented') })
  .post(
    '/org/:orgId/integrations',
    sValidator('param', z.object({ orgId: z.string() })),
    sValidator(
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
    sValidator('param', z.object({ orgId: z.string(), integrationId: z.string() })),
    sValidator(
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
    sValidator('param', z.object({ orgId: z.string(), integrationId: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/org/:orgId/integrations/:integrationId/authentication/provision-token',
    sValidator('param', z.object({ orgId: z.string(), integrationId: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/org/:orgId/integrations/:integrationId/authentication/switch-token',
    sValidator('param', z.object({ orgId: z.string(), integrationId: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/org/:orgId/integrations/:integrationId/clone',
    sValidator('param', z.object({ orgId: z.string(), integrationId: z.string() })),
    sValidator(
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
    sValidator('param', z.object({ orgId: z.string(), integrationId: z.string() })),
    sValidator(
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
    sValidator(
      'param',
      z.object({ orgId: z.string(), integrationId: z.string(), jobId: z.string() }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/org/:orgId/integrations/:integrationId/settings',
    sValidator('param', z.object({ orgId: z.string(), integrationId: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/org/:orgId/integrations/:integrationId/settings',
    sValidator('param', z.object({ orgId: z.string(), integrationId: z.string() })),
    sValidator(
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
    sValidator('param', z.object({ orgId: z.string(), type: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/org/:orgId/invite',
    sValidator('param', z.object({ orgId: z.string() })),
    sValidator(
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
    sValidator('param', z.object({ orgId: z.string() })),
    sValidator(
      'query',
      z.object({
        sortBy: z
          .enum(['license', 'dependencies', 'projects', 'severity'])
          .default('license')
          .exactOptional(),
        order: z.enum(['asc', 'desc']).default('asc').exactOptional(),
      }),
    ),
    sValidator(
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
    sValidator('param', z.object({ orgId: z.string() })),
    sValidator(
      'query',
      z.object({ includeGroupAdmins: z.stringbool().default(false).exactOptional() }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/org/:orgId/members/update/:userId',
    sValidator('param', z.object({ orgId: z.string(), userId: z.string() })),
    sValidator(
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
    sValidator('param', z.object({ orgId: z.string(), userId: z.string() })),
    sValidator(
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
    sValidator('param', z.object({ orgId: z.string(), userId: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/org/:orgId/notification-settings',
    sValidator('param', z.object({ orgId: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/org/:orgId/notification-settings',
    sValidator('param', z.object({ orgId: z.string() })),
    sValidator(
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
    sValidator('param', z.object({ orgId: z.string(), projectId: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/org/:orgId/project/:projectId',
    sValidator('param', z.object({ orgId: z.string(), projectId: z.string() })),
    sValidator(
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
    sValidator('param', z.object({ orgId: z.string(), projectId: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/org/:orgId/project/:projectId/activate',
    sValidator('param', z.object({ orgId: z.string(), projectId: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/org/:orgId/project/:projectId/aggregated-issues',
    sValidator('param', z.object({ orgId: z.string(), projectId: z.string() })),
    sValidator(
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
    sValidator('param', z.object({ orgId: z.string(), projectId: z.string() })),
    sValidator(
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
    sValidator('param', z.object({ orgId: z.string(), projectId: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/org/:orgId/project/:projectId/dep-graph',
    sValidator('param', z.object({ orgId: z.string(), projectId: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/org/:orgId/project/:projectId/history',
    sValidator('param', z.object({ orgId: z.string(), projectId: z.string() })),
    sValidator(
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
    sValidator(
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
    sValidator(
      'param',
      z.object({ orgId: z.string(), projectId: z.string(), snapshotId: z.string() }),
    ),
    sValidator(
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
    sValidator(
      'param',
      z.object({
        orgId: z.string(),
        projectId: z.string(),
        snapshotId: z.string(),
        issueId: z.string(),
      }),
    ),
    sValidator(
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
    sValidator(
      'param',
      z.object({ orgId: z.string(), projectId: z.string(), issueId: z.string() }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/org/:orgId/project/:projectId/ignore/:issueId',
    sValidator(
      'param',
      z.object({ orgId: z.string(), projectId: z.string(), issueId: z.string() }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/org/:orgId/project/:projectId/ignore/:issueId',
    sValidator(
      'param',
      z.object({ orgId: z.string(), projectId: z.string(), issueId: z.string() }),
    ),
    sValidator(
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
    sValidator(
      'param',
      z.object({ orgId: z.string(), projectId: z.string(), issueId: z.string() }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/org/:orgId/project/:projectId/ignores',
    sValidator('param', z.object({ orgId: z.string(), projectId: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/org/:orgId/project/:projectId/issue/:issueId/jira-issue',
    sValidator(
      'param',
      z.object({ issueId: z.string(), orgId: z.string(), projectId: z.string() }),
    ),
    sValidator(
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
    sValidator(
      'param',
      z.object({ orgId: z.string(), projectId: z.string(), issueId: z.string() }),
    ),
    sValidator(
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
    sValidator('param', z.object({ orgId: z.string(), projectId: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/org/:orgId/project/:projectId/move',
    sValidator('param', z.object({ orgId: z.string(), projectId: z.string() })),
    sValidator(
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
    sValidator('param', z.object({ orgId: z.string(), projectId: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/org/:orgId/project/:projectId/settings',
    sValidator('param', z.object({ orgId: z.string(), projectId: z.string() })),
    sValidator(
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
    sValidator('param', z.object({ orgId: z.string(), projectId: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/org/:orgId/project/:projectId/tags',
    sValidator('param', z.object({ orgId: z.string(), projectId: z.string() })),
    sValidator(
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
    sValidator('param', z.object({ orgId: z.string(), projectId: z.string() })),
    sValidator(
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
    sValidator('param', z.object({ orgId: z.string() })),
    sValidator(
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
  .get('/org/:orgId/provision', sValidator('param', z.object({ orgId: z.string() })), (c) => { throw new Error('Not implemented') })
  .post(
    '/org/:orgId/provision',
    sValidator('param', z.object({ orgId: z.string() })),
    sValidator(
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
  .delete('/org/:orgId/provision', sValidator('param', z.object({ orgId: z.string() })), (c) => { throw new Error('Not implemented') })
  .get('/org/:orgId/settings', sValidator('param', z.object({ orgId: z.string() })), (c) => { throw new Error('Not implemented') })
  .put(
    '/org/:orgId/settings',
    sValidator('param', z.object({ orgId: z.string() })),
    sValidator(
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
  .get('/org/:orgId/webhooks', sValidator('param', z.object({ orgId: z.string() })), (c) => { throw new Error('Not implemented') })
  .post(
    '/org/:orgId/webhooks',
    sValidator('param', z.object({ orgId: z.string() })),
    sValidator(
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
    sValidator('param', z.object({ orgId: z.string(), webhookId: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/org/:orgId/webhooks/:webhookId',
    sValidator('param', z.object({ orgId: z.string(), webhookId: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/org/:orgId/webhooks/:webhookId/ping',
    sValidator('param', z.object({ orgId: z.string(), webhookId: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
