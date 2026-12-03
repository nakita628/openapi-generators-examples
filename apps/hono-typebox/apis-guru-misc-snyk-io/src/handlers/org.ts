import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type, Codec } from 'typebox'

export const orgHandler = new Hono()
  .post(
    '/org',
    tbValidator(
      'json',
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
    (c) => { throw new Error('Not implemented') },
  )
  .delete('/org/:orgId', tbValidator('param', Type.Object({ orgId: Type.String() })), (c) => { throw new Error('Not implemented') })
  .post(
    '/org/:orgId/audit',
    tbValidator('param', Type.Object({ orgId: Type.String() })),
    tbValidator(
      'query',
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
    tbValidator(
      'json',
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
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/org/:orgId/dependencies',
    tbValidator('param', Type.Object({ orgId: Type.String() })),
    tbValidator(
      'query',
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
    tbValidator(
      'json',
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
                Type.Array(Type.Any(), { description: 'The severities to filter the results by' }),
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
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/org/:orgId/entitlement/:entitlementKey',
    tbValidator(
      'param',
      Type.Object({
        orgId: Type.String(),
        entitlementKey: Type.Union([
          Type.Literal('licenses'),
          Type.Literal('reports'),
          Type.Literal('fullVulnDB'),
        ]),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/org/:orgId/entitlements',
    tbValidator('param', Type.Object({ orgId: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/org/:orgId/integrations',
    tbValidator('param', Type.Object({ orgId: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/org/:orgId/integrations',
    tbValidator('param', Type.Object({ orgId: Type.String() })),
    tbValidator(
      'json',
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
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/org/:orgId/integrations/:integrationId',
    tbValidator('param', Type.Object({ orgId: Type.String(), integrationId: Type.String() })),
    tbValidator(
      'json',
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
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/org/:orgId/integrations/:integrationId/authentication',
    tbValidator('param', Type.Object({ orgId: Type.String(), integrationId: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/org/:orgId/integrations/:integrationId/authentication/provision-token',
    tbValidator('param', Type.Object({ orgId: Type.String(), integrationId: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/org/:orgId/integrations/:integrationId/authentication/switch-token',
    tbValidator('param', Type.Object({ orgId: Type.String(), integrationId: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/org/:orgId/integrations/:integrationId/clone',
    tbValidator('param', Type.Object({ orgId: Type.String(), integrationId: Type.String() })),
    tbValidator(
      'json',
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
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/org/:orgId/integrations/:integrationId/import',
    tbValidator('param', Type.Object({ orgId: Type.String(), integrationId: Type.String() })),
    tbValidator(
      'json',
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
              { files: [{ path: 'example/package.json' }], target: { branch: 'develop', id: 11 } },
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
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/org/:orgId/integrations/:integrationId/import/:jobId',
    tbValidator(
      'param',
      Type.Object({ orgId: Type.String(), integrationId: Type.String(), jobId: Type.String() }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/org/:orgId/integrations/:integrationId/settings',
    tbValidator('param', Type.Object({ orgId: Type.String(), integrationId: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/org/:orgId/integrations/:integrationId/settings',
    tbValidator('param', Type.Object({ orgId: Type.String(), integrationId: Type.String() })),
    tbValidator(
      'json',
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
                    description: "if the organization's project(s) will assign Snyk pull requests.",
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
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/org/:orgId/integrations/:type',
    tbValidator('param', Type.Object({ orgId: Type.String(), type: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/org/:orgId/invite',
    tbValidator('param', Type.Object({ orgId: Type.String() })),
    tbValidator(
      'json',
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
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/org/:orgId/licenses',
    tbValidator('param', Type.Object({ orgId: Type.String() })),
    tbValidator(
      'query',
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
    tbValidator(
      'json',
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
                Type.Array(Type.Any(), { description: 'The severities to filter the results by' }),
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
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/org/:orgId/members',
    tbValidator('param', Type.Object({ orgId: Type.String() })),
    tbValidator(
      'query',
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
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/org/:orgId/members/update/:userId',
    tbValidator('param', Type.Object({ orgId: Type.String(), userId: Type.String() })),
    tbValidator(
      'json',
      Type.Object(
        {
          rolePublicId: Type.Optional(
            Type.String({ description: 'The new role public ID to update the user to.' }),
          ),
        },
        { examples: [{ rolePublicId: '' }] },
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/org/:orgId/members/:userId',
    tbValidator('param', Type.Object({ orgId: Type.String(), userId: Type.String() })),
    tbValidator(
      'json',
      Type.Object(
        {
          role: Type.Optional(
            Type.String({ description: 'The new role of the user, "admin" or "collaborator".' }),
          ),
        },
        { examples: [{ role: '' }] },
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/org/:orgId/members/:userId',
    tbValidator('param', Type.Object({ orgId: Type.String(), userId: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/org/:orgId/notification-settings',
    tbValidator('param', Type.Object({ orgId: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/org/:orgId/notification-settings',
    tbValidator('param', Type.Object({ orgId: Type.String() })),
    tbValidator(
      'json',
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
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/org/:orgId/project/:projectId',
    tbValidator('param', Type.Object({ orgId: Type.String(), projectId: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/org/:orgId/project/:projectId',
    tbValidator('param', Type.Object({ orgId: Type.String(), projectId: Type.String() })),
    tbValidator(
      'json',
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
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/org/:orgId/project/:projectId',
    tbValidator('param', Type.Object({ orgId: Type.String(), projectId: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/org/:orgId/project/:projectId/activate',
    tbValidator('param', Type.Object({ orgId: Type.String(), projectId: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/org/:orgId/project/:projectId/aggregated-issues',
    tbValidator('param', Type.Object({ orgId: Type.String(), projectId: Type.String() })),
    tbValidator(
      'json',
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
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/org/:orgId/project/:projectId/attributes',
    tbValidator('param', Type.Object({ orgId: Type.String(), projectId: Type.String() })),
    tbValidator(
      'json',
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
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/org/:orgId/project/:projectId/deactivate',
    tbValidator('param', Type.Object({ orgId: Type.String(), projectId: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/org/:orgId/project/:projectId/dep-graph',
    tbValidator('param', Type.Object({ orgId: Type.String(), projectId: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/org/:orgId/project/:projectId/history',
    tbValidator('param', Type.Object({ orgId: Type.String(), projectId: Type.String() })),
    tbValidator(
      'query',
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
    tbValidator(
      'json',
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
                imageId: 'sha256:a368cbcfa6789bc347345f6d78902afe138b62ff5373d2aa5f37120277c90a67',
              },
            },
          ],
        },
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/org/:orgId/project/:projectId/history/:snapshotId/aggregated-issues',
    tbValidator(
      'param',
      Type.Object({ orgId: Type.String(), projectId: Type.String(), snapshotId: Type.String() }),
    ),
    tbValidator(
      'json',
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
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/org/:orgId/project/:projectId/history/:snapshotId/issue/:issueId/paths',
    tbValidator(
      'param',
      Type.Object({
        orgId: Type.String(),
        projectId: Type.String(),
        snapshotId: Type.String(),
        issueId: Type.String(),
      }),
    ),
    tbValidator(
      'query',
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
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/org/:orgId/project/:projectId/ignore/:issueId',
    tbValidator(
      'param',
      Type.Object({ orgId: Type.String(), projectId: Type.String(), issueId: Type.String() }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/org/:orgId/project/:projectId/ignore/:issueId',
    tbValidator(
      'param',
      Type.Object({ orgId: Type.String(), projectId: Type.String(), issueId: Type.String() }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/org/:orgId/project/:projectId/ignore/:issueId',
    tbValidator(
      'param',
      Type.Object({ orgId: Type.String(), projectId: Type.String(), issueId: Type.String() }),
    ),
    tbValidator(
      'json',
      Type.Object(
        {
          disregardIfFixable: Type.Boolean({
            description: 'Only ignore the issue if no upgrade or patch is available.',
          }),
          expires: Type.Optional(
            Type.String({ description: 'The timestamp that the issue will no longer be ignored.' }),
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
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/org/:orgId/project/:projectId/ignore/:issueId',
    tbValidator(
      'param',
      Type.Object({ orgId: Type.String(), projectId: Type.String(), issueId: Type.String() }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/org/:orgId/project/:projectId/ignores',
    tbValidator('param', Type.Object({ orgId: Type.String(), projectId: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/org/:orgId/project/:projectId/issue/:issueId/jira-issue',
    tbValidator(
      'param',
      Type.Object({ issueId: Type.String(), orgId: Type.String(), projectId: Type.String() }),
    ),
    tbValidator(
      'json',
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
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/org/:orgId/project/:projectId/issue/:issueId/paths',
    tbValidator(
      'param',
      Type.Object({ orgId: Type.String(), projectId: Type.String(), issueId: Type.String() }),
    ),
    tbValidator(
      'query',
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
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/org/:orgId/project/:projectId/jira-issues',
    tbValidator('param', Type.Object({ orgId: Type.String(), projectId: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/org/:orgId/project/:projectId/move',
    tbValidator('param', Type.Object({ orgId: Type.String(), projectId: Type.String() })),
    tbValidator(
      'json',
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
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/org/:orgId/project/:projectId/settings',
    tbValidator('param', Type.Object({ orgId: Type.String(), projectId: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/org/:orgId/project/:projectId/settings',
    tbValidator('param', Type.Object({ orgId: Type.String(), projectId: Type.String() })),
    tbValidator(
      'json',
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
                    description: "if the organization's project(s) will assign Snyk pull requests.",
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
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/org/:orgId/project/:projectId/settings',
    tbValidator('param', Type.Object({ orgId: Type.String(), projectId: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/org/:orgId/project/:projectId/tags',
    tbValidator('param', Type.Object({ orgId: Type.String(), projectId: Type.String() })),
    tbValidator(
      'json',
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
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/org/:orgId/project/:projectId/tags/remove',
    tbValidator('param', Type.Object({ orgId: Type.String(), projectId: Type.String() })),
    tbValidator(
      'json',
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
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/org/:orgId/projects',
    tbValidator('param', Type.Object({ orgId: Type.String() })),
    tbValidator(
      'json',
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
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/org/:orgId/provision',
    tbValidator('param', Type.Object({ orgId: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/org/:orgId/provision',
    tbValidator('param', Type.Object({ orgId: Type.String() })),
    tbValidator(
      'json',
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
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/org/:orgId/provision',
    tbValidator('param', Type.Object({ orgId: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/org/:orgId/settings',
    tbValidator('param', Type.Object({ orgId: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/org/:orgId/settings',
    tbValidator('param', Type.Object({ orgId: Type.String() })),
    tbValidator(
      'json',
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
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/org/:orgId/webhooks',
    tbValidator('param', Type.Object({ orgId: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/org/:orgId/webhooks',
    tbValidator('param', Type.Object({ orgId: Type.String() })),
    tbValidator(
      'json',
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
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/org/:orgId/webhooks/:webhookId',
    tbValidator('param', Type.Object({ orgId: Type.String(), webhookId: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/org/:orgId/webhooks/:webhookId',
    tbValidator('param', Type.Object({ orgId: Type.String(), webhookId: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/org/:orgId/webhooks/:webhookId/ping',
    tbValidator('param', Type.Object({ orgId: Type.String(), webhookId: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
