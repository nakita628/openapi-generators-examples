import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'

export const orgHandler = new Hono()
  .post(
    '/org',
    sValidator(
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
  .delete('/org/:orgId', sValidator('param', v.object({ orgId: v.string() })), (c) => { throw new Error('Not implemented') })
  .post(
    '/org/:orgId/audit',
    sValidator('param', v.object({ orgId: v.string() })),
    sValidator(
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
    sValidator(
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
    sValidator('param', v.object({ orgId: v.string() })),
    sValidator(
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
    sValidator(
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
    sValidator(
      'param',
      v.object({
        orgId: v.string(),
        entitlementKey: v.picklist(['licenses', 'reports', 'fullVulnDB']),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/org/:orgId/entitlements', sValidator('param', v.object({ orgId: v.string() })), (c) => { throw new Error('Not implemented') })
  .get('/org/:orgId/integrations', sValidator('param', v.object({ orgId: v.string() })), (c) => { throw new Error('Not implemented') })
  .post(
    '/org/:orgId/integrations',
    sValidator('param', v.object({ orgId: v.string() })),
    sValidator(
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
    sValidator('param', v.object({ orgId: v.string(), integrationId: v.string() })),
    sValidator(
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
    sValidator('param', v.object({ orgId: v.string(), integrationId: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/org/:orgId/integrations/:integrationId/authentication/provision-token',
    sValidator('param', v.object({ orgId: v.string(), integrationId: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/org/:orgId/integrations/:integrationId/authentication/switch-token',
    sValidator('param', v.object({ orgId: v.string(), integrationId: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/org/:orgId/integrations/:integrationId/clone',
    sValidator('param', v.object({ orgId: v.string(), integrationId: v.string() })),
    sValidator(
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
    sValidator('param', v.object({ orgId: v.string(), integrationId: v.string() })),
    sValidator(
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
    sValidator(
      'param',
      v.object({ orgId: v.string(), integrationId: v.string(), jobId: v.string() }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/org/:orgId/integrations/:integrationId/settings',
    sValidator('param', v.object({ orgId: v.string(), integrationId: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/org/:orgId/integrations/:integrationId/settings',
    sValidator('param', v.object({ orgId: v.string(), integrationId: v.string() })),
    sValidator(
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
    sValidator('param', v.object({ orgId: v.string(), type: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/org/:orgId/invite',
    sValidator('param', v.object({ orgId: v.string() })),
    sValidator(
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
    sValidator('param', v.object({ orgId: v.string() })),
    sValidator(
      'query',
      v.object({
        sortBy: v.optional(
          v.picklist(['license', 'dependencies', 'projects', 'severity']),
          'license',
        ),
        order: v.optional(v.picklist(['asc', 'desc']), 'asc'),
      }),
    ),
    sValidator(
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
    sValidator('param', v.object({ orgId: v.string() })),
    sValidator(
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
    sValidator('param', v.object({ orgId: v.string(), userId: v.string() })),
    sValidator(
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
    sValidator('param', v.object({ orgId: v.string(), userId: v.string() })),
    sValidator(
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
    sValidator('param', v.object({ orgId: v.string(), userId: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/org/:orgId/notification-settings',
    sValidator('param', v.object({ orgId: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/org/:orgId/notification-settings',
    sValidator('param', v.object({ orgId: v.string() })),
    sValidator(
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
    sValidator('param', v.object({ orgId: v.string(), projectId: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/org/:orgId/project/:projectId',
    sValidator('param', v.object({ orgId: v.string(), projectId: v.string() })),
    sValidator(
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
    sValidator('param', v.object({ orgId: v.string(), projectId: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/org/:orgId/project/:projectId/activate',
    sValidator('param', v.object({ orgId: v.string(), projectId: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/org/:orgId/project/:projectId/aggregated-issues',
    sValidator('param', v.object({ orgId: v.string(), projectId: v.string() })),
    sValidator(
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
    sValidator('param', v.object({ orgId: v.string(), projectId: v.string() })),
    sValidator(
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
    sValidator('param', v.object({ orgId: v.string(), projectId: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/org/:orgId/project/:projectId/dep-graph',
    sValidator('param', v.object({ orgId: v.string(), projectId: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/org/:orgId/project/:projectId/history',
    sValidator('param', v.object({ orgId: v.string(), projectId: v.string() })),
    sValidator(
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
    sValidator(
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
    sValidator(
      'param',
      v.object({ orgId: v.string(), projectId: v.string(), snapshotId: v.string() }),
    ),
    sValidator(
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
    sValidator(
      'param',
      v.object({
        orgId: v.string(),
        projectId: v.string(),
        snapshotId: v.string(),
        issueId: v.string(),
      }),
    ),
    sValidator(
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
    sValidator(
      'param',
      v.object({ orgId: v.string(), projectId: v.string(), issueId: v.string() }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/org/:orgId/project/:projectId/ignore/:issueId',
    sValidator(
      'param',
      v.object({ orgId: v.string(), projectId: v.string(), issueId: v.string() }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/org/:orgId/project/:projectId/ignore/:issueId',
    sValidator(
      'param',
      v.object({ orgId: v.string(), projectId: v.string(), issueId: v.string() }),
    ),
    sValidator(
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
    sValidator(
      'param',
      v.object({ orgId: v.string(), projectId: v.string(), issueId: v.string() }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/org/:orgId/project/:projectId/ignores',
    sValidator('param', v.object({ orgId: v.string(), projectId: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/org/:orgId/project/:projectId/issue/:issueId/jira-issue',
    sValidator(
      'param',
      v.object({ issueId: v.string(), orgId: v.string(), projectId: v.string() }),
    ),
    sValidator(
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
    sValidator(
      'param',
      v.object({ orgId: v.string(), projectId: v.string(), issueId: v.string() }),
    ),
    sValidator(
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
    sValidator('param', v.object({ orgId: v.string(), projectId: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/org/:orgId/project/:projectId/move',
    sValidator('param', v.object({ orgId: v.string(), projectId: v.string() })),
    sValidator(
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
    sValidator('param', v.object({ orgId: v.string(), projectId: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/org/:orgId/project/:projectId/settings',
    sValidator('param', v.object({ orgId: v.string(), projectId: v.string() })),
    sValidator(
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
    sValidator('param', v.object({ orgId: v.string(), projectId: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/org/:orgId/project/:projectId/tags',
    sValidator('param', v.object({ orgId: v.string(), projectId: v.string() })),
    sValidator(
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
    sValidator('param', v.object({ orgId: v.string(), projectId: v.string() })),
    sValidator(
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
    sValidator('param', v.object({ orgId: v.string() })),
    sValidator(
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
  .get('/org/:orgId/provision', sValidator('param', v.object({ orgId: v.string() })), (c) => { throw new Error('Not implemented') })
  .post(
    '/org/:orgId/provision',
    sValidator('param', v.object({ orgId: v.string() })),
    sValidator(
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
  .delete('/org/:orgId/provision', sValidator('param', v.object({ orgId: v.string() })), (c) => { throw new Error('Not implemented') })
  .get('/org/:orgId/settings', sValidator('param', v.object({ orgId: v.string() })), (c) => { throw new Error('Not implemented') })
  .put(
    '/org/:orgId/settings',
    sValidator('param', v.object({ orgId: v.string() })),
    sValidator(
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
  .get('/org/:orgId/webhooks', sValidator('param', v.object({ orgId: v.string() })), (c) => { throw new Error('Not implemented') })
  .post(
    '/org/:orgId/webhooks',
    sValidator('param', v.object({ orgId: v.string() })),
    sValidator(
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
    sValidator('param', v.object({ orgId: v.string(), webhookId: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/org/:orgId/webhooks/:webhookId',
    sValidator('param', v.object({ orgId: v.string(), webhookId: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/org/:orgId/webhooks/:webhookId/ping',
    sValidator('param', v.object({ orgId: v.string(), webhookId: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
