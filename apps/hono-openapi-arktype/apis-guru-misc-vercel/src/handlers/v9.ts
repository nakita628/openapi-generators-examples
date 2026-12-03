import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { type } from 'arktype'
import { ACLActionSchema, PaginationSchema } from '../components'

export const v9Handler = new Hono()
  .get(
    '/v9/projects',
    describeRoute({
      description:
        'Allows to retrieve the list of projects of the authenticated user. The list will be paginated and the provided query parameters allow filtering the returned projects.',
      operationId: 'getProjects',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(
                type({
                  pagination: PaginationSchema,
                  projects: type(
                    type({
                      accountId: 'string',
                      'analytics?': type({
                        canceledAt: 'number | null',
                        disabledAt: 'number',
                        enabledAt: 'number',
                        id: 'string',
                        'paidAt?': 'number',
                        'sampleRatePercent?': 'number | null',
                        'spendLimitInDollars?': 'number | null',
                      }),
                      'autoExposeSystemEnvs?': 'boolean',
                      'buildCommand?': 'string | null',
                      'commandForIgnoringBuildStep?': 'string | null',
                      'connectConfigurationId?': 'string | null',
                      'createdAt?': 'number',
                      'devCommand?': 'string | null',
                      directoryListing: 'boolean',
                      'enablePreviewFeedback?': 'boolean | null',
                      'env?': type(
                        type({
                          'configurationId?': 'string | null',
                          'createdAt?': 'number',
                          'createdBy?': 'string | null',
                          'decrypted?': type('boolean').describe('Whether `value` is decrypted.'),
                          'edgeConfigId?': 'string | null',
                          'edgeConfigTokenId?': 'string | null',
                          'gitBranch?': 'string',
                          'id?': 'string',
                          key: 'string',
                          'target?': type(
                            type(
                              "'production' | 'preview' | 'development' | 'preview' | 'development'",
                            ).array(),
                          ).or(
                            "'production' | 'preview' | 'development' | 'preview' | 'development'",
                          ),
                          type: "'secret' | 'system' | 'encrypted' | 'plain' | 'sensitive'",
                          'updatedAt?': 'number',
                          'updatedBy?': 'string | null',
                          value: 'string',
                        }),
                      ).array(),
                      'framework?': type(
                        type.enumerated(
                          'blitzjs',
                          'nextjs',
                          'gatsby',
                          'remix',
                          'astro',
                          'hexo',
                          'eleventy',
                          'docusaurus-2',
                          'docusaurus',
                          'preact',
                          'solidstart',
                          'dojo',
                          'ember',
                          'vue',
                          'scully',
                          'ionic-angular',
                          'angular',
                          'polymer',
                          'svelte',
                          'sveltekit',
                          'sveltekit-1',
                          'ionic-react',
                          'create-react-app',
                          'gridsome',
                          'umijs',
                          'sapper',
                          'saber',
                          'stencil',
                          'nuxtjs',
                          'redwoodjs',
                          'hugo',
                          'jekyll',
                          'brunch',
                          'middleman',
                          'zola',
                          'hydrogen',
                          'vite',
                          'vitepress',
                          'vuepress',
                          'parcel',
                          'sanity',
                        ),
                      ).or('null'),
                      'gitForkProtection?': 'boolean',
                      'hasFloatingAliases?': 'boolean',
                      id: 'string',
                      'installCommand?': 'string | null',
                      'lastRollbackTarget?': type(
                        type({
                          fromDeploymentId: 'string',
                          jobStatus:
                            "'succeeded' | 'failed' | 'skipped' | 'pending' | 'in-progress'",
                          requestedAt: 'number',
                          toDeploymentId: 'string',
                        }),
                      ).or('null'),
                      'latestDeployments?': type(
                        type({
                          'alias?': 'string[]',
                          'aliasAssigned?': 'number | boolean | null',
                          'aliasError?': type(type({ code: 'string', message: 'string' })).or(
                            'null',
                          ),
                          'aliasFinal?': 'string | null',
                          'automaticAliases?': 'string[]',
                          'buildingAt?': 'number',
                          'builds?': type(
                            type({ 'dest?': 'string', 'src?': 'string', use: 'string' }),
                          ).array(),
                          'checksConclusion?': "'succeeded' | 'failed' | 'skipped' | 'canceled'",
                          'checksState?': "'registered' | 'running' | 'completed'",
                          createdAt: 'number',
                          createdIn: 'string',
                          creator: type(
                            type({
                              email: 'string',
                              'githubLogin?': 'string',
                              'gitlabLogin?': 'string',
                              uid: 'string',
                              username: 'string',
                            }),
                          ).or('null'),
                          deploymentHostname: 'string',
                          'forced?': 'boolean',
                          id: 'string',
                          'meta?': type({ '[string]': 'string' }).describe(
                            'Construct a type with a set of properties K of type T',
                          ),
                          'monorepoManager?': 'string | null',
                          name: 'string',
                          plan: "'hobby' | 'enterprise' | 'pro' | 'oss'",
                          'previewCommentsEnabled?': type('boolean').describe(
                            'Whether or not preview comments are enabled for the deployment',
                          ),
                          private: 'boolean',
                          'readyAt?': 'number',
                          readyState:
                            "'BUILDING' | 'ERROR' | 'INITIALIZING' | 'QUEUED' | 'READY' | 'CANCELED'",
                          'requestedAt?': 'number',
                          'target?': 'string | null',
                          'teamId?': 'string | null',
                          type: "'LAMBDAS'",
                          url: 'string',
                          userId: 'string',
                          'withCache?': 'boolean',
                        }),
                      ).array(),
                      'link?': type(
                        type(
                          type({
                            'createdAt?': 'number',
                            deployHooks: type(
                              type({
                                'createdAt?': 'number',
                                id: 'string',
                                name: 'string',
                                ref: 'string',
                                url: 'string',
                              }),
                            ).array(),
                            'gitCredentialId?': 'string',
                            'org?': 'string',
                            'productionBranch?': 'string',
                            'repo?': 'string',
                            'repoId?': 'number',
                            'sourceless?': 'boolean',
                            'type?': "'github'",
                            'updatedAt?': 'number',
                          }),
                        ).or(
                          type({
                            'createdAt?': 'number',
                            deployHooks: type(
                              type({
                                'createdAt?': 'number',
                                id: 'string',
                                name: 'string',
                                ref: 'string',
                                url: 'string',
                              }),
                            ).array(),
                            'gitCredentialId?': 'string',
                            'productionBranch?': 'string',
                            'projectId?': 'string',
                            'projectName?': 'string',
                            'projectNameWithNamespace?': 'string',
                            'projectNamespace?': 'string',
                            'projectUrl?': 'string',
                            'sourceless?': 'boolean',
                            'type?': "'gitlab'",
                            'updatedAt?': 'number',
                          }),
                        ),
                      ).or(
                        type({
                          'createdAt?': 'number',
                          deployHooks: type(
                            type({
                              'createdAt?': 'number',
                              id: 'string',
                              name: 'string',
                              ref: 'string',
                              url: 'string',
                            }),
                          ).array(),
                          'gitCredentialId?': 'string',
                          'name?': 'string',
                          'owner?': 'string',
                          'productionBranch?': 'string',
                          'slug?': 'string',
                          'sourceless?': 'boolean',
                          'type?': "'bitbucket'",
                          'updatedAt?': 'number',
                          'uuid?': 'string',
                          'workspaceUuid?': 'string',
                        }),
                      ),
                      'live?': 'boolean',
                      name: 'string',
                      nodeVersion: "'18.x' | '16.x' | '14.x' | '12.x' | '10.x'",
                      'outputDirectory?': 'string | null',
                      'passwordProtection?': type(type({ deploymentType: "'preview' | 'all'" })).or(
                        'null',
                      ),
                      'permissions?': type({
                        'Monitoring?': type(ACLActionSchema).array(),
                        'aliasGlobal?': type(ACLActionSchema).array(),
                        'aliasProject?': type(ACLActionSchema).array(),
                        'aliasProtectionBypass?': type(ACLActionSchema).array(),
                        'analytics?': type(ACLActionSchema).array(),
                        'analyticsSampling?': type(ACLActionSchema).array(),
                        'analyticsUsage?': type(ACLActionSchema).array(),
                        'auditLog?': type(ACLActionSchema).array(),
                        'awsBillingIntegration?': type(ACLActionSchema).array(),
                        'billingAddress?': type(ACLActionSchema).array(),
                        'billingInformation?': type(ACLActionSchema).array(),
                        'billingInvoice?': type(ACLActionSchema).array(),
                        'billingInvoiceEmailRecipient?': type(ACLActionSchema).array(),
                        'billingInvoiceLanguage?': type(ACLActionSchema).array(),
                        'billingPlan?': type(ACLActionSchema).array(),
                        'billingPurchaseOrder?': type(ACLActionSchema).array(),
                        'billingTaxId?': type(ACLActionSchema).array(),
                        'cacheArtifact?': type(ACLActionSchema).array(),
                        'cacheArtifactUsageEvent?': type(ACLActionSchema).array(),
                        'concurrentBuilds?': type(ACLActionSchema).array(),
                        'connect?': type(ACLActionSchema).array(),
                        'connectConfiguration?': type(ACLActionSchema).array(),
                        'connectConfigurationLink?': type(ACLActionSchema).array(),
                        'deployment?': type(ACLActionSchema).array(),
                        'deploymentCheck?': type(ACLActionSchema).array(),
                        'deploymentCheckPreview?': type(ACLActionSchema).array(),
                        'deploymentPreview?': type(ACLActionSchema).array(),
                        'deploymentPrivate?': type(ACLActionSchema).array(),
                        'deploymentProductionGit?': type(ACLActionSchema).array(),
                        'deploymentRollback?': type(ACLActionSchema).array(),
                        'domain?': type(ACLActionSchema).array(),
                        'domainAcceptDelegation?': type(ACLActionSchema).array(),
                        'domainAuthCodes?': type(ACLActionSchema).array(),
                        'domainCertificate?': type(ACLActionSchema).array(),
                        'domainCheckConfig?': type(ACLActionSchema).array(),
                        'domainMove?': type(ACLActionSchema).array(),
                        'domainPurchase?': type(ACLActionSchema).array(),
                        'domainRecord?': type(ACLActionSchema).array(),
                        'domainTransferIn?': type(ACLActionSchema).array(),
                        'edgeConfig?': type(ACLActionSchema).array(),
                        'edgeConfigItem?': type(ACLActionSchema).array(),
                        'edgeConfigToken?': type(ACLActionSchema).array(),
                        'endpointVerification?': type(ACLActionSchema).array(),
                        'event?': type(ACLActionSchema).array(),
                        'fileUpload?': type(ACLActionSchema).array(),
                        'gitRepository?': type(ACLActionSchema).array(),
                        'integration?': type(ACLActionSchema).array(),
                        'integrationConfiguration?': type(ACLActionSchema).array(),
                        'integrationConfigurationProjects?': type(ACLActionSchema).array(),
                        'integrationConfigurationTransfer?': type(ACLActionSchema).array(),
                        'integrationVercelConfigurationOverride?': type(ACLActionSchema).array(),
                        'job?': type(ACLActionSchema).array(),
                        'logDrain?': type(ACLActionSchema).array(),
                        'monitoringChart?': type(ACLActionSchema).array(),
                        'monitoringQuery?': type(ACLActionSchema).array(),
                        'notificationDomainConfiguration?': type(ACLActionSchema).array(),
                        'notificationDomainExpire?': type(ACLActionSchema).array(),
                        'notificationDomainMoved?': type(ACLActionSchema).array(),
                        'notificationDomainPurchase?': type(ACLActionSchema).array(),
                        'notificationDomainRenewal?': type(ACLActionSchema).array(),
                        'notificationDomainTransfer?': type(ACLActionSchema).array(),
                        'notificationDomainUnverified?': type(ACLActionSchema).array(),
                        'notificationPaymentFailed?': type(ACLActionSchema).array(),
                        'notificationSpendCap?': type(ACLActionSchema).array(),
                        'notificationUsageAlert?': type(ACLActionSchema).array(),
                        'openTelemetryEndpoint?': type(ACLActionSchema).array(),
                        'passwordProtection?': type(ACLActionSchema).array(),
                        'paymentMethod?': type(ACLActionSchema).array(),
                        'permissions?': type(ACLActionSchema).array(),
                        'previewDeploymentSuffix?': type(ACLActionSchema).array(),
                        'proTrialOnboarding?': type(ACLActionSchema).array(),
                        'project?': type(ACLActionSchema).array(),
                        'projectDeploymentHook?': type(ACLActionSchema).array(),
                        'projectDomain?': type(ACLActionSchema).array(),
                        'projectDomainMove?': type(ACLActionSchema).array(),
                        'projectEnvVars?': type(ACLActionSchema).array(),
                        'projectEnvVarsProduction?': type(ACLActionSchema).array(),
                        'projectEnvVarsUnownedByIntegration?': type(ACLActionSchema).array(),
                        'projectIntegrationConfiguration?': type(ACLActionSchema).array(),
                        'projectLink?': type(ACLActionSchema).array(),
                        'projectMember?': type(ACLActionSchema).array(),
                        'projectProductionBranch?': type(ACLActionSchema).array(),
                        'projectProtectionBypass?': type(ACLActionSchema).array(),
                        'projectTransfer?': type(ACLActionSchema).array(),
                        'rateLimit?': type(ACLActionSchema).array(),
                        'redis?': type(ACLActionSchema).array(),
                        'remoteCaching?': type(ACLActionSchema).array(),
                        'samlConfig?': type(ACLActionSchema).array(),
                        'secret?': type(ACLActionSchema).array(),
                        'sensitiveEnvironmentVariablePolicy?': type(ACLActionSchema).array(),
                        'sharedEnvVars?': type(ACLActionSchema).array(),
                        'sharedEnvVarsProduction?': type(ACLActionSchema).array(),
                        'spendCapConfiguration?': type(ACLActionSchema).array(),
                        'spendCapState?': type(ACLActionSchema).array(),
                        'supportCase?': type(ACLActionSchema).array(),
                        'supportCaseComment?': type(ACLActionSchema).array(),
                        'team?': type(ACLActionSchema).array(),
                        'teamAccessRequest?': type(ACLActionSchema).array(),
                        'teamFellowMembership?': type(ACLActionSchema).array(),
                        'teamInvite?': type(ACLActionSchema).array(),
                        'teamInviteCode?': type(ACLActionSchema).array(),
                        'teamJoin?': type(ACLActionSchema).array(),
                        'teamOwnMembership?': type(ACLActionSchema).array(),
                        'teamOwnMembershipDisconnectSAML?': type(ACLActionSchema).array(),
                        'token?': type(ACLActionSchema).array(),
                        'usage?': type(ACLActionSchema).array(),
                        'user?': type(ACLActionSchema).array(),
                        'userConnection?': type(ACLActionSchema).array(),
                        'webAnalytics?': type(ACLActionSchema).array(),
                        'webhook?': type(ACLActionSchema).array(),
                        'webhook-event?': type(ACLActionSchema).array(),
                      }),
                      'protectionBypass?': type({ '[string]': 'string' }).describe(
                        'Construct a type with a set of properties K of type T',
                      ),
                      'publicSource?': 'boolean | null',
                      'rootDirectory?': 'string | null',
                      'serverlessFunctionRegion?': 'string | null',
                      'skipGitConnectDuringLink?': 'boolean',
                      'sourceFilesOutsideRootDirectory?': 'boolean',
                      'ssoProtection?': type(type({ deploymentType: "'preview' | 'all'" })).or(
                        'null',
                      ),
                      'targets?': type({
                        '[string]': type('string').describe(
                          "An object containing the deployment's metadata",
                        ),
                      }).describe("An object containing the deployment's metadata"),
                      'transferCompletedAt?': 'number',
                      'transferStartedAt?': 'number',
                      'transferToAccountId?': 'string',
                      'transferredFromAccountId?': 'string',
                      'updatedAt?': 'number',
                    }),
                  ).array(),
                }),
              ),
            },
          },
          description: 'The paginated list of projects',
        },
        '400': { description: 'One of the provided values in the request query is invalid.' },
        '403': { description: 'You do not have permission to access this resource.' },
      },
      security: [{ bearerToken: [] }],
      summary: 'Retrieve a list of projects',
      tags: ['projects'],
    }),
    validator(
      'query',
      type({
        'from?': type('string').describe('Query only projects updated after the given timestamp'),
        'gitForkProtection?': type("'1' | '0'").describe(
          "Specifies whether PRs from Git forks should require a team member's authorization before it can be deployed",
        ),
        'limit?': type('string').describe('Limit the number of projects returned'),
        'search?': type('string').describe('Search projects by the name field'),
        'repo?': type('string').describe('Filter results by repo. Also used for project count'),
        'repoId?': type('string').describe('Filter results by Repository ID.'),
        'repoUrl?': type('string').describe('Filter results by Repository URL.'),
        'excludeRepos?': type('string').describe(
          'Filter results by excluding those projects that belong to a repo',
        ),
        'edgeConfigId?': type('string').describe('Filter results by connected Edge Config ID'),
        'edgeConfigTokenId?': type('string').describe(
          'Filter results by connected Edge Config Token ID',
        ),
        'connectConfigurationId?': type('string').describe(
          'Filter results by linked Connect configuration ID',
        ),
        'teamId?': 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v9/projects',
    describeRoute({
      description:
        'Allows to create a new project with the provided configuration. It only requires the project `name` but more configuration can be provided to override the defaults.',
      operationId: 'createProject',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(
                type({
                  accountId: 'string',
                  'analytics?': type({
                    canceledAt: 'number | null',
                    disabledAt: 'number',
                    enabledAt: 'number',
                    id: 'string',
                    'paidAt?': 'number',
                    'sampleRatePercent?': 'number | null',
                    'spendLimitInDollars?': 'number | null',
                  }),
                  'autoExposeSystemEnvs?': 'boolean',
                  'buildCommand?': 'string | null',
                  'commandForIgnoringBuildStep?': 'string | null',
                  'connectConfigurationId?': 'string | null',
                  'createdAt?': 'number',
                  'devCommand?': 'string | null',
                  directoryListing: 'boolean',
                  'enablePreviewFeedback?': 'boolean | null',
                  'env?': type(
                    type({
                      'configurationId?': 'string | null',
                      'createdAt?': 'number',
                      'createdBy?': 'string | null',
                      'decrypted?': type('boolean').describe('Whether `value` is decrypted.'),
                      'edgeConfigId?': 'string | null',
                      'edgeConfigTokenId?': 'string | null',
                      'gitBranch?': 'string',
                      'id?': 'string',
                      key: 'string',
                      'target?': type(
                        type(
                          "'production' | 'preview' | 'development' | 'preview' | 'development'",
                        ).array(),
                      ).or("'production' | 'preview' | 'development' | 'preview' | 'development'"),
                      type: "'secret' | 'system' | 'encrypted' | 'plain' | 'sensitive'",
                      'updatedAt?': 'number',
                      'updatedBy?': 'string | null',
                      value: 'string',
                    }),
                  ).array(),
                  'framework?': type(
                    type.enumerated(
                      'blitzjs',
                      'nextjs',
                      'gatsby',
                      'remix',
                      'astro',
                      'hexo',
                      'eleventy',
                      'docusaurus-2',
                      'docusaurus',
                      'preact',
                      'solidstart',
                      'dojo',
                      'ember',
                      'vue',
                      'scully',
                      'ionic-angular',
                      'angular',
                      'polymer',
                      'svelte',
                      'sveltekit',
                      'sveltekit-1',
                      'ionic-react',
                      'create-react-app',
                      'gridsome',
                      'umijs',
                      'sapper',
                      'saber',
                      'stencil',
                      'nuxtjs',
                      'redwoodjs',
                      'hugo',
                      'jekyll',
                      'brunch',
                      'middleman',
                      'zola',
                      'hydrogen',
                      'vite',
                      'vitepress',
                      'vuepress',
                      'parcel',
                      'sanity',
                    ),
                  ).or('null'),
                  'gitForkProtection?': 'boolean',
                  'hasFloatingAliases?': 'boolean',
                  id: 'string',
                  'installCommand?': 'string | null',
                  'lastRollbackTarget?': type(
                    type({
                      fromDeploymentId: 'string',
                      jobStatus: "'succeeded' | 'failed' | 'skipped' | 'pending' | 'in-progress'",
                      requestedAt: 'number',
                      toDeploymentId: 'string',
                    }),
                  ).or('null'),
                  'latestDeployments?': type(
                    type({
                      'alias?': 'string[]',
                      'aliasAssigned?': 'number | boolean | null',
                      'aliasError?': type(type({ code: 'string', message: 'string' })).or('null'),
                      'aliasFinal?': 'string | null',
                      'automaticAliases?': 'string[]',
                      'buildingAt?': 'number',
                      'builds?': type(
                        type({ 'dest?': 'string', 'src?': 'string', use: 'string' }),
                      ).array(),
                      'checksConclusion?': "'succeeded' | 'failed' | 'skipped' | 'canceled'",
                      'checksState?': "'registered' | 'running' | 'completed'",
                      createdAt: 'number',
                      createdIn: 'string',
                      creator: type(
                        type({
                          email: 'string',
                          'githubLogin?': 'string',
                          'gitlabLogin?': 'string',
                          uid: 'string',
                          username: 'string',
                        }),
                      ).or('null'),
                      deploymentHostname: 'string',
                      'forced?': 'boolean',
                      id: 'string',
                      'meta?': type({ '[string]': 'string' }).describe(
                        'Construct a type with a set of properties K of type T',
                      ),
                      'monorepoManager?': 'string | null',
                      name: 'string',
                      plan: "'hobby' | 'enterprise' | 'pro' | 'oss'",
                      'previewCommentsEnabled?': type('boolean').describe(
                        'Whether or not preview comments are enabled for the deployment',
                      ),
                      private: 'boolean',
                      'readyAt?': 'number',
                      readyState:
                        "'BUILDING' | 'ERROR' | 'INITIALIZING' | 'QUEUED' | 'READY' | 'CANCELED'",
                      'requestedAt?': 'number',
                      'target?': 'string | null',
                      'teamId?': 'string | null',
                      type: "'LAMBDAS'",
                      url: 'string',
                      userId: 'string',
                      'withCache?': 'boolean',
                    }),
                  ).array(),
                  'link?': type(
                    type(
                      type({
                        'createdAt?': 'number',
                        deployHooks: type(
                          type({
                            'createdAt?': 'number',
                            id: 'string',
                            name: 'string',
                            ref: 'string',
                            url: 'string',
                          }),
                        ).array(),
                        'gitCredentialId?': 'string',
                        'org?': 'string',
                        'productionBranch?': 'string',
                        'repo?': 'string',
                        'repoId?': 'number',
                        'sourceless?': 'boolean',
                        'type?': "'github'",
                        'updatedAt?': 'number',
                      }),
                    ).or(
                      type({
                        'createdAt?': 'number',
                        deployHooks: type(
                          type({
                            'createdAt?': 'number',
                            id: 'string',
                            name: 'string',
                            ref: 'string',
                            url: 'string',
                          }),
                        ).array(),
                        'gitCredentialId?': 'string',
                        'productionBranch?': 'string',
                        'projectId?': 'string',
                        'projectName?': 'string',
                        'projectNameWithNamespace?': 'string',
                        'projectNamespace?': 'string',
                        'projectUrl?': 'string',
                        'sourceless?': 'boolean',
                        'type?': "'gitlab'",
                        'updatedAt?': 'number',
                      }),
                    ),
                  ).or(
                    type({
                      'createdAt?': 'number',
                      deployHooks: type(
                        type({
                          'createdAt?': 'number',
                          id: 'string',
                          name: 'string',
                          ref: 'string',
                          url: 'string',
                        }),
                      ).array(),
                      'gitCredentialId?': 'string',
                      'name?': 'string',
                      'owner?': 'string',
                      'productionBranch?': 'string',
                      'slug?': 'string',
                      'sourceless?': 'boolean',
                      'type?': "'bitbucket'",
                      'updatedAt?': 'number',
                      'uuid?': 'string',
                      'workspaceUuid?': 'string',
                    }),
                  ),
                  'live?': 'boolean',
                  name: 'string',
                  nodeVersion: "'18.x' | '16.x' | '14.x' | '12.x' | '10.x'",
                  'outputDirectory?': 'string | null',
                  'passwordProtection?': type(type({ deploymentType: "'preview' | 'all'" })).or(
                    'null',
                  ),
                  'permissions?': type({
                    'Monitoring?': type(ACLActionSchema).array(),
                    'aliasGlobal?': type(ACLActionSchema).array(),
                    'aliasProject?': type(ACLActionSchema).array(),
                    'aliasProtectionBypass?': type(ACLActionSchema).array(),
                    'analytics?': type(ACLActionSchema).array(),
                    'analyticsSampling?': type(ACLActionSchema).array(),
                    'analyticsUsage?': type(ACLActionSchema).array(),
                    'auditLog?': type(ACLActionSchema).array(),
                    'awsBillingIntegration?': type(ACLActionSchema).array(),
                    'billingAddress?': type(ACLActionSchema).array(),
                    'billingInformation?': type(ACLActionSchema).array(),
                    'billingInvoice?': type(ACLActionSchema).array(),
                    'billingInvoiceEmailRecipient?': type(ACLActionSchema).array(),
                    'billingInvoiceLanguage?': type(ACLActionSchema).array(),
                    'billingPlan?': type(ACLActionSchema).array(),
                    'billingPurchaseOrder?': type(ACLActionSchema).array(),
                    'billingTaxId?': type(ACLActionSchema).array(),
                    'cacheArtifact?': type(ACLActionSchema).array(),
                    'cacheArtifactUsageEvent?': type(ACLActionSchema).array(),
                    'concurrentBuilds?': type(ACLActionSchema).array(),
                    'connect?': type(ACLActionSchema).array(),
                    'connectConfiguration?': type(ACLActionSchema).array(),
                    'connectConfigurationLink?': type(ACLActionSchema).array(),
                    'deployment?': type(ACLActionSchema).array(),
                    'deploymentCheck?': type(ACLActionSchema).array(),
                    'deploymentCheckPreview?': type(ACLActionSchema).array(),
                    'deploymentPreview?': type(ACLActionSchema).array(),
                    'deploymentPrivate?': type(ACLActionSchema).array(),
                    'deploymentProductionGit?': type(ACLActionSchema).array(),
                    'deploymentRollback?': type(ACLActionSchema).array(),
                    'domain?': type(ACLActionSchema).array(),
                    'domainAcceptDelegation?': type(ACLActionSchema).array(),
                    'domainAuthCodes?': type(ACLActionSchema).array(),
                    'domainCertificate?': type(ACLActionSchema).array(),
                    'domainCheckConfig?': type(ACLActionSchema).array(),
                    'domainMove?': type(ACLActionSchema).array(),
                    'domainPurchase?': type(ACLActionSchema).array(),
                    'domainRecord?': type(ACLActionSchema).array(),
                    'domainTransferIn?': type(ACLActionSchema).array(),
                    'edgeConfig?': type(ACLActionSchema).array(),
                    'edgeConfigItem?': type(ACLActionSchema).array(),
                    'edgeConfigToken?': type(ACLActionSchema).array(),
                    'endpointVerification?': type(ACLActionSchema).array(),
                    'event?': type(ACLActionSchema).array(),
                    'fileUpload?': type(ACLActionSchema).array(),
                    'gitRepository?': type(ACLActionSchema).array(),
                    'integration?': type(ACLActionSchema).array(),
                    'integrationConfiguration?': type(ACLActionSchema).array(),
                    'integrationConfigurationProjects?': type(ACLActionSchema).array(),
                    'integrationConfigurationTransfer?': type(ACLActionSchema).array(),
                    'integrationVercelConfigurationOverride?': type(ACLActionSchema).array(),
                    'job?': type(ACLActionSchema).array(),
                    'logDrain?': type(ACLActionSchema).array(),
                    'monitoringChart?': type(ACLActionSchema).array(),
                    'monitoringQuery?': type(ACLActionSchema).array(),
                    'notificationDomainConfiguration?': type(ACLActionSchema).array(),
                    'notificationDomainExpire?': type(ACLActionSchema).array(),
                    'notificationDomainMoved?': type(ACLActionSchema).array(),
                    'notificationDomainPurchase?': type(ACLActionSchema).array(),
                    'notificationDomainRenewal?': type(ACLActionSchema).array(),
                    'notificationDomainTransfer?': type(ACLActionSchema).array(),
                    'notificationDomainUnverified?': type(ACLActionSchema).array(),
                    'notificationPaymentFailed?': type(ACLActionSchema).array(),
                    'notificationSpendCap?': type(ACLActionSchema).array(),
                    'notificationUsageAlert?': type(ACLActionSchema).array(),
                    'openTelemetryEndpoint?': type(ACLActionSchema).array(),
                    'passwordProtection?': type(ACLActionSchema).array(),
                    'paymentMethod?': type(ACLActionSchema).array(),
                    'permissions?': type(ACLActionSchema).array(),
                    'previewDeploymentSuffix?': type(ACLActionSchema).array(),
                    'proTrialOnboarding?': type(ACLActionSchema).array(),
                    'project?': type(ACLActionSchema).array(),
                    'projectDeploymentHook?': type(ACLActionSchema).array(),
                    'projectDomain?': type(ACLActionSchema).array(),
                    'projectDomainMove?': type(ACLActionSchema).array(),
                    'projectEnvVars?': type(ACLActionSchema).array(),
                    'projectEnvVarsProduction?': type(ACLActionSchema).array(),
                    'projectEnvVarsUnownedByIntegration?': type(ACLActionSchema).array(),
                    'projectIntegrationConfiguration?': type(ACLActionSchema).array(),
                    'projectLink?': type(ACLActionSchema).array(),
                    'projectMember?': type(ACLActionSchema).array(),
                    'projectProductionBranch?': type(ACLActionSchema).array(),
                    'projectProtectionBypass?': type(ACLActionSchema).array(),
                    'projectTransfer?': type(ACLActionSchema).array(),
                    'rateLimit?': type(ACLActionSchema).array(),
                    'redis?': type(ACLActionSchema).array(),
                    'remoteCaching?': type(ACLActionSchema).array(),
                    'samlConfig?': type(ACLActionSchema).array(),
                    'secret?': type(ACLActionSchema).array(),
                    'sensitiveEnvironmentVariablePolicy?': type(ACLActionSchema).array(),
                    'sharedEnvVars?': type(ACLActionSchema).array(),
                    'sharedEnvVarsProduction?': type(ACLActionSchema).array(),
                    'spendCapConfiguration?': type(ACLActionSchema).array(),
                    'spendCapState?': type(ACLActionSchema).array(),
                    'supportCase?': type(ACLActionSchema).array(),
                    'supportCaseComment?': type(ACLActionSchema).array(),
                    'team?': type(ACLActionSchema).array(),
                    'teamAccessRequest?': type(ACLActionSchema).array(),
                    'teamFellowMembership?': type(ACLActionSchema).array(),
                    'teamInvite?': type(ACLActionSchema).array(),
                    'teamInviteCode?': type(ACLActionSchema).array(),
                    'teamJoin?': type(ACLActionSchema).array(),
                    'teamOwnMembership?': type(ACLActionSchema).array(),
                    'teamOwnMembershipDisconnectSAML?': type(ACLActionSchema).array(),
                    'token?': type(ACLActionSchema).array(),
                    'usage?': type(ACLActionSchema).array(),
                    'user?': type(ACLActionSchema).array(),
                    'userConnection?': type(ACLActionSchema).array(),
                    'webAnalytics?': type(ACLActionSchema).array(),
                    'webhook?': type(ACLActionSchema).array(),
                    'webhook-event?': type(ACLActionSchema).array(),
                  }),
                  'protectionBypass?': type({ '[string]': 'string' }).describe(
                    'Construct a type with a set of properties K of type T',
                  ),
                  'publicSource?': 'boolean | null',
                  'rootDirectory?': 'string | null',
                  'serverlessFunctionRegion?': 'string | null',
                  'skipGitConnectDuringLink?': 'boolean',
                  'sourceFilesOutsideRootDirectory?': 'boolean',
                  'ssoProtection?': type(type({ deploymentType: "'preview' | 'all'" })).or('null'),
                  'targets?': type({
                    '[string]': type('string').describe(
                      "An object containing the deployment's metadata",
                    ),
                  }).describe("An object containing the deployment's metadata"),
                  'transferCompletedAt?': 'number',
                  'transferStartedAt?': 'number',
                  'transferToAccountId?': 'string',
                  'transferredFromAccountId?': 'string',
                  'updatedAt?': 'number',
                }),
              ),
            },
          },
          description: 'The project was successfuly created',
        },
        '400': {
          description:
            'One of the provided values in the request body is invalid.\nOne of the provided values in the request query is invalid.\nThe Bitbucket Webhook for the project link could not be created\nThe Gitlab Webhook for the project link could not be created',
        },
        '402': {
          description:
            'The account was soft-blocked for an unhandled reason.\nThe account is missing a payment so payment method must be updated',
        },
        '403': { description: 'You do not have permission to access this resource.' },
        '409': { description: 'A project with the provided name already exists.' },
      },
      security: [{ bearerToken: [] }],
      summary: 'Create a new project',
      tags: ['projects'],
    }),
    validator('query', type({ 'teamId?': 'string' })),
    validator(
      'json',
      type({
        'buildCommand?': type(
          type('string').narrow(
            (data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters'),
          ),
        )
          .or('null')
          .describe(
            'The build command for this project. When `null` is used this value will be automatically detected',
          ),
        'commandForIgnoringBuildStep?': type(
          type('string').narrow(
            (data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters'),
          ),
        ).or('null'),
        'devCommand?': type(
          type('string').narrow(
            (data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters'),
          ),
        )
          .or('null')
          .describe(
            'The dev command for this project. When `null` is used this value will be automatically detected',
          ),
        'environmentVariables?': type(
          type({
            'gitBranch?': type('string')
              .narrow(
                (data, ctx) => [...data].length <= 250 || ctx.mustBe('at most 250 characters'),
              )
              .describe('The git branch of the environment variable'),
            key: type('string').describe('Name of the ENV variable'),
            target: type(
              type.enumerated(
                'mport("/vercel/path0/utils/env-variable-util/types").EnvTarget.Productio',
                'mport("/vercel/path0/utils/env-variable-util/types").EnvTarget.Previe',
                'mport("/vercel/path0/utils/env-variable-util/types").EnvTarget.Developmen',
              ),
            )
              .or(
                type(
                  type.enumerated(
                    'mport("/vercel/path0/utils/env-variable-util/types").EnvTarget.Productio',
                    'mport("/vercel/path0/utils/env-variable-util/types").EnvTarget.Previe',
                    'mport("/vercel/path0/utils/env-variable-util/types").EnvTarget.Developmen',
                  ),
                ).array(),
              )
              .describe('Deployment Target or Targets in which the ENV variable will be used'),
            'type?': type("'system' | 'secret' | 'encrypted' | 'plain'").describe(
              'Type of the ENV variable',
            ),
            value: type('string').describe('Value for the ENV variable'),
          }),
        )
          .array()
          .describe('Collection of ENV Variables the Project will use'),
        'framework?': type
          .enumerated(
            null,
            'blitzjs',
            'nextjs',
            'gatsby',
            'remix',
            'astro',
            'hexo',
            'eleventy',
            'docusaurus-2',
            'docusaurus',
            'preact',
            'solidstart',
            'dojo',
            'ember',
            'vue',
            'scully',
            'ionic-angular',
            'angular',
            'polymer',
            'svelte',
            'sveltekit',
            'sveltekit-1',
            'ionic-react',
            'create-react-app',
            'gridsome',
            'umijs',
            'sapper',
            'saber',
            'stencil',
            'nuxtjs',
            'redwoodjs',
            'hugo',
            'jekyll',
            'brunch',
            'middleman',
            'zola',
            'hydrogen',
            'vite',
            'vitepress',
            'vuepress',
            'parcel',
            'sanity',
          )
          .describe(
            'The framework that is being used for this project. When `null` is used no framework is selected',
          ),
        'gitRepository?': type({
          repo: type('string').describe(
            'The name of the git repository. For example: \\"vercel/next.js\\"',
          ),
          type: type("'github' | 'gitlab' | 'bitbucket'").describe(
            'The Git Provider of the repository',
          ),
        }).describe(
          'The Git Repository that will be connected to the project. When this is defined, any pushes to the specified connected Git Repository will be automatically deployed',
        ),
        'installCommand?': type(
          type('string').narrow(
            (data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters'),
          ),
        )
          .or('null')
          .describe(
            'The install command for this project. When `null` is used this value will be automatically detected',
          ),
        name: type('string')
          .and(/^[a-z0-9]([a-z0-9]|-[a-z0-9])*$/)
          .narrow((data, ctx) => [...data].length <= 100 || ctx.mustBe('at most 100 characters'))
          .describe('The desired name for the project'),
        'outputDirectory?': type(
          type('string').narrow(
            (data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters'),
          ),
        )
          .or('null')
          .describe(
            'The output directory of the project. When `null` is used this value will be automatically detected',
          ),
        'publicSource?': type('boolean | null').describe(
          'Specifies whether the source code and logs of the deployments for this project should be public or not',
        ),
        'rootDirectory?': type(
          type('string').narrow(
            (data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters'),
          ),
        )
          .or('null')
          .describe(
            'The name of a directory or relative path to the source code of your project. When `null` is used it will default to the project root',
          ),
        'serverlessFunctionRegion?': type(
          type('string').narrow(
            (data, ctx) => [...data].length <= 4 || ctx.mustBe('at most 4 characters'),
          ),
        )
          .or('null')
          .describe('The region to deploy Serverless Functions in this project'),
        'skipGitConnectDuringLink?': type('boolean').describe(
          'Opts-out of the message prompting a CLI user to connect a Git repository in `vercel link`.',
        ),
        '+': 'reject',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v9/projects/:idOrName',
    describeRoute({
      description:
        'Get the information for a specific project by passing either the project `id` or `name` in the URL.',
      operationId: 'getProject',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(
                type({
                  accountId: 'string',
                  'analytics?': type({
                    canceledAt: 'number | null',
                    disabledAt: 'number',
                    enabledAt: 'number',
                    id: 'string',
                    'paidAt?': 'number',
                    'sampleRatePercent?': 'number | null',
                    'spendLimitInDollars?': 'number | null',
                  }),
                  'autoExposeSystemEnvs?': 'boolean',
                  'buildCommand?': 'string | null',
                  'commandForIgnoringBuildStep?': 'string | null',
                  'connectConfigurationId?': 'string | null',
                  'createdAt?': 'number',
                  'devCommand?': 'string | null',
                  directoryListing: 'boolean',
                  'enablePreviewFeedback?': 'boolean | null',
                  'env?': type(
                    type({
                      'configurationId?': 'string | null',
                      'createdAt?': 'number',
                      'createdBy?': 'string | null',
                      'decrypted?': type('boolean').describe('Whether `value` is decrypted.'),
                      'edgeConfigId?': 'string | null',
                      'edgeConfigTokenId?': 'string | null',
                      'gitBranch?': 'string',
                      'id?': 'string',
                      key: 'string',
                      'target?': type(
                        type(
                          "'production' | 'preview' | 'development' | 'preview' | 'development'",
                        ).array(),
                      ).or("'production' | 'preview' | 'development' | 'preview' | 'development'"),
                      type: "'secret' | 'system' | 'encrypted' | 'plain' | 'sensitive'",
                      'updatedAt?': 'number',
                      'updatedBy?': 'string | null',
                      value: 'string',
                    }),
                  ).array(),
                  'framework?': type(
                    type.enumerated(
                      'blitzjs',
                      'nextjs',
                      'gatsby',
                      'remix',
                      'astro',
                      'hexo',
                      'eleventy',
                      'docusaurus-2',
                      'docusaurus',
                      'preact',
                      'solidstart',
                      'dojo',
                      'ember',
                      'vue',
                      'scully',
                      'ionic-angular',
                      'angular',
                      'polymer',
                      'svelte',
                      'sveltekit',
                      'sveltekit-1',
                      'ionic-react',
                      'create-react-app',
                      'gridsome',
                      'umijs',
                      'sapper',
                      'saber',
                      'stencil',
                      'nuxtjs',
                      'redwoodjs',
                      'hugo',
                      'jekyll',
                      'brunch',
                      'middleman',
                      'zola',
                      'hydrogen',
                      'vite',
                      'vitepress',
                      'vuepress',
                      'parcel',
                      'sanity',
                    ),
                  ).or('null'),
                  'gitForkProtection?': 'boolean',
                  'hasFloatingAliases?': 'boolean',
                  id: 'string',
                  'installCommand?': 'string | null',
                  'lastRollbackTarget?': type(
                    type({
                      fromDeploymentId: 'string',
                      jobStatus: "'succeeded' | 'failed' | 'skipped' | 'pending' | 'in-progress'",
                      requestedAt: 'number',
                      toDeploymentId: 'string',
                    }),
                  ).or('null'),
                  'latestDeployments?': type(
                    type({
                      'alias?': 'string[]',
                      'aliasAssigned?': 'number | boolean | null',
                      'aliasError?': type(type({ code: 'string', message: 'string' })).or('null'),
                      'aliasFinal?': 'string | null',
                      'automaticAliases?': 'string[]',
                      'buildingAt?': 'number',
                      'builds?': type(
                        type({ 'dest?': 'string', 'src?': 'string', use: 'string' }),
                      ).array(),
                      'checksConclusion?': "'succeeded' | 'failed' | 'skipped' | 'canceled'",
                      'checksState?': "'registered' | 'running' | 'completed'",
                      createdAt: 'number',
                      createdIn: 'string',
                      creator: type(
                        type({
                          email: 'string',
                          'githubLogin?': 'string',
                          'gitlabLogin?': 'string',
                          uid: 'string',
                          username: 'string',
                        }),
                      ).or('null'),
                      deploymentHostname: 'string',
                      'forced?': 'boolean',
                      id: 'string',
                      'meta?': type({ '[string]': 'string' }).describe(
                        'Construct a type with a set of properties K of type T',
                      ),
                      'monorepoManager?': 'string | null',
                      name: 'string',
                      plan: "'hobby' | 'enterprise' | 'pro' | 'oss'",
                      'previewCommentsEnabled?': type('boolean').describe(
                        'Whether or not preview comments are enabled for the deployment',
                      ),
                      private: 'boolean',
                      'readyAt?': 'number',
                      readyState:
                        "'BUILDING' | 'ERROR' | 'INITIALIZING' | 'QUEUED' | 'READY' | 'CANCELED'",
                      'requestedAt?': 'number',
                      'target?': 'string | null',
                      'teamId?': 'string | null',
                      type: "'LAMBDAS'",
                      url: 'string',
                      userId: 'string',
                      'withCache?': 'boolean',
                    }),
                  ).array(),
                  'link?': type(
                    type(
                      type({
                        'createdAt?': 'number',
                        deployHooks: type(
                          type({
                            'createdAt?': 'number',
                            id: 'string',
                            name: 'string',
                            ref: 'string',
                            url: 'string',
                          }),
                        ).array(),
                        'gitCredentialId?': 'string',
                        'org?': 'string',
                        'productionBranch?': 'string',
                        'repo?': 'string',
                        'repoId?': 'number',
                        'sourceless?': 'boolean',
                        'type?': "'github'",
                        'updatedAt?': 'number',
                      }),
                    ).or(
                      type({
                        'createdAt?': 'number',
                        deployHooks: type(
                          type({
                            'createdAt?': 'number',
                            id: 'string',
                            name: 'string',
                            ref: 'string',
                            url: 'string',
                          }),
                        ).array(),
                        'gitCredentialId?': 'string',
                        'productionBranch?': 'string',
                        'projectId?': 'string',
                        'projectName?': 'string',
                        'projectNameWithNamespace?': 'string',
                        'projectNamespace?': 'string',
                        'projectUrl?': 'string',
                        'sourceless?': 'boolean',
                        'type?': "'gitlab'",
                        'updatedAt?': 'number',
                      }),
                    ),
                  ).or(
                    type({
                      'createdAt?': 'number',
                      deployHooks: type(
                        type({
                          'createdAt?': 'number',
                          id: 'string',
                          name: 'string',
                          ref: 'string',
                          url: 'string',
                        }),
                      ).array(),
                      'gitCredentialId?': 'string',
                      'name?': 'string',
                      'owner?': 'string',
                      'productionBranch?': 'string',
                      'slug?': 'string',
                      'sourceless?': 'boolean',
                      'type?': "'bitbucket'",
                      'updatedAt?': 'number',
                      'uuid?': 'string',
                      'workspaceUuid?': 'string',
                    }),
                  ),
                  'live?': 'boolean',
                  name: 'string',
                  nodeVersion: "'18.x' | '16.x' | '14.x' | '12.x' | '10.x'",
                  'outputDirectory?': 'string | null',
                  'passwordProtection?': type(type({ deploymentType: "'preview' | 'all'" })).or(
                    'null',
                  ),
                  'permissions?': type({
                    'Monitoring?': type(ACLActionSchema).array(),
                    'aliasGlobal?': type(ACLActionSchema).array(),
                    'aliasProject?': type(ACLActionSchema).array(),
                    'aliasProtectionBypass?': type(ACLActionSchema).array(),
                    'analytics?': type(ACLActionSchema).array(),
                    'analyticsSampling?': type(ACLActionSchema).array(),
                    'analyticsUsage?': type(ACLActionSchema).array(),
                    'auditLog?': type(ACLActionSchema).array(),
                    'awsBillingIntegration?': type(ACLActionSchema).array(),
                    'billingAddress?': type(ACLActionSchema).array(),
                    'billingInformation?': type(ACLActionSchema).array(),
                    'billingInvoice?': type(ACLActionSchema).array(),
                    'billingInvoiceEmailRecipient?': type(ACLActionSchema).array(),
                    'billingInvoiceLanguage?': type(ACLActionSchema).array(),
                    'billingPlan?': type(ACLActionSchema).array(),
                    'billingPurchaseOrder?': type(ACLActionSchema).array(),
                    'billingTaxId?': type(ACLActionSchema).array(),
                    'cacheArtifact?': type(ACLActionSchema).array(),
                    'cacheArtifactUsageEvent?': type(ACLActionSchema).array(),
                    'concurrentBuilds?': type(ACLActionSchema).array(),
                    'connect?': type(ACLActionSchema).array(),
                    'connectConfiguration?': type(ACLActionSchema).array(),
                    'connectConfigurationLink?': type(ACLActionSchema).array(),
                    'deployment?': type(ACLActionSchema).array(),
                    'deploymentCheck?': type(ACLActionSchema).array(),
                    'deploymentCheckPreview?': type(ACLActionSchema).array(),
                    'deploymentPreview?': type(ACLActionSchema).array(),
                    'deploymentPrivate?': type(ACLActionSchema).array(),
                    'deploymentProductionGit?': type(ACLActionSchema).array(),
                    'deploymentRollback?': type(ACLActionSchema).array(),
                    'domain?': type(ACLActionSchema).array(),
                    'domainAcceptDelegation?': type(ACLActionSchema).array(),
                    'domainAuthCodes?': type(ACLActionSchema).array(),
                    'domainCertificate?': type(ACLActionSchema).array(),
                    'domainCheckConfig?': type(ACLActionSchema).array(),
                    'domainMove?': type(ACLActionSchema).array(),
                    'domainPurchase?': type(ACLActionSchema).array(),
                    'domainRecord?': type(ACLActionSchema).array(),
                    'domainTransferIn?': type(ACLActionSchema).array(),
                    'edgeConfig?': type(ACLActionSchema).array(),
                    'edgeConfigItem?': type(ACLActionSchema).array(),
                    'edgeConfigToken?': type(ACLActionSchema).array(),
                    'endpointVerification?': type(ACLActionSchema).array(),
                    'event?': type(ACLActionSchema).array(),
                    'fileUpload?': type(ACLActionSchema).array(),
                    'gitRepository?': type(ACLActionSchema).array(),
                    'integration?': type(ACLActionSchema).array(),
                    'integrationConfiguration?': type(ACLActionSchema).array(),
                    'integrationConfigurationProjects?': type(ACLActionSchema).array(),
                    'integrationConfigurationTransfer?': type(ACLActionSchema).array(),
                    'integrationVercelConfigurationOverride?': type(ACLActionSchema).array(),
                    'job?': type(ACLActionSchema).array(),
                    'logDrain?': type(ACLActionSchema).array(),
                    'monitoringChart?': type(ACLActionSchema).array(),
                    'monitoringQuery?': type(ACLActionSchema).array(),
                    'notificationDomainConfiguration?': type(ACLActionSchema).array(),
                    'notificationDomainExpire?': type(ACLActionSchema).array(),
                    'notificationDomainMoved?': type(ACLActionSchema).array(),
                    'notificationDomainPurchase?': type(ACLActionSchema).array(),
                    'notificationDomainRenewal?': type(ACLActionSchema).array(),
                    'notificationDomainTransfer?': type(ACLActionSchema).array(),
                    'notificationDomainUnverified?': type(ACLActionSchema).array(),
                    'notificationPaymentFailed?': type(ACLActionSchema).array(),
                    'notificationSpendCap?': type(ACLActionSchema).array(),
                    'notificationUsageAlert?': type(ACLActionSchema).array(),
                    'openTelemetryEndpoint?': type(ACLActionSchema).array(),
                    'passwordProtection?': type(ACLActionSchema).array(),
                    'paymentMethod?': type(ACLActionSchema).array(),
                    'permissions?': type(ACLActionSchema).array(),
                    'previewDeploymentSuffix?': type(ACLActionSchema).array(),
                    'proTrialOnboarding?': type(ACLActionSchema).array(),
                    'project?': type(ACLActionSchema).array(),
                    'projectDeploymentHook?': type(ACLActionSchema).array(),
                    'projectDomain?': type(ACLActionSchema).array(),
                    'projectDomainMove?': type(ACLActionSchema).array(),
                    'projectEnvVars?': type(ACLActionSchema).array(),
                    'projectEnvVarsProduction?': type(ACLActionSchema).array(),
                    'projectEnvVarsUnownedByIntegration?': type(ACLActionSchema).array(),
                    'projectIntegrationConfiguration?': type(ACLActionSchema).array(),
                    'projectLink?': type(ACLActionSchema).array(),
                    'projectMember?': type(ACLActionSchema).array(),
                    'projectProductionBranch?': type(ACLActionSchema).array(),
                    'projectProtectionBypass?': type(ACLActionSchema).array(),
                    'projectTransfer?': type(ACLActionSchema).array(),
                    'rateLimit?': type(ACLActionSchema).array(),
                    'redis?': type(ACLActionSchema).array(),
                    'remoteCaching?': type(ACLActionSchema).array(),
                    'samlConfig?': type(ACLActionSchema).array(),
                    'secret?': type(ACLActionSchema).array(),
                    'sensitiveEnvironmentVariablePolicy?': type(ACLActionSchema).array(),
                    'sharedEnvVars?': type(ACLActionSchema).array(),
                    'sharedEnvVarsProduction?': type(ACLActionSchema).array(),
                    'spendCapConfiguration?': type(ACLActionSchema).array(),
                    'spendCapState?': type(ACLActionSchema).array(),
                    'supportCase?': type(ACLActionSchema).array(),
                    'supportCaseComment?': type(ACLActionSchema).array(),
                    'team?': type(ACLActionSchema).array(),
                    'teamAccessRequest?': type(ACLActionSchema).array(),
                    'teamFellowMembership?': type(ACLActionSchema).array(),
                    'teamInvite?': type(ACLActionSchema).array(),
                    'teamInviteCode?': type(ACLActionSchema).array(),
                    'teamJoin?': type(ACLActionSchema).array(),
                    'teamOwnMembership?': type(ACLActionSchema).array(),
                    'teamOwnMembershipDisconnectSAML?': type(ACLActionSchema).array(),
                    'token?': type(ACLActionSchema).array(),
                    'usage?': type(ACLActionSchema).array(),
                    'user?': type(ACLActionSchema).array(),
                    'userConnection?': type(ACLActionSchema).array(),
                    'webAnalytics?': type(ACLActionSchema).array(),
                    'webhook?': type(ACLActionSchema).array(),
                    'webhook-event?': type(ACLActionSchema).array(),
                  }),
                  'protectionBypass?': type({ '[string]': 'string' }).describe(
                    'Construct a type with a set of properties K of type T',
                  ),
                  'publicSource?': 'boolean | null',
                  'rootDirectory?': 'string | null',
                  'serverlessFunctionRegion?': 'string | null',
                  'skipGitConnectDuringLink?': 'boolean',
                  'sourceFilesOutsideRootDirectory?': 'boolean',
                  'ssoProtection?': type(type({ deploymentType: "'preview' | 'all'" })).or('null'),
                  'targets?': type({
                    '[string]': type('string').describe(
                      "An object containing the deployment's metadata",
                    ),
                  }).describe("An object containing the deployment's metadata"),
                  'transferCompletedAt?': 'number',
                  'transferStartedAt?': 'number',
                  'transferToAccountId?': 'string',
                  'transferredFromAccountId?': 'string',
                  'updatedAt?': 'number',
                }),
              ),
            },
          },
          description: 'The project information',
        },
        '400': { description: 'One of the provided values in the request query is invalid.' },
        '403': { description: 'You do not have permission to access this resource.' },
        '404': { description: 'The project could not be found' },
      },
      security: [{ bearerToken: [] }],
      summary: 'Find a project by id or name',
      tags: ['projects'],
    }),
    validator(
      'param',
      type({
        idOrName: type('unknown')
          .pipe((data, ctx) => {
            for (const branch of [
              type('string'),
              type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
                /^(?:true|1|yes|on|y|enabled)$/i.test(data),
              ),
            ]) {
              const out = branch(data)
              if (!(out instanceof type.errors)) return out
            }
            return ctx.error('one of the members')
          })
          .describe('The unique project identifier or the project name'),
      }),
    ),
    validator('query', type({ 'teamId?': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v9/projects/:idOrName',
    describeRoute({
      description:
        'Delete a specific project by passing either the project `id` or `name` in the URL.',
      operationId: 'deleteProject',
      responses: {
        '204': { description: 'The project was successfuly removed' },
        '400': { description: 'One of the provided values in the request query is invalid.' },
        '403': { description: 'You do not have permission to access this resource.' },
        '404': { description: '' },
        '409': { description: '' },
      },
      security: [{ bearerToken: [] }],
      summary: 'Delete a Project',
      tags: ['projects'],
    }),
    validator(
      'param',
      type({
        idOrName: type('string').describe('The unique project identifier or the project name'),
      }),
    ),
    validator('query', type({ 'teamId?': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/v9/projects/:idOrName',
    describeRoute({
      description: 'Update the fields of a project using either its `name` or `id`.',
      operationId: 'updateProject',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(
                type({
                  accountId: 'string',
                  'analytics?': type({
                    canceledAt: 'number | null',
                    disabledAt: 'number',
                    enabledAt: 'number',
                    id: 'string',
                    'paidAt?': 'number',
                    'sampleRatePercent?': 'number | null',
                    'spendLimitInDollars?': 'number | null',
                  }),
                  'autoExposeSystemEnvs?': 'boolean',
                  'buildCommand?': 'string | null',
                  'commandForIgnoringBuildStep?': 'string | null',
                  'connectConfigurationId?': 'string | null',
                  'createdAt?': 'number',
                  'devCommand?': 'string | null',
                  directoryListing: 'boolean',
                  'enablePreviewFeedback?': 'boolean | null',
                  'env?': type(
                    type({
                      'configurationId?': 'string | null',
                      'createdAt?': 'number',
                      'createdBy?': 'string | null',
                      'decrypted?': type('boolean').describe('Whether `value` is decrypted.'),
                      'edgeConfigId?': 'string | null',
                      'edgeConfigTokenId?': 'string | null',
                      'gitBranch?': 'string',
                      'id?': 'string',
                      key: 'string',
                      'target?': type(
                        type(
                          "'production' | 'preview' | 'development' | 'preview' | 'development'",
                        ).array(),
                      ).or("'production' | 'preview' | 'development' | 'preview' | 'development'"),
                      type: "'secret' | 'system' | 'encrypted' | 'plain' | 'sensitive'",
                      'updatedAt?': 'number',
                      'updatedBy?': 'string | null',
                      value: 'string',
                    }),
                  ).array(),
                  'framework?': type(
                    type.enumerated(
                      'blitzjs',
                      'nextjs',
                      'gatsby',
                      'remix',
                      'astro',
                      'hexo',
                      'eleventy',
                      'docusaurus-2',
                      'docusaurus',
                      'preact',
                      'solidstart',
                      'dojo',
                      'ember',
                      'vue',
                      'scully',
                      'ionic-angular',
                      'angular',
                      'polymer',
                      'svelte',
                      'sveltekit',
                      'sveltekit-1',
                      'ionic-react',
                      'create-react-app',
                      'gridsome',
                      'umijs',
                      'sapper',
                      'saber',
                      'stencil',
                      'nuxtjs',
                      'redwoodjs',
                      'hugo',
                      'jekyll',
                      'brunch',
                      'middleman',
                      'zola',
                      'hydrogen',
                      'vite',
                      'vitepress',
                      'vuepress',
                      'parcel',
                      'sanity',
                    ),
                  ).or('null'),
                  'gitForkProtection?': 'boolean',
                  'hasFloatingAliases?': 'boolean',
                  id: 'string',
                  'installCommand?': 'string | null',
                  'lastRollbackTarget?': type(
                    type({
                      fromDeploymentId: 'string',
                      jobStatus: "'succeeded' | 'failed' | 'skipped' | 'pending' | 'in-progress'",
                      requestedAt: 'number',
                      toDeploymentId: 'string',
                    }),
                  ).or('null'),
                  'latestDeployments?': type(
                    type({
                      'alias?': 'string[]',
                      'aliasAssigned?': 'number | boolean | null',
                      'aliasError?': type(type({ code: 'string', message: 'string' })).or('null'),
                      'aliasFinal?': 'string | null',
                      'automaticAliases?': 'string[]',
                      'buildingAt?': 'number',
                      'builds?': type(
                        type({ 'dest?': 'string', 'src?': 'string', use: 'string' }),
                      ).array(),
                      'checksConclusion?': "'succeeded' | 'failed' | 'skipped' | 'canceled'",
                      'checksState?': "'registered' | 'running' | 'completed'",
                      createdAt: 'number',
                      createdIn: 'string',
                      creator: type(
                        type({
                          email: 'string',
                          'githubLogin?': 'string',
                          'gitlabLogin?': 'string',
                          uid: 'string',
                          username: 'string',
                        }),
                      ).or('null'),
                      deploymentHostname: 'string',
                      'forced?': 'boolean',
                      id: 'string',
                      'meta?': type({ '[string]': 'string' }).describe(
                        'Construct a type with a set of properties K of type T',
                      ),
                      'monorepoManager?': 'string | null',
                      name: 'string',
                      plan: "'hobby' | 'enterprise' | 'pro' | 'oss'",
                      'previewCommentsEnabled?': type('boolean').describe(
                        'Whether or not preview comments are enabled for the deployment',
                      ),
                      private: 'boolean',
                      'readyAt?': 'number',
                      readyState:
                        "'BUILDING' | 'ERROR' | 'INITIALIZING' | 'QUEUED' | 'READY' | 'CANCELED'",
                      'requestedAt?': 'number',
                      'target?': 'string | null',
                      'teamId?': 'string | null',
                      type: "'LAMBDAS'",
                      url: 'string',
                      userId: 'string',
                      'withCache?': 'boolean',
                    }),
                  ).array(),
                  'link?': type(
                    type(
                      type({
                        'createdAt?': 'number',
                        deployHooks: type(
                          type({
                            'createdAt?': 'number',
                            id: 'string',
                            name: 'string',
                            ref: 'string',
                            url: 'string',
                          }),
                        ).array(),
                        'gitCredentialId?': 'string',
                        'org?': 'string',
                        'productionBranch?': 'string',
                        'repo?': 'string',
                        'repoId?': 'number',
                        'sourceless?': 'boolean',
                        'type?': "'github'",
                        'updatedAt?': 'number',
                      }),
                    ).or(
                      type({
                        'createdAt?': 'number',
                        deployHooks: type(
                          type({
                            'createdAt?': 'number',
                            id: 'string',
                            name: 'string',
                            ref: 'string',
                            url: 'string',
                          }),
                        ).array(),
                        'gitCredentialId?': 'string',
                        'productionBranch?': 'string',
                        'projectId?': 'string',
                        'projectName?': 'string',
                        'projectNameWithNamespace?': 'string',
                        'projectNamespace?': 'string',
                        'projectUrl?': 'string',
                        'sourceless?': 'boolean',
                        'type?': "'gitlab'",
                        'updatedAt?': 'number',
                      }),
                    ),
                  ).or(
                    type({
                      'createdAt?': 'number',
                      deployHooks: type(
                        type({
                          'createdAt?': 'number',
                          id: 'string',
                          name: 'string',
                          ref: 'string',
                          url: 'string',
                        }),
                      ).array(),
                      'gitCredentialId?': 'string',
                      'name?': 'string',
                      'owner?': 'string',
                      'productionBranch?': 'string',
                      'slug?': 'string',
                      'sourceless?': 'boolean',
                      'type?': "'bitbucket'",
                      'updatedAt?': 'number',
                      'uuid?': 'string',
                      'workspaceUuid?': 'string',
                    }),
                  ),
                  'live?': 'boolean',
                  name: 'string',
                  nodeVersion: "'18.x' | '16.x' | '14.x' | '12.x' | '10.x'",
                  'outputDirectory?': 'string | null',
                  'passwordProtection?': type(type({ deploymentType: "'all' | 'preview'" })).or(
                    'null',
                  ),
                  'permissions?': type({
                    'Monitoring?': type(ACLActionSchema).array(),
                    'aliasGlobal?': type(ACLActionSchema).array(),
                    'aliasProject?': type(ACLActionSchema).array(),
                    'aliasProtectionBypass?': type(ACLActionSchema).array(),
                    'analytics?': type(ACLActionSchema).array(),
                    'analyticsSampling?': type(ACLActionSchema).array(),
                    'analyticsUsage?': type(ACLActionSchema).array(),
                    'auditLog?': type(ACLActionSchema).array(),
                    'awsBillingIntegration?': type(ACLActionSchema).array(),
                    'billingAddress?': type(ACLActionSchema).array(),
                    'billingInformation?': type(ACLActionSchema).array(),
                    'billingInvoice?': type(ACLActionSchema).array(),
                    'billingInvoiceEmailRecipient?': type(ACLActionSchema).array(),
                    'billingInvoiceLanguage?': type(ACLActionSchema).array(),
                    'billingPlan?': type(ACLActionSchema).array(),
                    'billingPurchaseOrder?': type(ACLActionSchema).array(),
                    'billingTaxId?': type(ACLActionSchema).array(),
                    'cacheArtifact?': type(ACLActionSchema).array(),
                    'cacheArtifactUsageEvent?': type(ACLActionSchema).array(),
                    'concurrentBuilds?': type(ACLActionSchema).array(),
                    'connect?': type(ACLActionSchema).array(),
                    'connectConfiguration?': type(ACLActionSchema).array(),
                    'connectConfigurationLink?': type(ACLActionSchema).array(),
                    'deployment?': type(ACLActionSchema).array(),
                    'deploymentCheck?': type(ACLActionSchema).array(),
                    'deploymentCheckPreview?': type(ACLActionSchema).array(),
                    'deploymentPreview?': type(ACLActionSchema).array(),
                    'deploymentPrivate?': type(ACLActionSchema).array(),
                    'deploymentProductionGit?': type(ACLActionSchema).array(),
                    'deploymentRollback?': type(ACLActionSchema).array(),
                    'domain?': type(ACLActionSchema).array(),
                    'domainAcceptDelegation?': type(ACLActionSchema).array(),
                    'domainAuthCodes?': type(ACLActionSchema).array(),
                    'domainCertificate?': type(ACLActionSchema).array(),
                    'domainCheckConfig?': type(ACLActionSchema).array(),
                    'domainMove?': type(ACLActionSchema).array(),
                    'domainPurchase?': type(ACLActionSchema).array(),
                    'domainRecord?': type(ACLActionSchema).array(),
                    'domainTransferIn?': type(ACLActionSchema).array(),
                    'edgeConfig?': type(ACLActionSchema).array(),
                    'edgeConfigItem?': type(ACLActionSchema).array(),
                    'edgeConfigToken?': type(ACLActionSchema).array(),
                    'endpointVerification?': type(ACLActionSchema).array(),
                    'event?': type(ACLActionSchema).array(),
                    'fileUpload?': type(ACLActionSchema).array(),
                    'gitRepository?': type(ACLActionSchema).array(),
                    'integration?': type(ACLActionSchema).array(),
                    'integrationConfiguration?': type(ACLActionSchema).array(),
                    'integrationConfigurationProjects?': type(ACLActionSchema).array(),
                    'integrationConfigurationTransfer?': type(ACLActionSchema).array(),
                    'integrationVercelConfigurationOverride?': type(ACLActionSchema).array(),
                    'job?': type(ACLActionSchema).array(),
                    'logDrain?': type(ACLActionSchema).array(),
                    'monitoringChart?': type(ACLActionSchema).array(),
                    'monitoringQuery?': type(ACLActionSchema).array(),
                    'notificationDomainConfiguration?': type(ACLActionSchema).array(),
                    'notificationDomainExpire?': type(ACLActionSchema).array(),
                    'notificationDomainMoved?': type(ACLActionSchema).array(),
                    'notificationDomainPurchase?': type(ACLActionSchema).array(),
                    'notificationDomainRenewal?': type(ACLActionSchema).array(),
                    'notificationDomainTransfer?': type(ACLActionSchema).array(),
                    'notificationDomainUnverified?': type(ACLActionSchema).array(),
                    'notificationPaymentFailed?': type(ACLActionSchema).array(),
                    'notificationSpendCap?': type(ACLActionSchema).array(),
                    'notificationUsageAlert?': type(ACLActionSchema).array(),
                    'openTelemetryEndpoint?': type(ACLActionSchema).array(),
                    'passwordProtection?': type(ACLActionSchema).array(),
                    'paymentMethod?': type(ACLActionSchema).array(),
                    'permissions?': type(ACLActionSchema).array(),
                    'previewDeploymentSuffix?': type(ACLActionSchema).array(),
                    'proTrialOnboarding?': type(ACLActionSchema).array(),
                    'project?': type(ACLActionSchema).array(),
                    'projectDeploymentHook?': type(ACLActionSchema).array(),
                    'projectDomain?': type(ACLActionSchema).array(),
                    'projectDomainMove?': type(ACLActionSchema).array(),
                    'projectEnvVars?': type(ACLActionSchema).array(),
                    'projectEnvVarsProduction?': type(ACLActionSchema).array(),
                    'projectEnvVarsUnownedByIntegration?': type(ACLActionSchema).array(),
                    'projectIntegrationConfiguration?': type(ACLActionSchema).array(),
                    'projectLink?': type(ACLActionSchema).array(),
                    'projectMember?': type(ACLActionSchema).array(),
                    'projectProductionBranch?': type(ACLActionSchema).array(),
                    'projectProtectionBypass?': type(ACLActionSchema).array(),
                    'projectTransfer?': type(ACLActionSchema).array(),
                    'rateLimit?': type(ACLActionSchema).array(),
                    'redis?': type(ACLActionSchema).array(),
                    'remoteCaching?': type(ACLActionSchema).array(),
                    'samlConfig?': type(ACLActionSchema).array(),
                    'secret?': type(ACLActionSchema).array(),
                    'sensitiveEnvironmentVariablePolicy?': type(ACLActionSchema).array(),
                    'sharedEnvVars?': type(ACLActionSchema).array(),
                    'sharedEnvVarsProduction?': type(ACLActionSchema).array(),
                    'spendCapConfiguration?': type(ACLActionSchema).array(),
                    'spendCapState?': type(ACLActionSchema).array(),
                    'supportCase?': type(ACLActionSchema).array(),
                    'supportCaseComment?': type(ACLActionSchema).array(),
                    'team?': type(ACLActionSchema).array(),
                    'teamAccessRequest?': type(ACLActionSchema).array(),
                    'teamFellowMembership?': type(ACLActionSchema).array(),
                    'teamInvite?': type(ACLActionSchema).array(),
                    'teamInviteCode?': type(ACLActionSchema).array(),
                    'teamJoin?': type(ACLActionSchema).array(),
                    'teamOwnMembership?': type(ACLActionSchema).array(),
                    'teamOwnMembershipDisconnectSAML?': type(ACLActionSchema).array(),
                    'token?': type(ACLActionSchema).array(),
                    'usage?': type(ACLActionSchema).array(),
                    'user?': type(ACLActionSchema).array(),
                    'userConnection?': type(ACLActionSchema).array(),
                    'webAnalytics?': type(ACLActionSchema).array(),
                    'webhook?': type(ACLActionSchema).array(),
                    'webhook-event?': type(ACLActionSchema).array(),
                  }),
                  'protectionBypass?': type({ '[string]': 'string' }).describe(
                    'Construct a type with a set of properties K of type T',
                  ),
                  'publicSource?': 'boolean | null',
                  'rootDirectory?': 'string | null',
                  'serverlessFunctionRegion?': 'string | null',
                  'skipGitConnectDuringLink?': 'boolean',
                  'sourceFilesOutsideRootDirectory?': 'boolean',
                  'ssoProtection?': type(type({ deploymentType: "'all' | 'preview'" })).or('null'),
                  'targets?': type({
                    '[string]': type('string').describe(
                      "An object containing the deployment's metadata",
                    ),
                  }).describe("An object containing the deployment's metadata"),
                  'transferCompletedAt?': 'number',
                  'transferStartedAt?': 'number',
                  'transferToAccountId?': 'string',
                  'transferredFromAccountId?': 'string',
                  'updatedAt?': 'number',
                }),
              ),
            },
          },
          description: 'The project was succesfuly updated',
        },
        '400': {
          description:
            'One of the provided values in the request body is invalid.\nOne of the provided values in the request query is invalid.\nOwner does not have protection add-on\nAdvanced Deployment Protection is not available for the user plan',
        },
        '403': { description: 'You do not have permission to access this resource.' },
        '404': { description: 'The project was not found' },
        '409': {
          description:
            'The provided name for the project is already being used\nThe project is currently being transferred.',
        },
      },
      security: [{ bearerToken: [] }],
      summary: 'Update an existing project',
      tags: ['projects'],
    }),
    validator(
      'param',
      type({
        idOrName: type('string').describe('The unique project identifier or the project name'),
      }),
    ),
    validator('query', type({ 'teamId?': 'string' })),
    validator(
      'json',
      type({
        'autoExposeSystemEnvs?': 'boolean',
        'buildCommand?': type(
          type('string').narrow(
            (data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters'),
          ),
        )
          .or('null')
          .describe(
            'The build command for this project. When `null` is used this value will be automatically detected',
          ),
        'commandForIgnoringBuildStep?': type(
          type('string').narrow(
            (data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters'),
          ),
        ).or('null'),
        'devCommand?': type(
          type('string').narrow(
            (data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters'),
          ),
        )
          .or('null')
          .describe(
            'The dev command for this project. When `null` is used this value will be automatically detected',
          ),
        'directoryListing?': 'boolean',
        'enablePreviewFeedback?': type('boolean | null').describe(
          'Opt-in to Preview comments on the project level',
        ),
        'framework?': type(
          type.enumerated(
            'blitzjs',
            'nextjs',
            'gatsby',
            'remix',
            'astro',
            'hexo',
            'eleventy',
            'docusaurus-2',
            'docusaurus',
            'preact',
            'solidstart',
            'dojo',
            'ember',
            'vue',
            'scully',
            'ionic-angular',
            'angular',
            'polymer',
            'svelte',
            'sveltekit',
            'sveltekit-1',
            'ionic-react',
            'create-react-app',
            'gridsome',
            'umijs',
            'sapper',
            'saber',
            'stencil',
            'nuxtjs',
            'redwoodjs',
            'hugo',
            'jekyll',
            'brunch',
            'middleman',
            'zola',
            'hydrogen',
            'vite',
            'vitepress',
            'vuepress',
            'parcel',
            'sanity',
          ),
        )
          .or('null')
          .describe(
            'The framework that is being used for this project. When `null` is used no framework is selected',
          ),
        'gitForkProtection?': type('boolean').describe(
          "Specifies whether PRs from Git forks should require a team member's authorization before it can be deployed",
        ),
        'installCommand?': type(
          type('string').narrow(
            (data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters'),
          ),
        )
          .or('null')
          .describe(
            'The install command for this project. When `null` is used this value will be automatically detected',
          ),
        'name?': type('string')
          .and(/^[a-z0-9]([a-z0-9]|-[a-z0-9])*$/)
          .narrow((data, ctx) => [...data].length <= 100 || ctx.mustBe('at most 100 characters'))
          .describe('The desired name for the project'),
        'nodeVersion?': "'18.x' | '16.x' | '14.x' | '12.x' | '10.x'",
        'outputDirectory?': type(
          type('string').narrow(
            (data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters'),
          ),
        )
          .or('null')
          .describe(
            'The output directory of the project. When `null` is used this value will be automatically detected',
          ),
        'passwordProtection?': type(
          type({
            deploymentType: type("'all' | 'preview'").describe(
              'Specify if the password will apply to every Deployment Target or just Preview',
            ),
            'password?': type(
              type('string').narrow(
                (data, ctx) => [...data].length <= 72 || ctx.mustBe('at most 72 characters'),
              ),
            )
              .or('null')
              .describe('The password that will be used to protect Project Deployments'),
            '+': 'reject',
          }),
        )
          .or('null')
          .describe('Allows to protect project deployments with a password'),
        'publicSource?': type('boolean | null').describe(
          'Specifies whether the source code and logs of the deployments for this project should be public or not',
        ),
        'rootDirectory?': type(
          type('string').narrow(
            (data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters'),
          ),
        )
          .or('null')
          .describe(
            'The name of a directory or relative path to the source code of your project. When `null` is used it will default to the project root',
          ),
        'serverlessFunctionRegion?': type(
          type('string').narrow(
            (data, ctx) => [...data].length <= 4 || ctx.mustBe('at most 4 characters'),
          ),
        )
          .or('null')
          .describe('The region to deploy Serverless Functions in this project'),
        'skipGitConnectDuringLink?': type('boolean').describe(
          'Opts-out of the message prompting a CLI user to connect a Git repository in `vercel link`.',
        ),
        'sourceFilesOutsideRootDirectory?': type('boolean').describe(
          'Indicates if there are source files outside of the root directory',
        ),
        'ssoProtection?': type(
          type({
            deploymentType: type("'all' | 'preview'").describe(
              'Specify if the Vercel Authentication (SSO Protection) will apply to every Deployment Target or just Preview',
            ),
            '+': 'reject',
          }),
        )
          .or('null')
          .describe(
            'Ensures visitors to your Preview Deployments are logged into Vercel and have a minimum of Viewer access on your team',
          ),
        '+': 'reject',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v9/projects/:idOrName/domains',
    describeRoute({
      description:
        'Retrieve the domains associated with a given project by passing either the project `id` or `name` in the URL.',
      operationId: 'getProjectDomains',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(
                type({
                  domains: type(
                    type({
                      apexName: 'string',
                      'createdAt?': 'number',
                      'gitBranch?': 'string | null',
                      name: 'string',
                      projectId: 'string',
                      'redirect?': 'string | null',
                      'redirectStatusCode?': '307 | 301 | 302 | 308 | null',
                      'updatedAt?': 'number',
                      'verification?': type(
                        type({
                          domain: 'string',
                          reason: 'string',
                          type: 'string',
                          value: 'string',
                        }).describe(
                          'A list of verification challenges, one of which must be completed to verify the domain for use on the project. After the challenge is complete `POST /projects/:idOrName/domains/:domain/verify` to verify the domain. Possible challenges: - If `verification.type = TXT` the `verification.domain` will be checked for a TXT record matching `verification.value`.',
                        ),
                      )
                        .array()
                        .describe(
                          'A list of verification challenges, one of which must be completed to verify the domain for use on the project. After the challenge is complete `POST /projects/:idOrName/domains/:domain/verify` to verify the domain. Possible challenges: - If `verification.type = TXT` the `verification.domain` will be checked for a TXT record matching `verification.value`.',
                        ),
                      verified: type('boolean').describe(
                        '`true` if the domain is verified for use with the project. If `false` it will not be used as an alias on this project until the challenge in `verification` is completed.',
                      ),
                    }),
                  ).array(),
                  pagination: PaginationSchema,
                }),
              ),
            },
          },
          description: 'Successful response retrieving a list of domains',
        },
        '400': { description: 'One of the provided values in the request query is invalid.' },
        '403': { description: 'You do not have permission to access this resource.' },
        '404': { description: 'Project not found' },
      },
      security: [{ bearerToken: [] }],
      summary: 'Retrieve project domains by project by id or name',
      tags: ['projects'],
    }),
    validator(
      'param',
      type({
        idOrName: type('unknown')
          .pipe((data, ctx) => {
            for (const branch of [
              type('string'),
              type('string').pipe((data, ctx) => {
                const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
                return Number.isSafeInteger(value) ? value : ctx.error('an integer')
              }),
            ]) {
              const out = branch(data)
              if (!(out instanceof type.errors)) return out
            }
            return ctx.error('one of the members')
          })
          .describe('The unique project identifier or the project name'),
      }),
    ),
    validator(
      'query',
      type({
        'production?': type("'true' | 'false'").describe(
          'Filters only production domains when set to `true`.',
        ),
        'gitBranch?': type('string').describe('Filters domains based on specific branch.'),
        'redirects?': type("'true' | 'false'").describe(
          'Excludes redirect project domains when \\"false\\". Includes redirect project domains when \\"true\\" (default).',
        ),
        'redirect?': type('string').describe('Filters domains based on their redirect target.'),
        'verified?': type("'true' | 'false'").describe(
          'Filters domains based on their verification status.',
        ),
        'limit?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
              ? Number(data)
              : Number.NaN
            return Number.isFinite(value) ? value : ctx.error('a number')
          })
          .describe('Maximum number of domains to list from a request (max 100).'),
        'since?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
              ? Number(data)
              : Number.NaN
            return Number.isFinite(value) ? value : ctx.error('a number')
          })
          .describe('Get domains created after this JavaScript timestamp.'),
        'until?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
              ? Number(data)
              : Number.NaN
            return Number.isFinite(value) ? value : ctx.error('a number')
          })
          .describe('Get domains created before this JavaScript timestamp.'),
        'order?': type("'ASC' | 'DESC'").describe('Domains sort order by createdAt'),
        'teamId?': 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v9/projects/:idOrName/domains',
    describeRoute({
      description:
        'Add a domain to the project by passing its domain name and by specifying the project by either passing the project `id` or `name` in the URL. If the domain is not yet verified to be used on this project, the request will return `verified = false`, and the domain will need to be verified according to the `verification` challenge via `POST /projects/:idOrName/domains/:domain/verify`. If the domain already exists on the project, the request will fail with a `400` status code.',
      operationId: 'addProjectDomain',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(
                type({
                  apexName: 'string',
                  'createdAt?': 'number',
                  'gitBranch?': 'string | null',
                  name: 'string',
                  projectId: 'string',
                  'redirect?': 'string | null',
                  'redirectStatusCode?': '307 | 301 | 302 | 308 | null',
                  'updatedAt?': 'number',
                  'verification?': type(
                    type({
                      domain: 'string',
                      reason: 'string',
                      type: 'string',
                      value: 'string',
                    }).describe(
                      'A list of verification challenges, one of which must be completed to verify the domain for use on the project. After the challenge is complete `POST /projects/:idOrName/domains/:domain/verify` to verify the domain. Possible challenges: - If `verification.type = TXT` the `verification.domain` will be checked for a TXT record matching `verification.value`.',
                    ),
                  )
                    .array()
                    .describe(
                      'A list of verification challenges, one of which must be completed to verify the domain for use on the project. After the challenge is complete `POST /projects/:idOrName/domains/:domain/verify` to verify the domain. Possible challenges: - If `verification.type = TXT` the `verification.domain` will be checked for a TXT record matching `verification.value`.',
                    ),
                  verified: type('boolean').describe(
                    '`true` if the domain is verified for use with the project. If `false` it will not be used as an alias on this project until the challenge in `verification` is completed.',
                  ),
                }),
              ),
            },
          },
          description: 'The domain was successfully added to the project',
        },
        '400': {
          description:
            "One of the provided values in the request body is invalid.\nOne of the provided values in the request query is invalid.\nThe domain is not valid\nYou can't set both a git branch and a redirect for the domain\nThe domain can not be added because the latest production deployment for the project was not successful\nThe domain redirect is not valid\nA domain cannot redirect to itself\nYou can not set the production branch as a branch for your domain",
        },
        '402': {
          description:
            'The account was soft-blocked for an unhandled reason.\nThe account is missing a payment so payment method must be updated',
        },
        '403': {
          description:
            "You do not have permission to access this resource.\nYou don't have access to the domain you are adding",
        },
        '404': { description: 'Project not found' },
        '409': {
          description:
            'The domain is already assigned to another Vercel project\nCannot create project domain since owner already has `domain` on their account\nCannot create project domain if the current verified domain\nThe project is currently being transferred',
        },
      },
      security: [{ bearerToken: [] }],
      summary: 'Add a domain to a project',
      tags: ['projects'],
    }),
    validator(
      'param',
      type({
        idOrName: type('string').describe('The unique project identifier or the project name'),
      }),
    ),
    validator('query', type({ 'teamId?': 'string' })),
    validator(
      'json',
      type({
        'gitBranch?': type(
          type('string').narrow(
            (data, ctx) => [...data].length <= 250 || ctx.mustBe('at most 250 characters'),
          ),
        )
          .or('null')
          .describe('Git branch to link the project domain'),
        name: type('string').describe('The project domain name'),
        'redirect?': type('string | null').describe('Target destination domain for redirect'),
        'redirectStatusCode?': type('301 | 302 | 307 | 308 | null').describe(
          'Status code for domain redirect',
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v9/projects/:idOrName/domains/:domain',
    describeRoute({
      description: 'Get project domain by project id/name and domain name.',
      operationId: 'getProjectDomain',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(
                type({
                  apexName: 'string',
                  'createdAt?': 'number',
                  'gitBranch?': 'string | null',
                  name: 'string',
                  projectId: 'string',
                  'redirect?': 'string | null',
                  'redirectStatusCode?': '307 | 301 | 302 | 308 | null',
                  'updatedAt?': 'number',
                  'verification?': type(
                    type({
                      domain: 'string',
                      reason: 'string',
                      type: 'string',
                      value: 'string',
                    }).describe(
                      'A list of verification challenges, one of which must be completed to verify the domain for use on the project. After the challenge is complete `POST /projects/:idOrName/domains/:domain/verify` to verify the domain. Possible challenges: - If `verification.type = TXT` the `verification.domain` will be checked for a TXT record matching `verification.value`.',
                    ),
                  )
                    .array()
                    .describe(
                      'A list of verification challenges, one of which must be completed to verify the domain for use on the project. After the challenge is complete `POST /projects/:idOrName/domains/:domain/verify` to verify the domain. Possible challenges: - If `verification.type = TXT` the `verification.domain` will be checked for a TXT record matching `verification.value`.',
                    ),
                  verified: type('boolean').describe(
                    '`true` if the domain is verified for use with the project. If `false` it will not be used as an alias on this project until the challenge in `verification` is completed.',
                  ),
                }),
              ),
            },
          },
          description: '',
        },
        '400': { description: 'One of the provided values in the request query is invalid.' },
        '403': { description: 'You do not have permission to access this resource.' },
        '404': { description: 'Project not found' },
      },
      security: [{ bearerToken: [] }],
      summary: 'Get a project domain',
      tags: ['projects'],
    }),
    validator(
      'param',
      type({
        idOrName: type('string').describe('The unique project identifier or the project name'),
        domain: type('string').describe('The project domain name'),
      }),
    ),
    validator('query', type({ 'teamId?': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v9/projects/:idOrName/domains/:domain',
    describeRoute({
      description:
        'Remove a domain from a project by passing the domain name and by specifying the project by either passing the project `id` or `name` in the URL.',
      operationId: 'removeProjectDomain',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(type({})) } },
          description: 'The domain was succesfully removed from the project',
        },
        '400': { description: 'One of the provided values in the request query is invalid.' },
        '403': { description: 'You do not have permission to access this resource.' },
        '404': { description: 'Project not found' },
        '409': { description: 'The project is currently being transferred' },
      },
      security: [{ bearerToken: [] }],
      summary: 'Remove a domain from a project',
      tags: ['projects'],
    }),
    validator(
      'param',
      type({
        idOrName: type('string').describe('The unique project identifier or the project name'),
        domain: type('string').describe('The project domain name'),
      }),
    ),
    validator('query', type({ 'teamId?': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/v9/projects/:idOrName/domains/:domain',
    describeRoute({
      description:
        "Update a project domain's configuration, including the name, git branch and redirect of the domain.",
      operationId: 'updateProjectDomain',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(
                type({
                  apexName: 'string',
                  'createdAt?': 'number',
                  'gitBranch?': 'string | null',
                  name: 'string',
                  projectId: 'string',
                  'redirect?': 'string | null',
                  'redirectStatusCode?': '307 | 301 | 302 | 308 | null',
                  'updatedAt?': 'number',
                  'verification?': type(
                    type({
                      domain: 'string',
                      reason: 'string',
                      type: 'string',
                      value: 'string',
                    }).describe(
                      'A list of verification challenges, one of which must be completed to verify the domain for use on the project. After the challenge is complete `POST /projects/:idOrName/domains/:domain/verify` to verify the domain. Possible challenges: - If `verification.type = TXT` the `verification.domain` will be checked for a TXT record matching `verification.value`.',
                    ),
                  )
                    .array()
                    .describe(
                      'A list of verification challenges, one of which must be completed to verify the domain for use on the project. After the challenge is complete `POST /projects/:idOrName/domains/:domain/verify` to verify the domain. Possible challenges: - If `verification.type = TXT` the `verification.domain` will be checked for a TXT record matching `verification.value`.',
                    ),
                  verified: type('boolean').describe(
                    '`true` if the domain is verified for use with the project. If `false` it will not be used as an alias on this project until the challenge in `verification` is completed.',
                  ),
                }),
              ),
            },
          },
          description: 'The domain was updated successfuly',
        },
        '400': {
          description:
            'One of the provided values in the request body is invalid.\nOne of the provided values in the request query is invalid.\nThe domain redirect is not valid',
        },
        '403': { description: 'You do not have permission to access this resource.' },
        '404': { description: 'The project was not found' },
        '409': { description: 'The project is currently being transferred' },
      },
      security: [{ bearerToken: [] }],
      summary: 'Update a project domain',
      tags: ['projects'],
    }),
    validator(
      'param',
      type({
        idOrName: type('string').describe('The unique project identifier or the project name'),
        domain: type('string').describe('The project domain name'),
      }),
    ),
    validator('query', type({ 'teamId?': 'string' })),
    validator(
      'json',
      type({
        'gitBranch?': type(
          type('string').narrow(
            (data, ctx) => [...data].length <= 250 || ctx.mustBe('at most 250 characters'),
          ),
        )
          .or('null')
          .describe('Git branch to link the project domain'),
        'redirect?': type('string | null').describe('Target destination domain for redirect'),
        'redirectStatusCode?': type('301 | 302 | 307 | 308 | null').describe(
          'Status code for domain redirect',
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v9/projects/:idOrName/domains/:domain/verify',
    describeRoute({
      description:
        "Attempts to verify a project domain with `verified = false` by checking the correctness of the project domain's `verification` challenge.",
      operationId: 'verifyProjectDomain',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(
                type({
                  apexName: 'string',
                  'createdAt?': 'number',
                  'gitBranch?': 'string | null',
                  name: 'string',
                  projectId: 'string',
                  'redirect?': 'string | null',
                  'redirectStatusCode?': '307 | 301 | 302 | 308 | null',
                  'updatedAt?': 'number',
                  'verification?': type(
                    type({
                      domain: 'string',
                      reason: 'string',
                      type: 'string',
                      value: 'string',
                    }).describe(
                      'A list of verification challenges, one of which must be completed to verify the domain for use on the project. After the challenge is complete `POST /projects/:idOrName/domains/:domain/verify` to verify the domain. Possible challenges: - If `verification.type = TXT` the `verification.domain` will be checked for a TXT record matching `verification.value`.',
                    ),
                  )
                    .array()
                    .describe(
                      'A list of verification challenges, one of which must be completed to verify the domain for use on the project. After the challenge is complete `POST /projects/:idOrName/domains/:domain/verify` to verify the domain. Possible challenges: - If `verification.type = TXT` the `verification.domain` will be checked for a TXT record matching `verification.value`.',
                    ),
                  verified: type('boolean').describe(
                    '`true` if the domain is verified for use with the project. If `false` it will not be used as an alias on this project until the challenge in `verification` is completed.',
                  ),
                }),
              ),
            },
          },
          description: 'The project domain was verified successfully\nDomain is already verified',
        },
        '400': {
          description:
            'One of the provided values in the request query is invalid.\nThere is an existing TXT record on the domain verifying it for another project\nThe domain does not have a TXT record that attempts to verify the project domain\nThe TXT record on the domain does not match the expected challenge for the project domain\nProject domain is not assigned to project\nProject domain does not exist',
        },
        '403': { description: 'You do not have permission to access this resource.' },
      },
      security: [{ bearerToken: [] }],
      summary: 'Verify project domain',
      tags: ['projects'],
    }),
    validator(
      'param',
      type({
        idOrName: type('string').describe('The unique project identifier or the project name'),
        domain: type('string').describe('The domain name you want to verify'),
      }),
    ),
    validator('query', type({ 'teamId?': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v9/projects/:idOrName/env',
    describeRoute({
      description:
        'Retrieve the environment variables for a given project by passing either the project `id` or `name` in the URL.',
      operationId: 'filterProjectEnvs',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(
                type(
                  type(
                    type({
                      'configurationId?': 'string | null',
                      'createdAt?': 'number',
                      'createdBy?': 'string | null',
                      'decrypted?': type('boolean').describe('Whether `value` is decrypted.'),
                      'edgeConfigId?': 'string | null',
                      'edgeConfigTokenId?': 'string | null',
                      'gitBranch?': 'string',
                      'id?': 'string',
                      'key?': 'string',
                      'system?': 'boolean',
                      'target?': type(
                        type(
                          "'production' | 'preview' | 'development' | 'preview' | 'development'",
                        ).array(),
                      ).or("'production' | 'preview' | 'development' | 'preview' | 'development'"),
                      'type?': "'secret' | 'system' | 'encrypted' | 'plain' | 'sensitive'",
                      'updatedAt?': 'number',
                      'updatedBy?': 'string | null',
                      'value?': 'string',
                    }),
                  ).or(
                    type({
                      envs: type(
                        type({
                          'configurationId?': 'string | null',
                          'createdAt?': 'number',
                          'createdBy?': 'string | null',
                          'decrypted?': type('boolean').describe('Whether `value` is decrypted.'),
                          'edgeConfigId?': 'string | null',
                          'edgeConfigTokenId?': 'string | null',
                          'gitBranch?': 'string',
                          'id?': 'string',
                          'key?': 'string',
                          'system?': 'boolean',
                          'target?': type(
                            type(
                              "'production' | 'preview' | 'development' | 'preview' | 'development'",
                            ).array(),
                          ).or(
                            "'production' | 'preview' | 'development' | 'preview' | 'development'",
                          ),
                          'type?': "'secret' | 'system' | 'encrypted' | 'plain' | 'sensitive'",
                          'updatedAt?': 'number',
                          'updatedBy?': 'string | null',
                          'value?': 'string',
                        }),
                      ).array(),
                      pagination: PaginationSchema,
                    }),
                  ),
                ).or(
                  type({
                    envs: type(
                      type({
                        'configurationId?': 'string | null',
                        'createdAt?': 'number',
                        'createdBy?': 'string | null',
                        'decrypted?': type('boolean').describe('Whether `value` is decrypted.'),
                        'edgeConfigId?': 'string | null',
                        'edgeConfigTokenId?': 'string | null',
                        'gitBranch?': 'string',
                        'id?': 'string',
                        'key?': 'string',
                        'system?': 'boolean',
                        'target?': type(
                          type(
                            "'production' | 'preview' | 'development' | 'preview' | 'development'",
                          ).array(),
                        ).or(
                          "'production' | 'preview' | 'development' | 'preview' | 'development'",
                        ),
                        'type?': "'secret' | 'system' | 'encrypted' | 'plain' | 'sensitive'",
                        'updatedAt?': 'number',
                        'updatedBy?': 'string | null',
                        'value?': 'string',
                      }),
                    ).array(),
                  }).describe('The list of environment variables for the given project'),
                ),
              ),
            },
          },
          description: 'The list of environment variables for the given project',
        },
        '400': { description: 'One of the provided values in the request query is invalid.' },
        '403': { description: 'You do not have permission to access this resource.' },
        '404': { description: 'The project could not be found' },
      },
      security: [{ bearerToken: [] }],
      summary: 'Retrieve the environment variables of a project by id or name',
      tags: ['projects'],
    }),
    validator(
      'param',
      type({
        idOrName: type('string').describe('The unique project identifier or the project name'),
      }),
    ),
    validator(
      'query',
      type({
        'gitBranch?': type('string')
          .narrow((data, ctx) => [...data].length <= 250 || ctx.mustBe('at most 250 characters'))
          .describe('If defined, the git branch of the environment variable to filter the results'),
        'decrypt?': type("'true' | 'false'").describe(
          'If true, the environment variable value will be decrypted',
        ),
        'source?': type('string').describe('The source that is calling the endpoint.'),
        'teamId?': 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v9/projects/:idOrName/env/:id',
    describeRoute({
      description:
        'Delete a specific environment variable for a given project by passing the environment variable identifier and either passing the project `id` or `name` in the URL.',
      operationId: 'removeProjectEnv',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(
                type(
                  type(
                    type(
                      type({
                        'configurationId?': 'string | null',
                        'createdAt?': 'number',
                        'createdBy?': 'string | null',
                        'decrypted?': type('boolean').describe('Whether `value` is decrypted.'),
                        'edgeConfigId?': 'string | null',
                        'edgeConfigTokenId?': 'string | null',
                        'gitBranch?': 'string',
                        'id?': 'string',
                        key: 'string',
                        'target?': type(
                          type(
                            "'production' | 'preview' | 'development' | 'preview' | 'development' | 'preview' | 'development'",
                          ).array(),
                        ).or(
                          "'production' | 'preview' | 'development' | 'preview' | 'development' | 'preview' | 'development'",
                        ),
                        type: "'secret' | 'system' | 'encrypted' | 'plain' | 'sensitive'",
                        'updatedAt?': 'number',
                        'updatedBy?': 'string | null',
                        value: 'string',
                      }),
                    ).array(),
                  ).or(
                    type({
                      'configurationId?': 'string | null',
                      'createdAt?': 'number',
                      'createdBy?': 'string | null',
                      'decrypted?': type('boolean').describe('Whether `value` is decrypted.'),
                      'edgeConfigId?': 'string | null',
                      'edgeConfigTokenId?': 'string | null',
                      'gitBranch?': 'string',
                      'id?': 'string',
                      key: 'string',
                      'system?': 'boolean',
                      'target?': type(
                        type(
                          "'production' | 'preview' | 'development' | 'preview' | 'development' | 'preview' | 'development'",
                        ).array(),
                      ).or(
                        "'production' | 'preview' | 'development' | 'preview' | 'development' | 'preview' | 'development'",
                      ),
                      type: "'secret' | 'system' | 'encrypted' | 'plain' | 'sensitive'",
                      'updatedAt?': 'number',
                      'updatedBy?': 'string | null',
                      value: 'string',
                    }),
                  ),
                ).or(
                  type({
                    'configurationId?': 'string | null',
                    'createdAt?': 'number',
                    'createdBy?': 'string | null',
                    'decrypted?': type('boolean').describe('Whether `value` is decrypted.'),
                    'edgeConfigId?': 'string | null',
                    'edgeConfigTokenId?': 'string | null',
                    'gitBranch?': 'string',
                    'id?': 'string',
                    key: 'string',
                    'target?': type(
                      type(
                        "'production' | 'preview' | 'development' | 'preview' | 'development' | 'preview' | 'development'",
                      ).array(),
                    ).or(
                      "'production' | 'preview' | 'development' | 'preview' | 'development' | 'preview' | 'development'",
                    ),
                    type: "'secret' | 'system' | 'encrypted' | 'plain' | 'sensitive'",
                    'updatedAt?': 'number',
                    'updatedBy?': 'string | null',
                    value: 'string',
                  }),
                ),
              ),
            },
          },
          description: 'The environment variable was successfully removed',
        },
        '400': { description: 'One of the provided values in the request query is invalid.' },
        '403': { description: 'You do not have permission to access this resource.' },
        '404': {
          description:
            'The environment variable could not be found\nThe project could not be found',
        },
        '409': {
          description:
            'The project is being transfered and removing an environment variable is not possible',
        },
      },
      security: [{ bearerToken: [] }],
      summary: 'Remove an environment variable',
      tags: ['projects'],
    }),
    validator(
      'param',
      type({
        idOrName: type('string').describe('The unique project identifier or the project name'),
        id: type('string').describe('The unique environment variable identifier'),
      }),
    ),
    validator('query', type({ 'teamId?': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/v9/projects/:idOrName/env/:id',
    describeRoute({
      description:
        'Edit a specific environment variable for a given project by passing the environment variable identifier and either passing the project `id` or `name` in the URL.',
      operationId: 'editProjectEnv',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(
                type({
                  'configurationId?': 'string | null',
                  'createdAt?': 'number',
                  'createdBy?': 'string | null',
                  'decrypted?': type('boolean').describe('Whether `value` is decrypted.'),
                  'edgeConfigId?': 'string | null',
                  'edgeConfigTokenId?': 'string | null',
                  'gitBranch?': 'string',
                  'id?': 'string',
                  key: 'string',
                  'target?': type(
                    type(
                      "'production' | 'preview' | 'development' | 'preview' | 'development'",
                    ).array(),
                  ).or("'production' | 'preview' | 'development' | 'preview' | 'development'"),
                  type: "'system' | 'encrypted' | 'plain' | 'sensitive' | 'secret'",
                  'updatedAt?': 'number',
                  'updatedBy?': 'string | null',
                  value: 'string',
                }),
              ),
            },
          },
          description: 'The environment variable was successfully edited',
        },
        '400': {
          description:
            'One of the provided values in the request body is invalid.\nOne of the provided values in the request query is invalid.',
        },
        '403': { description: 'You do not have permission to access this resource.' },
        '404': {
          description:
            'The environment variable could not be found\nThe project could not be found',
        },
        '409': {
          description:
            'The project is being transfered and removing an environment variable is not possible',
        },
      },
      security: [{ bearerToken: [] }],
      summary: 'Edit an environment variable',
      tags: ['projects'],
    }),
    validator(
      'param',
      type({
        idOrName: type('string').describe('The unique project identifier or the project name'),
        id: type('string').describe('The unique environment variable identifier'),
      }),
    ),
    validator('query', type({ 'teamId?': 'string' })),
    validator(
      'json',
      type({
        'gitBranch?': type(
          type('string').narrow(
            (data, ctx) => [...data].length <= 250 || ctx.mustBe('at most 250 characters'),
          ),
        )
          .or('null')
          .describe('The git branch of the environment variable'),
        'key?': type('string').describe('The name of the environment variable'),
        'target?': type(
          type.enumerated(
            'mport("/vercel/path0/utils/env-variable-util/types").EnvTarget.Productio',
            'mport("/vercel/path0/utils/env-variable-util/types").EnvTarget.Previe',
            'mport("/vercel/path0/utils/env-variable-util/types").EnvTarget.Developmen',
          ),
        )
          .array()
          .describe('The target environment of the environment variable'),
        'type?': type("'system' | 'secret' | 'encrypted' | 'plain' | 'sensitive'").describe(
          'The type of environment variable',
        ),
        'value?': type('string').describe('The value of the environment variable'),
        '+': 'reject',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
