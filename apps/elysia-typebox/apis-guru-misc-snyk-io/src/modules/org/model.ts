import { t, type UnwrapSchema } from 'elysia'

export const OrgModel = {
  CreateANewOrganizationBody: t.Object(
    {
      groupId: t.Optional(
        t.String({ description: 'The group ID. The `API_KEY` must have access to this group.' }),
      ),
      name: t.String({ description: 'The name of the new organization' }),
      sourceOrgId: t.Optional(
        t.String({
          description:
            'The id of an organization to copy settings from.\n\nIf provided, this organization must be associated with the same group.\n\nThe items that will be copied are: \nSource control integrations (GitHub, GitLab, BitBucket)\n\\+ Container registries integrations (ACR, Docker Hub, ECR, GCR)\n\\+ Container orchestrators integrations (Kubernetes)\n\\+ PaaS and Serverless Integrations (Heroku, AWS Lambda)\n\\+ Notification integrations (Slack, Jira)\n\\+ Policies\n\\+ Ignore settings\n\\+ Language settings\n\\+ Infrastructure as Code settings\n\\+ Snyk Code settings\n\nThe following will not be copied across:\nService accounts\n\\+ Members\n\\+ Projects\n\\+ Notification preferences',
        }),
      ),
    },
    {
      example: {
        groupId: '4a18d42f-0706-4ad0-b127-24078731fbed',
        name: 'new-org',
        sourceOrgId: '6b4a3261-b68f-43a0-9218-1f082e77f879',
      },
    },
  ),
  RemoveOrganizationParams: t.Object({ orgId: t.String() }),
  GetOrganizationLevelAuditLogsParams: t.Object({ orgId: t.String() }),
  GetOrganizationLevelAuditLogsQuery: t.Object({
    from: t.Optional(t.String()),
    to: t.Optional(t.String()),
    page: t.Optional(t.Number()),
    sortOrder: t.Optional(t.String()),
  }),
  GetOrganizationLevelAuditLogsBody: t.Object(
    {
      filters: t.Optional(
        t.Object({
          email: t.Optional(
            t.String({
              description:
                "User email address. Will fetch only audit logs originated from this user's actions. Ignored if the userId filter is set.",
            }),
          ),
          event: t.Optional(
            t.UnionEnum(
              [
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
              ],
              {
                description:
                  'Will return only logs for this specific event. Only one of event and excludeEvent may be specified in a request.',
                default: undefined,
              },
            ),
          ),
          excludeEvent: t.Optional(
            t.UnionEnum(
              [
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
              ],
              {
                description:
                  'Will return logs except logs for this event. Only one of event and excludeEvent may be specified in a request.',
                default: undefined,
              },
            ),
          ),
          projectId: t.Optional(
            t.String({ description: 'Will return only logs for this specific project.' }),
          ),
          userId: t.Optional(
            t.String({
              description:
                "User public ID. Will fetch only audit logs originated from this user's actions.",
            }),
          ),
        }),
      ),
    },
    { example: { filters: { event: 'api.access', excludeEvent: 'api.access' } } },
  ),
  ListAllDependenciesParams: t.Object({ orgId: t.String() }),
  ListAllDependenciesQuery: t.Object({
    sortBy: t.Optional(
      t.UnionEnum(['projects', 'dependency', 'severity', 'dependenciesWithIssues'], {
        default: 'dependency',
      }),
    ),
    order: t.Optional(t.UnionEnum(['asc', 'desc'], { default: 'asc' })),
    page: t.Optional(t.Number({ default: 1 })),
    perPage: t.Optional(t.Number({ default: 20 })),
  }),
  ListAllDependenciesBody: t.Object(
    {
      filters: t.Optional(
        t.Object({
          depStatus: t.Optional(
            t.String({
              description:
                'Status of the dependency. Requires reporting entitlement. Options: `deprecated` - Include only deprecated packages; `notDeprecated` - Include all packages that are not marked as deprecated; `any` - Include all packages (default)',
            }),
          ),
          dependencies: t.Optional(t.Unknown()),
          languages: t.Optional(
            t.Array(t.Unknown(), { description: 'The type of languages to filter the results by' }),
          ),
          licenses: t.Optional(t.Unknown()),
          projects: t.Optional(t.Unknown()),
          severity: t.Optional(
            t.Array(t.Unknown(), { description: 'The severities to filter the results by' }),
          ),
        }),
      ),
    },
    {
      example: {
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
    },
  ),
  GetAnOrganizationSEntitlementValueParams: t.Object({
    orgId: t.String(),
    entitlementKey: t.UnionEnum(['licenses', 'reports', 'fullVulnDB'], { default: undefined }),
  }),
  ListAllEntitlementsParams: t.Object({ orgId: t.String() }),
  ListParams: t.Object({ orgId: t.String() }),
  AddNewIntegrationParams: t.Object({ orgId: t.String() }),
  AddNewIntegrationBody: t.Union([
    t.Object(
      {
        credentials: t.Union(
          [
            t.Object({
              AcrCredentials: t.Optional(
                t.Object({
                  password: t.String(),
                  registryBase: t.String({ description: 'e.g.: `name.azurecr.io`' }),
                  username: t.String(),
                }),
              ),
            }),
            t.Object({
              ArtifactoryCrCredentials: t.Optional(
                t.Object({
                  password: t.String(),
                  registryBase: t.String({ description: 'e.g.: `name.jfrog.io`' }),
                  username: t.String(),
                }),
              ),
            }),
            t.Object({
              AzureReposCredentials: t.Optional(
                t.Object({ url: t.String(), username: t.String() }),
              ),
            }),
            t.Object({
              BitbucketCloudCredentials: t.Optional(
                t.Object({ password: t.String(), username: t.String() }),
              ),
            }),
            t.Object({
              BitbucketServerCredentials: t.Optional(
                t.Object({ password: t.String(), url: t.String(), username: t.String() }),
              ),
            }),
            t.Object({
              DigitalOceanCrCredentials: t.Optional(
                t.Object({ token: t.String({ description: 'Personal Access Token' }) }),
              ),
            }),
            t.Object({
              DockerHubCredentials: t.Optional(
                t.Object({
                  password: t.String({ description: 'Access Token' }),
                  username: t.String(),
                }),
              ),
            }),
            t.Object({
              EcrCredentials: t.Optional(
                t.Object({
                  region: t.String({ description: 'e.g.: `eu-west-3`' }),
                  roleArn: t.String({
                    description: 'e.g.: `arn:aws:iam::<account-id>:role/<newRole>`',
                  }),
                }),
              ),
            }),
            t.Object({
              GcrCredentials: t.Optional(
                t.Object({
                  password: t.String({ description: 'JSON key file' }),
                  registryBase: t.String({
                    description: 'e.g.: `gcr.io`, `us.gcr.io`, `eu.gcr.io`, `asia.gcr.io`',
                  }),
                }),
              ),
            }),
            t.Object({ GitHubCredentials: t.Optional(t.Object({ token: t.String() })) }),
            t.Object({
              GitHubCrCredentials: t.Optional(
                t.Object({
                  password: t.String(),
                  registryBase: t.String({ description: 'e.g.: `ghcr.io`' }),
                  username: t.String(),
                }),
              ),
            }),
            t.Object({
              GitHubEnterpriseCredentials: t.Optional(
                t.Object({ token: t.String(), url: t.String() }),
              ),
            }),
            t.Object({
              GitLabCredentials: t.Optional(
                t.Object({
                  token: t.String(),
                  url: t.Optional(t.String({ description: 'for self-hosted GitLab only' })),
                }),
              ),
            }),
            t.Object({
              GitLabCrCredentials: t.Optional(
                t.Object({
                  password: t.String(),
                  registryBase: t.String({ description: 'e.g.: `your.gitlab.host`' }),
                  username: t.String(),
                }),
              ),
            }),
            t.Object({
              GoogleArtifactCrCredentials: t.Optional(
                t.Object({
                  password: t.String({ description: 'JSON key file' }),
                  registryBase: t.String({
                    description: 'e.g.: `us-east1-docker.pkg.dev`, `europe-west1-docker.pkg.dev`',
                  }),
                }),
              ),
            }),
            t.Object({
              HarborCrCredentials: t.Optional(
                t.Object({
                  password: t.String(),
                  registryBase: t.String({ description: 'e.g.: `your.harbor.host`' }),
                  username: t.String(),
                }),
              ),
            }),
            t.Object({
              NexusCrCredentials: t.Optional(
                t.Object({
                  password: t.String(),
                  registryBase: t.String({ description: 'e.g.: `your.nexus.host`' }),
                  username: t.String(),
                }),
              ),
            }),
            t.Object({
              QuayCrCredentials: t.Optional(
                t.Object({
                  password: t.String(),
                  registryBase: t.String({ description: 'e.g.: `quay.io`, `your.quay.host`' }),
                  username: t.String(),
                }),
              ),
            }),
          ],
          { description: 'credentials for given integration' },
        ),
        type: t.UnionEnum(
          [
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
          ],
          { description: 'integration type', default: undefined },
        ),
      },
      { example: { credentials: { token: 'GITHUB_TOKEN' }, type: 'github' } },
    ),
    t.Object(
      {
        broker: t.Object(
          { enabled: t.Optional(t.Boolean()) },
          { description: 'brokered integration settings' },
        ),
        type: t.UnionEnum(
          [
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
          ],
          { description: 'integration type', default: undefined },
        ),
      },
      { example: { broker: { enabled: true }, type: 'bitbucket-server' } },
    ),
  ]),
  UpdateExistingIntegrationParams: t.Object({ orgId: t.String(), integrationId: t.String() }),
  UpdateExistingIntegrationBody: t.Union([
    t.Object(
      {
        broker: t.Object(
          { enabled: t.Optional(t.Boolean()) },
          { description: 'brokered integration settings' },
        ),
        type: t.UnionEnum(
          [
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
          ],
          { description: 'integration type', default: undefined },
        ),
      },
      { example: { broker: { enabled: true }, type: 'github' } },
    ),
    t.Object(
      {
        credentials: t.Union(
          [
            t.Object({
              AcrCredentials: t.Optional(
                t.Object({
                  password: t.String(),
                  registryBase: t.String({ description: 'e.g.: `name.azurecr.io`' }),
                  username: t.String(),
                }),
              ),
            }),
            t.Object({
              ArtifactoryCrCredentials: t.Optional(
                t.Object({
                  password: t.String(),
                  registryBase: t.String({ description: 'e.g.: `name.jfrog.io`' }),
                  username: t.String(),
                }),
              ),
            }),
            t.Object({
              AzureReposCredentials: t.Optional(
                t.Object({ url: t.String(), username: t.String() }),
              ),
            }),
            t.Object({
              BitbucketCloudCredentials: t.Optional(
                t.Object({ password: t.String(), username: t.String() }),
              ),
            }),
            t.Object({
              BitbucketServerCredentials: t.Optional(
                t.Object({ password: t.String(), url: t.String(), username: t.String() }),
              ),
            }),
            t.Object({
              DigitalOceanCrCredentials: t.Optional(
                t.Object({ token: t.String({ description: 'Personal Access Token' }) }),
              ),
            }),
            t.Object({
              DockerHubCredentials: t.Optional(
                t.Object({
                  password: t.String({ description: 'Access Token' }),
                  username: t.String(),
                }),
              ),
            }),
            t.Object({
              EcrCredentials: t.Optional(
                t.Object({
                  region: t.String({ description: 'e.g.: `eu-west-3`' }),
                  roleArn: t.String({
                    description: 'e.g.: `arn:aws:iam::<account-id>:role/<newRole>`',
                  }),
                }),
              ),
            }),
            t.Object({
              GcrCredentials: t.Optional(
                t.Object({
                  password: t.String({ description: 'JSON key file' }),
                  registryBase: t.String({
                    description: 'e.g.: `gcr.io`, `us.gcr.io`, `eu.gcr.io`, `asia.gcr.io`',
                  }),
                }),
              ),
            }),
            t.Object({ GitHubCredentials: t.Optional(t.Object({ token: t.String() })) }),
            t.Object({
              GitHubCrCredentials: t.Optional(
                t.Object({
                  password: t.String(),
                  registryBase: t.String({ description: 'e.g.: `ghcr.io`' }),
                  username: t.String(),
                }),
              ),
            }),
            t.Object({
              GitHubEnterpriseCredentials: t.Optional(
                t.Object({ token: t.String(), url: t.String() }),
              ),
            }),
            t.Object({
              GitLabCredentials: t.Optional(
                t.Object({
                  token: t.String(),
                  url: t.Optional(t.String({ description: 'for self-hosted GitLab only' })),
                }),
              ),
            }),
            t.Object({
              GitLabCrCredentials: t.Optional(
                t.Object({
                  password: t.String(),
                  registryBase: t.String({ description: 'e.g.: `your.gitlab.host`' }),
                  username: t.String(),
                }),
              ),
            }),
            t.Object({
              GoogleArtifactCrCredentials: t.Optional(
                t.Object({
                  password: t.String({ description: 'JSON key file' }),
                  registryBase: t.String({
                    description: 'e.g.: `us-east1-docker.pkg.dev`, `europe-west1-docker.pkg.dev`',
                  }),
                }),
              ),
            }),
            t.Object({
              HarborCrCredentials: t.Optional(
                t.Object({
                  password: t.String(),
                  registryBase: t.String({ description: 'e.g.: `your.harbor.host`' }),
                  username: t.String(),
                }),
              ),
            }),
            t.Object({
              NexusCrCredentials: t.Optional(
                t.Object({
                  password: t.String(),
                  registryBase: t.String({ description: 'e.g.: `your.nexus.host`' }),
                  username: t.String(),
                }),
              ),
            }),
            t.Object({
              QuayCrCredentials: t.Optional(
                t.Object({
                  password: t.String(),
                  registryBase: t.String({ description: 'e.g.: `quay.io`, `your.quay.host`' }),
                  username: t.String(),
                }),
              ),
            }),
          ],
          { description: 'credentials for given integration' },
        ),
        type: t.UnionEnum(
          [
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
          ],
          { description: 'integration type', default: undefined },
        ),
      },
      { example: { credentials: { token: 'GITLAB_TOKEN' }, type: 'gitlab' } },
    ),
    t.Object(
      {
        broker: t.Object(
          { enabled: t.Optional(t.Boolean()) },
          { description: 'brokered integration settings' },
        ),
        credentials: t.Union(
          [
            t.Object({
              AcrCredentials: t.Optional(
                t.Object({
                  password: t.String(),
                  registryBase: t.String({ description: 'e.g.: `name.azurecr.io`' }),
                  username: t.String(),
                }),
              ),
            }),
            t.Object({
              ArtifactoryCrCredentials: t.Optional(
                t.Object({
                  password: t.String(),
                  registryBase: t.String({ description: 'e.g.: `name.jfrog.io`' }),
                  username: t.String(),
                }),
              ),
            }),
            t.Object({
              AzureReposCredentials: t.Optional(
                t.Object({ url: t.String(), username: t.String() }),
              ),
            }),
            t.Object({
              BitbucketCloudCredentials: t.Optional(
                t.Object({ password: t.String(), username: t.String() }),
              ),
            }),
            t.Object({
              BitbucketServerCredentials: t.Optional(
                t.Object({ password: t.String(), url: t.String(), username: t.String() }),
              ),
            }),
            t.Object({
              DigitalOceanCrCredentials: t.Optional(
                t.Object({ token: t.String({ description: 'Personal Access Token' }) }),
              ),
            }),
            t.Object({
              DockerHubCredentials: t.Optional(
                t.Object({
                  password: t.String({ description: 'Access Token' }),
                  username: t.String(),
                }),
              ),
            }),
            t.Object({
              EcrCredentials: t.Optional(
                t.Object({
                  region: t.String({ description: 'e.g.: `eu-west-3`' }),
                  roleArn: t.String({
                    description: 'e.g.: `arn:aws:iam::<account-id>:role/<newRole>`',
                  }),
                }),
              ),
            }),
            t.Object({
              GcrCredentials: t.Optional(
                t.Object({
                  password: t.String({ description: 'JSON key file' }),
                  registryBase: t.String({
                    description: 'e.g.: `gcr.io`, `us.gcr.io`, `eu.gcr.io`, `asia.gcr.io`',
                  }),
                }),
              ),
            }),
            t.Object({ GitHubCredentials: t.Optional(t.Object({ token: t.String() })) }),
            t.Object({
              GitHubCrCredentials: t.Optional(
                t.Object({
                  password: t.String(),
                  registryBase: t.String({ description: 'e.g.: `ghcr.io`' }),
                  username: t.String(),
                }),
              ),
            }),
            t.Object({
              GitHubEnterpriseCredentials: t.Optional(
                t.Object({ token: t.String(), url: t.String() }),
              ),
            }),
            t.Object({
              GitLabCredentials: t.Optional(
                t.Object({
                  token: t.String(),
                  url: t.Optional(t.String({ description: 'for self-hosted GitLab only' })),
                }),
              ),
            }),
            t.Object({
              GitLabCrCredentials: t.Optional(
                t.Object({
                  password: t.String(),
                  registryBase: t.String({ description: 'e.g.: `your.gitlab.host`' }),
                  username: t.String(),
                }),
              ),
            }),
            t.Object({
              GoogleArtifactCrCredentials: t.Optional(
                t.Object({
                  password: t.String({ description: 'JSON key file' }),
                  registryBase: t.String({
                    description: 'e.g.: `us-east1-docker.pkg.dev`, `europe-west1-docker.pkg.dev`',
                  }),
                }),
              ),
            }),
            t.Object({
              HarborCrCredentials: t.Optional(
                t.Object({
                  password: t.String(),
                  registryBase: t.String({ description: 'e.g.: `your.harbor.host`' }),
                  username: t.String(),
                }),
              ),
            }),
            t.Object({
              NexusCrCredentials: t.Optional(
                t.Object({
                  password: t.String(),
                  registryBase: t.String({ description: 'e.g.: `your.nexus.host`' }),
                  username: t.String(),
                }),
              ),
            }),
            t.Object({
              QuayCrCredentials: t.Optional(
                t.Object({
                  password: t.String(),
                  registryBase: t.String({ description: 'e.g.: `quay.io`, `your.quay.host`' }),
                  username: t.String(),
                }),
              ),
            }),
          ],
          { description: 'credentials for given integration' },
        ),
        type: t.UnionEnum(
          [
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
          ],
          { description: 'integration type', default: undefined },
        ),
      },
      {
        example: {
          broker: { enabled: false },
          credentials: { token: 'GITHUB_TOKEN' },
          type: 'github',
        },
      },
    ),
  ]),
  DeleteCredentialsParams: t.Object({ orgId: t.String(), integrationId: t.String() }),
  ProvisionNewBrokerTokenParams: t.Object({ orgId: t.String(), integrationId: t.String() }),
  SwitchBetweenBrokerTokensParams: t.Object({ orgId: t.String(), integrationId: t.String() }),
  CloneAnIntegrationWithSettingsAndCredentialsParams: t.Object({
    orgId: t.String(),
    integrationId: t.String(),
  }),
  CloneAnIntegrationWithSettingsAndCredentialsBody: t.Object(
    {
      destinationOrgPublicId: t.String({
        description:
          'The organization public ID. The `API_KEY` must have access to this organization.',
      }),
    },
    { example: { destinationOrgPublicId: '9a3e5d90-b782-468a-a042-9a2073736f0b1' } },
  ),
  ImportTargetsParams: t.Object({ orgId: t.String(), integrationId: t.String() }),
  ImportTargetsBody: t.Union([
    t.Object(
      {
        exclusionGlobs: t.Optional(
          t.String({
            description:
              'a comma-separated list of up to 10 folder names to exclude from scanning (each folder name must not exceed 100 characters). If not specified, it will default to "fixtures, tests, \\_\\_tests\\_\\_, node_modules". If an empty string is provided - no folders will be excluded. This attribute is only respected with Open Source and Container scan targets.',
          }),
        ),
        files: t.Optional(t.Array(t.Unknown(), { description: 'an array of file objects' })),
        target: t.Optional(
          t.Object({
            branch: t.String({
              description:
                'default branch of the repo (Please contact support if you want to import a non default repo branch)',
            }),
            name: t.String({ description: 'name of the repo' }),
            owner: t.String({
              description:
                'for Github: account owner of the repository; for Azure Repos, this is `Project ID`; for Bitbucket Cloud, this is the `Workspace ID`',
            }),
          }),
        ),
      },
      {
        example: {
          files: [{ path: 'example/package.json' }],
          target: { branch: 'main', name: 'goof', owner: 'org-security' },
        },
      },
    ),
    t.Object(
      {
        exclusionGlobs: t.Optional(
          t.String({
            description:
              'a comma-separated list of up to 10 folder names to exclude from scanning. If not specified, it will default to "fixtures, tests, \\_\\_tests\\_\\_, node_modules". If an empty string is provided - no folders will be excluded. This attribute is only respected with Open Source and Container scan targets.',
          }),
        ),
        files: t.Optional(t.Array(t.Unknown(), { description: 'an array of file objects' })),
        target: t.Optional(
          t.Object({
            branch: t.String({ description: 'repo branch' }),
            id: t.Number({ description: 'id of the repo' }),
          }),
        ),
      },
      {
        example: {
          files: [{ path: 'example/package.json' }],
          target: { branch: 'develop', id: 11 },
        },
      },
    ),
    t.Object(
      {
        exclusionGlobs: t.Optional(
          t.String({
            description:
              'a comma-separated list of up to 10 folder names to exclude from scanning. If not specified, it will default to "fixtures, tests, \\_\\_tests\\_\\_, node_modules". If an empty string is provided - no folders will be excluded. This attribute is only respected with Open Source and Container scan targets.',
          }),
        ),
        files: t.Optional(t.Array(t.Unknown(), { description: 'an array of file objects' })),
        target: t.Optional(
          t.Object({
            branch: t.Optional(t.String({ description: 'target branch name' })),
            name: t.Optional(t.String({ description: 'custom name for the project' })),
            projectKey: t.String({ description: 'project key' }),
            repoSlug: t.String({ description: 'slug of the repo' }),
          }),
        ),
      },
      {
        example: {
          files: [{ path: 'example/package.json' }],
          target: { projectKey: 'SNYK_REPOS', repoSlug: 'test' },
        },
      },
    ),
    t.Object(
      {
        files: t.Optional(t.Array(t.Unknown(), { description: 'an array of file objects' })),
        target: t.Optional(
          t.Object({
            appId: t.String({ description: 'ID of the app' }),
            slugId: t.String({ description: 'ID of the slug' }),
          }),
        ),
      },
      { example: { files: [{ path: '' }], target: { appId: '', slugId: '' } } },
    ),
    t.Object(
      {
        files: t.Optional(t.Array(t.Unknown(), { description: 'an array of file objects' })),
        target: t.Optional(t.Object({ functionId: t.String({ description: 'ID of the app' }) })),
      },
      { example: { files: [{ path: '' }], target: { functionId: '' } } },
    ),
    t.Object(
      {
        files: t.Optional(t.Array(t.Unknown(), { description: 'an array of file objects' })),
        target: t.Optional(t.Object({ appId: t.String({ description: 'ID of the app' }) })),
      },
      { example: { files: [{ path: '' }], target: { appId: '' } } },
    ),
    t.Object(
      {
        target: t.Optional(
          t.Object({
            name: t.String({
              description: 'image name including tag prefixed by organization name',
            }),
          }),
        ),
      },
      { example: { target: { name: 'organization/repository:tag' } } },
    ),
    t.Object(
      {
        target: t.Optional(
          t.Object({ name: t.String({ description: 'image name including tag' }) }),
        ),
      },
      { example: { target: { name: 'repository:tag' } } },
    ),
    t.Object(
      {
        target: t.Optional(
          t.Object({
            name: t.String({
              description: 'image name including tag prefixed by project id or project name',
            }),
          }),
        ),
      },
      { example: { target: { name: 'project/repository:tag' } } },
    ),
  ]),
  GetImportJobDetailsParams: t.Object({
    orgId: t.String(),
    integrationId: t.String(),
    jobId: t.String(),
  }),
  RetrieveParams: t.Object({ orgId: t.String(), integrationId: t.String() }),
  UpdateParams: t.Object({ orgId: t.String(), integrationId: t.String() }),
  UpdateBody: t.Object(
    {
      autoDepUpgradeEnabled: t.Optional(
        t.Boolean({ description: 'Defines if the functionality is enabled' }),
      ),
      autoDepUpgradeIgnoredDependencies: t.Optional(
        t.Array(t.Unknown(), {
          description: 'A list of strings defining what dependencies should be ignored',
        }),
      ),
      autoDepUpgradeLimit: t.Optional(
        t.Number({
          description:
            'A limit on how many automatic dependency upgrade PRs can be opened simultaneously',
        }),
      ),
      autoDepUpgradeMinAge: t.Optional(
        t.Number({
          description: 'The age (in days) that an automatic dependency check is valid for',
        }),
      ),
      autoRemediationPrs: t.Optional(
        t.Object(
          {
            backlogPrsEnabled: t.Optional(
              t.Boolean({
                description: 'If true, allows automatic remediation of prioritized backlog issues',
              }),
            ),
            freshPrsEnabled: t.Optional(
              t.Boolean({
                description:
                  'If true, allows automatic remediation of newly identified issues, or older issues where a fix has been identified',
              }),
            ),
            usePatchRemediation: t.Optional(
              t.Boolean({ description: 'If true, allows using patched remediation' }),
            ),
          },
          { description: 'Defines automatic remediation policies' },
        ),
      ),
      dockerfileSCMEnabled: t.Optional(
        t.Boolean({
          description:
            'If true, will automatically detect and scan Dockerfiles in your Git repositories, surface base image vulnerabilities and recommend possible fixes',
        }),
      ),
      manualRemediationPrs: t.Optional(
        t.Object(
          {
            usePatchRemediation: t.Optional(
              t.Boolean({ description: 'If true, allows using patched remediation' }),
            ),
          },
          { description: 'Defines manual remediation policies' },
        ),
      ),
      pullRequestAssignment: t.Optional(
        t.Object(
          {
            assignees: t.Optional(
              t.Array(t.Unknown(), {
                description:
                  "an array of usernames that have contributed to the organization's project(s).",
              }),
            ),
            enabled: t.Optional(
              t.Boolean({
                description: "if the organization's project(s) will assign Snyk pull requests.",
              }),
            ),
            type: t.Optional(
              t.UnionEnum(['auto', 'manual'], {
                description: 'a string representing the type of assignment your projects require.',
                default: undefined,
              }),
            ),
          },
          { description: 'assign Snyk pull requests' },
        ),
      ),
      pullRequestFailOnAnyVulns: t.Optional(
        t.Boolean({
          description:
            'If an opened PR should fail to be validated if any vulnerable dependencies have been detected',
        }),
      ),
      pullRequestFailOnlyForHighSeverity: t.Optional(
        t.Boolean({
          description:
            'If an opened PR only should fail its validation if any dependencies are marked as being of high severity',
        }),
      ),
      pullRequestTestEnabled: t.Optional(
        t.Boolean({ description: 'If opened PRs should be tested' }),
      ),
    },
    {
      example: {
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
    },
  ),
  GetExistingIntegrationByTypeParams: t.Object({ orgId: t.String(), integrationId: t.String() }),
  InviteUsersParams: t.Object({ orgId: t.String() }),
  InviteUsersBody: t.Object(
    {
      email: t.Optional(t.String({ description: 'The email of the user.' })),
      isAdmin: t.Optional(t.Boolean({ description: '(optional) Set the role as admin.' })),
    },
    { example: { email: '' } },
  ),
  ListAllLicensesParams: t.Object({ orgId: t.String() }),
  ListAllLicensesQuery: t.Object({
    sortBy: t.Optional(
      t.UnionEnum(['license', 'dependencies', 'projects', 'severity'], { default: 'license' }),
    ),
    order: t.Optional(t.UnionEnum(['asc', 'desc'], { default: 'asc' })),
  }),
  ListAllLicensesBody: t.Object(
    {
      filters: t.Optional(
        t.Object({
          dependencies: t.Optional(t.Unknown()),
          languages: t.Optional(
            t.Array(t.Unknown(), { description: 'The type of languages to filter the results by' }),
          ),
          licenses: t.Optional(t.Unknown()),
          projects: t.Optional(t.Unknown()),
          severity: t.Optional(
            t.Array(t.Unknown(), { description: 'The severities to filter the results by' }),
          ),
        }),
      ),
    },
    {
      example: {
        filters: {
          dependencies: [],
          languages: ['node', 'ruby', 'java'],
          licenses: [],
          projects: [],
          severity: ['none', 'high', 'medium', 'low'],
        },
      },
    },
  ),
  ListMembersParams: t.Object({ orgId: t.String() }),
  ListMembersQuery: t.Object({ includeGroupAdmins: t.Optional(t.Boolean({ default: 'false' })) }),
  UpdateAMemberSRoleInTheOrganizationParams: t.Object({ orgId: t.String(), userId: t.String() }),
  UpdateAMemberSRoleInTheOrganizationBody: t.Object(
    {
      rolePublicId: t.Optional(
        t.String({ description: 'The new role public ID to update the user to.' }),
      ),
    },
    { example: { rolePublicId: '' } },
  ),
  UpdateAMemberInTheOrganizationParams: t.Object({ orgId: t.String(), userId: t.String() }),
  UpdateAMemberInTheOrganizationBody: t.Object(
    {
      role: t.Optional(
        t.String({ description: 'The new role of the user, "admin" or "collaborator".' }),
      ),
    },
    { example: { role: '' } },
  ),
  RemoveAMemberFromTheOrganizationParams: t.Object({ orgId: t.String(), userId: t.String() }),
  getOrgByOrgIdNotificationSettingsParams: t.Object({ orgId: t.String() }),
  SetNotificationSettingsParams: t.Object({ orgId: t.String() }),
  SetNotificationSettingsBody: t.Object(
    {
      'new-issues-remediations': t.Optional(
        t.Object({
          enabled: t.Boolean({ description: 'Whether notifications should be sent' }),
          issueSeverity: t.UnionEnum(['all', 'high'], {
            description:
              'The severity levels of issues to send notifications for (only applicable for `new-remediations-vulnerabilities` notificationType)',
            default: undefined,
          }),
          issueType: t.UnionEnum(['all', 'vuln', 'license', 'none'], {
            description:
              'Filter the types of issue to include in notifications (only applicable for `new-remediations-vulnerabilities` notificationType)',
            default: undefined,
          }),
        }),
      ),
      'project-imported': t.Optional(
        t.Object({ enabled: t.Boolean({ description: 'Whether notifications should be sent' }) }),
      ),
      'test-limit': t.Optional(
        t.Object({ enabled: t.Boolean({ description: 'Whether notifications should be sent' }) }),
      ),
      'weekly-report': t.Optional(
        t.Object({ enabled: t.Boolean({ description: 'Whether notifications should be sent' }) }),
      ),
    },
    {
      example: {
        'new-issues-remediations': { enabled: true, issueSeverity: 'high', issueType: 'vuln' },
        'project-imported': { enabled: true },
        'test-limit': { enabled: true },
        'weekly-report': { enabled: true },
      },
    },
  ),
  RetrieveASingleProjectParams: t.Object({ orgId: t.String(), projectId: t.String() }),
  UpdateAProjectParams: t.Object({ orgId: t.String(), projectId: t.String() }),
  UpdateAProjectBody: t.Object(
    {
      branch: t.Optional(
        t.String({ description: 'The branch that this project should be monitoring' }),
      ),
      owner: t.Optional(
        t.Object(
          { id: t.Optional(t.String({ description: 'A user to assign as the project owner.' })) },
          {
            description:
              'Set to `null` to remove all ownership. User must be a member of the same organization as the project.',
          },
        ),
      ),
    },
    { example: { branch: 'main', owner: { id: '1acd4d09-5602-4d04-9640-045fe928aaea' } } },
  ),
  DeleteAProjectParams: t.Object({ orgId: t.String(), projectId: t.String() }),
  ActivateParams: t.Object({ orgId: t.String(), projectId: t.String() }),
  ListAllAggregatedIssuesParams: t.Object({ orgId: t.String(), projectId: t.String() }),
  ListAllAggregatedIssuesBody: t.Object(
    {
      filters: t.Optional(
        t.Object({
          exploitMaturity: t.Optional(
            t.Array(t.Unknown(), {
              description:
                'The exploit maturity levels of issues to filter the results by (Non-IaC projects only)',
            }),
          ),
          ignored: t.Optional(
            t.Boolean({
              description:
                'If set to `true`, only include issues which are ignored, if set to `false`, only include issues which are not ignored',
            }),
          ),
          patched: t.Optional(
            t.Boolean({
              description:
                'If set to `true`, only include issues which are patched, if set to `false`, only include issues which are not patched (Non-IaC projects only)',
            }),
          ),
          priority: t.Optional(
            t.Object(
              {
                score: t.Optional(
                  t.Object(
                    { max: t.Optional(t.Number()), min: t.Optional(t.Number()) },
                    {
                      description: 'Include issues where the priority score is between min and max',
                    },
                  ),
                ),
              },
              { description: 'The priority to filter the issues by (Non-IaC projects only)' },
            ),
          ),
          severities: t.Optional(
            t.Array(t.Unknown(), {
              description: 'The severity levels of issues to filter the results by',
            }),
          ),
          types: t.Optional(
            t.Array(t.Unknown(), {
              description: 'The type of issues to filter the results by (Non-IaC projects only)',
            }),
          ),
        }),
      ),
      includeDescription: t.Optional(
        t.Boolean({
          description:
            "If set to `true`, Include issue's description, if set to `false` (by default), it won't (Non-IaC projects only)",
        }),
      ),
      includeIntroducedThrough: t.Optional(
        t.Boolean({
          description:
            "If set to `true`, Include issue's introducedThrough, if set to `false` (by default), it won't. It's for container only projects (Non-IaC projects only)",
        }),
      ),
    },
    { example: { includeDescription: false, includeIntroducedThrough: false } },
  ),
  ApplyingAttributesParams: t.Object({ orgId: t.String(), projectId: t.String() }),
  ApplyingAttributesBody: t.Object(
    {
      criticality: t.Optional(t.Array(t.Unknown())),
      environment: t.Optional(t.Array(t.Unknown())),
      lifecycle: t.Optional(t.Array(t.Unknown())),
    },
    { example: { criticality: ['high'], environment: ['backend'], lifecycle: ['development'] } },
  ),
  DeactivateParams: t.Object({ orgId: t.String(), projectId: t.String() }),
  GetProjectDependencyGraphParams: t.Object({ orgId: t.String(), projectId: t.String() }),
  ListAllProjectSnapshotsParams: t.Object({ orgId: t.String(), projectId: t.String() }),
  ListAllProjectSnapshotsQuery: t.Object({
    perPage: t.Optional(t.Number()),
    page: t.Optional(t.Number()),
  }),
  ListAllProjectSnapshotsBody: t.Object(
    {
      filters: t.Optional(
        t.Object({
          imageId: t.Optional(
            t.String({ description: 'For container projects, filter by the ID of the image' }),
          ),
        }),
      ),
    },
    {
      example: {
        filters: {
          imageId: 'sha256:a368cbcfa6789bc347345f6d78902afe138b62ff5373d2aa5f37120277c90a67',
        },
      },
    },
  ),
  ListAllProjectSnapshotAggregatedIssuesParams: t.Object({
    orgId: t.String(),
    projectId: t.String(),
    snapshotId: t.String(),
  }),
  ListAllProjectSnapshotAggregatedIssuesBody: t.Object(
    {
      filters: t.Optional(
        t.Object({
          exploitMaturity: t.Optional(
            t.Array(t.Unknown(), {
              description:
                'The exploit maturity levels of issues to filter the results by (Non-IaC projects only)',
            }),
          ),
          ignored: t.Optional(
            t.Boolean({
              description:
                'If set to `true`, only include issues which are ignored, if set to `false`, only include issues which are not ignored',
            }),
          ),
          patched: t.Optional(
            t.Boolean({
              description:
                'If set to `true`, only include issues which are patched, if set to `false`, only include issues which are not patched (Non-IaC projects only)',
            }),
          ),
          priority: t.Optional(
            t.Object(
              {
                score: t.Optional(
                  t.Object(
                    { max: t.Optional(t.Number()), min: t.Optional(t.Number()) },
                    {
                      description: 'Include issues where the priority score is between min and max',
                    },
                  ),
                ),
              },
              { description: 'The priority to filter the issues by (Non-IaC projects only)' },
            ),
          ),
          severities: t.Optional(
            t.Array(t.Unknown(), {
              description: 'The severity levels of issues to filter the results by',
            }),
          ),
          types: t.Optional(
            t.Array(t.Unknown(), {
              description: 'The type of issues to filter the results by (Non-IaC projects only)',
            }),
          ),
        }),
      ),
      includeDescription: t.Optional(
        t.Boolean({
          description:
            "If set to `true`, Include issue's description, if set to `false` (by default), it won't (Non-IaC projects only)",
        }),
      ),
      includeIntroducedThrough: t.Optional(
        t.Boolean({
          description:
            "If set to `true`, Include issue's introducedThrough, if set to `false` (by default), it won't. It's for container only projects (Non-IaC projects only)",
        }),
      ),
    },
    { example: { includeDescription: false, includeIntroducedThrough: false } },
  ),
  ListAllProjectSnapshotIssuePathsParams: t.Object({
    orgId: t.String(),
    projectId: t.String(),
    snapshotId: t.String(),
    issueId: t.String(),
  }),
  ListAllProjectSnapshotIssuePathsQuery: t.Object({
    perPage: t.Optional(t.Number({ default: 100 })),
    page: t.Optional(t.Number({ default: 1 })),
  }),
  RetrieveIgnoreParams: t.Object({ orgId: t.String(), projectId: t.String(), issueId: t.String() }),
  ReplaceIgnoresParams: t.Object({ orgId: t.String(), projectId: t.String(), issueId: t.String() }),
  AddIgnoreParams: t.Object({ orgId: t.String(), projectId: t.String(), issueId: t.String() }),
  AddIgnoreBody: t.Object(
    {
      disregardIfFixable: t.Boolean({
        description: 'Only ignore the issue if no upgrade or patch is available.',
      }),
      expires: t.Optional(
        t.String({ description: 'The timestamp that the issue will no longer be ignored.' }),
      ),
      ignorePath: t.Optional(
        t.String({
          description: 'The path to ignore (default is `*` which represents all paths).',
        }),
      ),
      reason: t.Optional(t.String({ description: 'The reason that the issue was ignored.' })),
      reasonType: t.UnionEnum(['not-vulnerable', 'wont-fix', 'temporary-ignore'], {
        description: 'The classification of the ignore.',
        default: undefined,
      }),
    },
    {
      example: {
        disregardIfFixable: false,
        expires: '',
        ignorePath: '',
        reason: '',
        reasonType: 'not-vulnerable',
      },
    },
  ),
  DeleteIgnoresParams: t.Object({ orgId: t.String(), projectId: t.String(), issueId: t.String() }),
  ListAllIgnoresParams: t.Object({ orgId: t.String(), projectId: t.String() }),
  CreateJiraIssueParams: t.Object({
    issueId: t.String(),
    orgId: t.String(),
    projectId: t.String(),
  }),
  CreateJiraIssueBody: t.Object(
    {
      fields: t.Optional(
        t.Object({
          issuetype: t.Optional(
            t.Object(
              {},
              {
                description:
                  'See https://developer.atlassian.com/cloud/jira/platform/rest/v3/api-group-issues/#api-rest-api-3-issue-post for details of what to send as fields.',
              },
            ),
          ),
          project: t.Optional(
            t.Object(
              {},
              {
                description:
                  'See https://developer.atlassian.com/cloud/jira/platform/rest/v3/api-group-issues/#api-rest-api-3-issue-post for details of what to send as fields.',
              },
            ),
          ),
          summary: t.Optional(
            t.String({
              description:
                'See https://developer.atlassian.com/cloud/jira/platform/rest/v3/api-group-issues/#api-rest-api-3-issue-post for details of what to send as fields.',
            }),
          ),
        }),
      ),
    },
    { example: { fields: { issuetype: {}, project: {}, summary: '' } } },
  ),
  ListAllProjectIssuePathsParams: t.Object({
    orgId: t.String(),
    projectId: t.String(),
    issueId: t.String(),
  }),
  ListAllProjectIssuePathsQuery: t.Object({
    snapshotId: t.Optional(t.String({ default: 'latest' })),
    perPage: t.Optional(t.Number({ default: 100 })),
    page: t.Optional(t.Number({ default: 1 })),
  }),
  ListAllJiraIssuesParams: t.Object({ orgId: t.String(), projectId: t.String() }),
  MoveProjectToADifferentOrganizationParams: t.Object({ orgId: t.String(), projectId: t.String() }),
  MoveProjectToADifferentOrganizationBody: t.Object(
    {
      targetOrgId: t.Optional(
        t.String({
          description:
            'The ID of the organization that the project should be moved to. The API_KEY must have group admin permissions. If the project is moved to a new group, a personal level API key is needed.',
        }),
      ),
    },
    { example: { targetOrgId: '4a18d42f-0706-4ad0-b127-24078731fbed' } },
  ),
  ListProjectSettingsParams: t.Object({ orgId: t.String(), projectId: t.String() }),
  UpdateProjectSettingsParams: t.Object({ orgId: t.String(), projectId: t.String() }),
  UpdateProjectSettingsBody: t.Object(
    {
      autoDepUpgradeEnabled: t.Optional(
        t.Boolean({
          description: 'If set to `true`, Snyk will raise dependency upgrade PRs automatically.',
        }),
      ),
      autoDepUpgradeIgnoredDependencies: t.Optional(
        t.Array(t.Unknown(), {
          description:
            'An array of comma-separated strings with names of dependencies you wish Snyk to ignore to upgrade.',
        }),
      ),
      autoDepUpgradeLimit: t.Optional(
        t.Number({ description: 'The limit on auto dependency upgrade PRs.' }),
      ),
      autoDepUpgradeMinAge: t.Optional(
        t.Number({
          description: 'The age (in days) that an automatic dependency check is valid for',
        }),
      ),
      autoRemediationPrs: t.Optional(
        t.Object(
          {
            backlogPrsEnabled: t.Optional(
              t.Boolean({
                description:
                  'If true, allows automatic remediation of newly identified issues, or older issues where a fix has been identified',
              }),
            ),
            freshPrsEnabled: t.Optional(
              t.Boolean({
                description: 'If true, allows automatic remediation of prioritized backlog issues',
              }),
            ),
            usePatchRemediation: t.Optional(
              t.Boolean({ description: 'If true, allows using patched remediation' }),
            ),
          },
          { description: 'Defines automatic remediation policies' },
        ),
      ),
      pullRequestAssignment: t.Optional(
        t.Object(
          {
            assignees: t.Optional(
              t.Array(t.Unknown(), {
                description:
                  "an array of usernames that have contributed to the organization's project(s).",
              }),
            ),
            enabled: t.Optional(
              t.Boolean({
                description: "if the organization's project(s) will assign Snyk pull requests.",
              }),
            ),
            type: t.Optional(
              t.UnionEnum(['auto', 'manual'], {
                description: 'a string representing the type of assignment your projects require.',
                default: undefined,
              }),
            ),
          },
          { description: 'assign Snyk pull requests' },
        ),
      ),
      pullRequestFailOnAnyVulns: t.Optional(
        t.Boolean({
          description:
            'If set to `true`, fail Snyk Test if the repo has any vulnerabilities. Otherwise, fail only when the PR is adding a vulnerable dependency.',
        }),
      ),
      pullRequestFailOnlyForHighSeverity: t.Optional(
        t.Boolean({
          description:
            'If set to `true`, fail Snyk Test only for high and critical severity vulnerabilities',
        }),
      ),
      pullRequestTestEnabled: t.Optional(
        t.Boolean({
          description: 'If set to `true`, Snyk Test checks PRs for vulnerabilities.:cq',
        }),
      ),
    },
    {
      example: {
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
    },
  ),
  DeleteProjectSettingsParams: t.Object({ orgId: t.String(), projectId: t.String() }),
  AddATagToAProjectParams: t.Object({ orgId: t.String(), projectId: t.String() }),
  AddATagToAProjectBody: t.Object(
    {
      key: t.Optional(
        t.String({ description: 'Alphanumeric including - and _ with a limit of 30 characters' }),
      ),
      value: t.Optional(
        t.String({ description: 'Alphanumeric including - and _ with a limit of 50 characters' }),
      ),
    },
    { example: { key: 'example-tag-key', value: 'example-tag-value' } },
  ),
  RemoveATagFromAProjectParams: t.Object({ orgId: t.String(), projectId: t.String() }),
  RemoveATagFromAProjectBody: t.Object(
    {
      key: t.Optional(
        t.String({ description: 'Alphanumeric including - and _ with a limit of 30 characters' }),
      ),
      value: t.Optional(
        t.String({ description: 'Alphanumeric including - and _ with a limit of 50 characters' }),
      ),
    },
    { example: { key: 'example-tag-key', value: 'example-tag-value' } },
  ),
  ListAllProjectsParams: t.Object({ orgId: t.String() }),
  ListAllProjectsBody: t.Object(
    {
      filters: t.Optional(
        t.Object({
          attributes: t.Optional(
            t.Object(
              {
                criticality: t.Optional(t.Array(t.Unknown())),
                environment: t.Optional(t.Array(t.Unknown())),
                lifecycle: t.Optional(t.Array(t.Unknown())),
              },
              {
                description:
                  'When you filter by multiple values on a single attribute, you will return projects that have been assigned one or more of the values in the filter.\n\nWhen you filter by multiple attributes, you will return projects which have been assigned values of both attributes in the filter.',
              },
            ),
          ),
          isMonitored: t.Optional(
            t.Boolean({
              description:
                'If set to `true`, only include projects which are monitored, if set to `false`, only include projects which are not monitored',
            }),
          ),
          name: t.Optional(
            t.String({
              description:
                'If supplied, only projects that have a name that **starts with** this value will be returned',
            }),
          ),
          origin: t.Optional(
            t.String({
              description:
                'If supplied, only projects that exactly match this origin will be returned',
            }),
          ),
          tags: t.Optional(
            t.Object({
              includes: t.Optional(
                t.Array(t.Unknown(), {
                  description:
                    'A project must have all provided tags in order to be included in the response. A maximum of 3 tags can be supplied.',
                }),
              ),
            }),
          ),
          type: t.Optional(
            t.String({
              description:
                'If supplied, only projects that exactly match this type will be returned',
            }),
          ),
        }),
      ),
    },
    {
      example: {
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
    },
  ),
  ListPendingUserProvisionsParams: t.Object({ orgId: t.String() }),
  ProvisionAUserToTheOrganizationParams: t.Object({ orgId: t.String() }),
  ProvisionAUserToTheOrganizationBody: t.Object(
    {
      email: t.String({ description: 'The email of the user.' }),
      role: t.Optional(
        t.String({
          description:
            'Deprecated. Name of the role to grant this user. Must be one of `ADMIN`, `COLLABORATOR`, or `RESTRICTED_COLLABORATOR`. This field is invalid if `rolePublicId` is supplied with the request.',
        }),
      ),
      rolePublicId: t.Optional(t.String({ description: 'ID of the role to grant this user.' })),
    },
    { example: { email: '', role: '', rolePublicId: '' } },
  ),
  DeletePendingUserProvisionParams: t.Object({ orgId: t.String() }),
  ViewOrganizationSettingsParams: t.Object({ orgId: t.String() }),
  UpdateOrganizationSettingsParams: t.Object({ orgId: t.String() }),
  UpdateOrganizationSettingsBody: t.Object(
    {
      requestAccess: t.Optional(
        t.Object(
          {
            enabled: t.Boolean({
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
    { example: { requestAccess: { enabled: true } } },
  ),
  ListWebhooksParams: t.Object({ orgId: t.String() }),
  CreateAWebhookParams: t.Object({ orgId: t.String() }),
  CreateAWebhookBody: t.Object({
    secret: t.Optional(
      t.String({
        description:
          'This is a password you create, that Snyk uses to sign our transports to you, so you be sure the notification is authentic. Your `secret` should: Be a random string with high entropy; Not be used for anything else; Only known to Snyk and your webhook transport consuming code;',
      }),
    ),
    url: t.Optional(
      t.String({
        description:
          'Webhooks can only be configured for URLs using the `https` protocol. `http` is not allowed.',
      }),
    ),
  }),
  RetrieveAWebhookParams: t.Object({ orgId: t.String(), webhookId: t.String() }),
  DeleteAWebhookParams: t.Object({ orgId: t.String(), webhookId: t.String() }),
  PingAWebhookParams: t.Object({ orgId: t.String(), webhookId: t.String() }),
} as const

export type OrgModel = { [k in keyof typeof OrgModel]: UnwrapSchema<(typeof OrgModel)[k]> }
