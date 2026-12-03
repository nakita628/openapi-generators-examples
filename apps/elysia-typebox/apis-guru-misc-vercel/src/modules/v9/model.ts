import { t, type UnwrapSchema } from 'elysia'
import { ACLActionSchema, PaginationSchema } from '../../components/schemas'

export const V9Model = {
  getProjectsQuery: t.Object({
    from: t.Optional(
      t.String({ description: 'Query only projects updated after the given timestamp' }),
    ),
    gitForkProtection: t.Optional(
      t.UnionEnum(['1', '0'], {
        examples: ['1'],
        description:
          "Specifies whether PRs from Git forks should require a team member's authorization before it can be deployed",
        default: undefined,
      }),
    ),
    limit: t.Optional(t.String({ description: 'Limit the number of projects returned' })),
    search: t.Optional(t.String({ description: 'Search projects by the name field' })),
    repo: t.Optional(
      t.String({ description: 'Filter results by repo. Also used for project count' }),
    ),
    repoId: t.Optional(t.String({ description: 'Filter results by Repository ID.' })),
    repoUrl: t.Optional(
      t.String({
        examples: ['https://github.com/vercel/next.js'],
        description: 'Filter results by Repository URL.',
      }),
    ),
    excludeRepos: t.Optional(
      t.String({ description: 'Filter results by excluding those projects that belong to a repo' }),
    ),
    edgeConfigId: t.Optional(
      t.String({ description: 'Filter results by connected Edge Config ID' }),
    ),
    edgeConfigTokenId: t.Optional(
      t.String({ description: 'Filter results by connected Edge Config Token ID' }),
    ),
    connectConfigurationId: t.Optional(
      t.String({ description: 'Filter results by linked Connect configuration ID' }),
    ),
    teamId: t.Optional(t.String()),
  }),
  getProjectsResponse200: t.Object({
    pagination: PaginationSchema,
    projects: t.Array(
      t.Object({
        accountId: t.String(),
        analytics: t.Optional(
          t.Object({
            canceledAt: t.Union([t.Number(), t.Null()]),
            disabledAt: t.Number(),
            enabledAt: t.Number(),
            id: t.String(),
            paidAt: t.Optional(t.Number()),
            sampleRatePercent: t.Optional(t.Union([t.Number(), t.Null()])),
            spendLimitInDollars: t.Optional(t.Union([t.Number(), t.Null()])),
          }),
        ),
        autoExposeSystemEnvs: t.Optional(t.Boolean()),
        buildCommand: t.Optional(t.Union([t.String(), t.Null()])),
        commandForIgnoringBuildStep: t.Optional(t.Union([t.String(), t.Null()])),
        connectConfigurationId: t.Optional(t.Union([t.String(), t.Null()])),
        createdAt: t.Optional(t.Number()),
        devCommand: t.Optional(t.Union([t.String(), t.Null()])),
        directoryListing: t.Boolean(),
        enablePreviewFeedback: t.Optional(t.Union([t.Boolean(), t.Null()])),
        env: t.Optional(
          t.Array(
            t.Object({
              configurationId: t.Optional(t.Union([t.String(), t.Null()])),
              createdAt: t.Optional(t.Number()),
              createdBy: t.Optional(t.Union([t.String(), t.Null()])),
              decrypted: t.Optional(t.Boolean({ description: 'Whether `value` is decrypted.' })),
              edgeConfigId: t.Optional(t.Union([t.String(), t.Null()])),
              edgeConfigTokenId: t.Optional(t.Union([t.String(), t.Null()])),
              gitBranch: t.Optional(t.String()),
              id: t.Optional(t.String()),
              key: t.String(),
              target: t.Optional(
                t.Union([
                  t.Array(
                    t.UnionEnum(
                      ['production', 'preview', 'development', 'preview', 'development'],
                      { default: undefined },
                    ),
                  ),
                  t.UnionEnum(['production', 'preview', 'development', 'preview', 'development'], {
                    default: undefined,
                  }),
                ]),
              ),
              type: t.UnionEnum(['secret', 'system', 'encrypted', 'plain', 'sensitive'], {
                default: undefined,
              }),
              updatedAt: t.Optional(t.Number()),
              updatedBy: t.Optional(t.Union([t.String(), t.Null()])),
              value: t.String(),
            }),
          ),
        ),
        framework: t.Optional(
          t.Union([
            t.UnionEnum(
              [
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
              ],
              { default: undefined },
            ),
            t.Null(),
          ]),
        ),
        gitForkProtection: t.Optional(t.Boolean()),
        hasFloatingAliases: t.Optional(t.Boolean()),
        id: t.String(),
        installCommand: t.Optional(t.Union([t.String(), t.Null()])),
        lastRollbackTarget: t.Optional(
          t.Union([
            t.Object({
              fromDeploymentId: t.String(),
              jobStatus: t.UnionEnum(['succeeded', 'failed', 'skipped', 'pending', 'in-progress'], {
                default: undefined,
              }),
              requestedAt: t.Number(),
              toDeploymentId: t.String(),
            }),
            t.Null(),
          ]),
        ),
        latestDeployments: t.Optional(
          t.Array(
            t.Object({
              alias: t.Optional(t.Array(t.String())),
              aliasAssigned: t.Optional(t.Union([t.Number(), t.Boolean()])),
              aliasError: t.Optional(
                t.Union([t.Object({ code: t.String(), message: t.String() }), t.Null()]),
              ),
              aliasFinal: t.Optional(t.Union([t.String(), t.Null()])),
              automaticAliases: t.Optional(t.Array(t.String())),
              buildingAt: t.Optional(t.Number()),
              builds: t.Optional(
                t.Array(
                  t.Object({
                    dest: t.Optional(t.String()),
                    src: t.Optional(t.String()),
                    use: t.String(),
                  }),
                ),
              ),
              checksConclusion: t.Optional(
                t.UnionEnum(['succeeded', 'failed', 'skipped', 'canceled'], { default: undefined }),
              ),
              checksState: t.Optional(
                t.UnionEnum(['registered', 'running', 'completed'], { default: undefined }),
              ),
              createdAt: t.Number(),
              createdIn: t.String(),
              creator: t.Union([
                t.Object({
                  email: t.String(),
                  githubLogin: t.Optional(t.String()),
                  gitlabLogin: t.Optional(t.String()),
                  uid: t.String(),
                  username: t.String(),
                }),
                t.Null(),
              ]),
              deploymentHostname: t.String(),
              forced: t.Optional(t.Boolean()),
              id: t.String(),
              meta: t.Optional(
                t.Record(t.String(), t.String(), {
                  description: 'Construct a type with a set of properties K of type T',
                }),
              ),
              monorepoManager: t.Optional(t.Union([t.String(), t.Null()])),
              name: t.String(),
              plan: t.UnionEnum(['hobby', 'enterprise', 'pro', 'oss'], { default: undefined }),
              previewCommentsEnabled: t.Optional(
                t.Boolean({
                  examples: [false],
                  description: 'Whether or not preview comments are enabled for the deployment',
                }),
              ),
              private: t.Boolean(),
              readyAt: t.Optional(t.Number()),
              readyState: t.UnionEnum(
                ['BUILDING', 'ERROR', 'INITIALIZING', 'QUEUED', 'READY', 'CANCELED'],
                { default: undefined },
              ),
              requestedAt: t.Optional(t.Number()),
              target: t.Optional(t.Union([t.String(), t.Null()])),
              teamId: t.Optional(t.Union([t.String(), t.Null()])),
              type: t.Literal('LAMBDAS'),
              url: t.String(),
              userId: t.String(),
              withCache: t.Optional(t.Boolean()),
            }),
          ),
        ),
        link: t.Optional(
          t.Union([
            t.Object({
              createdAt: t.Optional(t.Number()),
              deployHooks: t.Array(
                t.Object({
                  createdAt: t.Optional(t.Number()),
                  id: t.String(),
                  name: t.String(),
                  ref: t.String(),
                  url: t.String(),
                }),
              ),
              gitCredentialId: t.Optional(t.String()),
              org: t.Optional(t.String()),
              productionBranch: t.Optional(t.String()),
              repo: t.Optional(t.String()),
              repoId: t.Optional(t.Number()),
              sourceless: t.Optional(t.Boolean()),
              type: t.Optional(t.Literal('github')),
              updatedAt: t.Optional(t.Number()),
            }),
            t.Object({
              createdAt: t.Optional(t.Number()),
              deployHooks: t.Array(
                t.Object({
                  createdAt: t.Optional(t.Number()),
                  id: t.String(),
                  name: t.String(),
                  ref: t.String(),
                  url: t.String(),
                }),
              ),
              gitCredentialId: t.Optional(t.String()),
              productionBranch: t.Optional(t.String()),
              projectId: t.Optional(t.String()),
              projectName: t.Optional(t.String()),
              projectNameWithNamespace: t.Optional(t.String()),
              projectNamespace: t.Optional(t.String()),
              projectUrl: t.Optional(t.String()),
              sourceless: t.Optional(t.Boolean()),
              type: t.Optional(t.Literal('gitlab')),
              updatedAt: t.Optional(t.Number()),
            }),
            t.Object({
              createdAt: t.Optional(t.Number()),
              deployHooks: t.Array(
                t.Object({
                  createdAt: t.Optional(t.Number()),
                  id: t.String(),
                  name: t.String(),
                  ref: t.String(),
                  url: t.String(),
                }),
              ),
              gitCredentialId: t.Optional(t.String()),
              name: t.Optional(t.String()),
              owner: t.Optional(t.String()),
              productionBranch: t.Optional(t.String()),
              slug: t.Optional(t.String()),
              sourceless: t.Optional(t.Boolean()),
              type: t.Optional(t.Literal('bitbucket')),
              updatedAt: t.Optional(t.Number()),
              uuid: t.Optional(t.String()),
              workspaceUuid: t.Optional(t.String()),
            }),
          ]),
        ),
        live: t.Optional(t.Boolean()),
        name: t.String(),
        nodeVersion: t.UnionEnum(['18.x', '16.x', '14.x', '12.x', '10.x'], { default: undefined }),
        outputDirectory: t.Optional(t.Union([t.String(), t.Null()])),
        passwordProtection: t.Optional(
          t.Union([
            t.Object({ deploymentType: t.UnionEnum(['preview', 'all'], { default: undefined }) }),
            t.Null(),
          ]),
        ),
        permissions: t.Optional(
          t.Object({
            Monitoring: t.Optional(t.Array(ACLActionSchema)),
            aliasGlobal: t.Optional(t.Array(ACLActionSchema)),
            aliasProject: t.Optional(t.Array(ACLActionSchema)),
            aliasProtectionBypass: t.Optional(t.Array(ACLActionSchema)),
            analytics: t.Optional(t.Array(ACLActionSchema)),
            analyticsSampling: t.Optional(t.Array(ACLActionSchema)),
            analyticsUsage: t.Optional(t.Array(ACLActionSchema)),
            auditLog: t.Optional(t.Array(ACLActionSchema)),
            awsBillingIntegration: t.Optional(t.Array(ACLActionSchema)),
            billingAddress: t.Optional(t.Array(ACLActionSchema)),
            billingInformation: t.Optional(t.Array(ACLActionSchema)),
            billingInvoice: t.Optional(t.Array(ACLActionSchema)),
            billingInvoiceEmailRecipient: t.Optional(t.Array(ACLActionSchema)),
            billingInvoiceLanguage: t.Optional(t.Array(ACLActionSchema)),
            billingPlan: t.Optional(t.Array(ACLActionSchema)),
            billingPurchaseOrder: t.Optional(t.Array(ACLActionSchema)),
            billingTaxId: t.Optional(t.Array(ACLActionSchema)),
            cacheArtifact: t.Optional(t.Array(ACLActionSchema)),
            cacheArtifactUsageEvent: t.Optional(t.Array(ACLActionSchema)),
            concurrentBuilds: t.Optional(t.Array(ACLActionSchema)),
            connect: t.Optional(t.Array(ACLActionSchema)),
            connectConfiguration: t.Optional(t.Array(ACLActionSchema)),
            connectConfigurationLink: t.Optional(t.Array(ACLActionSchema)),
            deployment: t.Optional(t.Array(ACLActionSchema)),
            deploymentCheck: t.Optional(t.Array(ACLActionSchema)),
            deploymentCheckPreview: t.Optional(t.Array(ACLActionSchema)),
            deploymentPreview: t.Optional(t.Array(ACLActionSchema)),
            deploymentPrivate: t.Optional(t.Array(ACLActionSchema)),
            deploymentProductionGit: t.Optional(t.Array(ACLActionSchema)),
            deploymentRollback: t.Optional(t.Array(ACLActionSchema)),
            domain: t.Optional(t.Array(ACLActionSchema)),
            domainAcceptDelegation: t.Optional(t.Array(ACLActionSchema)),
            domainAuthCodes: t.Optional(t.Array(ACLActionSchema)),
            domainCertificate: t.Optional(t.Array(ACLActionSchema)),
            domainCheckConfig: t.Optional(t.Array(ACLActionSchema)),
            domainMove: t.Optional(t.Array(ACLActionSchema)),
            domainPurchase: t.Optional(t.Array(ACLActionSchema)),
            domainRecord: t.Optional(t.Array(ACLActionSchema)),
            domainTransferIn: t.Optional(t.Array(ACLActionSchema)),
            edgeConfig: t.Optional(t.Array(ACLActionSchema)),
            edgeConfigItem: t.Optional(t.Array(ACLActionSchema)),
            edgeConfigToken: t.Optional(t.Array(ACLActionSchema)),
            endpointVerification: t.Optional(t.Array(ACLActionSchema)),
            event: t.Optional(t.Array(ACLActionSchema)),
            fileUpload: t.Optional(t.Array(ACLActionSchema)),
            gitRepository: t.Optional(t.Array(ACLActionSchema)),
            integration: t.Optional(t.Array(ACLActionSchema)),
            integrationConfiguration: t.Optional(t.Array(ACLActionSchema)),
            integrationConfigurationProjects: t.Optional(t.Array(ACLActionSchema)),
            integrationConfigurationTransfer: t.Optional(t.Array(ACLActionSchema)),
            integrationVercelConfigurationOverride: t.Optional(t.Array(ACLActionSchema)),
            job: t.Optional(t.Array(ACLActionSchema)),
            logDrain: t.Optional(t.Array(ACLActionSchema)),
            monitoringChart: t.Optional(t.Array(ACLActionSchema)),
            monitoringQuery: t.Optional(t.Array(ACLActionSchema)),
            notificationDomainConfiguration: t.Optional(t.Array(ACLActionSchema)),
            notificationDomainExpire: t.Optional(t.Array(ACLActionSchema)),
            notificationDomainMoved: t.Optional(t.Array(ACLActionSchema)),
            notificationDomainPurchase: t.Optional(t.Array(ACLActionSchema)),
            notificationDomainRenewal: t.Optional(t.Array(ACLActionSchema)),
            notificationDomainTransfer: t.Optional(t.Array(ACLActionSchema)),
            notificationDomainUnverified: t.Optional(t.Array(ACLActionSchema)),
            notificationPaymentFailed: t.Optional(t.Array(ACLActionSchema)),
            notificationSpendCap: t.Optional(t.Array(ACLActionSchema)),
            notificationUsageAlert: t.Optional(t.Array(ACLActionSchema)),
            openTelemetryEndpoint: t.Optional(t.Array(ACLActionSchema)),
            passwordProtection: t.Optional(t.Array(ACLActionSchema)),
            paymentMethod: t.Optional(t.Array(ACLActionSchema)),
            permissions: t.Optional(t.Array(ACLActionSchema)),
            previewDeploymentSuffix: t.Optional(t.Array(ACLActionSchema)),
            proTrialOnboarding: t.Optional(t.Array(ACLActionSchema)),
            project: t.Optional(t.Array(ACLActionSchema)),
            projectDeploymentHook: t.Optional(t.Array(ACLActionSchema)),
            projectDomain: t.Optional(t.Array(ACLActionSchema)),
            projectDomainMove: t.Optional(t.Array(ACLActionSchema)),
            projectEnvVars: t.Optional(t.Array(ACLActionSchema)),
            projectEnvVarsProduction: t.Optional(t.Array(ACLActionSchema)),
            projectEnvVarsUnownedByIntegration: t.Optional(t.Array(ACLActionSchema)),
            projectIntegrationConfiguration: t.Optional(t.Array(ACLActionSchema)),
            projectLink: t.Optional(t.Array(ACLActionSchema)),
            projectMember: t.Optional(t.Array(ACLActionSchema)),
            projectProductionBranch: t.Optional(t.Array(ACLActionSchema)),
            projectProtectionBypass: t.Optional(t.Array(ACLActionSchema)),
            projectTransfer: t.Optional(t.Array(ACLActionSchema)),
            rateLimit: t.Optional(t.Array(ACLActionSchema)),
            redis: t.Optional(t.Array(ACLActionSchema)),
            remoteCaching: t.Optional(t.Array(ACLActionSchema)),
            samlConfig: t.Optional(t.Array(ACLActionSchema)),
            secret: t.Optional(t.Array(ACLActionSchema)),
            sensitiveEnvironmentVariablePolicy: t.Optional(t.Array(ACLActionSchema)),
            sharedEnvVars: t.Optional(t.Array(ACLActionSchema)),
            sharedEnvVarsProduction: t.Optional(t.Array(ACLActionSchema)),
            spendCapConfiguration: t.Optional(t.Array(ACLActionSchema)),
            spendCapState: t.Optional(t.Array(ACLActionSchema)),
            supportCase: t.Optional(t.Array(ACLActionSchema)),
            supportCaseComment: t.Optional(t.Array(ACLActionSchema)),
            team: t.Optional(t.Array(ACLActionSchema)),
            teamAccessRequest: t.Optional(t.Array(ACLActionSchema)),
            teamFellowMembership: t.Optional(t.Array(ACLActionSchema)),
            teamInvite: t.Optional(t.Array(ACLActionSchema)),
            teamInviteCode: t.Optional(t.Array(ACLActionSchema)),
            teamJoin: t.Optional(t.Array(ACLActionSchema)),
            teamOwnMembership: t.Optional(t.Array(ACLActionSchema)),
            teamOwnMembershipDisconnectSAML: t.Optional(t.Array(ACLActionSchema)),
            token: t.Optional(t.Array(ACLActionSchema)),
            usage: t.Optional(t.Array(ACLActionSchema)),
            user: t.Optional(t.Array(ACLActionSchema)),
            userConnection: t.Optional(t.Array(ACLActionSchema)),
            webAnalytics: t.Optional(t.Array(ACLActionSchema)),
            webhook: t.Optional(t.Array(ACLActionSchema)),
            'webhook-event': t.Optional(t.Array(ACLActionSchema)),
          }),
        ),
        protectionBypass: t.Optional(
          t.Record(t.String(), t.String(), {
            description: 'Construct a type with a set of properties K of type T',
          }),
        ),
        publicSource: t.Optional(t.Union([t.Boolean(), t.Null()])),
        rootDirectory: t.Optional(t.Union([t.String(), t.Null()])),
        serverlessFunctionRegion: t.Optional(t.Union([t.String(), t.Null()])),
        skipGitConnectDuringLink: t.Optional(t.Boolean()),
        sourceFilesOutsideRootDirectory: t.Optional(t.Boolean()),
        ssoProtection: t.Optional(
          t.Union([
            t.Object({ deploymentType: t.UnionEnum(['preview', 'all'], { default: undefined }) }),
            t.Null(),
          ]),
        ),
        targets: t.Optional(
          t.Record(
            t.String(),
            t.String({
              examples: [{ foo: 'bar' }],
              description: "An object containing the deployment's metadata",
            }),
            {
              examples: [{ foo: 'bar' }],
              description: "An object containing the deployment's metadata",
            },
          ),
        ),
        transferCompletedAt: t.Optional(t.Number()),
        transferStartedAt: t.Optional(t.Number()),
        transferToAccountId: t.Optional(t.String()),
        transferredFromAccountId: t.Optional(t.String()),
        updatedAt: t.Optional(t.Number()),
      }),
    ),
  }),
  createProjectQuery: t.Object({ teamId: t.Optional(t.String()) }),
  createProjectBody: t.Object(
    {
      buildCommand: t.Optional(
        t.Union([
          t.String({
            maxLength: 256,
            description:
              'The build command for this project. When `null` is used this value will be automatically detected',
          }),
          t.Null(),
        ]),
      ),
      commandForIgnoringBuildStep: t.Optional(t.Union([t.String({ maxLength: 256 }), t.Null()])),
      devCommand: t.Optional(
        t.Union([
          t.String({
            maxLength: 256,
            description:
              'The dev command for this project. When `null` is used this value will be automatically detected',
          }),
          t.Null(),
        ]),
      ),
      environmentVariables: t.Optional(
        t.Array(
          t.Object({
            gitBranch: t.Optional(
              t.String({
                maxLength: 250,
                examples: ['feature-1'],
                description: 'The git branch of the environment variable',
              }),
            ),
            key: t.String({ description: 'Name of the ENV variable' }),
            target: t.Union(
              [
                t.UnionEnum(
                  [
                    'mport("/vercel/path0/utils/env-variable-util/types").EnvTarget.Productio',
                    'mport("/vercel/path0/utils/env-variable-util/types").EnvTarget.Previe',
                    'mport("/vercel/path0/utils/env-variable-util/types").EnvTarget.Developmen',
                  ],
                  { default: undefined },
                ),
                t.Array(
                  t.UnionEnum(
                    [
                      'mport("/vercel/path0/utils/env-variable-util/types").EnvTarget.Productio',
                      'mport("/vercel/path0/utils/env-variable-util/types").EnvTarget.Previe',
                      'mport("/vercel/path0/utils/env-variable-util/types").EnvTarget.Developmen',
                    ],
                    { default: undefined },
                  ),
                ),
              ],
              {
                description: 'Deployment Target or Targets in which the ENV variable will be used',
              },
            ),
            type: t.Optional(
              t.UnionEnum(['system', 'secret', 'encrypted', 'plain'], {
                description: 'Type of the ENV variable',
                default: undefined,
              }),
            ),
            value: t.String({ description: 'Value for the ENV variable' }),
          }),
          { description: 'Collection of ENV Variables the Project will use' },
        ),
      ),
      framework: t.Optional(
        t.Union(
          [
            t.Null(),
            t.Literal('blitzjs'),
            t.Literal('nextjs'),
            t.Literal('gatsby'),
            t.Literal('remix'),
            t.Literal('astro'),
            t.Literal('hexo'),
            t.Literal('eleventy'),
            t.Literal('docusaurus-2'),
            t.Literal('docusaurus'),
            t.Literal('preact'),
            t.Literal('solidstart'),
            t.Literal('dojo'),
            t.Literal('ember'),
            t.Literal('vue'),
            t.Literal('scully'),
            t.Literal('ionic-angular'),
            t.Literal('angular'),
            t.Literal('polymer'),
            t.Literal('svelte'),
            t.Literal('sveltekit'),
            t.Literal('sveltekit-1'),
            t.Literal('ionic-react'),
            t.Literal('create-react-app'),
            t.Literal('gridsome'),
            t.Literal('umijs'),
            t.Literal('sapper'),
            t.Literal('saber'),
            t.Literal('stencil'),
            t.Literal('nuxtjs'),
            t.Literal('redwoodjs'),
            t.Literal('hugo'),
            t.Literal('jekyll'),
            t.Literal('brunch'),
            t.Literal('middleman'),
            t.Literal('zola'),
            t.Literal('hydrogen'),
            t.Literal('vite'),
            t.Literal('vitepress'),
            t.Literal('vuepress'),
            t.Literal('parcel'),
            t.Literal('sanity'),
          ],
          {
            description:
              'The framework that is being used for this project. When `null` is used no framework is selected',
          },
        ),
      ),
      gitRepository: t.Optional(
        t.Object(
          {
            repo: t.String({
              description: 'The name of the git repository. For example: \\"vercel/next.js\\"',
            }),
            type: t.UnionEnum(['github', 'gitlab', 'bitbucket'], {
              description: 'The Git Provider of the repository',
              default: undefined,
            }),
          },
          {
            description:
              'The Git Repository that will be connected to the project. When this is defined, any pushes to the specified connected Git Repository will be automatically deployed',
          },
        ),
      ),
      installCommand: t.Optional(
        t.Union([
          t.String({
            maxLength: 256,
            description:
              'The install command for this project. When `null` is used this value will be automatically detected',
          }),
          t.Null(),
        ]),
      ),
      name: t.String({
        pattern: '^[a-z0-9]([a-z0-9]|-[a-z0-9])*$',
        maxLength: 100,
        examples: ['a-project-name'],
        description: 'The desired name for the project',
      }),
      outputDirectory: t.Optional(
        t.Union([
          t.String({
            maxLength: 256,
            description:
              'The output directory of the project. When `null` is used this value will be automatically detected',
          }),
          t.Null(),
        ]),
      ),
      publicSource: t.Optional(
        t.Union([
          t.Boolean({
            description:
              'Specifies whether the source code and logs of the deployments for this project should be public or not',
          }),
          t.Null(),
        ]),
      ),
      rootDirectory: t.Optional(
        t.Union([
          t.String({
            maxLength: 256,
            description:
              'The name of a directory or relative path to the source code of your project. When `null` is used it will default to the project root',
          }),
          t.Null(),
        ]),
      ),
      serverlessFunctionRegion: t.Optional(
        t.Union([
          t.String({
            maxLength: 4,
            description: 'The region to deploy Serverless Functions in this project',
          }),
          t.Null(),
        ]),
      ),
      skipGitConnectDuringLink: t.Optional(
        t.Boolean({
          description:
            'Opts-out of the message prompting a CLI user to connect a Git repository in `vercel link`.',
          deprecated: true,
        }),
      ),
    },
    { additionalProperties: false },
  ),
  createProjectResponse200: t.Object({
    accountId: t.String(),
    analytics: t.Optional(
      t.Object({
        canceledAt: t.Union([t.Number(), t.Null()]),
        disabledAt: t.Number(),
        enabledAt: t.Number(),
        id: t.String(),
        paidAt: t.Optional(t.Number()),
        sampleRatePercent: t.Optional(t.Union([t.Number(), t.Null()])),
        spendLimitInDollars: t.Optional(t.Union([t.Number(), t.Null()])),
      }),
    ),
    autoExposeSystemEnvs: t.Optional(t.Boolean()),
    buildCommand: t.Optional(t.Union([t.String(), t.Null()])),
    commandForIgnoringBuildStep: t.Optional(t.Union([t.String(), t.Null()])),
    connectConfigurationId: t.Optional(t.Union([t.String(), t.Null()])),
    createdAt: t.Optional(t.Number()),
    devCommand: t.Optional(t.Union([t.String(), t.Null()])),
    directoryListing: t.Boolean(),
    enablePreviewFeedback: t.Optional(t.Union([t.Boolean(), t.Null()])),
    env: t.Optional(
      t.Array(
        t.Object({
          configurationId: t.Optional(t.Union([t.String(), t.Null()])),
          createdAt: t.Optional(t.Number()),
          createdBy: t.Optional(t.Union([t.String(), t.Null()])),
          decrypted: t.Optional(t.Boolean({ description: 'Whether `value` is decrypted.' })),
          edgeConfigId: t.Optional(t.Union([t.String(), t.Null()])),
          edgeConfigTokenId: t.Optional(t.Union([t.String(), t.Null()])),
          gitBranch: t.Optional(t.String()),
          id: t.Optional(t.String()),
          key: t.String(),
          target: t.Optional(
            t.Union([
              t.Array(
                t.UnionEnum(['production', 'preview', 'development', 'preview', 'development'], {
                  default: undefined,
                }),
              ),
              t.UnionEnum(['production', 'preview', 'development', 'preview', 'development'], {
                default: undefined,
              }),
            ]),
          ),
          type: t.UnionEnum(['secret', 'system', 'encrypted', 'plain', 'sensitive'], {
            default: undefined,
          }),
          updatedAt: t.Optional(t.Number()),
          updatedBy: t.Optional(t.Union([t.String(), t.Null()])),
          value: t.String(),
        }),
      ),
    ),
    framework: t.Optional(
      t.Union([
        t.UnionEnum(
          [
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
          ],
          { default: undefined },
        ),
        t.Null(),
      ]),
    ),
    gitForkProtection: t.Optional(t.Boolean()),
    hasFloatingAliases: t.Optional(t.Boolean()),
    id: t.String(),
    installCommand: t.Optional(t.Union([t.String(), t.Null()])),
    lastRollbackTarget: t.Optional(
      t.Union([
        t.Object({
          fromDeploymentId: t.String(),
          jobStatus: t.UnionEnum(['succeeded', 'failed', 'skipped', 'pending', 'in-progress'], {
            default: undefined,
          }),
          requestedAt: t.Number(),
          toDeploymentId: t.String(),
        }),
        t.Null(),
      ]),
    ),
    latestDeployments: t.Optional(
      t.Array(
        t.Object({
          alias: t.Optional(t.Array(t.String())),
          aliasAssigned: t.Optional(t.Union([t.Number(), t.Boolean()])),
          aliasError: t.Optional(
            t.Union([t.Object({ code: t.String(), message: t.String() }), t.Null()]),
          ),
          aliasFinal: t.Optional(t.Union([t.String(), t.Null()])),
          automaticAliases: t.Optional(t.Array(t.String())),
          buildingAt: t.Optional(t.Number()),
          builds: t.Optional(
            t.Array(
              t.Object({
                dest: t.Optional(t.String()),
                src: t.Optional(t.String()),
                use: t.String(),
              }),
            ),
          ),
          checksConclusion: t.Optional(
            t.UnionEnum(['succeeded', 'failed', 'skipped', 'canceled'], { default: undefined }),
          ),
          checksState: t.Optional(
            t.UnionEnum(['registered', 'running', 'completed'], { default: undefined }),
          ),
          createdAt: t.Number(),
          createdIn: t.String(),
          creator: t.Union([
            t.Object({
              email: t.String(),
              githubLogin: t.Optional(t.String()),
              gitlabLogin: t.Optional(t.String()),
              uid: t.String(),
              username: t.String(),
            }),
            t.Null(),
          ]),
          deploymentHostname: t.String(),
          forced: t.Optional(t.Boolean()),
          id: t.String(),
          meta: t.Optional(
            t.Record(t.String(), t.String(), {
              description: 'Construct a type with a set of properties K of type T',
            }),
          ),
          monorepoManager: t.Optional(t.Union([t.String(), t.Null()])),
          name: t.String(),
          plan: t.UnionEnum(['hobby', 'enterprise', 'pro', 'oss'], { default: undefined }),
          previewCommentsEnabled: t.Optional(
            t.Boolean({
              examples: [false],
              description: 'Whether or not preview comments are enabled for the deployment',
            }),
          ),
          private: t.Boolean(),
          readyAt: t.Optional(t.Number()),
          readyState: t.UnionEnum(
            ['BUILDING', 'ERROR', 'INITIALIZING', 'QUEUED', 'READY', 'CANCELED'],
            { default: undefined },
          ),
          requestedAt: t.Optional(t.Number()),
          target: t.Optional(t.Union([t.String(), t.Null()])),
          teamId: t.Optional(t.Union([t.String(), t.Null()])),
          type: t.Literal('LAMBDAS'),
          url: t.String(),
          userId: t.String(),
          withCache: t.Optional(t.Boolean()),
        }),
      ),
    ),
    link: t.Optional(
      t.Union([
        t.Object({
          createdAt: t.Optional(t.Number()),
          deployHooks: t.Array(
            t.Object({
              createdAt: t.Optional(t.Number()),
              id: t.String(),
              name: t.String(),
              ref: t.String(),
              url: t.String(),
            }),
          ),
          gitCredentialId: t.Optional(t.String()),
          org: t.Optional(t.String()),
          productionBranch: t.Optional(t.String()),
          repo: t.Optional(t.String()),
          repoId: t.Optional(t.Number()),
          sourceless: t.Optional(t.Boolean()),
          type: t.Optional(t.Literal('github')),
          updatedAt: t.Optional(t.Number()),
        }),
        t.Object({
          createdAt: t.Optional(t.Number()),
          deployHooks: t.Array(
            t.Object({
              createdAt: t.Optional(t.Number()),
              id: t.String(),
              name: t.String(),
              ref: t.String(),
              url: t.String(),
            }),
          ),
          gitCredentialId: t.Optional(t.String()),
          productionBranch: t.Optional(t.String()),
          projectId: t.Optional(t.String()),
          projectName: t.Optional(t.String()),
          projectNameWithNamespace: t.Optional(t.String()),
          projectNamespace: t.Optional(t.String()),
          projectUrl: t.Optional(t.String()),
          sourceless: t.Optional(t.Boolean()),
          type: t.Optional(t.Literal('gitlab')),
          updatedAt: t.Optional(t.Number()),
        }),
        t.Object({
          createdAt: t.Optional(t.Number()),
          deployHooks: t.Array(
            t.Object({
              createdAt: t.Optional(t.Number()),
              id: t.String(),
              name: t.String(),
              ref: t.String(),
              url: t.String(),
            }),
          ),
          gitCredentialId: t.Optional(t.String()),
          name: t.Optional(t.String()),
          owner: t.Optional(t.String()),
          productionBranch: t.Optional(t.String()),
          slug: t.Optional(t.String()),
          sourceless: t.Optional(t.Boolean()),
          type: t.Optional(t.Literal('bitbucket')),
          updatedAt: t.Optional(t.Number()),
          uuid: t.Optional(t.String()),
          workspaceUuid: t.Optional(t.String()),
        }),
      ]),
    ),
    live: t.Optional(t.Boolean()),
    name: t.String(),
    nodeVersion: t.UnionEnum(['18.x', '16.x', '14.x', '12.x', '10.x'], { default: undefined }),
    outputDirectory: t.Optional(t.Union([t.String(), t.Null()])),
    passwordProtection: t.Optional(
      t.Union([
        t.Object({ deploymentType: t.UnionEnum(['preview', 'all'], { default: undefined }) }),
        t.Null(),
      ]),
    ),
    permissions: t.Optional(
      t.Object({
        Monitoring: t.Optional(t.Array(ACLActionSchema)),
        aliasGlobal: t.Optional(t.Array(ACLActionSchema)),
        aliasProject: t.Optional(t.Array(ACLActionSchema)),
        aliasProtectionBypass: t.Optional(t.Array(ACLActionSchema)),
        analytics: t.Optional(t.Array(ACLActionSchema)),
        analyticsSampling: t.Optional(t.Array(ACLActionSchema)),
        analyticsUsage: t.Optional(t.Array(ACLActionSchema)),
        auditLog: t.Optional(t.Array(ACLActionSchema)),
        awsBillingIntegration: t.Optional(t.Array(ACLActionSchema)),
        billingAddress: t.Optional(t.Array(ACLActionSchema)),
        billingInformation: t.Optional(t.Array(ACLActionSchema)),
        billingInvoice: t.Optional(t.Array(ACLActionSchema)),
        billingInvoiceEmailRecipient: t.Optional(t.Array(ACLActionSchema)),
        billingInvoiceLanguage: t.Optional(t.Array(ACLActionSchema)),
        billingPlan: t.Optional(t.Array(ACLActionSchema)),
        billingPurchaseOrder: t.Optional(t.Array(ACLActionSchema)),
        billingTaxId: t.Optional(t.Array(ACLActionSchema)),
        cacheArtifact: t.Optional(t.Array(ACLActionSchema)),
        cacheArtifactUsageEvent: t.Optional(t.Array(ACLActionSchema)),
        concurrentBuilds: t.Optional(t.Array(ACLActionSchema)),
        connect: t.Optional(t.Array(ACLActionSchema)),
        connectConfiguration: t.Optional(t.Array(ACLActionSchema)),
        connectConfigurationLink: t.Optional(t.Array(ACLActionSchema)),
        deployment: t.Optional(t.Array(ACLActionSchema)),
        deploymentCheck: t.Optional(t.Array(ACLActionSchema)),
        deploymentCheckPreview: t.Optional(t.Array(ACLActionSchema)),
        deploymentPreview: t.Optional(t.Array(ACLActionSchema)),
        deploymentPrivate: t.Optional(t.Array(ACLActionSchema)),
        deploymentProductionGit: t.Optional(t.Array(ACLActionSchema)),
        deploymentRollback: t.Optional(t.Array(ACLActionSchema)),
        domain: t.Optional(t.Array(ACLActionSchema)),
        domainAcceptDelegation: t.Optional(t.Array(ACLActionSchema)),
        domainAuthCodes: t.Optional(t.Array(ACLActionSchema)),
        domainCertificate: t.Optional(t.Array(ACLActionSchema)),
        domainCheckConfig: t.Optional(t.Array(ACLActionSchema)),
        domainMove: t.Optional(t.Array(ACLActionSchema)),
        domainPurchase: t.Optional(t.Array(ACLActionSchema)),
        domainRecord: t.Optional(t.Array(ACLActionSchema)),
        domainTransferIn: t.Optional(t.Array(ACLActionSchema)),
        edgeConfig: t.Optional(t.Array(ACLActionSchema)),
        edgeConfigItem: t.Optional(t.Array(ACLActionSchema)),
        edgeConfigToken: t.Optional(t.Array(ACLActionSchema)),
        endpointVerification: t.Optional(t.Array(ACLActionSchema)),
        event: t.Optional(t.Array(ACLActionSchema)),
        fileUpload: t.Optional(t.Array(ACLActionSchema)),
        gitRepository: t.Optional(t.Array(ACLActionSchema)),
        integration: t.Optional(t.Array(ACLActionSchema)),
        integrationConfiguration: t.Optional(t.Array(ACLActionSchema)),
        integrationConfigurationProjects: t.Optional(t.Array(ACLActionSchema)),
        integrationConfigurationTransfer: t.Optional(t.Array(ACLActionSchema)),
        integrationVercelConfigurationOverride: t.Optional(t.Array(ACLActionSchema)),
        job: t.Optional(t.Array(ACLActionSchema)),
        logDrain: t.Optional(t.Array(ACLActionSchema)),
        monitoringChart: t.Optional(t.Array(ACLActionSchema)),
        monitoringQuery: t.Optional(t.Array(ACLActionSchema)),
        notificationDomainConfiguration: t.Optional(t.Array(ACLActionSchema)),
        notificationDomainExpire: t.Optional(t.Array(ACLActionSchema)),
        notificationDomainMoved: t.Optional(t.Array(ACLActionSchema)),
        notificationDomainPurchase: t.Optional(t.Array(ACLActionSchema)),
        notificationDomainRenewal: t.Optional(t.Array(ACLActionSchema)),
        notificationDomainTransfer: t.Optional(t.Array(ACLActionSchema)),
        notificationDomainUnverified: t.Optional(t.Array(ACLActionSchema)),
        notificationPaymentFailed: t.Optional(t.Array(ACLActionSchema)),
        notificationSpendCap: t.Optional(t.Array(ACLActionSchema)),
        notificationUsageAlert: t.Optional(t.Array(ACLActionSchema)),
        openTelemetryEndpoint: t.Optional(t.Array(ACLActionSchema)),
        passwordProtection: t.Optional(t.Array(ACLActionSchema)),
        paymentMethod: t.Optional(t.Array(ACLActionSchema)),
        permissions: t.Optional(t.Array(ACLActionSchema)),
        previewDeploymentSuffix: t.Optional(t.Array(ACLActionSchema)),
        proTrialOnboarding: t.Optional(t.Array(ACLActionSchema)),
        project: t.Optional(t.Array(ACLActionSchema)),
        projectDeploymentHook: t.Optional(t.Array(ACLActionSchema)),
        projectDomain: t.Optional(t.Array(ACLActionSchema)),
        projectDomainMove: t.Optional(t.Array(ACLActionSchema)),
        projectEnvVars: t.Optional(t.Array(ACLActionSchema)),
        projectEnvVarsProduction: t.Optional(t.Array(ACLActionSchema)),
        projectEnvVarsUnownedByIntegration: t.Optional(t.Array(ACLActionSchema)),
        projectIntegrationConfiguration: t.Optional(t.Array(ACLActionSchema)),
        projectLink: t.Optional(t.Array(ACLActionSchema)),
        projectMember: t.Optional(t.Array(ACLActionSchema)),
        projectProductionBranch: t.Optional(t.Array(ACLActionSchema)),
        projectProtectionBypass: t.Optional(t.Array(ACLActionSchema)),
        projectTransfer: t.Optional(t.Array(ACLActionSchema)),
        rateLimit: t.Optional(t.Array(ACLActionSchema)),
        redis: t.Optional(t.Array(ACLActionSchema)),
        remoteCaching: t.Optional(t.Array(ACLActionSchema)),
        samlConfig: t.Optional(t.Array(ACLActionSchema)),
        secret: t.Optional(t.Array(ACLActionSchema)),
        sensitiveEnvironmentVariablePolicy: t.Optional(t.Array(ACLActionSchema)),
        sharedEnvVars: t.Optional(t.Array(ACLActionSchema)),
        sharedEnvVarsProduction: t.Optional(t.Array(ACLActionSchema)),
        spendCapConfiguration: t.Optional(t.Array(ACLActionSchema)),
        spendCapState: t.Optional(t.Array(ACLActionSchema)),
        supportCase: t.Optional(t.Array(ACLActionSchema)),
        supportCaseComment: t.Optional(t.Array(ACLActionSchema)),
        team: t.Optional(t.Array(ACLActionSchema)),
        teamAccessRequest: t.Optional(t.Array(ACLActionSchema)),
        teamFellowMembership: t.Optional(t.Array(ACLActionSchema)),
        teamInvite: t.Optional(t.Array(ACLActionSchema)),
        teamInviteCode: t.Optional(t.Array(ACLActionSchema)),
        teamJoin: t.Optional(t.Array(ACLActionSchema)),
        teamOwnMembership: t.Optional(t.Array(ACLActionSchema)),
        teamOwnMembershipDisconnectSAML: t.Optional(t.Array(ACLActionSchema)),
        token: t.Optional(t.Array(ACLActionSchema)),
        usage: t.Optional(t.Array(ACLActionSchema)),
        user: t.Optional(t.Array(ACLActionSchema)),
        userConnection: t.Optional(t.Array(ACLActionSchema)),
        webAnalytics: t.Optional(t.Array(ACLActionSchema)),
        webhook: t.Optional(t.Array(ACLActionSchema)),
        'webhook-event': t.Optional(t.Array(ACLActionSchema)),
      }),
    ),
    protectionBypass: t.Optional(
      t.Record(t.String(), t.String(), {
        description: 'Construct a type with a set of properties K of type T',
      }),
    ),
    publicSource: t.Optional(t.Union([t.Boolean(), t.Null()])),
    rootDirectory: t.Optional(t.Union([t.String(), t.Null()])),
    serverlessFunctionRegion: t.Optional(t.Union([t.String(), t.Null()])),
    skipGitConnectDuringLink: t.Optional(t.Boolean()),
    sourceFilesOutsideRootDirectory: t.Optional(t.Boolean()),
    ssoProtection: t.Optional(
      t.Union([
        t.Object({ deploymentType: t.UnionEnum(['preview', 'all'], { default: undefined }) }),
        t.Null(),
      ]),
    ),
    targets: t.Optional(
      t.Record(
        t.String(),
        t.String({
          examples: [{ foo: 'bar' }],
          description: "An object containing the deployment's metadata",
        }),
        {
          examples: [{ foo: 'bar' }],
          description: "An object containing the deployment's metadata",
        },
      ),
    ),
    transferCompletedAt: t.Optional(t.Number()),
    transferStartedAt: t.Optional(t.Number()),
    transferToAccountId: t.Optional(t.String()),
    transferredFromAccountId: t.Optional(t.String()),
    updatedAt: t.Optional(t.Number()),
  }),
  getProjectParams: t.Object({
    idOrName: t.Union([t.String(), t.Boolean()], {
      description: 'The unique project identifier or the project name',
    }),
  }),
  getProjectQuery: t.Object({ teamId: t.Optional(t.String()) }),
  getProjectResponse200: t.Object({
    accountId: t.String(),
    analytics: t.Optional(
      t.Object({
        canceledAt: t.Union([t.Number(), t.Null()]),
        disabledAt: t.Number(),
        enabledAt: t.Number(),
        id: t.String(),
        paidAt: t.Optional(t.Number()),
        sampleRatePercent: t.Optional(t.Union([t.Number(), t.Null()])),
        spendLimitInDollars: t.Optional(t.Union([t.Number(), t.Null()])),
      }),
    ),
    autoExposeSystemEnvs: t.Optional(t.Boolean()),
    buildCommand: t.Optional(t.Union([t.String(), t.Null()])),
    commandForIgnoringBuildStep: t.Optional(t.Union([t.String(), t.Null()])),
    connectConfigurationId: t.Optional(t.Union([t.String(), t.Null()])),
    createdAt: t.Optional(t.Number()),
    devCommand: t.Optional(t.Union([t.String(), t.Null()])),
    directoryListing: t.Boolean(),
    enablePreviewFeedback: t.Optional(t.Union([t.Boolean(), t.Null()])),
    env: t.Optional(
      t.Array(
        t.Object({
          configurationId: t.Optional(t.Union([t.String(), t.Null()])),
          createdAt: t.Optional(t.Number()),
          createdBy: t.Optional(t.Union([t.String(), t.Null()])),
          decrypted: t.Optional(t.Boolean({ description: 'Whether `value` is decrypted.' })),
          edgeConfigId: t.Optional(t.Union([t.String(), t.Null()])),
          edgeConfigTokenId: t.Optional(t.Union([t.String(), t.Null()])),
          gitBranch: t.Optional(t.String()),
          id: t.Optional(t.String()),
          key: t.String(),
          target: t.Optional(
            t.Union([
              t.Array(
                t.UnionEnum(['production', 'preview', 'development', 'preview', 'development'], {
                  default: undefined,
                }),
              ),
              t.UnionEnum(['production', 'preview', 'development', 'preview', 'development'], {
                default: undefined,
              }),
            ]),
          ),
          type: t.UnionEnum(['secret', 'system', 'encrypted', 'plain', 'sensitive'], {
            default: undefined,
          }),
          updatedAt: t.Optional(t.Number()),
          updatedBy: t.Optional(t.Union([t.String(), t.Null()])),
          value: t.String(),
        }),
      ),
    ),
    framework: t.Optional(
      t.Union([
        t.UnionEnum(
          [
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
          ],
          { default: undefined },
        ),
        t.Null(),
      ]),
    ),
    gitForkProtection: t.Optional(t.Boolean()),
    hasFloatingAliases: t.Optional(t.Boolean()),
    id: t.String(),
    installCommand: t.Optional(t.Union([t.String(), t.Null()])),
    lastRollbackTarget: t.Optional(
      t.Union([
        t.Object({
          fromDeploymentId: t.String(),
          jobStatus: t.UnionEnum(['succeeded', 'failed', 'skipped', 'pending', 'in-progress'], {
            default: undefined,
          }),
          requestedAt: t.Number(),
          toDeploymentId: t.String(),
        }),
        t.Null(),
      ]),
    ),
    latestDeployments: t.Optional(
      t.Array(
        t.Object({
          alias: t.Optional(t.Array(t.String())),
          aliasAssigned: t.Optional(t.Union([t.Number(), t.Boolean()])),
          aliasError: t.Optional(
            t.Union([t.Object({ code: t.String(), message: t.String() }), t.Null()]),
          ),
          aliasFinal: t.Optional(t.Union([t.String(), t.Null()])),
          automaticAliases: t.Optional(t.Array(t.String())),
          buildingAt: t.Optional(t.Number()),
          builds: t.Optional(
            t.Array(
              t.Object({
                dest: t.Optional(t.String()),
                src: t.Optional(t.String()),
                use: t.String(),
              }),
            ),
          ),
          checksConclusion: t.Optional(
            t.UnionEnum(['succeeded', 'failed', 'skipped', 'canceled'], { default: undefined }),
          ),
          checksState: t.Optional(
            t.UnionEnum(['registered', 'running', 'completed'], { default: undefined }),
          ),
          createdAt: t.Number(),
          createdIn: t.String(),
          creator: t.Union([
            t.Object({
              email: t.String(),
              githubLogin: t.Optional(t.String()),
              gitlabLogin: t.Optional(t.String()),
              uid: t.String(),
              username: t.String(),
            }),
            t.Null(),
          ]),
          deploymentHostname: t.String(),
          forced: t.Optional(t.Boolean()),
          id: t.String(),
          meta: t.Optional(
            t.Record(t.String(), t.String(), {
              description: 'Construct a type with a set of properties K of type T',
            }),
          ),
          monorepoManager: t.Optional(t.Union([t.String(), t.Null()])),
          name: t.String(),
          plan: t.UnionEnum(['hobby', 'enterprise', 'pro', 'oss'], { default: undefined }),
          previewCommentsEnabled: t.Optional(
            t.Boolean({
              examples: [false],
              description: 'Whether or not preview comments are enabled for the deployment',
            }),
          ),
          private: t.Boolean(),
          readyAt: t.Optional(t.Number()),
          readyState: t.UnionEnum(
            ['BUILDING', 'ERROR', 'INITIALIZING', 'QUEUED', 'READY', 'CANCELED'],
            { default: undefined },
          ),
          requestedAt: t.Optional(t.Number()),
          target: t.Optional(t.Union([t.String(), t.Null()])),
          teamId: t.Optional(t.Union([t.String(), t.Null()])),
          type: t.Literal('LAMBDAS'),
          url: t.String(),
          userId: t.String(),
          withCache: t.Optional(t.Boolean()),
        }),
      ),
    ),
    link: t.Optional(
      t.Union([
        t.Object({
          createdAt: t.Optional(t.Number()),
          deployHooks: t.Array(
            t.Object({
              createdAt: t.Optional(t.Number()),
              id: t.String(),
              name: t.String(),
              ref: t.String(),
              url: t.String(),
            }),
          ),
          gitCredentialId: t.Optional(t.String()),
          org: t.Optional(t.String()),
          productionBranch: t.Optional(t.String()),
          repo: t.Optional(t.String()),
          repoId: t.Optional(t.Number()),
          sourceless: t.Optional(t.Boolean()),
          type: t.Optional(t.Literal('github')),
          updatedAt: t.Optional(t.Number()),
        }),
        t.Object({
          createdAt: t.Optional(t.Number()),
          deployHooks: t.Array(
            t.Object({
              createdAt: t.Optional(t.Number()),
              id: t.String(),
              name: t.String(),
              ref: t.String(),
              url: t.String(),
            }),
          ),
          gitCredentialId: t.Optional(t.String()),
          productionBranch: t.Optional(t.String()),
          projectId: t.Optional(t.String()),
          projectName: t.Optional(t.String()),
          projectNameWithNamespace: t.Optional(t.String()),
          projectNamespace: t.Optional(t.String()),
          projectUrl: t.Optional(t.String()),
          sourceless: t.Optional(t.Boolean()),
          type: t.Optional(t.Literal('gitlab')),
          updatedAt: t.Optional(t.Number()),
        }),
        t.Object({
          createdAt: t.Optional(t.Number()),
          deployHooks: t.Array(
            t.Object({
              createdAt: t.Optional(t.Number()),
              id: t.String(),
              name: t.String(),
              ref: t.String(),
              url: t.String(),
            }),
          ),
          gitCredentialId: t.Optional(t.String()),
          name: t.Optional(t.String()),
          owner: t.Optional(t.String()),
          productionBranch: t.Optional(t.String()),
          slug: t.Optional(t.String()),
          sourceless: t.Optional(t.Boolean()),
          type: t.Optional(t.Literal('bitbucket')),
          updatedAt: t.Optional(t.Number()),
          uuid: t.Optional(t.String()),
          workspaceUuid: t.Optional(t.String()),
        }),
      ]),
    ),
    live: t.Optional(t.Boolean()),
    name: t.String(),
    nodeVersion: t.UnionEnum(['18.x', '16.x', '14.x', '12.x', '10.x'], { default: undefined }),
    outputDirectory: t.Optional(t.Union([t.String(), t.Null()])),
    passwordProtection: t.Optional(
      t.Union([
        t.Object({ deploymentType: t.UnionEnum(['preview', 'all'], { default: undefined }) }),
        t.Null(),
      ]),
    ),
    permissions: t.Optional(
      t.Object({
        Monitoring: t.Optional(t.Array(ACLActionSchema)),
        aliasGlobal: t.Optional(t.Array(ACLActionSchema)),
        aliasProject: t.Optional(t.Array(ACLActionSchema)),
        aliasProtectionBypass: t.Optional(t.Array(ACLActionSchema)),
        analytics: t.Optional(t.Array(ACLActionSchema)),
        analyticsSampling: t.Optional(t.Array(ACLActionSchema)),
        analyticsUsage: t.Optional(t.Array(ACLActionSchema)),
        auditLog: t.Optional(t.Array(ACLActionSchema)),
        awsBillingIntegration: t.Optional(t.Array(ACLActionSchema)),
        billingAddress: t.Optional(t.Array(ACLActionSchema)),
        billingInformation: t.Optional(t.Array(ACLActionSchema)),
        billingInvoice: t.Optional(t.Array(ACLActionSchema)),
        billingInvoiceEmailRecipient: t.Optional(t.Array(ACLActionSchema)),
        billingInvoiceLanguage: t.Optional(t.Array(ACLActionSchema)),
        billingPlan: t.Optional(t.Array(ACLActionSchema)),
        billingPurchaseOrder: t.Optional(t.Array(ACLActionSchema)),
        billingTaxId: t.Optional(t.Array(ACLActionSchema)),
        cacheArtifact: t.Optional(t.Array(ACLActionSchema)),
        cacheArtifactUsageEvent: t.Optional(t.Array(ACLActionSchema)),
        concurrentBuilds: t.Optional(t.Array(ACLActionSchema)),
        connect: t.Optional(t.Array(ACLActionSchema)),
        connectConfiguration: t.Optional(t.Array(ACLActionSchema)),
        connectConfigurationLink: t.Optional(t.Array(ACLActionSchema)),
        deployment: t.Optional(t.Array(ACLActionSchema)),
        deploymentCheck: t.Optional(t.Array(ACLActionSchema)),
        deploymentCheckPreview: t.Optional(t.Array(ACLActionSchema)),
        deploymentPreview: t.Optional(t.Array(ACLActionSchema)),
        deploymentPrivate: t.Optional(t.Array(ACLActionSchema)),
        deploymentProductionGit: t.Optional(t.Array(ACLActionSchema)),
        deploymentRollback: t.Optional(t.Array(ACLActionSchema)),
        domain: t.Optional(t.Array(ACLActionSchema)),
        domainAcceptDelegation: t.Optional(t.Array(ACLActionSchema)),
        domainAuthCodes: t.Optional(t.Array(ACLActionSchema)),
        domainCertificate: t.Optional(t.Array(ACLActionSchema)),
        domainCheckConfig: t.Optional(t.Array(ACLActionSchema)),
        domainMove: t.Optional(t.Array(ACLActionSchema)),
        domainPurchase: t.Optional(t.Array(ACLActionSchema)),
        domainRecord: t.Optional(t.Array(ACLActionSchema)),
        domainTransferIn: t.Optional(t.Array(ACLActionSchema)),
        edgeConfig: t.Optional(t.Array(ACLActionSchema)),
        edgeConfigItem: t.Optional(t.Array(ACLActionSchema)),
        edgeConfigToken: t.Optional(t.Array(ACLActionSchema)),
        endpointVerification: t.Optional(t.Array(ACLActionSchema)),
        event: t.Optional(t.Array(ACLActionSchema)),
        fileUpload: t.Optional(t.Array(ACLActionSchema)),
        gitRepository: t.Optional(t.Array(ACLActionSchema)),
        integration: t.Optional(t.Array(ACLActionSchema)),
        integrationConfiguration: t.Optional(t.Array(ACLActionSchema)),
        integrationConfigurationProjects: t.Optional(t.Array(ACLActionSchema)),
        integrationConfigurationTransfer: t.Optional(t.Array(ACLActionSchema)),
        integrationVercelConfigurationOverride: t.Optional(t.Array(ACLActionSchema)),
        job: t.Optional(t.Array(ACLActionSchema)),
        logDrain: t.Optional(t.Array(ACLActionSchema)),
        monitoringChart: t.Optional(t.Array(ACLActionSchema)),
        monitoringQuery: t.Optional(t.Array(ACLActionSchema)),
        notificationDomainConfiguration: t.Optional(t.Array(ACLActionSchema)),
        notificationDomainExpire: t.Optional(t.Array(ACLActionSchema)),
        notificationDomainMoved: t.Optional(t.Array(ACLActionSchema)),
        notificationDomainPurchase: t.Optional(t.Array(ACLActionSchema)),
        notificationDomainRenewal: t.Optional(t.Array(ACLActionSchema)),
        notificationDomainTransfer: t.Optional(t.Array(ACLActionSchema)),
        notificationDomainUnverified: t.Optional(t.Array(ACLActionSchema)),
        notificationPaymentFailed: t.Optional(t.Array(ACLActionSchema)),
        notificationSpendCap: t.Optional(t.Array(ACLActionSchema)),
        notificationUsageAlert: t.Optional(t.Array(ACLActionSchema)),
        openTelemetryEndpoint: t.Optional(t.Array(ACLActionSchema)),
        passwordProtection: t.Optional(t.Array(ACLActionSchema)),
        paymentMethod: t.Optional(t.Array(ACLActionSchema)),
        permissions: t.Optional(t.Array(ACLActionSchema)),
        previewDeploymentSuffix: t.Optional(t.Array(ACLActionSchema)),
        proTrialOnboarding: t.Optional(t.Array(ACLActionSchema)),
        project: t.Optional(t.Array(ACLActionSchema)),
        projectDeploymentHook: t.Optional(t.Array(ACLActionSchema)),
        projectDomain: t.Optional(t.Array(ACLActionSchema)),
        projectDomainMove: t.Optional(t.Array(ACLActionSchema)),
        projectEnvVars: t.Optional(t.Array(ACLActionSchema)),
        projectEnvVarsProduction: t.Optional(t.Array(ACLActionSchema)),
        projectEnvVarsUnownedByIntegration: t.Optional(t.Array(ACLActionSchema)),
        projectIntegrationConfiguration: t.Optional(t.Array(ACLActionSchema)),
        projectLink: t.Optional(t.Array(ACLActionSchema)),
        projectMember: t.Optional(t.Array(ACLActionSchema)),
        projectProductionBranch: t.Optional(t.Array(ACLActionSchema)),
        projectProtectionBypass: t.Optional(t.Array(ACLActionSchema)),
        projectTransfer: t.Optional(t.Array(ACLActionSchema)),
        rateLimit: t.Optional(t.Array(ACLActionSchema)),
        redis: t.Optional(t.Array(ACLActionSchema)),
        remoteCaching: t.Optional(t.Array(ACLActionSchema)),
        samlConfig: t.Optional(t.Array(ACLActionSchema)),
        secret: t.Optional(t.Array(ACLActionSchema)),
        sensitiveEnvironmentVariablePolicy: t.Optional(t.Array(ACLActionSchema)),
        sharedEnvVars: t.Optional(t.Array(ACLActionSchema)),
        sharedEnvVarsProduction: t.Optional(t.Array(ACLActionSchema)),
        spendCapConfiguration: t.Optional(t.Array(ACLActionSchema)),
        spendCapState: t.Optional(t.Array(ACLActionSchema)),
        supportCase: t.Optional(t.Array(ACLActionSchema)),
        supportCaseComment: t.Optional(t.Array(ACLActionSchema)),
        team: t.Optional(t.Array(ACLActionSchema)),
        teamAccessRequest: t.Optional(t.Array(ACLActionSchema)),
        teamFellowMembership: t.Optional(t.Array(ACLActionSchema)),
        teamInvite: t.Optional(t.Array(ACLActionSchema)),
        teamInviteCode: t.Optional(t.Array(ACLActionSchema)),
        teamJoin: t.Optional(t.Array(ACLActionSchema)),
        teamOwnMembership: t.Optional(t.Array(ACLActionSchema)),
        teamOwnMembershipDisconnectSAML: t.Optional(t.Array(ACLActionSchema)),
        token: t.Optional(t.Array(ACLActionSchema)),
        usage: t.Optional(t.Array(ACLActionSchema)),
        user: t.Optional(t.Array(ACLActionSchema)),
        userConnection: t.Optional(t.Array(ACLActionSchema)),
        webAnalytics: t.Optional(t.Array(ACLActionSchema)),
        webhook: t.Optional(t.Array(ACLActionSchema)),
        'webhook-event': t.Optional(t.Array(ACLActionSchema)),
      }),
    ),
    protectionBypass: t.Optional(
      t.Record(t.String(), t.String(), {
        description: 'Construct a type with a set of properties K of type T',
      }),
    ),
    publicSource: t.Optional(t.Union([t.Boolean(), t.Null()])),
    rootDirectory: t.Optional(t.Union([t.String(), t.Null()])),
    serverlessFunctionRegion: t.Optional(t.Union([t.String(), t.Null()])),
    skipGitConnectDuringLink: t.Optional(t.Boolean()),
    sourceFilesOutsideRootDirectory: t.Optional(t.Boolean()),
    ssoProtection: t.Optional(
      t.Union([
        t.Object({ deploymentType: t.UnionEnum(['preview', 'all'], { default: undefined }) }),
        t.Null(),
      ]),
    ),
    targets: t.Optional(
      t.Record(
        t.String(),
        t.String({
          examples: [{ foo: 'bar' }],
          description: "An object containing the deployment's metadata",
        }),
        {
          examples: [{ foo: 'bar' }],
          description: "An object containing the deployment's metadata",
        },
      ),
    ),
    transferCompletedAt: t.Optional(t.Number()),
    transferStartedAt: t.Optional(t.Number()),
    transferToAccountId: t.Optional(t.String()),
    transferredFromAccountId: t.Optional(t.String()),
    updatedAt: t.Optional(t.Number()),
  }),
  deleteProjectParams: t.Object({
    idOrName: t.String({
      examples: ['prj_12HKQaOmR5t5Uy6vdcQsNIiZgHGB'],
      description: 'The unique project identifier or the project name',
    }),
  }),
  deleteProjectQuery: t.Object({ teamId: t.Optional(t.String()) }),
  updateProjectParams: t.Object({
    idOrName: t.String({
      examples: ['prj_12HKQaOmR5t5Uy6vdcQsNIiZgHGB'],
      description: 'The unique project identifier or the project name',
    }),
  }),
  updateProjectQuery: t.Object({ teamId: t.Optional(t.String()) }),
  updateProjectBody: t.Object(
    {
      autoExposeSystemEnvs: t.Optional(t.Boolean()),
      buildCommand: t.Optional(
        t.Union([
          t.String({
            maxLength: 256,
            description:
              'The build command for this project. When `null` is used this value will be automatically detected',
          }),
          t.Null(),
        ]),
      ),
      commandForIgnoringBuildStep: t.Optional(t.Union([t.String({ maxLength: 256 }), t.Null()])),
      devCommand: t.Optional(
        t.Union([
          t.String({
            maxLength: 256,
            description:
              'The dev command for this project. When `null` is used this value will be automatically detected',
          }),
          t.Null(),
        ]),
      ),
      directoryListing: t.Optional(t.Boolean()),
      enablePreviewFeedback: t.Optional(
        t.Union([
          t.Boolean({ description: 'Opt-in to Preview comments on the project level' }),
          t.Null(),
        ]),
      ),
      framework: t.Optional(
        t.Union([
          t.Union(
            [
              t.Null(),
              t.Literal('blitzjs'),
              t.Literal('nextjs'),
              t.Literal('gatsby'),
              t.Literal('remix'),
              t.Literal('astro'),
              t.Literal('hexo'),
              t.Literal('eleventy'),
              t.Literal('docusaurus-2'),
              t.Literal('docusaurus'),
              t.Literal('preact'),
              t.Literal('solidstart'),
              t.Literal('dojo'),
              t.Literal('ember'),
              t.Literal('vue'),
              t.Literal('scully'),
              t.Literal('ionic-angular'),
              t.Literal('angular'),
              t.Literal('polymer'),
              t.Literal('svelte'),
              t.Literal('sveltekit'),
              t.Literal('sveltekit-1'),
              t.Literal('ionic-react'),
              t.Literal('create-react-app'),
              t.Literal('gridsome'),
              t.Literal('umijs'),
              t.Literal('sapper'),
              t.Literal('saber'),
              t.Literal('stencil'),
              t.Literal('nuxtjs'),
              t.Literal('redwoodjs'),
              t.Literal('hugo'),
              t.Literal('jekyll'),
              t.Literal('brunch'),
              t.Literal('middleman'),
              t.Literal('zola'),
              t.Literal('hydrogen'),
              t.Literal('vite'),
              t.Literal('vitepress'),
              t.Literal('vuepress'),
              t.Literal('parcel'),
              t.Literal('sanity'),
            ],
            {
              description:
                'The framework that is being used for this project. When `null` is used no framework is selected',
            },
          ),
          t.Null(),
        ]),
      ),
      gitForkProtection: t.Optional(
        t.Boolean({
          description:
            "Specifies whether PRs from Git forks should require a team member's authorization before it can be deployed",
        }),
      ),
      installCommand: t.Optional(
        t.Union([
          t.String({
            maxLength: 256,
            description:
              'The install command for this project. When `null` is used this value will be automatically detected',
          }),
          t.Null(),
        ]),
      ),
      name: t.Optional(
        t.String({
          pattern: '^[a-z0-9]([a-z0-9]|-[a-z0-9])*$',
          maxLength: 100,
          examples: ['a-project-name'],
          description: 'The desired name for the project',
        }),
      ),
      nodeVersion: t.Optional(
        t.UnionEnum(['18.x', '16.x', '14.x', '12.x', '10.x'], { default: undefined }),
      ),
      outputDirectory: t.Optional(
        t.Union([
          t.String({
            maxLength: 256,
            description:
              'The output directory of the project. When `null` is used this value will be automatically detected',
          }),
          t.Null(),
        ]),
      ),
      passwordProtection: t.Optional(
        t.Union([
          t.Object(
            {
              deploymentType: t.UnionEnum(['all', 'preview'], {
                description:
                  'Specify if the password will apply to every Deployment Target or just Preview',
                default: undefined,
              }),
              password: t.Optional(
                t.Union([
                  t.String({
                    maxLength: 72,
                    description: 'The password that will be used to protect Project Deployments',
                  }),
                  t.Null(),
                ]),
              ),
            },
            {
              additionalProperties: false,
              description: 'Allows to protect project deployments with a password',
            },
          ),
          t.Null(),
        ]),
      ),
      publicSource: t.Optional(
        t.Union([
          t.Boolean({
            description:
              'Specifies whether the source code and logs of the deployments for this project should be public or not',
          }),
          t.Null(),
        ]),
      ),
      rootDirectory: t.Optional(
        t.Union([
          t.String({
            maxLength: 256,
            description:
              'The name of a directory or relative path to the source code of your project. When `null` is used it will default to the project root',
          }),
          t.Null(),
        ]),
      ),
      serverlessFunctionRegion: t.Optional(
        t.Union([
          t.String({
            maxLength: 4,
            description: 'The region to deploy Serverless Functions in this project',
          }),
          t.Null(),
        ]),
      ),
      skipGitConnectDuringLink: t.Optional(
        t.Boolean({
          description:
            'Opts-out of the message prompting a CLI user to connect a Git repository in `vercel link`.',
          deprecated: true,
        }),
      ),
      sourceFilesOutsideRootDirectory: t.Optional(
        t.Boolean({
          description: 'Indicates if there are source files outside of the root directory',
        }),
      ),
      ssoProtection: t.Optional(
        t.Union([
          t.Object(
            {
              deploymentType: t.UnionEnum(['all', 'preview'], {
                description:
                  'Specify if the Vercel Authentication (SSO Protection) will apply to every Deployment Target or just Preview',
                default: 'preview',
              }),
            },
            {
              additionalProperties: false,
              description:
                'Ensures visitors to your Preview Deployments are logged into Vercel and have a minimum of Viewer access on your team',
            },
          ),
          t.Null(),
        ]),
      ),
    },
    { additionalProperties: false },
  ),
  updateProjectResponse200: t.Object({
    accountId: t.String(),
    analytics: t.Optional(
      t.Object({
        canceledAt: t.Union([t.Number(), t.Null()]),
        disabledAt: t.Number(),
        enabledAt: t.Number(),
        id: t.String(),
        paidAt: t.Optional(t.Number()),
        sampleRatePercent: t.Optional(t.Union([t.Number(), t.Null()])),
        spendLimitInDollars: t.Optional(t.Union([t.Number(), t.Null()])),
      }),
    ),
    autoExposeSystemEnvs: t.Optional(t.Boolean()),
    buildCommand: t.Optional(t.Union([t.String(), t.Null()])),
    commandForIgnoringBuildStep: t.Optional(t.Union([t.String(), t.Null()])),
    connectConfigurationId: t.Optional(t.Union([t.String(), t.Null()])),
    createdAt: t.Optional(t.Number()),
    devCommand: t.Optional(t.Union([t.String(), t.Null()])),
    directoryListing: t.Boolean(),
    enablePreviewFeedback: t.Optional(t.Union([t.Boolean(), t.Null()])),
    env: t.Optional(
      t.Array(
        t.Object({
          configurationId: t.Optional(t.Union([t.String(), t.Null()])),
          createdAt: t.Optional(t.Number()),
          createdBy: t.Optional(t.Union([t.String(), t.Null()])),
          decrypted: t.Optional(t.Boolean({ description: 'Whether `value` is decrypted.' })),
          edgeConfigId: t.Optional(t.Union([t.String(), t.Null()])),
          edgeConfigTokenId: t.Optional(t.Union([t.String(), t.Null()])),
          gitBranch: t.Optional(t.String()),
          id: t.Optional(t.String()),
          key: t.String(),
          target: t.Optional(
            t.Union([
              t.Array(
                t.UnionEnum(['production', 'preview', 'development', 'preview', 'development'], {
                  default: undefined,
                }),
              ),
              t.UnionEnum(['production', 'preview', 'development', 'preview', 'development'], {
                default: undefined,
              }),
            ]),
          ),
          type: t.UnionEnum(['secret', 'system', 'encrypted', 'plain', 'sensitive'], {
            default: undefined,
          }),
          updatedAt: t.Optional(t.Number()),
          updatedBy: t.Optional(t.Union([t.String(), t.Null()])),
          value: t.String(),
        }),
      ),
    ),
    framework: t.Optional(
      t.Union([
        t.UnionEnum(
          [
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
          ],
          { default: undefined },
        ),
        t.Null(),
      ]),
    ),
    gitForkProtection: t.Optional(t.Boolean()),
    hasFloatingAliases: t.Optional(t.Boolean()),
    id: t.String(),
    installCommand: t.Optional(t.Union([t.String(), t.Null()])),
    lastRollbackTarget: t.Optional(
      t.Union([
        t.Object({
          fromDeploymentId: t.String(),
          jobStatus: t.UnionEnum(['succeeded', 'failed', 'skipped', 'pending', 'in-progress'], {
            default: undefined,
          }),
          requestedAt: t.Number(),
          toDeploymentId: t.String(),
        }),
        t.Null(),
      ]),
    ),
    latestDeployments: t.Optional(
      t.Array(
        t.Object({
          alias: t.Optional(t.Array(t.String())),
          aliasAssigned: t.Optional(t.Union([t.Number(), t.Boolean()])),
          aliasError: t.Optional(
            t.Union([t.Object({ code: t.String(), message: t.String() }), t.Null()]),
          ),
          aliasFinal: t.Optional(t.Union([t.String(), t.Null()])),
          automaticAliases: t.Optional(t.Array(t.String())),
          buildingAt: t.Optional(t.Number()),
          builds: t.Optional(
            t.Array(
              t.Object({
                dest: t.Optional(t.String()),
                src: t.Optional(t.String()),
                use: t.String(),
              }),
            ),
          ),
          checksConclusion: t.Optional(
            t.UnionEnum(['succeeded', 'failed', 'skipped', 'canceled'], { default: undefined }),
          ),
          checksState: t.Optional(
            t.UnionEnum(['registered', 'running', 'completed'], { default: undefined }),
          ),
          createdAt: t.Number(),
          createdIn: t.String(),
          creator: t.Union([
            t.Object({
              email: t.String(),
              githubLogin: t.Optional(t.String()),
              gitlabLogin: t.Optional(t.String()),
              uid: t.String(),
              username: t.String(),
            }),
            t.Null(),
          ]),
          deploymentHostname: t.String(),
          forced: t.Optional(t.Boolean()),
          id: t.String(),
          meta: t.Optional(
            t.Record(t.String(), t.String(), {
              description: 'Construct a type with a set of properties K of type T',
            }),
          ),
          monorepoManager: t.Optional(t.Union([t.String(), t.Null()])),
          name: t.String(),
          plan: t.UnionEnum(['hobby', 'enterprise', 'pro', 'oss'], { default: undefined }),
          previewCommentsEnabled: t.Optional(
            t.Boolean({
              examples: [false],
              description: 'Whether or not preview comments are enabled for the deployment',
            }),
          ),
          private: t.Boolean(),
          readyAt: t.Optional(t.Number()),
          readyState: t.UnionEnum(
            ['BUILDING', 'ERROR', 'INITIALIZING', 'QUEUED', 'READY', 'CANCELED'],
            { default: undefined },
          ),
          requestedAt: t.Optional(t.Number()),
          target: t.Optional(t.Union([t.String(), t.Null()])),
          teamId: t.Optional(t.Union([t.String(), t.Null()])),
          type: t.Literal('LAMBDAS'),
          url: t.String(),
          userId: t.String(),
          withCache: t.Optional(t.Boolean()),
        }),
      ),
    ),
    link: t.Optional(
      t.Union([
        t.Object({
          createdAt: t.Optional(t.Number()),
          deployHooks: t.Array(
            t.Object({
              createdAt: t.Optional(t.Number()),
              id: t.String(),
              name: t.String(),
              ref: t.String(),
              url: t.String(),
            }),
          ),
          gitCredentialId: t.Optional(t.String()),
          org: t.Optional(t.String()),
          productionBranch: t.Optional(t.String()),
          repo: t.Optional(t.String()),
          repoId: t.Optional(t.Number()),
          sourceless: t.Optional(t.Boolean()),
          type: t.Optional(t.Literal('github')),
          updatedAt: t.Optional(t.Number()),
        }),
        t.Object({
          createdAt: t.Optional(t.Number()),
          deployHooks: t.Array(
            t.Object({
              createdAt: t.Optional(t.Number()),
              id: t.String(),
              name: t.String(),
              ref: t.String(),
              url: t.String(),
            }),
          ),
          gitCredentialId: t.Optional(t.String()),
          productionBranch: t.Optional(t.String()),
          projectId: t.Optional(t.String()),
          projectName: t.Optional(t.String()),
          projectNameWithNamespace: t.Optional(t.String()),
          projectNamespace: t.Optional(t.String()),
          projectUrl: t.Optional(t.String()),
          sourceless: t.Optional(t.Boolean()),
          type: t.Optional(t.Literal('gitlab')),
          updatedAt: t.Optional(t.Number()),
        }),
        t.Object({
          createdAt: t.Optional(t.Number()),
          deployHooks: t.Array(
            t.Object({
              createdAt: t.Optional(t.Number()),
              id: t.String(),
              name: t.String(),
              ref: t.String(),
              url: t.String(),
            }),
          ),
          gitCredentialId: t.Optional(t.String()),
          name: t.Optional(t.String()),
          owner: t.Optional(t.String()),
          productionBranch: t.Optional(t.String()),
          slug: t.Optional(t.String()),
          sourceless: t.Optional(t.Boolean()),
          type: t.Optional(t.Literal('bitbucket')),
          updatedAt: t.Optional(t.Number()),
          uuid: t.Optional(t.String()),
          workspaceUuid: t.Optional(t.String()),
        }),
      ]),
    ),
    live: t.Optional(t.Boolean()),
    name: t.String(),
    nodeVersion: t.UnionEnum(['18.x', '16.x', '14.x', '12.x', '10.x'], { default: undefined }),
    outputDirectory: t.Optional(t.Union([t.String(), t.Null()])),
    passwordProtection: t.Optional(
      t.Union([
        t.Object({ deploymentType: t.UnionEnum(['all', 'preview'], { default: undefined }) }),
        t.Null(),
      ]),
    ),
    permissions: t.Optional(
      t.Object({
        Monitoring: t.Optional(t.Array(ACLActionSchema)),
        aliasGlobal: t.Optional(t.Array(ACLActionSchema)),
        aliasProject: t.Optional(t.Array(ACLActionSchema)),
        aliasProtectionBypass: t.Optional(t.Array(ACLActionSchema)),
        analytics: t.Optional(t.Array(ACLActionSchema)),
        analyticsSampling: t.Optional(t.Array(ACLActionSchema)),
        analyticsUsage: t.Optional(t.Array(ACLActionSchema)),
        auditLog: t.Optional(t.Array(ACLActionSchema)),
        awsBillingIntegration: t.Optional(t.Array(ACLActionSchema)),
        billingAddress: t.Optional(t.Array(ACLActionSchema)),
        billingInformation: t.Optional(t.Array(ACLActionSchema)),
        billingInvoice: t.Optional(t.Array(ACLActionSchema)),
        billingInvoiceEmailRecipient: t.Optional(t.Array(ACLActionSchema)),
        billingInvoiceLanguage: t.Optional(t.Array(ACLActionSchema)),
        billingPlan: t.Optional(t.Array(ACLActionSchema)),
        billingPurchaseOrder: t.Optional(t.Array(ACLActionSchema)),
        billingTaxId: t.Optional(t.Array(ACLActionSchema)),
        cacheArtifact: t.Optional(t.Array(ACLActionSchema)),
        cacheArtifactUsageEvent: t.Optional(t.Array(ACLActionSchema)),
        concurrentBuilds: t.Optional(t.Array(ACLActionSchema)),
        connect: t.Optional(t.Array(ACLActionSchema)),
        connectConfiguration: t.Optional(t.Array(ACLActionSchema)),
        connectConfigurationLink: t.Optional(t.Array(ACLActionSchema)),
        deployment: t.Optional(t.Array(ACLActionSchema)),
        deploymentCheck: t.Optional(t.Array(ACLActionSchema)),
        deploymentCheckPreview: t.Optional(t.Array(ACLActionSchema)),
        deploymentPreview: t.Optional(t.Array(ACLActionSchema)),
        deploymentPrivate: t.Optional(t.Array(ACLActionSchema)),
        deploymentProductionGit: t.Optional(t.Array(ACLActionSchema)),
        deploymentRollback: t.Optional(t.Array(ACLActionSchema)),
        domain: t.Optional(t.Array(ACLActionSchema)),
        domainAcceptDelegation: t.Optional(t.Array(ACLActionSchema)),
        domainAuthCodes: t.Optional(t.Array(ACLActionSchema)),
        domainCertificate: t.Optional(t.Array(ACLActionSchema)),
        domainCheckConfig: t.Optional(t.Array(ACLActionSchema)),
        domainMove: t.Optional(t.Array(ACLActionSchema)),
        domainPurchase: t.Optional(t.Array(ACLActionSchema)),
        domainRecord: t.Optional(t.Array(ACLActionSchema)),
        domainTransferIn: t.Optional(t.Array(ACLActionSchema)),
        edgeConfig: t.Optional(t.Array(ACLActionSchema)),
        edgeConfigItem: t.Optional(t.Array(ACLActionSchema)),
        edgeConfigToken: t.Optional(t.Array(ACLActionSchema)),
        endpointVerification: t.Optional(t.Array(ACLActionSchema)),
        event: t.Optional(t.Array(ACLActionSchema)),
        fileUpload: t.Optional(t.Array(ACLActionSchema)),
        gitRepository: t.Optional(t.Array(ACLActionSchema)),
        integration: t.Optional(t.Array(ACLActionSchema)),
        integrationConfiguration: t.Optional(t.Array(ACLActionSchema)),
        integrationConfigurationProjects: t.Optional(t.Array(ACLActionSchema)),
        integrationConfigurationTransfer: t.Optional(t.Array(ACLActionSchema)),
        integrationVercelConfigurationOverride: t.Optional(t.Array(ACLActionSchema)),
        job: t.Optional(t.Array(ACLActionSchema)),
        logDrain: t.Optional(t.Array(ACLActionSchema)),
        monitoringChart: t.Optional(t.Array(ACLActionSchema)),
        monitoringQuery: t.Optional(t.Array(ACLActionSchema)),
        notificationDomainConfiguration: t.Optional(t.Array(ACLActionSchema)),
        notificationDomainExpire: t.Optional(t.Array(ACLActionSchema)),
        notificationDomainMoved: t.Optional(t.Array(ACLActionSchema)),
        notificationDomainPurchase: t.Optional(t.Array(ACLActionSchema)),
        notificationDomainRenewal: t.Optional(t.Array(ACLActionSchema)),
        notificationDomainTransfer: t.Optional(t.Array(ACLActionSchema)),
        notificationDomainUnverified: t.Optional(t.Array(ACLActionSchema)),
        notificationPaymentFailed: t.Optional(t.Array(ACLActionSchema)),
        notificationSpendCap: t.Optional(t.Array(ACLActionSchema)),
        notificationUsageAlert: t.Optional(t.Array(ACLActionSchema)),
        openTelemetryEndpoint: t.Optional(t.Array(ACLActionSchema)),
        passwordProtection: t.Optional(t.Array(ACLActionSchema)),
        paymentMethod: t.Optional(t.Array(ACLActionSchema)),
        permissions: t.Optional(t.Array(ACLActionSchema)),
        previewDeploymentSuffix: t.Optional(t.Array(ACLActionSchema)),
        proTrialOnboarding: t.Optional(t.Array(ACLActionSchema)),
        project: t.Optional(t.Array(ACLActionSchema)),
        projectDeploymentHook: t.Optional(t.Array(ACLActionSchema)),
        projectDomain: t.Optional(t.Array(ACLActionSchema)),
        projectDomainMove: t.Optional(t.Array(ACLActionSchema)),
        projectEnvVars: t.Optional(t.Array(ACLActionSchema)),
        projectEnvVarsProduction: t.Optional(t.Array(ACLActionSchema)),
        projectEnvVarsUnownedByIntegration: t.Optional(t.Array(ACLActionSchema)),
        projectIntegrationConfiguration: t.Optional(t.Array(ACLActionSchema)),
        projectLink: t.Optional(t.Array(ACLActionSchema)),
        projectMember: t.Optional(t.Array(ACLActionSchema)),
        projectProductionBranch: t.Optional(t.Array(ACLActionSchema)),
        projectProtectionBypass: t.Optional(t.Array(ACLActionSchema)),
        projectTransfer: t.Optional(t.Array(ACLActionSchema)),
        rateLimit: t.Optional(t.Array(ACLActionSchema)),
        redis: t.Optional(t.Array(ACLActionSchema)),
        remoteCaching: t.Optional(t.Array(ACLActionSchema)),
        samlConfig: t.Optional(t.Array(ACLActionSchema)),
        secret: t.Optional(t.Array(ACLActionSchema)),
        sensitiveEnvironmentVariablePolicy: t.Optional(t.Array(ACLActionSchema)),
        sharedEnvVars: t.Optional(t.Array(ACLActionSchema)),
        sharedEnvVarsProduction: t.Optional(t.Array(ACLActionSchema)),
        spendCapConfiguration: t.Optional(t.Array(ACLActionSchema)),
        spendCapState: t.Optional(t.Array(ACLActionSchema)),
        supportCase: t.Optional(t.Array(ACLActionSchema)),
        supportCaseComment: t.Optional(t.Array(ACLActionSchema)),
        team: t.Optional(t.Array(ACLActionSchema)),
        teamAccessRequest: t.Optional(t.Array(ACLActionSchema)),
        teamFellowMembership: t.Optional(t.Array(ACLActionSchema)),
        teamInvite: t.Optional(t.Array(ACLActionSchema)),
        teamInviteCode: t.Optional(t.Array(ACLActionSchema)),
        teamJoin: t.Optional(t.Array(ACLActionSchema)),
        teamOwnMembership: t.Optional(t.Array(ACLActionSchema)),
        teamOwnMembershipDisconnectSAML: t.Optional(t.Array(ACLActionSchema)),
        token: t.Optional(t.Array(ACLActionSchema)),
        usage: t.Optional(t.Array(ACLActionSchema)),
        user: t.Optional(t.Array(ACLActionSchema)),
        userConnection: t.Optional(t.Array(ACLActionSchema)),
        webAnalytics: t.Optional(t.Array(ACLActionSchema)),
        webhook: t.Optional(t.Array(ACLActionSchema)),
        'webhook-event': t.Optional(t.Array(ACLActionSchema)),
      }),
    ),
    protectionBypass: t.Optional(
      t.Record(t.String(), t.String(), {
        description: 'Construct a type with a set of properties K of type T',
      }),
    ),
    publicSource: t.Optional(t.Union([t.Boolean(), t.Null()])),
    rootDirectory: t.Optional(t.Union([t.String(), t.Null()])),
    serverlessFunctionRegion: t.Optional(t.Union([t.String(), t.Null()])),
    skipGitConnectDuringLink: t.Optional(t.Boolean()),
    sourceFilesOutsideRootDirectory: t.Optional(t.Boolean()),
    ssoProtection: t.Optional(
      t.Union([
        t.Object({ deploymentType: t.UnionEnum(['all', 'preview'], { default: undefined }) }),
        t.Null(),
      ]),
    ),
    targets: t.Optional(
      t.Record(
        t.String(),
        t.String({
          examples: [{ foo: 'bar' }],
          description: "An object containing the deployment's metadata",
        }),
        {
          examples: [{ foo: 'bar' }],
          description: "An object containing the deployment's metadata",
        },
      ),
    ),
    transferCompletedAt: t.Optional(t.Number()),
    transferStartedAt: t.Optional(t.Number()),
    transferToAccountId: t.Optional(t.String()),
    transferredFromAccountId: t.Optional(t.String()),
    updatedAt: t.Optional(t.Number()),
  }),
  getProjectDomainsParams: t.Object({
    idOrName: t.Union([t.String(), t.Integer({ maximum: 9007199254740991 })], {
      description: 'The unique project identifier or the project name',
    }),
  }),
  getProjectDomainsQuery: t.Object({
    production: t.Optional(
      t.UnionEnum(['true', 'false'], {
        description: 'Filters only production domains when set to `true`.',
        default: 'false',
      }),
    ),
    gitBranch: t.Optional(t.String({ description: 'Filters domains based on specific branch.' })),
    redirects: t.Optional(
      t.UnionEnum(['true', 'false'], {
        description:
          'Excludes redirect project domains when \\"false\\". Includes redirect project domains when \\"true\\" (default).',
        default: 'true',
      }),
    ),
    redirect: t.Optional(
      t.String({
        examples: ['example.com'],
        description: 'Filters domains based on their redirect target.',
      }),
    ),
    verified: t.Optional(
      t.UnionEnum(['true', 'false'], {
        description: 'Filters domains based on their verification status.',
        default: undefined,
      }),
    ),
    limit: t.Optional(
      t.Number({
        examples: [20],
        description: 'Maximum number of domains to list from a request (max 100).',
      }),
    ),
    since: t.Optional(
      t.Number({
        examples: [1609499532000],
        description: 'Get domains created after this JavaScript timestamp.',
      }),
    ),
    until: t.Optional(
      t.Number({
        examples: [1612264332000],
        description: 'Get domains created before this JavaScript timestamp.',
      }),
    ),
    order: t.Optional(
      t.UnionEnum(['ASC', 'DESC'], {
        description: 'Domains sort order by createdAt',
        default: 'DESC',
      }),
    ),
    teamId: t.Optional(t.String()),
  }),
  getProjectDomainsResponse200: t.Object({
    domains: t.Array(
      t.Object({
        apexName: t.String(),
        createdAt: t.Optional(t.Number()),
        gitBranch: t.Optional(t.Union([t.String(), t.Null()])),
        name: t.String(),
        projectId: t.String(),
        redirect: t.Optional(t.Union([t.String(), t.Null()])),
        redirectStatusCode: t.Optional(
          t.Union([t.UnionEnum([307, 301, 302, 308], { default: undefined }), t.Null()]),
        ),
        updatedAt: t.Optional(t.Number()),
        verification: t.Optional(
          t.Array(
            t.Object(
              { domain: t.String(), reason: t.String(), type: t.String(), value: t.String() },
              {
                description:
                  'A list of verification challenges, one of which must be completed to verify the domain for use on the project. After the challenge is complete `POST /projects/:idOrName/domains/:domain/verify` to verify the domain. Possible challenges: - If `verification.type = TXT` the `verification.domain` will be checked for a TXT record matching `verification.value`.',
              },
            ),
            {
              description:
                'A list of verification challenges, one of which must be completed to verify the domain for use on the project. After the challenge is complete `POST /projects/:idOrName/domains/:domain/verify` to verify the domain. Possible challenges: - If `verification.type = TXT` the `verification.domain` will be checked for a TXT record matching `verification.value`.',
            },
          ),
        ),
        verified: t.Boolean({
          description:
            '`true` if the domain is verified for use with the project. If `false` it will not be used as an alias on this project until the challenge in `verification` is completed.',
        }),
      }),
    ),
    pagination: PaginationSchema,
  }),
  addProjectDomainParams: t.Object({
    idOrName: t.String({ description: 'The unique project identifier or the project name' }),
  }),
  addProjectDomainQuery: t.Object({ teamId: t.Optional(t.String()) }),
  addProjectDomainBody: t.Object({
    gitBranch: t.Optional(
      t.Union([
        t.String({
          maxLength: 250,
          examples: [null],
          description: 'Git branch to link the project domain',
        }),
        t.Null(),
      ]),
    ),
    name: t.String({ examples: ['www.example.com'], description: 'The project domain name' }),
    redirect: t.Optional(
      t.Union([
        t.String({
          examples: ['foobar.com'],
          description: 'Target destination domain for redirect',
        }),
        t.Null(),
      ]),
    ),
    redirectStatusCode: t.Optional(
      t.Union([
        t.Union([t.Null(), t.Literal(301), t.Literal(302), t.Literal(307), t.Literal(308)], {
          examples: [307],
          description: 'Status code for domain redirect',
        }),
        t.Null(),
      ]),
    ),
  }),
  addProjectDomainResponse200: t.Object({
    apexName: t.String(),
    createdAt: t.Optional(t.Number()),
    gitBranch: t.Optional(t.Union([t.String(), t.Null()])),
    name: t.String(),
    projectId: t.String(),
    redirect: t.Optional(t.Union([t.String(), t.Null()])),
    redirectStatusCode: t.Optional(
      t.Union([t.UnionEnum([307, 301, 302, 308], { default: undefined }), t.Null()]),
    ),
    updatedAt: t.Optional(t.Number()),
    verification: t.Optional(
      t.Array(
        t.Object(
          { domain: t.String(), reason: t.String(), type: t.String(), value: t.String() },
          {
            description:
              'A list of verification challenges, one of which must be completed to verify the domain for use on the project. After the challenge is complete `POST /projects/:idOrName/domains/:domain/verify` to verify the domain. Possible challenges: - If `verification.type = TXT` the `verification.domain` will be checked for a TXT record matching `verification.value`.',
          },
        ),
        {
          description:
            'A list of verification challenges, one of which must be completed to verify the domain for use on the project. After the challenge is complete `POST /projects/:idOrName/domains/:domain/verify` to verify the domain. Possible challenges: - If `verification.type = TXT` the `verification.domain` will be checked for a TXT record matching `verification.value`.',
        },
      ),
    ),
    verified: t.Boolean({
      description:
        '`true` if the domain is verified for use with the project. If `false` it will not be used as an alias on this project until the challenge in `verification` is completed.',
    }),
  }),
  getProjectDomainParams: t.Object({
    idOrName: t.String({ description: 'The unique project identifier or the project name' }),
    domain: t.String({ examples: ['www.example.com'], description: 'The project domain name' }),
  }),
  getProjectDomainQuery: t.Object({ teamId: t.Optional(t.String()) }),
  getProjectDomainResponse200: t.Object({
    apexName: t.String(),
    createdAt: t.Optional(t.Number()),
    gitBranch: t.Optional(t.Union([t.String(), t.Null()])),
    name: t.String(),
    projectId: t.String(),
    redirect: t.Optional(t.Union([t.String(), t.Null()])),
    redirectStatusCode: t.Optional(
      t.Union([t.UnionEnum([307, 301, 302, 308], { default: undefined }), t.Null()]),
    ),
    updatedAt: t.Optional(t.Number()),
    verification: t.Optional(
      t.Array(
        t.Object(
          { domain: t.String(), reason: t.String(), type: t.String(), value: t.String() },
          {
            description:
              'A list of verification challenges, one of which must be completed to verify the domain for use on the project. After the challenge is complete `POST /projects/:idOrName/domains/:domain/verify` to verify the domain. Possible challenges: - If `verification.type = TXT` the `verification.domain` will be checked for a TXT record matching `verification.value`.',
          },
        ),
        {
          description:
            'A list of verification challenges, one of which must be completed to verify the domain for use on the project. After the challenge is complete `POST /projects/:idOrName/domains/:domain/verify` to verify the domain. Possible challenges: - If `verification.type = TXT` the `verification.domain` will be checked for a TXT record matching `verification.value`.',
        },
      ),
    ),
    verified: t.Boolean({
      description:
        '`true` if the domain is verified for use with the project. If `false` it will not be used as an alias on this project until the challenge in `verification` is completed.',
    }),
  }),
  removeProjectDomainParams: t.Object({
    idOrName: t.String({ description: 'The unique project identifier or the project name' }),
    domain: t.String({ examples: ['www.example.com'], description: 'The project domain name' }),
  }),
  removeProjectDomainQuery: t.Object({ teamId: t.Optional(t.String()) }),
  removeProjectDomainResponse200: t.Object({}),
  updateProjectDomainParams: t.Object({
    idOrName: t.String({ description: 'The unique project identifier or the project name' }),
    domain: t.String({ examples: ['www.example.com'], description: 'The project domain name' }),
  }),
  updateProjectDomainQuery: t.Object({ teamId: t.Optional(t.String()) }),
  updateProjectDomainBody: t.Object({
    gitBranch: t.Optional(
      t.Union([
        t.String({
          maxLength: 250,
          examples: [null],
          description: 'Git branch to link the project domain',
        }),
        t.Null(),
      ]),
    ),
    redirect: t.Optional(
      t.Union([
        t.String({
          examples: ['foobar.com'],
          description: 'Target destination domain for redirect',
        }),
        t.Null(),
      ]),
    ),
    redirectStatusCode: t.Optional(
      t.Union([
        t.Union([t.Null(), t.Literal(301), t.Literal(302), t.Literal(307), t.Literal(308)], {
          examples: [307],
          description: 'Status code for domain redirect',
        }),
        t.Null(),
      ]),
    ),
  }),
  updateProjectDomainResponse200: t.Object({
    apexName: t.String(),
    createdAt: t.Optional(t.Number()),
    gitBranch: t.Optional(t.Union([t.String(), t.Null()])),
    name: t.String(),
    projectId: t.String(),
    redirect: t.Optional(t.Union([t.String(), t.Null()])),
    redirectStatusCode: t.Optional(
      t.Union([t.UnionEnum([307, 301, 302, 308], { default: undefined }), t.Null()]),
    ),
    updatedAt: t.Optional(t.Number()),
    verification: t.Optional(
      t.Array(
        t.Object(
          { domain: t.String(), reason: t.String(), type: t.String(), value: t.String() },
          {
            description:
              'A list of verification challenges, one of which must be completed to verify the domain for use on the project. After the challenge is complete `POST /projects/:idOrName/domains/:domain/verify` to verify the domain. Possible challenges: - If `verification.type = TXT` the `verification.domain` will be checked for a TXT record matching `verification.value`.',
          },
        ),
        {
          description:
            'A list of verification challenges, one of which must be completed to verify the domain for use on the project. After the challenge is complete `POST /projects/:idOrName/domains/:domain/verify` to verify the domain. Possible challenges: - If `verification.type = TXT` the `verification.domain` will be checked for a TXT record matching `verification.value`.',
        },
      ),
    ),
    verified: t.Boolean({
      description:
        '`true` if the domain is verified for use with the project. If `false` it will not be used as an alias on this project until the challenge in `verification` is completed.',
    }),
  }),
  verifyProjectDomainParams: t.Object({
    idOrName: t.String({
      examples: ['prj_12HKQaOmR5t5Uy6vdcQsNIiZgHGB'],
      description: 'The unique project identifier or the project name',
    }),
    domain: t.String({
      examples: ['example.com'],
      description: 'The domain name you want to verify',
    }),
  }),
  verifyProjectDomainQuery: t.Object({ teamId: t.Optional(t.String()) }),
  verifyProjectDomainResponse200: t.Object({
    apexName: t.String(),
    createdAt: t.Optional(t.Number()),
    gitBranch: t.Optional(t.Union([t.String(), t.Null()])),
    name: t.String(),
    projectId: t.String(),
    redirect: t.Optional(t.Union([t.String(), t.Null()])),
    redirectStatusCode: t.Optional(
      t.Union([t.UnionEnum([307, 301, 302, 308], { default: undefined }), t.Null()]),
    ),
    updatedAt: t.Optional(t.Number()),
    verification: t.Optional(
      t.Array(
        t.Object(
          { domain: t.String(), reason: t.String(), type: t.String(), value: t.String() },
          {
            description:
              'A list of verification challenges, one of which must be completed to verify the domain for use on the project. After the challenge is complete `POST /projects/:idOrName/domains/:domain/verify` to verify the domain. Possible challenges: - If `verification.type = TXT` the `verification.domain` will be checked for a TXT record matching `verification.value`.',
          },
        ),
        {
          description:
            'A list of verification challenges, one of which must be completed to verify the domain for use on the project. After the challenge is complete `POST /projects/:idOrName/domains/:domain/verify` to verify the domain. Possible challenges: - If `verification.type = TXT` the `verification.domain` will be checked for a TXT record matching `verification.value`.',
        },
      ),
    ),
    verified: t.Boolean({
      description:
        '`true` if the domain is verified for use with the project. If `false` it will not be used as an alias on this project until the challenge in `verification` is completed.',
    }),
  }),
  filterProjectEnvsParams: t.Object({
    idOrName: t.String({
      examples: ['prj_XLKmu1DyR1eY7zq8UgeRKbA7yVLA'],
      description: 'The unique project identifier or the project name',
    }),
  }),
  filterProjectEnvsQuery: t.Object({
    gitBranch: t.Optional(
      t.String({
        maxLength: 250,
        examples: ['feature-1'],
        description: 'If defined, the git branch of the environment variable to filter the results',
      }),
    ),
    decrypt: t.Optional(
      t.UnionEnum(['true', 'false'], {
        examples: ['true'],
        description: 'If true, the environment variable value will be decrypted',
        deprecated: true,
        default: undefined,
      }),
    ),
    source: t.Optional(
      t.String({
        examples: ['vercel-cli:pull'],
        description: 'The source that is calling the endpoint.',
      }),
    ),
    teamId: t.Optional(t.String()),
  }),
  filterProjectEnvsResponse200: t.Union([
    t.Object({
      configurationId: t.Optional(t.Union([t.String(), t.Null()])),
      createdAt: t.Optional(t.Number()),
      createdBy: t.Optional(t.Union([t.String(), t.Null()])),
      decrypted: t.Optional(t.Boolean({ description: 'Whether `value` is decrypted.' })),
      edgeConfigId: t.Optional(t.Union([t.String(), t.Null()])),
      edgeConfigTokenId: t.Optional(t.Union([t.String(), t.Null()])),
      gitBranch: t.Optional(t.String()),
      id: t.Optional(t.String()),
      key: t.Optional(t.String()),
      system: t.Optional(t.Boolean()),
      target: t.Optional(
        t.Union([
          t.Array(
            t.UnionEnum(['production', 'preview', 'development', 'preview', 'development'], {
              default: undefined,
            }),
          ),
          t.UnionEnum(['production', 'preview', 'development', 'preview', 'development'], {
            default: undefined,
          }),
        ]),
      ),
      type: t.Optional(
        t.UnionEnum(['secret', 'system', 'encrypted', 'plain', 'sensitive'], {
          default: undefined,
        }),
      ),
      updatedAt: t.Optional(t.Number()),
      updatedBy: t.Optional(t.Union([t.String(), t.Null()])),
      value: t.Optional(t.String()),
    }),
    t.Object({
      envs: t.Array(
        t.Object({
          configurationId: t.Optional(t.Union([t.String(), t.Null()])),
          createdAt: t.Optional(t.Number()),
          createdBy: t.Optional(t.Union([t.String(), t.Null()])),
          decrypted: t.Optional(t.Boolean({ description: 'Whether `value` is decrypted.' })),
          edgeConfigId: t.Optional(t.Union([t.String(), t.Null()])),
          edgeConfigTokenId: t.Optional(t.Union([t.String(), t.Null()])),
          gitBranch: t.Optional(t.String()),
          id: t.Optional(t.String()),
          key: t.Optional(t.String()),
          system: t.Optional(t.Boolean()),
          target: t.Optional(
            t.Union([
              t.Array(
                t.UnionEnum(['production', 'preview', 'development', 'preview', 'development'], {
                  default: undefined,
                }),
              ),
              t.UnionEnum(['production', 'preview', 'development', 'preview', 'development'], {
                default: undefined,
              }),
            ]),
          ),
          type: t.Optional(
            t.UnionEnum(['secret', 'system', 'encrypted', 'plain', 'sensitive'], {
              default: undefined,
            }),
          ),
          updatedAt: t.Optional(t.Number()),
          updatedBy: t.Optional(t.Union([t.String(), t.Null()])),
          value: t.Optional(t.String()),
        }),
      ),
      pagination: PaginationSchema,
    }),
    t.Object(
      {
        envs: t.Array(
          t.Object({
            configurationId: t.Optional(t.Union([t.String(), t.Null()])),
            createdAt: t.Optional(t.Number()),
            createdBy: t.Optional(t.Union([t.String(), t.Null()])),
            decrypted: t.Optional(t.Boolean({ description: 'Whether `value` is decrypted.' })),
            edgeConfigId: t.Optional(t.Union([t.String(), t.Null()])),
            edgeConfigTokenId: t.Optional(t.Union([t.String(), t.Null()])),
            gitBranch: t.Optional(t.String()),
            id: t.Optional(t.String()),
            key: t.Optional(t.String()),
            system: t.Optional(t.Boolean()),
            target: t.Optional(
              t.Union([
                t.Array(
                  t.UnionEnum(['production', 'preview', 'development', 'preview', 'development'], {
                    default: undefined,
                  }),
                ),
                t.UnionEnum(['production', 'preview', 'development', 'preview', 'development'], {
                  default: undefined,
                }),
              ]),
            ),
            type: t.Optional(
              t.UnionEnum(['secret', 'system', 'encrypted', 'plain', 'sensitive'], {
                default: undefined,
              }),
            ),
            updatedAt: t.Optional(t.Number()),
            updatedBy: t.Optional(t.Union([t.String(), t.Null()])),
            value: t.Optional(t.String()),
          }),
        ),
      },
      { description: 'The list of environment variables for the given project' },
    ),
  ]),
  removeProjectEnvParams: t.Object({
    idOrName: t.String({
      examples: ['prj_XLKmu1DyR1eY7zq8UgeRKbA7yVLA'],
      description: 'The unique project identifier or the project name',
    }),
    id: t.String({
      examples: ['XMbOEya1gUUO1ir4'],
      description: 'The unique environment variable identifier',
    }),
  }),
  removeProjectEnvQuery: t.Object({ teamId: t.Optional(t.String()) }),
  removeProjectEnvResponse200: t.Union([
    t.Array(
      t.Object({
        configurationId: t.Optional(t.Union([t.String(), t.Null()])),
        createdAt: t.Optional(t.Number()),
        createdBy: t.Optional(t.Union([t.String(), t.Null()])),
        decrypted: t.Optional(t.Boolean({ description: 'Whether `value` is decrypted.' })),
        edgeConfigId: t.Optional(t.Union([t.String(), t.Null()])),
        edgeConfigTokenId: t.Optional(t.Union([t.String(), t.Null()])),
        gitBranch: t.Optional(t.String()),
        id: t.Optional(t.String()),
        key: t.String(),
        target: t.Optional(
          t.Union([
            t.Array(
              t.UnionEnum(
                [
                  'production',
                  'preview',
                  'development',
                  'preview',
                  'development',
                  'preview',
                  'development',
                ],
                { default: undefined },
              ),
            ),
            t.UnionEnum(
              [
                'production',
                'preview',
                'development',
                'preview',
                'development',
                'preview',
                'development',
              ],
              { default: undefined },
            ),
          ]),
        ),
        type: t.UnionEnum(['secret', 'system', 'encrypted', 'plain', 'sensitive'], {
          default: undefined,
        }),
        updatedAt: t.Optional(t.Number()),
        updatedBy: t.Optional(t.Union([t.String(), t.Null()])),
        value: t.String(),
      }),
    ),
    t.Object({
      configurationId: t.Optional(t.Union([t.String(), t.Null()])),
      createdAt: t.Optional(t.Number()),
      createdBy: t.Optional(t.Union([t.String(), t.Null()])),
      decrypted: t.Optional(t.Boolean({ description: 'Whether `value` is decrypted.' })),
      edgeConfigId: t.Optional(t.Union([t.String(), t.Null()])),
      edgeConfigTokenId: t.Optional(t.Union([t.String(), t.Null()])),
      gitBranch: t.Optional(t.String()),
      id: t.Optional(t.String()),
      key: t.String(),
      system: t.Optional(t.Boolean()),
      target: t.Optional(
        t.Union([
          t.Array(
            t.UnionEnum(
              [
                'production',
                'preview',
                'development',
                'preview',
                'development',
                'preview',
                'development',
              ],
              { default: undefined },
            ),
          ),
          t.UnionEnum(
            [
              'production',
              'preview',
              'development',
              'preview',
              'development',
              'preview',
              'development',
            ],
            { default: undefined },
          ),
        ]),
      ),
      type: t.UnionEnum(['secret', 'system', 'encrypted', 'plain', 'sensitive'], {
        default: undefined,
      }),
      updatedAt: t.Optional(t.Number()),
      updatedBy: t.Optional(t.Union([t.String(), t.Null()])),
      value: t.String(),
    }),
    t.Object({
      configurationId: t.Optional(t.Union([t.String(), t.Null()])),
      createdAt: t.Optional(t.Number()),
      createdBy: t.Optional(t.Union([t.String(), t.Null()])),
      decrypted: t.Optional(t.Boolean({ description: 'Whether `value` is decrypted.' })),
      edgeConfigId: t.Optional(t.Union([t.String(), t.Null()])),
      edgeConfigTokenId: t.Optional(t.Union([t.String(), t.Null()])),
      gitBranch: t.Optional(t.String()),
      id: t.Optional(t.String()),
      key: t.String(),
      target: t.Optional(
        t.Union([
          t.Array(
            t.UnionEnum(
              [
                'production',
                'preview',
                'development',
                'preview',
                'development',
                'preview',
                'development',
              ],
              { default: undefined },
            ),
          ),
          t.UnionEnum(
            [
              'production',
              'preview',
              'development',
              'preview',
              'development',
              'preview',
              'development',
            ],
            { default: undefined },
          ),
        ]),
      ),
      type: t.UnionEnum(['secret', 'system', 'encrypted', 'plain', 'sensitive'], {
        default: undefined,
      }),
      updatedAt: t.Optional(t.Number()),
      updatedBy: t.Optional(t.Union([t.String(), t.Null()])),
      value: t.String(),
    }),
  ]),
  editProjectEnvParams: t.Object({
    idOrName: t.String({
      examples: ['prj_XLKmu1DyR1eY7zq8UgeRKbA7yVLA'],
      description: 'The unique project identifier or the project name',
    }),
    id: t.String({
      examples: ['XMbOEya1gUUO1ir4'],
      description: 'The unique environment variable identifier',
    }),
  }),
  editProjectEnvQuery: t.Object({ teamId: t.Optional(t.String()) }),
  editProjectEnvBody: t.Object(
    {
      gitBranch: t.Optional(
        t.Union([
          t.String({
            maxLength: 250,
            examples: ['feature-1'],
            description: 'The git branch of the environment variable',
          }),
          t.Null(),
        ]),
      ),
      key: t.Optional(
        t.String({
          examples: ['GITHUB_APP_ID'],
          description: 'The name of the environment variable',
        }),
      ),
      target: t.Optional(
        t.Array(
          t.UnionEnum(
            [
              'mport("/vercel/path0/utils/env-variable-util/types").EnvTarget.Productio',
              'mport("/vercel/path0/utils/env-variable-util/types").EnvTarget.Previe',
              'mport("/vercel/path0/utils/env-variable-util/types").EnvTarget.Developmen',
            ],
            { default: undefined },
          ),
          {
            examples: [['preview']],
            description: 'The target environment of the environment variable',
          },
        ),
      ),
      type: t.Optional(
        t.UnionEnum(['system', 'secret', 'encrypted', 'plain', 'sensitive'], {
          examples: ['plain'],
          description: 'The type of environment variable',
          default: undefined,
        }),
      ),
      value: t.Optional(
        t.String({
          examples: ['bkWIjbnxcvo78'],
          description: 'The value of the environment variable',
        }),
      ),
    },
    { additionalProperties: false },
  ),
  editProjectEnvResponse200: t.Object({
    configurationId: t.Optional(t.Union([t.String(), t.Null()])),
    createdAt: t.Optional(t.Number()),
    createdBy: t.Optional(t.Union([t.String(), t.Null()])),
    decrypted: t.Optional(t.Boolean({ description: 'Whether `value` is decrypted.' })),
    edgeConfigId: t.Optional(t.Union([t.String(), t.Null()])),
    edgeConfigTokenId: t.Optional(t.Union([t.String(), t.Null()])),
    gitBranch: t.Optional(t.String()),
    id: t.Optional(t.String()),
    key: t.String(),
    target: t.Optional(
      t.Union([
        t.Array(
          t.UnionEnum(['production', 'preview', 'development', 'preview', 'development'], {
            default: undefined,
          }),
        ),
        t.UnionEnum(['production', 'preview', 'development', 'preview', 'development'], {
          default: undefined,
        }),
      ]),
    ),
    type: t.UnionEnum(['system', 'encrypted', 'plain', 'sensitive', 'secret'], {
      default: undefined,
    }),
    updatedAt: t.Optional(t.Number()),
    updatedBy: t.Optional(t.Union([t.String(), t.Null()])),
    value: t.String(),
  }),
} as const

export type V9Model = { [k in keyof typeof V9Model]: UnwrapSchema<(typeof V9Model)[k]> }
