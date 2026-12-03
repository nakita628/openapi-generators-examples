import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'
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
                z.object({
                  pagination: PaginationSchema,
                  projects: z.array(
                    z.object({
                      accountId: z.string(),
                      analytics: z
                        .object({
                          canceledAt: z.number().nullable(),
                          disabledAt: z.number(),
                          enabledAt: z.number(),
                          id: z.string(),
                          paidAt: z.number().exactOptional(),
                          sampleRatePercent: z.number().nullable().exactOptional(),
                          spendLimitInDollars: z.number().nullable().exactOptional(),
                        })
                        .exactOptional(),
                      autoExposeSystemEnvs: z.boolean().exactOptional(),
                      buildCommand: z.string().nullable().exactOptional(),
                      commandForIgnoringBuildStep: z.string().nullable().exactOptional(),
                      connectConfigurationId: z.string().nullable().exactOptional(),
                      createdAt: z.number().exactOptional(),
                      devCommand: z.string().nullable().exactOptional(),
                      directoryListing: z.boolean(),
                      enablePreviewFeedback: z.boolean().nullable().exactOptional(),
                      env: z
                        .array(
                          z.object({
                            configurationId: z.string().nullable().exactOptional(),
                            createdAt: z.number().exactOptional(),
                            createdBy: z.string().nullable().exactOptional(),
                            decrypted: z
                              .boolean()
                              .meta({ description: 'Whether `value` is decrypted.' })
                              .exactOptional(),
                            edgeConfigId: z.string().nullable().exactOptional(),
                            edgeConfigTokenId: z.string().nullable().exactOptional(),
                            gitBranch: z.string().exactOptional(),
                            id: z.string().exactOptional(),
                            key: z.string(),
                            target: z
                              .xor([
                                z.array(
                                  z.enum([
                                    'production',
                                    'preview',
                                    'development',
                                    'preview',
                                    'development',
                                  ]),
                                ),
                                z.enum([
                                  'production',
                                  'preview',
                                  'development',
                                  'preview',
                                  'development',
                                ]),
                              ])
                              .exactOptional(),
                            type: z.enum(['secret', 'system', 'encrypted', 'plain', 'sensitive']),
                            updatedAt: z.number().exactOptional(),
                            updatedBy: z.string().nullable().exactOptional(),
                            value: z.string(),
                          }),
                        )
                        .exactOptional(),
                      framework: z
                        .enum([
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
                        ])
                        .nullable()
                        .exactOptional(),
                      gitForkProtection: z.boolean().exactOptional(),
                      hasFloatingAliases: z.boolean().exactOptional(),
                      id: z.string(),
                      installCommand: z.string().nullable().exactOptional(),
                      lastRollbackTarget: z
                        .object({
                          fromDeploymentId: z.string(),
                          jobStatus: z.enum([
                            'succeeded',
                            'failed',
                            'skipped',
                            'pending',
                            'in-progress',
                          ]),
                          requestedAt: z.number(),
                          toDeploymentId: z.string(),
                        })
                        .nullable()
                        .exactOptional(),
                      latestDeployments: z
                        .array(
                          z.object({
                            alias: z.array(z.string()).exactOptional(),
                            aliasAssigned: z
                              .xor([z.number(), z.boolean()])
                              .nullable()
                              .exactOptional(),
                            aliasError: z
                              .object({ code: z.string(), message: z.string() })
                              .nullable()
                              .exactOptional(),
                            aliasFinal: z.string().nullable().exactOptional(),
                            automaticAliases: z.array(z.string()).exactOptional(),
                            buildingAt: z.number().exactOptional(),
                            builds: z
                              .array(
                                z.object({
                                  dest: z.string().exactOptional(),
                                  src: z.string().exactOptional(),
                                  use: z.string(),
                                }),
                              )
                              .exactOptional(),
                            checksConclusion: z
                              .enum(['succeeded', 'failed', 'skipped', 'canceled'])
                              .exactOptional(),
                            checksState: z
                              .enum(['registered', 'running', 'completed'])
                              .exactOptional(),
                            createdAt: z.number(),
                            createdIn: z.string(),
                            creator: z
                              .object({
                                email: z.string(),
                                githubLogin: z.string().exactOptional(),
                                gitlabLogin: z.string().exactOptional(),
                                uid: z.string(),
                                username: z.string(),
                              })
                              .nullable(),
                            deploymentHostname: z.string(),
                            forced: z.boolean().exactOptional(),
                            id: z.string(),
                            meta: z
                              .record(z.string(), z.string())
                              .meta({
                                description:
                                  'Construct a type with a set of properties K of type T',
                              })
                              .exactOptional(),
                            monorepoManager: z.string().nullable().exactOptional(),
                            name: z.string(),
                            plan: z.enum(['hobby', 'enterprise', 'pro', 'oss']),
                            previewCommentsEnabled: z
                              .boolean()
                              .meta({
                                description:
                                  'Whether or not preview comments are enabled for the deployment',
                                examples: [false],
                              })
                              .exactOptional(),
                            private: z.boolean(),
                            readyAt: z.number().exactOptional(),
                            readyState: z.enum([
                              'BUILDING',
                              'ERROR',
                              'INITIALIZING',
                              'QUEUED',
                              'READY',
                              'CANCELED',
                            ]),
                            requestedAt: z.number().exactOptional(),
                            target: z.string().nullable().exactOptional(),
                            teamId: z.string().nullable().exactOptional(),
                            type: z.literal('LAMBDAS'),
                            url: z.string(),
                            userId: z.string(),
                            withCache: z.boolean().exactOptional(),
                          }),
                        )
                        .exactOptional(),
                      link: z
                        .xor([
                          z.object({
                            createdAt: z.number().exactOptional(),
                            deployHooks: z.array(
                              z.object({
                                createdAt: z.number().exactOptional(),
                                id: z.string(),
                                name: z.string(),
                                ref: z.string(),
                                url: z.string(),
                              }),
                            ),
                            gitCredentialId: z.string().exactOptional(),
                            org: z.string().exactOptional(),
                            productionBranch: z.string().exactOptional(),
                            repo: z.string().exactOptional(),
                            repoId: z.number().exactOptional(),
                            sourceless: z.boolean().exactOptional(),
                            type: z.literal('github').exactOptional(),
                            updatedAt: z.number().exactOptional(),
                          }),
                          z.object({
                            createdAt: z.number().exactOptional(),
                            deployHooks: z.array(
                              z.object({
                                createdAt: z.number().exactOptional(),
                                id: z.string(),
                                name: z.string(),
                                ref: z.string(),
                                url: z.string(),
                              }),
                            ),
                            gitCredentialId: z.string().exactOptional(),
                            productionBranch: z.string().exactOptional(),
                            projectId: z.string().exactOptional(),
                            projectName: z.string().exactOptional(),
                            projectNameWithNamespace: z.string().exactOptional(),
                            projectNamespace: z.string().exactOptional(),
                            projectUrl: z.string().exactOptional(),
                            sourceless: z.boolean().exactOptional(),
                            type: z.literal('gitlab').exactOptional(),
                            updatedAt: z.number().exactOptional(),
                          }),
                          z.object({
                            createdAt: z.number().exactOptional(),
                            deployHooks: z.array(
                              z.object({
                                createdAt: z.number().exactOptional(),
                                id: z.string(),
                                name: z.string(),
                                ref: z.string(),
                                url: z.string(),
                              }),
                            ),
                            gitCredentialId: z.string().exactOptional(),
                            name: z.string().exactOptional(),
                            owner: z.string().exactOptional(),
                            productionBranch: z.string().exactOptional(),
                            slug: z.string().exactOptional(),
                            sourceless: z.boolean().exactOptional(),
                            type: z.literal('bitbucket').exactOptional(),
                            updatedAt: z.number().exactOptional(),
                            uuid: z.string().exactOptional(),
                            workspaceUuid: z.string().exactOptional(),
                          }),
                        ])
                        .exactOptional(),
                      live: z.boolean().exactOptional(),
                      name: z.string(),
                      nodeVersion: z.enum(['18.x', '16.x', '14.x', '12.x', '10.x']),
                      outputDirectory: z.string().nullable().exactOptional(),
                      passwordProtection: z
                        .object({ deploymentType: z.enum(['preview', 'all']) })
                        .nullable()
                        .exactOptional(),
                      permissions: z
                        .object({
                          Monitoring: z.array(ACLActionSchema).exactOptional(),
                          aliasGlobal: z.array(ACLActionSchema).exactOptional(),
                          aliasProject: z.array(ACLActionSchema).exactOptional(),
                          aliasProtectionBypass: z.array(ACLActionSchema).exactOptional(),
                          analytics: z.array(ACLActionSchema).exactOptional(),
                          analyticsSampling: z.array(ACLActionSchema).exactOptional(),
                          analyticsUsage: z.array(ACLActionSchema).exactOptional(),
                          auditLog: z.array(ACLActionSchema).exactOptional(),
                          awsBillingIntegration: z.array(ACLActionSchema).exactOptional(),
                          billingAddress: z.array(ACLActionSchema).exactOptional(),
                          billingInformation: z.array(ACLActionSchema).exactOptional(),
                          billingInvoice: z.array(ACLActionSchema).exactOptional(),
                          billingInvoiceEmailRecipient: z.array(ACLActionSchema).exactOptional(),
                          billingInvoiceLanguage: z.array(ACLActionSchema).exactOptional(),
                          billingPlan: z.array(ACLActionSchema).exactOptional(),
                          billingPurchaseOrder: z.array(ACLActionSchema).exactOptional(),
                          billingTaxId: z.array(ACLActionSchema).exactOptional(),
                          cacheArtifact: z.array(ACLActionSchema).exactOptional(),
                          cacheArtifactUsageEvent: z.array(ACLActionSchema).exactOptional(),
                          concurrentBuilds: z.array(ACLActionSchema).exactOptional(),
                          connect: z.array(ACLActionSchema).exactOptional(),
                          connectConfiguration: z.array(ACLActionSchema).exactOptional(),
                          connectConfigurationLink: z.array(ACLActionSchema).exactOptional(),
                          deployment: z.array(ACLActionSchema).exactOptional(),
                          deploymentCheck: z.array(ACLActionSchema).exactOptional(),
                          deploymentCheckPreview: z.array(ACLActionSchema).exactOptional(),
                          deploymentPreview: z.array(ACLActionSchema).exactOptional(),
                          deploymentPrivate: z.array(ACLActionSchema).exactOptional(),
                          deploymentProductionGit: z.array(ACLActionSchema).exactOptional(),
                          deploymentRollback: z.array(ACLActionSchema).exactOptional(),
                          domain: z.array(ACLActionSchema).exactOptional(),
                          domainAcceptDelegation: z.array(ACLActionSchema).exactOptional(),
                          domainAuthCodes: z.array(ACLActionSchema).exactOptional(),
                          domainCertificate: z.array(ACLActionSchema).exactOptional(),
                          domainCheckConfig: z.array(ACLActionSchema).exactOptional(),
                          domainMove: z.array(ACLActionSchema).exactOptional(),
                          domainPurchase: z.array(ACLActionSchema).exactOptional(),
                          domainRecord: z.array(ACLActionSchema).exactOptional(),
                          domainTransferIn: z.array(ACLActionSchema).exactOptional(),
                          edgeConfig: z.array(ACLActionSchema).exactOptional(),
                          edgeConfigItem: z.array(ACLActionSchema).exactOptional(),
                          edgeConfigToken: z.array(ACLActionSchema).exactOptional(),
                          endpointVerification: z.array(ACLActionSchema).exactOptional(),
                          event: z.array(ACLActionSchema).exactOptional(),
                          fileUpload: z.array(ACLActionSchema).exactOptional(),
                          gitRepository: z.array(ACLActionSchema).exactOptional(),
                          integration: z.array(ACLActionSchema).exactOptional(),
                          integrationConfiguration: z.array(ACLActionSchema).exactOptional(),
                          integrationConfigurationProjects: z
                            .array(ACLActionSchema)
                            .exactOptional(),
                          integrationConfigurationTransfer: z
                            .array(ACLActionSchema)
                            .exactOptional(),
                          integrationVercelConfigurationOverride: z
                            .array(ACLActionSchema)
                            .exactOptional(),
                          job: z.array(ACLActionSchema).exactOptional(),
                          logDrain: z.array(ACLActionSchema).exactOptional(),
                          monitoringChart: z.array(ACLActionSchema).exactOptional(),
                          monitoringQuery: z.array(ACLActionSchema).exactOptional(),
                          notificationDomainConfiguration: z.array(ACLActionSchema).exactOptional(),
                          notificationDomainExpire: z.array(ACLActionSchema).exactOptional(),
                          notificationDomainMoved: z.array(ACLActionSchema).exactOptional(),
                          notificationDomainPurchase: z.array(ACLActionSchema).exactOptional(),
                          notificationDomainRenewal: z.array(ACLActionSchema).exactOptional(),
                          notificationDomainTransfer: z.array(ACLActionSchema).exactOptional(),
                          notificationDomainUnverified: z.array(ACLActionSchema).exactOptional(),
                          notificationPaymentFailed: z.array(ACLActionSchema).exactOptional(),
                          notificationSpendCap: z.array(ACLActionSchema).exactOptional(),
                          notificationUsageAlert: z.array(ACLActionSchema).exactOptional(),
                          openTelemetryEndpoint: z.array(ACLActionSchema).exactOptional(),
                          passwordProtection: z.array(ACLActionSchema).exactOptional(),
                          paymentMethod: z.array(ACLActionSchema).exactOptional(),
                          permissions: z.array(ACLActionSchema).exactOptional(),
                          previewDeploymentSuffix: z.array(ACLActionSchema).exactOptional(),
                          proTrialOnboarding: z.array(ACLActionSchema).exactOptional(),
                          project: z.array(ACLActionSchema).exactOptional(),
                          projectDeploymentHook: z.array(ACLActionSchema).exactOptional(),
                          projectDomain: z.array(ACLActionSchema).exactOptional(),
                          projectDomainMove: z.array(ACLActionSchema).exactOptional(),
                          projectEnvVars: z.array(ACLActionSchema).exactOptional(),
                          projectEnvVarsProduction: z.array(ACLActionSchema).exactOptional(),
                          projectEnvVarsUnownedByIntegration: z
                            .array(ACLActionSchema)
                            .exactOptional(),
                          projectIntegrationConfiguration: z.array(ACLActionSchema).exactOptional(),
                          projectLink: z.array(ACLActionSchema).exactOptional(),
                          projectMember: z.array(ACLActionSchema).exactOptional(),
                          projectProductionBranch: z.array(ACLActionSchema).exactOptional(),
                          projectProtectionBypass: z.array(ACLActionSchema).exactOptional(),
                          projectTransfer: z.array(ACLActionSchema).exactOptional(),
                          rateLimit: z.array(ACLActionSchema).exactOptional(),
                          redis: z.array(ACLActionSchema).exactOptional(),
                          remoteCaching: z.array(ACLActionSchema).exactOptional(),
                          samlConfig: z.array(ACLActionSchema).exactOptional(),
                          secret: z.array(ACLActionSchema).exactOptional(),
                          sensitiveEnvironmentVariablePolicy: z
                            .array(ACLActionSchema)
                            .exactOptional(),
                          sharedEnvVars: z.array(ACLActionSchema).exactOptional(),
                          sharedEnvVarsProduction: z.array(ACLActionSchema).exactOptional(),
                          spendCapConfiguration: z.array(ACLActionSchema).exactOptional(),
                          spendCapState: z.array(ACLActionSchema).exactOptional(),
                          supportCase: z.array(ACLActionSchema).exactOptional(),
                          supportCaseComment: z.array(ACLActionSchema).exactOptional(),
                          team: z.array(ACLActionSchema).exactOptional(),
                          teamAccessRequest: z.array(ACLActionSchema).exactOptional(),
                          teamFellowMembership: z.array(ACLActionSchema).exactOptional(),
                          teamInvite: z.array(ACLActionSchema).exactOptional(),
                          teamInviteCode: z.array(ACLActionSchema).exactOptional(),
                          teamJoin: z.array(ACLActionSchema).exactOptional(),
                          teamOwnMembership: z.array(ACLActionSchema).exactOptional(),
                          teamOwnMembershipDisconnectSAML: z.array(ACLActionSchema).exactOptional(),
                          token: z.array(ACLActionSchema).exactOptional(),
                          usage: z.array(ACLActionSchema).exactOptional(),
                          user: z.array(ACLActionSchema).exactOptional(),
                          userConnection: z.array(ACLActionSchema).exactOptional(),
                          webAnalytics: z.array(ACLActionSchema).exactOptional(),
                          webhook: z.array(ACLActionSchema).exactOptional(),
                          'webhook-event': z.array(ACLActionSchema).exactOptional(),
                        })
                        .exactOptional(),
                      protectionBypass: z
                        .record(z.string(), z.string())
                        .meta({
                          description: 'Construct a type with a set of properties K of type T',
                        })
                        .exactOptional(),
                      publicSource: z.boolean().nullable().exactOptional(),
                      rootDirectory: z.string().nullable().exactOptional(),
                      serverlessFunctionRegion: z.string().nullable().exactOptional(),
                      skipGitConnectDuringLink: z.boolean().exactOptional(),
                      sourceFilesOutsideRootDirectory: z.boolean().exactOptional(),
                      ssoProtection: z
                        .object({ deploymentType: z.enum(['preview', 'all']) })
                        .nullable()
                        .exactOptional(),
                      targets: z
                        .record(
                          z.string(),
                          z
                            .string()
                            .meta({
                              description: "An object containing the deployment's metadata",
                              examples: [{ foo: 'bar' }],
                            }),
                        )
                        .meta({
                          description: "An object containing the deployment's metadata",
                          examples: [{ foo: 'bar' }],
                        })
                        .exactOptional(),
                      transferCompletedAt: z.number().exactOptional(),
                      transferStartedAt: z.number().exactOptional(),
                      transferToAccountId: z.string().exactOptional(),
                      transferredFromAccountId: z.string().exactOptional(),
                      updatedAt: z.number().exactOptional(),
                    }),
                  ),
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
      z.object({
        from: z
          .string()
          .meta({ description: 'Query only projects updated after the given timestamp' })
          .exactOptional(),
        gitForkProtection: z
          .enum(['1', '0'])
          .meta({
            description:
              "Specifies whether PRs from Git forks should require a team member's authorization before it can be deployed",
            examples: ['1'],
          })
          .exactOptional(),
        limit: z
          .string()
          .meta({ description: 'Limit the number of projects returned' })
          .exactOptional(),
        search: z
          .string()
          .meta({ description: 'Search projects by the name field' })
          .exactOptional(),
        repo: z
          .string()
          .meta({ description: 'Filter results by repo. Also used for project count' })
          .exactOptional(),
        repoId: z
          .string()
          .meta({ description: 'Filter results by Repository ID.' })
          .exactOptional(),
        repoUrl: z
          .string()
          .meta({
            description: 'Filter results by Repository URL.',
            examples: ['https://github.com/vercel/next.js'],
          })
          .exactOptional(),
        excludeRepos: z
          .string()
          .meta({ description: 'Filter results by excluding those projects that belong to a repo' })
          .exactOptional(),
        edgeConfigId: z
          .string()
          .meta({ description: 'Filter results by connected Edge Config ID' })
          .exactOptional(),
        edgeConfigTokenId: z
          .string()
          .meta({ description: 'Filter results by connected Edge Config Token ID' })
          .exactOptional(),
        connectConfigurationId: z
          .string()
          .meta({ description: 'Filter results by linked Connect configuration ID' })
          .exactOptional(),
        teamId: z.string().exactOptional(),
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
                z.object({
                  accountId: z.string(),
                  analytics: z
                    .object({
                      canceledAt: z.number().nullable(),
                      disabledAt: z.number(),
                      enabledAt: z.number(),
                      id: z.string(),
                      paidAt: z.number().exactOptional(),
                      sampleRatePercent: z.number().nullable().exactOptional(),
                      spendLimitInDollars: z.number().nullable().exactOptional(),
                    })
                    .exactOptional(),
                  autoExposeSystemEnvs: z.boolean().exactOptional(),
                  buildCommand: z.string().nullable().exactOptional(),
                  commandForIgnoringBuildStep: z.string().nullable().exactOptional(),
                  connectConfigurationId: z.string().nullable().exactOptional(),
                  createdAt: z.number().exactOptional(),
                  devCommand: z.string().nullable().exactOptional(),
                  directoryListing: z.boolean(),
                  enablePreviewFeedback: z.boolean().nullable().exactOptional(),
                  env: z
                    .array(
                      z.object({
                        configurationId: z.string().nullable().exactOptional(),
                        createdAt: z.number().exactOptional(),
                        createdBy: z.string().nullable().exactOptional(),
                        decrypted: z
                          .boolean()
                          .meta({ description: 'Whether `value` is decrypted.' })
                          .exactOptional(),
                        edgeConfigId: z.string().nullable().exactOptional(),
                        edgeConfigTokenId: z.string().nullable().exactOptional(),
                        gitBranch: z.string().exactOptional(),
                        id: z.string().exactOptional(),
                        key: z.string(),
                        target: z
                          .xor([
                            z.array(
                              z.enum([
                                'production',
                                'preview',
                                'development',
                                'preview',
                                'development',
                              ]),
                            ),
                            z.enum([
                              'production',
                              'preview',
                              'development',
                              'preview',
                              'development',
                            ]),
                          ])
                          .exactOptional(),
                        type: z.enum(['secret', 'system', 'encrypted', 'plain', 'sensitive']),
                        updatedAt: z.number().exactOptional(),
                        updatedBy: z.string().nullable().exactOptional(),
                        value: z.string(),
                      }),
                    )
                    .exactOptional(),
                  framework: z
                    .enum([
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
                    ])
                    .nullable()
                    .exactOptional(),
                  gitForkProtection: z.boolean().exactOptional(),
                  hasFloatingAliases: z.boolean().exactOptional(),
                  id: z.string(),
                  installCommand: z.string().nullable().exactOptional(),
                  lastRollbackTarget: z
                    .object({
                      fromDeploymentId: z.string(),
                      jobStatus: z.enum([
                        'succeeded',
                        'failed',
                        'skipped',
                        'pending',
                        'in-progress',
                      ]),
                      requestedAt: z.number(),
                      toDeploymentId: z.string(),
                    })
                    .nullable()
                    .exactOptional(),
                  latestDeployments: z
                    .array(
                      z.object({
                        alias: z.array(z.string()).exactOptional(),
                        aliasAssigned: z.xor([z.number(), z.boolean()]).nullable().exactOptional(),
                        aliasError: z
                          .object({ code: z.string(), message: z.string() })
                          .nullable()
                          .exactOptional(),
                        aliasFinal: z.string().nullable().exactOptional(),
                        automaticAliases: z.array(z.string()).exactOptional(),
                        buildingAt: z.number().exactOptional(),
                        builds: z
                          .array(
                            z.object({
                              dest: z.string().exactOptional(),
                              src: z.string().exactOptional(),
                              use: z.string(),
                            }),
                          )
                          .exactOptional(),
                        checksConclusion: z
                          .enum(['succeeded', 'failed', 'skipped', 'canceled'])
                          .exactOptional(),
                        checksState: z.enum(['registered', 'running', 'completed']).exactOptional(),
                        createdAt: z.number(),
                        createdIn: z.string(),
                        creator: z
                          .object({
                            email: z.string(),
                            githubLogin: z.string().exactOptional(),
                            gitlabLogin: z.string().exactOptional(),
                            uid: z.string(),
                            username: z.string(),
                          })
                          .nullable(),
                        deploymentHostname: z.string(),
                        forced: z.boolean().exactOptional(),
                        id: z.string(),
                        meta: z
                          .record(z.string(), z.string())
                          .meta({
                            description: 'Construct a type with a set of properties K of type T',
                          })
                          .exactOptional(),
                        monorepoManager: z.string().nullable().exactOptional(),
                        name: z.string(),
                        plan: z.enum(['hobby', 'enterprise', 'pro', 'oss']),
                        previewCommentsEnabled: z
                          .boolean()
                          .meta({
                            description:
                              'Whether or not preview comments are enabled for the deployment',
                            examples: [false],
                          })
                          .exactOptional(),
                        private: z.boolean(),
                        readyAt: z.number().exactOptional(),
                        readyState: z.enum([
                          'BUILDING',
                          'ERROR',
                          'INITIALIZING',
                          'QUEUED',
                          'READY',
                          'CANCELED',
                        ]),
                        requestedAt: z.number().exactOptional(),
                        target: z.string().nullable().exactOptional(),
                        teamId: z.string().nullable().exactOptional(),
                        type: z.literal('LAMBDAS'),
                        url: z.string(),
                        userId: z.string(),
                        withCache: z.boolean().exactOptional(),
                      }),
                    )
                    .exactOptional(),
                  link: z
                    .xor([
                      z.object({
                        createdAt: z.number().exactOptional(),
                        deployHooks: z.array(
                          z.object({
                            createdAt: z.number().exactOptional(),
                            id: z.string(),
                            name: z.string(),
                            ref: z.string(),
                            url: z.string(),
                          }),
                        ),
                        gitCredentialId: z.string().exactOptional(),
                        org: z.string().exactOptional(),
                        productionBranch: z.string().exactOptional(),
                        repo: z.string().exactOptional(),
                        repoId: z.number().exactOptional(),
                        sourceless: z.boolean().exactOptional(),
                        type: z.literal('github').exactOptional(),
                        updatedAt: z.number().exactOptional(),
                      }),
                      z.object({
                        createdAt: z.number().exactOptional(),
                        deployHooks: z.array(
                          z.object({
                            createdAt: z.number().exactOptional(),
                            id: z.string(),
                            name: z.string(),
                            ref: z.string(),
                            url: z.string(),
                          }),
                        ),
                        gitCredentialId: z.string().exactOptional(),
                        productionBranch: z.string().exactOptional(),
                        projectId: z.string().exactOptional(),
                        projectName: z.string().exactOptional(),
                        projectNameWithNamespace: z.string().exactOptional(),
                        projectNamespace: z.string().exactOptional(),
                        projectUrl: z.string().exactOptional(),
                        sourceless: z.boolean().exactOptional(),
                        type: z.literal('gitlab').exactOptional(),
                        updatedAt: z.number().exactOptional(),
                      }),
                      z.object({
                        createdAt: z.number().exactOptional(),
                        deployHooks: z.array(
                          z.object({
                            createdAt: z.number().exactOptional(),
                            id: z.string(),
                            name: z.string(),
                            ref: z.string(),
                            url: z.string(),
                          }),
                        ),
                        gitCredentialId: z.string().exactOptional(),
                        name: z.string().exactOptional(),
                        owner: z.string().exactOptional(),
                        productionBranch: z.string().exactOptional(),
                        slug: z.string().exactOptional(),
                        sourceless: z.boolean().exactOptional(),
                        type: z.literal('bitbucket').exactOptional(),
                        updatedAt: z.number().exactOptional(),
                        uuid: z.string().exactOptional(),
                        workspaceUuid: z.string().exactOptional(),
                      }),
                    ])
                    .exactOptional(),
                  live: z.boolean().exactOptional(),
                  name: z.string(),
                  nodeVersion: z.enum(['18.x', '16.x', '14.x', '12.x', '10.x']),
                  outputDirectory: z.string().nullable().exactOptional(),
                  passwordProtection: z
                    .object({ deploymentType: z.enum(['preview', 'all']) })
                    .nullable()
                    .exactOptional(),
                  permissions: z
                    .object({
                      Monitoring: z.array(ACLActionSchema).exactOptional(),
                      aliasGlobal: z.array(ACLActionSchema).exactOptional(),
                      aliasProject: z.array(ACLActionSchema).exactOptional(),
                      aliasProtectionBypass: z.array(ACLActionSchema).exactOptional(),
                      analytics: z.array(ACLActionSchema).exactOptional(),
                      analyticsSampling: z.array(ACLActionSchema).exactOptional(),
                      analyticsUsage: z.array(ACLActionSchema).exactOptional(),
                      auditLog: z.array(ACLActionSchema).exactOptional(),
                      awsBillingIntegration: z.array(ACLActionSchema).exactOptional(),
                      billingAddress: z.array(ACLActionSchema).exactOptional(),
                      billingInformation: z.array(ACLActionSchema).exactOptional(),
                      billingInvoice: z.array(ACLActionSchema).exactOptional(),
                      billingInvoiceEmailRecipient: z.array(ACLActionSchema).exactOptional(),
                      billingInvoiceLanguage: z.array(ACLActionSchema).exactOptional(),
                      billingPlan: z.array(ACLActionSchema).exactOptional(),
                      billingPurchaseOrder: z.array(ACLActionSchema).exactOptional(),
                      billingTaxId: z.array(ACLActionSchema).exactOptional(),
                      cacheArtifact: z.array(ACLActionSchema).exactOptional(),
                      cacheArtifactUsageEvent: z.array(ACLActionSchema).exactOptional(),
                      concurrentBuilds: z.array(ACLActionSchema).exactOptional(),
                      connect: z.array(ACLActionSchema).exactOptional(),
                      connectConfiguration: z.array(ACLActionSchema).exactOptional(),
                      connectConfigurationLink: z.array(ACLActionSchema).exactOptional(),
                      deployment: z.array(ACLActionSchema).exactOptional(),
                      deploymentCheck: z.array(ACLActionSchema).exactOptional(),
                      deploymentCheckPreview: z.array(ACLActionSchema).exactOptional(),
                      deploymentPreview: z.array(ACLActionSchema).exactOptional(),
                      deploymentPrivate: z.array(ACLActionSchema).exactOptional(),
                      deploymentProductionGit: z.array(ACLActionSchema).exactOptional(),
                      deploymentRollback: z.array(ACLActionSchema).exactOptional(),
                      domain: z.array(ACLActionSchema).exactOptional(),
                      domainAcceptDelegation: z.array(ACLActionSchema).exactOptional(),
                      domainAuthCodes: z.array(ACLActionSchema).exactOptional(),
                      domainCertificate: z.array(ACLActionSchema).exactOptional(),
                      domainCheckConfig: z.array(ACLActionSchema).exactOptional(),
                      domainMove: z.array(ACLActionSchema).exactOptional(),
                      domainPurchase: z.array(ACLActionSchema).exactOptional(),
                      domainRecord: z.array(ACLActionSchema).exactOptional(),
                      domainTransferIn: z.array(ACLActionSchema).exactOptional(),
                      edgeConfig: z.array(ACLActionSchema).exactOptional(),
                      edgeConfigItem: z.array(ACLActionSchema).exactOptional(),
                      edgeConfigToken: z.array(ACLActionSchema).exactOptional(),
                      endpointVerification: z.array(ACLActionSchema).exactOptional(),
                      event: z.array(ACLActionSchema).exactOptional(),
                      fileUpload: z.array(ACLActionSchema).exactOptional(),
                      gitRepository: z.array(ACLActionSchema).exactOptional(),
                      integration: z.array(ACLActionSchema).exactOptional(),
                      integrationConfiguration: z.array(ACLActionSchema).exactOptional(),
                      integrationConfigurationProjects: z.array(ACLActionSchema).exactOptional(),
                      integrationConfigurationTransfer: z.array(ACLActionSchema).exactOptional(),
                      integrationVercelConfigurationOverride: z
                        .array(ACLActionSchema)
                        .exactOptional(),
                      job: z.array(ACLActionSchema).exactOptional(),
                      logDrain: z.array(ACLActionSchema).exactOptional(),
                      monitoringChart: z.array(ACLActionSchema).exactOptional(),
                      monitoringQuery: z.array(ACLActionSchema).exactOptional(),
                      notificationDomainConfiguration: z.array(ACLActionSchema).exactOptional(),
                      notificationDomainExpire: z.array(ACLActionSchema).exactOptional(),
                      notificationDomainMoved: z.array(ACLActionSchema).exactOptional(),
                      notificationDomainPurchase: z.array(ACLActionSchema).exactOptional(),
                      notificationDomainRenewal: z.array(ACLActionSchema).exactOptional(),
                      notificationDomainTransfer: z.array(ACLActionSchema).exactOptional(),
                      notificationDomainUnverified: z.array(ACLActionSchema).exactOptional(),
                      notificationPaymentFailed: z.array(ACLActionSchema).exactOptional(),
                      notificationSpendCap: z.array(ACLActionSchema).exactOptional(),
                      notificationUsageAlert: z.array(ACLActionSchema).exactOptional(),
                      openTelemetryEndpoint: z.array(ACLActionSchema).exactOptional(),
                      passwordProtection: z.array(ACLActionSchema).exactOptional(),
                      paymentMethod: z.array(ACLActionSchema).exactOptional(),
                      permissions: z.array(ACLActionSchema).exactOptional(),
                      previewDeploymentSuffix: z.array(ACLActionSchema).exactOptional(),
                      proTrialOnboarding: z.array(ACLActionSchema).exactOptional(),
                      project: z.array(ACLActionSchema).exactOptional(),
                      projectDeploymentHook: z.array(ACLActionSchema).exactOptional(),
                      projectDomain: z.array(ACLActionSchema).exactOptional(),
                      projectDomainMove: z.array(ACLActionSchema).exactOptional(),
                      projectEnvVars: z.array(ACLActionSchema).exactOptional(),
                      projectEnvVarsProduction: z.array(ACLActionSchema).exactOptional(),
                      projectEnvVarsUnownedByIntegration: z.array(ACLActionSchema).exactOptional(),
                      projectIntegrationConfiguration: z.array(ACLActionSchema).exactOptional(),
                      projectLink: z.array(ACLActionSchema).exactOptional(),
                      projectMember: z.array(ACLActionSchema).exactOptional(),
                      projectProductionBranch: z.array(ACLActionSchema).exactOptional(),
                      projectProtectionBypass: z.array(ACLActionSchema).exactOptional(),
                      projectTransfer: z.array(ACLActionSchema).exactOptional(),
                      rateLimit: z.array(ACLActionSchema).exactOptional(),
                      redis: z.array(ACLActionSchema).exactOptional(),
                      remoteCaching: z.array(ACLActionSchema).exactOptional(),
                      samlConfig: z.array(ACLActionSchema).exactOptional(),
                      secret: z.array(ACLActionSchema).exactOptional(),
                      sensitiveEnvironmentVariablePolicy: z.array(ACLActionSchema).exactOptional(),
                      sharedEnvVars: z.array(ACLActionSchema).exactOptional(),
                      sharedEnvVarsProduction: z.array(ACLActionSchema).exactOptional(),
                      spendCapConfiguration: z.array(ACLActionSchema).exactOptional(),
                      spendCapState: z.array(ACLActionSchema).exactOptional(),
                      supportCase: z.array(ACLActionSchema).exactOptional(),
                      supportCaseComment: z.array(ACLActionSchema).exactOptional(),
                      team: z.array(ACLActionSchema).exactOptional(),
                      teamAccessRequest: z.array(ACLActionSchema).exactOptional(),
                      teamFellowMembership: z.array(ACLActionSchema).exactOptional(),
                      teamInvite: z.array(ACLActionSchema).exactOptional(),
                      teamInviteCode: z.array(ACLActionSchema).exactOptional(),
                      teamJoin: z.array(ACLActionSchema).exactOptional(),
                      teamOwnMembership: z.array(ACLActionSchema).exactOptional(),
                      teamOwnMembershipDisconnectSAML: z.array(ACLActionSchema).exactOptional(),
                      token: z.array(ACLActionSchema).exactOptional(),
                      usage: z.array(ACLActionSchema).exactOptional(),
                      user: z.array(ACLActionSchema).exactOptional(),
                      userConnection: z.array(ACLActionSchema).exactOptional(),
                      webAnalytics: z.array(ACLActionSchema).exactOptional(),
                      webhook: z.array(ACLActionSchema).exactOptional(),
                      'webhook-event': z.array(ACLActionSchema).exactOptional(),
                    })
                    .exactOptional(),
                  protectionBypass: z
                    .record(z.string(), z.string())
                    .meta({ description: 'Construct a type with a set of properties K of type T' })
                    .exactOptional(),
                  publicSource: z.boolean().nullable().exactOptional(),
                  rootDirectory: z.string().nullable().exactOptional(),
                  serverlessFunctionRegion: z.string().nullable().exactOptional(),
                  skipGitConnectDuringLink: z.boolean().exactOptional(),
                  sourceFilesOutsideRootDirectory: z.boolean().exactOptional(),
                  ssoProtection: z
                    .object({ deploymentType: z.enum(['preview', 'all']) })
                    .nullable()
                    .exactOptional(),
                  targets: z
                    .record(
                      z.string(),
                      z
                        .string()
                        .meta({
                          description: "An object containing the deployment's metadata",
                          examples: [{ foo: 'bar' }],
                        }),
                    )
                    .meta({
                      description: "An object containing the deployment's metadata",
                      examples: [{ foo: 'bar' }],
                    })
                    .exactOptional(),
                  transferCompletedAt: z.number().exactOptional(),
                  transferStartedAt: z.number().exactOptional(),
                  transferToAccountId: z.string().exactOptional(),
                  transferredFromAccountId: z.string().exactOptional(),
                  updatedAt: z.number().exactOptional(),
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
    validator('query', z.object({ teamId: z.string().exactOptional() })),
    validator(
      'json',
      z.strictObject({
        buildCommand: z
          .string()
          .max(256)
          .nullable()
          .meta({
            description:
              'The build command for this project. When `null` is used this value will be automatically detected',
          })
          .exactOptional(),
        commandForIgnoringBuildStep: z.string().max(256).nullable().exactOptional(),
        devCommand: z
          .string()
          .max(256)
          .nullable()
          .meta({
            description:
              'The dev command for this project. When `null` is used this value will be automatically detected',
          })
          .exactOptional(),
        environmentVariables: z
          .array(
            z.object({
              gitBranch: z
                .string()
                .max(250)
                .meta({
                  description: 'The git branch of the environment variable',
                  examples: ['feature-1'],
                })
                .exactOptional(),
              key: z.string().meta({ description: 'Name of the ENV variable' }),
              target: z
                .xor([
                  z.enum([
                    'mport("/vercel/path0/utils/env-variable-util/types").EnvTarget.Productio',
                    'mport("/vercel/path0/utils/env-variable-util/types").EnvTarget.Previe',
                    'mport("/vercel/path0/utils/env-variable-util/types").EnvTarget.Developmen',
                  ]),
                  z.array(
                    z.enum([
                      'mport("/vercel/path0/utils/env-variable-util/types").EnvTarget.Productio',
                      'mport("/vercel/path0/utils/env-variable-util/types").EnvTarget.Previe',
                      'mport("/vercel/path0/utils/env-variable-util/types").EnvTarget.Developmen',
                    ]),
                  ),
                ])
                .meta({
                  description:
                    'Deployment Target or Targets in which the ENV variable will be used',
                }),
              type: z
                .enum(['system', 'secret', 'encrypted', 'plain'])
                .meta({ description: 'Type of the ENV variable' })
                .exactOptional(),
              value: z.string().meta({ description: 'Value for the ENV variable' }),
            }),
          )
          .meta({ description: 'Collection of ENV Variables the Project will use' })
          .exactOptional(),
        framework: z
          .union([
            z.literal(null),
            z.literal('blitzjs'),
            z.literal('nextjs'),
            z.literal('gatsby'),
            z.literal('remix'),
            z.literal('astro'),
            z.literal('hexo'),
            z.literal('eleventy'),
            z.literal('docusaurus-2'),
            z.literal('docusaurus'),
            z.literal('preact'),
            z.literal('solidstart'),
            z.literal('dojo'),
            z.literal('ember'),
            z.literal('vue'),
            z.literal('scully'),
            z.literal('ionic-angular'),
            z.literal('angular'),
            z.literal('polymer'),
            z.literal('svelte'),
            z.literal('sveltekit'),
            z.literal('sveltekit-1'),
            z.literal('ionic-react'),
            z.literal('create-react-app'),
            z.literal('gridsome'),
            z.literal('umijs'),
            z.literal('sapper'),
            z.literal('saber'),
            z.literal('stencil'),
            z.literal('nuxtjs'),
            z.literal('redwoodjs'),
            z.literal('hugo'),
            z.literal('jekyll'),
            z.literal('brunch'),
            z.literal('middleman'),
            z.literal('zola'),
            z.literal('hydrogen'),
            z.literal('vite'),
            z.literal('vitepress'),
            z.literal('vuepress'),
            z.literal('parcel'),
            z.literal('sanity'),
          ])
          .meta({
            description:
              'The framework that is being used for this project. When `null` is used no framework is selected',
          })
          .exactOptional(),
        gitRepository: z
          .object({
            repo: z
              .string()
              .meta({
                description: 'The name of the git repository. For example: \\"vercel/next.js\\"',
              }),
            type: z
              .enum(['github', 'gitlab', 'bitbucket'])
              .meta({ description: 'The Git Provider of the repository' }),
          })
          .meta({
            description:
              'The Git Repository that will be connected to the project. When this is defined, any pushes to the specified connected Git Repository will be automatically deployed',
          })
          .exactOptional(),
        installCommand: z
          .string()
          .max(256)
          .nullable()
          .meta({
            description:
              'The install command for this project. When `null` is used this value will be automatically detected',
          })
          .exactOptional(),
        name: z
          .string()
          .regex(/^[a-z0-9]([a-z0-9]|-[a-z0-9])*$/)
          .max(100)
          .meta({ description: 'The desired name for the project', examples: ['a-project-name'] }),
        outputDirectory: z
          .string()
          .max(256)
          .nullable()
          .meta({
            description:
              'The output directory of the project. When `null` is used this value will be automatically detected',
          })
          .exactOptional(),
        publicSource: z
          .boolean()
          .nullable()
          .meta({
            description:
              'Specifies whether the source code and logs of the deployments for this project should be public or not',
          })
          .exactOptional(),
        rootDirectory: z
          .string()
          .max(256)
          .nullable()
          .meta({
            description:
              'The name of a directory or relative path to the source code of your project. When `null` is used it will default to the project root',
          })
          .exactOptional(),
        serverlessFunctionRegion: z
          .string()
          .max(4)
          .nullable()
          .meta({ description: 'The region to deploy Serverless Functions in this project' })
          .exactOptional(),
        skipGitConnectDuringLink: z
          .boolean()
          .meta({
            description:
              'Opts-out of the message prompting a CLI user to connect a Git repository in `vercel link`.',
            deprecated: true,
          })
          .exactOptional(),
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
                z.object({
                  accountId: z.string(),
                  analytics: z
                    .object({
                      canceledAt: z.number().nullable(),
                      disabledAt: z.number(),
                      enabledAt: z.number(),
                      id: z.string(),
                      paidAt: z.number().exactOptional(),
                      sampleRatePercent: z.number().nullable().exactOptional(),
                      spendLimitInDollars: z.number().nullable().exactOptional(),
                    })
                    .exactOptional(),
                  autoExposeSystemEnvs: z.boolean().exactOptional(),
                  buildCommand: z.string().nullable().exactOptional(),
                  commandForIgnoringBuildStep: z.string().nullable().exactOptional(),
                  connectConfigurationId: z.string().nullable().exactOptional(),
                  createdAt: z.number().exactOptional(),
                  devCommand: z.string().nullable().exactOptional(),
                  directoryListing: z.boolean(),
                  enablePreviewFeedback: z.boolean().nullable().exactOptional(),
                  env: z
                    .array(
                      z.object({
                        configurationId: z.string().nullable().exactOptional(),
                        createdAt: z.number().exactOptional(),
                        createdBy: z.string().nullable().exactOptional(),
                        decrypted: z
                          .boolean()
                          .meta({ description: 'Whether `value` is decrypted.' })
                          .exactOptional(),
                        edgeConfigId: z.string().nullable().exactOptional(),
                        edgeConfigTokenId: z.string().nullable().exactOptional(),
                        gitBranch: z.string().exactOptional(),
                        id: z.string().exactOptional(),
                        key: z.string(),
                        target: z
                          .xor([
                            z.array(
                              z.enum([
                                'production',
                                'preview',
                                'development',
                                'preview',
                                'development',
                              ]),
                            ),
                            z.enum([
                              'production',
                              'preview',
                              'development',
                              'preview',
                              'development',
                            ]),
                          ])
                          .exactOptional(),
                        type: z.enum(['secret', 'system', 'encrypted', 'plain', 'sensitive']),
                        updatedAt: z.number().exactOptional(),
                        updatedBy: z.string().nullable().exactOptional(),
                        value: z.string(),
                      }),
                    )
                    .exactOptional(),
                  framework: z
                    .enum([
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
                    ])
                    .nullable()
                    .exactOptional(),
                  gitForkProtection: z.boolean().exactOptional(),
                  hasFloatingAliases: z.boolean().exactOptional(),
                  id: z.string(),
                  installCommand: z.string().nullable().exactOptional(),
                  lastRollbackTarget: z
                    .object({
                      fromDeploymentId: z.string(),
                      jobStatus: z.enum([
                        'succeeded',
                        'failed',
                        'skipped',
                        'pending',
                        'in-progress',
                      ]),
                      requestedAt: z.number(),
                      toDeploymentId: z.string(),
                    })
                    .nullable()
                    .exactOptional(),
                  latestDeployments: z
                    .array(
                      z.object({
                        alias: z.array(z.string()).exactOptional(),
                        aliasAssigned: z.xor([z.number(), z.boolean()]).nullable().exactOptional(),
                        aliasError: z
                          .object({ code: z.string(), message: z.string() })
                          .nullable()
                          .exactOptional(),
                        aliasFinal: z.string().nullable().exactOptional(),
                        automaticAliases: z.array(z.string()).exactOptional(),
                        buildingAt: z.number().exactOptional(),
                        builds: z
                          .array(
                            z.object({
                              dest: z.string().exactOptional(),
                              src: z.string().exactOptional(),
                              use: z.string(),
                            }),
                          )
                          .exactOptional(),
                        checksConclusion: z
                          .enum(['succeeded', 'failed', 'skipped', 'canceled'])
                          .exactOptional(),
                        checksState: z.enum(['registered', 'running', 'completed']).exactOptional(),
                        createdAt: z.number(),
                        createdIn: z.string(),
                        creator: z
                          .object({
                            email: z.string(),
                            githubLogin: z.string().exactOptional(),
                            gitlabLogin: z.string().exactOptional(),
                            uid: z.string(),
                            username: z.string(),
                          })
                          .nullable(),
                        deploymentHostname: z.string(),
                        forced: z.boolean().exactOptional(),
                        id: z.string(),
                        meta: z
                          .record(z.string(), z.string())
                          .meta({
                            description: 'Construct a type with a set of properties K of type T',
                          })
                          .exactOptional(),
                        monorepoManager: z.string().nullable().exactOptional(),
                        name: z.string(),
                        plan: z.enum(['hobby', 'enterprise', 'pro', 'oss']),
                        previewCommentsEnabled: z
                          .boolean()
                          .meta({
                            description:
                              'Whether or not preview comments are enabled for the deployment',
                            examples: [false],
                          })
                          .exactOptional(),
                        private: z.boolean(),
                        readyAt: z.number().exactOptional(),
                        readyState: z.enum([
                          'BUILDING',
                          'ERROR',
                          'INITIALIZING',
                          'QUEUED',
                          'READY',
                          'CANCELED',
                        ]),
                        requestedAt: z.number().exactOptional(),
                        target: z.string().nullable().exactOptional(),
                        teamId: z.string().nullable().exactOptional(),
                        type: z.literal('LAMBDAS'),
                        url: z.string(),
                        userId: z.string(),
                        withCache: z.boolean().exactOptional(),
                      }),
                    )
                    .exactOptional(),
                  link: z
                    .xor([
                      z.object({
                        createdAt: z.number().exactOptional(),
                        deployHooks: z.array(
                          z.object({
                            createdAt: z.number().exactOptional(),
                            id: z.string(),
                            name: z.string(),
                            ref: z.string(),
                            url: z.string(),
                          }),
                        ),
                        gitCredentialId: z.string().exactOptional(),
                        org: z.string().exactOptional(),
                        productionBranch: z.string().exactOptional(),
                        repo: z.string().exactOptional(),
                        repoId: z.number().exactOptional(),
                        sourceless: z.boolean().exactOptional(),
                        type: z.literal('github').exactOptional(),
                        updatedAt: z.number().exactOptional(),
                      }),
                      z.object({
                        createdAt: z.number().exactOptional(),
                        deployHooks: z.array(
                          z.object({
                            createdAt: z.number().exactOptional(),
                            id: z.string(),
                            name: z.string(),
                            ref: z.string(),
                            url: z.string(),
                          }),
                        ),
                        gitCredentialId: z.string().exactOptional(),
                        productionBranch: z.string().exactOptional(),
                        projectId: z.string().exactOptional(),
                        projectName: z.string().exactOptional(),
                        projectNameWithNamespace: z.string().exactOptional(),
                        projectNamespace: z.string().exactOptional(),
                        projectUrl: z.string().exactOptional(),
                        sourceless: z.boolean().exactOptional(),
                        type: z.literal('gitlab').exactOptional(),
                        updatedAt: z.number().exactOptional(),
                      }),
                      z.object({
                        createdAt: z.number().exactOptional(),
                        deployHooks: z.array(
                          z.object({
                            createdAt: z.number().exactOptional(),
                            id: z.string(),
                            name: z.string(),
                            ref: z.string(),
                            url: z.string(),
                          }),
                        ),
                        gitCredentialId: z.string().exactOptional(),
                        name: z.string().exactOptional(),
                        owner: z.string().exactOptional(),
                        productionBranch: z.string().exactOptional(),
                        slug: z.string().exactOptional(),
                        sourceless: z.boolean().exactOptional(),
                        type: z.literal('bitbucket').exactOptional(),
                        updatedAt: z.number().exactOptional(),
                        uuid: z.string().exactOptional(),
                        workspaceUuid: z.string().exactOptional(),
                      }),
                    ])
                    .exactOptional(),
                  live: z.boolean().exactOptional(),
                  name: z.string(),
                  nodeVersion: z.enum(['18.x', '16.x', '14.x', '12.x', '10.x']),
                  outputDirectory: z.string().nullable().exactOptional(),
                  passwordProtection: z
                    .object({ deploymentType: z.enum(['preview', 'all']) })
                    .nullable()
                    .exactOptional(),
                  permissions: z
                    .object({
                      Monitoring: z.array(ACLActionSchema).exactOptional(),
                      aliasGlobal: z.array(ACLActionSchema).exactOptional(),
                      aliasProject: z.array(ACLActionSchema).exactOptional(),
                      aliasProtectionBypass: z.array(ACLActionSchema).exactOptional(),
                      analytics: z.array(ACLActionSchema).exactOptional(),
                      analyticsSampling: z.array(ACLActionSchema).exactOptional(),
                      analyticsUsage: z.array(ACLActionSchema).exactOptional(),
                      auditLog: z.array(ACLActionSchema).exactOptional(),
                      awsBillingIntegration: z.array(ACLActionSchema).exactOptional(),
                      billingAddress: z.array(ACLActionSchema).exactOptional(),
                      billingInformation: z.array(ACLActionSchema).exactOptional(),
                      billingInvoice: z.array(ACLActionSchema).exactOptional(),
                      billingInvoiceEmailRecipient: z.array(ACLActionSchema).exactOptional(),
                      billingInvoiceLanguage: z.array(ACLActionSchema).exactOptional(),
                      billingPlan: z.array(ACLActionSchema).exactOptional(),
                      billingPurchaseOrder: z.array(ACLActionSchema).exactOptional(),
                      billingTaxId: z.array(ACLActionSchema).exactOptional(),
                      cacheArtifact: z.array(ACLActionSchema).exactOptional(),
                      cacheArtifactUsageEvent: z.array(ACLActionSchema).exactOptional(),
                      concurrentBuilds: z.array(ACLActionSchema).exactOptional(),
                      connect: z.array(ACLActionSchema).exactOptional(),
                      connectConfiguration: z.array(ACLActionSchema).exactOptional(),
                      connectConfigurationLink: z.array(ACLActionSchema).exactOptional(),
                      deployment: z.array(ACLActionSchema).exactOptional(),
                      deploymentCheck: z.array(ACLActionSchema).exactOptional(),
                      deploymentCheckPreview: z.array(ACLActionSchema).exactOptional(),
                      deploymentPreview: z.array(ACLActionSchema).exactOptional(),
                      deploymentPrivate: z.array(ACLActionSchema).exactOptional(),
                      deploymentProductionGit: z.array(ACLActionSchema).exactOptional(),
                      deploymentRollback: z.array(ACLActionSchema).exactOptional(),
                      domain: z.array(ACLActionSchema).exactOptional(),
                      domainAcceptDelegation: z.array(ACLActionSchema).exactOptional(),
                      domainAuthCodes: z.array(ACLActionSchema).exactOptional(),
                      domainCertificate: z.array(ACLActionSchema).exactOptional(),
                      domainCheckConfig: z.array(ACLActionSchema).exactOptional(),
                      domainMove: z.array(ACLActionSchema).exactOptional(),
                      domainPurchase: z.array(ACLActionSchema).exactOptional(),
                      domainRecord: z.array(ACLActionSchema).exactOptional(),
                      domainTransferIn: z.array(ACLActionSchema).exactOptional(),
                      edgeConfig: z.array(ACLActionSchema).exactOptional(),
                      edgeConfigItem: z.array(ACLActionSchema).exactOptional(),
                      edgeConfigToken: z.array(ACLActionSchema).exactOptional(),
                      endpointVerification: z.array(ACLActionSchema).exactOptional(),
                      event: z.array(ACLActionSchema).exactOptional(),
                      fileUpload: z.array(ACLActionSchema).exactOptional(),
                      gitRepository: z.array(ACLActionSchema).exactOptional(),
                      integration: z.array(ACLActionSchema).exactOptional(),
                      integrationConfiguration: z.array(ACLActionSchema).exactOptional(),
                      integrationConfigurationProjects: z.array(ACLActionSchema).exactOptional(),
                      integrationConfigurationTransfer: z.array(ACLActionSchema).exactOptional(),
                      integrationVercelConfigurationOverride: z
                        .array(ACLActionSchema)
                        .exactOptional(),
                      job: z.array(ACLActionSchema).exactOptional(),
                      logDrain: z.array(ACLActionSchema).exactOptional(),
                      monitoringChart: z.array(ACLActionSchema).exactOptional(),
                      monitoringQuery: z.array(ACLActionSchema).exactOptional(),
                      notificationDomainConfiguration: z.array(ACLActionSchema).exactOptional(),
                      notificationDomainExpire: z.array(ACLActionSchema).exactOptional(),
                      notificationDomainMoved: z.array(ACLActionSchema).exactOptional(),
                      notificationDomainPurchase: z.array(ACLActionSchema).exactOptional(),
                      notificationDomainRenewal: z.array(ACLActionSchema).exactOptional(),
                      notificationDomainTransfer: z.array(ACLActionSchema).exactOptional(),
                      notificationDomainUnverified: z.array(ACLActionSchema).exactOptional(),
                      notificationPaymentFailed: z.array(ACLActionSchema).exactOptional(),
                      notificationSpendCap: z.array(ACLActionSchema).exactOptional(),
                      notificationUsageAlert: z.array(ACLActionSchema).exactOptional(),
                      openTelemetryEndpoint: z.array(ACLActionSchema).exactOptional(),
                      passwordProtection: z.array(ACLActionSchema).exactOptional(),
                      paymentMethod: z.array(ACLActionSchema).exactOptional(),
                      permissions: z.array(ACLActionSchema).exactOptional(),
                      previewDeploymentSuffix: z.array(ACLActionSchema).exactOptional(),
                      proTrialOnboarding: z.array(ACLActionSchema).exactOptional(),
                      project: z.array(ACLActionSchema).exactOptional(),
                      projectDeploymentHook: z.array(ACLActionSchema).exactOptional(),
                      projectDomain: z.array(ACLActionSchema).exactOptional(),
                      projectDomainMove: z.array(ACLActionSchema).exactOptional(),
                      projectEnvVars: z.array(ACLActionSchema).exactOptional(),
                      projectEnvVarsProduction: z.array(ACLActionSchema).exactOptional(),
                      projectEnvVarsUnownedByIntegration: z.array(ACLActionSchema).exactOptional(),
                      projectIntegrationConfiguration: z.array(ACLActionSchema).exactOptional(),
                      projectLink: z.array(ACLActionSchema).exactOptional(),
                      projectMember: z.array(ACLActionSchema).exactOptional(),
                      projectProductionBranch: z.array(ACLActionSchema).exactOptional(),
                      projectProtectionBypass: z.array(ACLActionSchema).exactOptional(),
                      projectTransfer: z.array(ACLActionSchema).exactOptional(),
                      rateLimit: z.array(ACLActionSchema).exactOptional(),
                      redis: z.array(ACLActionSchema).exactOptional(),
                      remoteCaching: z.array(ACLActionSchema).exactOptional(),
                      samlConfig: z.array(ACLActionSchema).exactOptional(),
                      secret: z.array(ACLActionSchema).exactOptional(),
                      sensitiveEnvironmentVariablePolicy: z.array(ACLActionSchema).exactOptional(),
                      sharedEnvVars: z.array(ACLActionSchema).exactOptional(),
                      sharedEnvVarsProduction: z.array(ACLActionSchema).exactOptional(),
                      spendCapConfiguration: z.array(ACLActionSchema).exactOptional(),
                      spendCapState: z.array(ACLActionSchema).exactOptional(),
                      supportCase: z.array(ACLActionSchema).exactOptional(),
                      supportCaseComment: z.array(ACLActionSchema).exactOptional(),
                      team: z.array(ACLActionSchema).exactOptional(),
                      teamAccessRequest: z.array(ACLActionSchema).exactOptional(),
                      teamFellowMembership: z.array(ACLActionSchema).exactOptional(),
                      teamInvite: z.array(ACLActionSchema).exactOptional(),
                      teamInviteCode: z.array(ACLActionSchema).exactOptional(),
                      teamJoin: z.array(ACLActionSchema).exactOptional(),
                      teamOwnMembership: z.array(ACLActionSchema).exactOptional(),
                      teamOwnMembershipDisconnectSAML: z.array(ACLActionSchema).exactOptional(),
                      token: z.array(ACLActionSchema).exactOptional(),
                      usage: z.array(ACLActionSchema).exactOptional(),
                      user: z.array(ACLActionSchema).exactOptional(),
                      userConnection: z.array(ACLActionSchema).exactOptional(),
                      webAnalytics: z.array(ACLActionSchema).exactOptional(),
                      webhook: z.array(ACLActionSchema).exactOptional(),
                      'webhook-event': z.array(ACLActionSchema).exactOptional(),
                    })
                    .exactOptional(),
                  protectionBypass: z
                    .record(z.string(), z.string())
                    .meta({ description: 'Construct a type with a set of properties K of type T' })
                    .exactOptional(),
                  publicSource: z.boolean().nullable().exactOptional(),
                  rootDirectory: z.string().nullable().exactOptional(),
                  serverlessFunctionRegion: z.string().nullable().exactOptional(),
                  skipGitConnectDuringLink: z.boolean().exactOptional(),
                  sourceFilesOutsideRootDirectory: z.boolean().exactOptional(),
                  ssoProtection: z
                    .object({ deploymentType: z.enum(['preview', 'all']) })
                    .nullable()
                    .exactOptional(),
                  targets: z
                    .record(
                      z.string(),
                      z
                        .string()
                        .meta({
                          description: "An object containing the deployment's metadata",
                          examples: [{ foo: 'bar' }],
                        }),
                    )
                    .meta({
                      description: "An object containing the deployment's metadata",
                      examples: [{ foo: 'bar' }],
                    })
                    .exactOptional(),
                  transferCompletedAt: z.number().exactOptional(),
                  transferStartedAt: z.number().exactOptional(),
                  transferToAccountId: z.string().exactOptional(),
                  transferredFromAccountId: z.string().exactOptional(),
                  updatedAt: z.number().exactOptional(),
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
      z.object({
        idOrName: z
          .union([z.string(), z.stringbool()])
          .meta({ description: 'The unique project identifier or the project name' }),
      }),
    ),
    validator('query', z.object({ teamId: z.string().exactOptional() })),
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
      z.object({
        idOrName: z
          .string()
          .meta({
            description: 'The unique project identifier or the project name',
            examples: ['prj_12HKQaOmR5t5Uy6vdcQsNIiZgHGB'],
          }),
      }),
    ),
    validator('query', z.object({ teamId: z.string().exactOptional() })),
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
                z.object({
                  accountId: z.string(),
                  analytics: z
                    .object({
                      canceledAt: z.number().nullable(),
                      disabledAt: z.number(),
                      enabledAt: z.number(),
                      id: z.string(),
                      paidAt: z.number().exactOptional(),
                      sampleRatePercent: z.number().nullable().exactOptional(),
                      spendLimitInDollars: z.number().nullable().exactOptional(),
                    })
                    .exactOptional(),
                  autoExposeSystemEnvs: z.boolean().exactOptional(),
                  buildCommand: z.string().nullable().exactOptional(),
                  commandForIgnoringBuildStep: z.string().nullable().exactOptional(),
                  connectConfigurationId: z.string().nullable().exactOptional(),
                  createdAt: z.number().exactOptional(),
                  devCommand: z.string().nullable().exactOptional(),
                  directoryListing: z.boolean(),
                  enablePreviewFeedback: z.boolean().nullable().exactOptional(),
                  env: z
                    .array(
                      z.object({
                        configurationId: z.string().nullable().exactOptional(),
                        createdAt: z.number().exactOptional(),
                        createdBy: z.string().nullable().exactOptional(),
                        decrypted: z
                          .boolean()
                          .meta({ description: 'Whether `value` is decrypted.' })
                          .exactOptional(),
                        edgeConfigId: z.string().nullable().exactOptional(),
                        edgeConfigTokenId: z.string().nullable().exactOptional(),
                        gitBranch: z.string().exactOptional(),
                        id: z.string().exactOptional(),
                        key: z.string(),
                        target: z
                          .xor([
                            z.array(
                              z.enum([
                                'production',
                                'preview',
                                'development',
                                'preview',
                                'development',
                              ]),
                            ),
                            z.enum([
                              'production',
                              'preview',
                              'development',
                              'preview',
                              'development',
                            ]),
                          ])
                          .exactOptional(),
                        type: z.enum(['secret', 'system', 'encrypted', 'plain', 'sensitive']),
                        updatedAt: z.number().exactOptional(),
                        updatedBy: z.string().nullable().exactOptional(),
                        value: z.string(),
                      }),
                    )
                    .exactOptional(),
                  framework: z
                    .enum([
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
                    ])
                    .nullable()
                    .exactOptional(),
                  gitForkProtection: z.boolean().exactOptional(),
                  hasFloatingAliases: z.boolean().exactOptional(),
                  id: z.string(),
                  installCommand: z.string().nullable().exactOptional(),
                  lastRollbackTarget: z
                    .object({
                      fromDeploymentId: z.string(),
                      jobStatus: z.enum([
                        'succeeded',
                        'failed',
                        'skipped',
                        'pending',
                        'in-progress',
                      ]),
                      requestedAt: z.number(),
                      toDeploymentId: z.string(),
                    })
                    .nullable()
                    .exactOptional(),
                  latestDeployments: z
                    .array(
                      z.object({
                        alias: z.array(z.string()).exactOptional(),
                        aliasAssigned: z.xor([z.number(), z.boolean()]).nullable().exactOptional(),
                        aliasError: z
                          .object({ code: z.string(), message: z.string() })
                          .nullable()
                          .exactOptional(),
                        aliasFinal: z.string().nullable().exactOptional(),
                        automaticAliases: z.array(z.string()).exactOptional(),
                        buildingAt: z.number().exactOptional(),
                        builds: z
                          .array(
                            z.object({
                              dest: z.string().exactOptional(),
                              src: z.string().exactOptional(),
                              use: z.string(),
                            }),
                          )
                          .exactOptional(),
                        checksConclusion: z
                          .enum(['succeeded', 'failed', 'skipped', 'canceled'])
                          .exactOptional(),
                        checksState: z.enum(['registered', 'running', 'completed']).exactOptional(),
                        createdAt: z.number(),
                        createdIn: z.string(),
                        creator: z
                          .object({
                            email: z.string(),
                            githubLogin: z.string().exactOptional(),
                            gitlabLogin: z.string().exactOptional(),
                            uid: z.string(),
                            username: z.string(),
                          })
                          .nullable(),
                        deploymentHostname: z.string(),
                        forced: z.boolean().exactOptional(),
                        id: z.string(),
                        meta: z
                          .record(z.string(), z.string())
                          .meta({
                            description: 'Construct a type with a set of properties K of type T',
                          })
                          .exactOptional(),
                        monorepoManager: z.string().nullable().exactOptional(),
                        name: z.string(),
                        plan: z.enum(['hobby', 'enterprise', 'pro', 'oss']),
                        previewCommentsEnabled: z
                          .boolean()
                          .meta({
                            description:
                              'Whether or not preview comments are enabled for the deployment',
                            examples: [false],
                          })
                          .exactOptional(),
                        private: z.boolean(),
                        readyAt: z.number().exactOptional(),
                        readyState: z.enum([
                          'BUILDING',
                          'ERROR',
                          'INITIALIZING',
                          'QUEUED',
                          'READY',
                          'CANCELED',
                        ]),
                        requestedAt: z.number().exactOptional(),
                        target: z.string().nullable().exactOptional(),
                        teamId: z.string().nullable().exactOptional(),
                        type: z.literal('LAMBDAS'),
                        url: z.string(),
                        userId: z.string(),
                        withCache: z.boolean().exactOptional(),
                      }),
                    )
                    .exactOptional(),
                  link: z
                    .xor([
                      z.object({
                        createdAt: z.number().exactOptional(),
                        deployHooks: z.array(
                          z.object({
                            createdAt: z.number().exactOptional(),
                            id: z.string(),
                            name: z.string(),
                            ref: z.string(),
                            url: z.string(),
                          }),
                        ),
                        gitCredentialId: z.string().exactOptional(),
                        org: z.string().exactOptional(),
                        productionBranch: z.string().exactOptional(),
                        repo: z.string().exactOptional(),
                        repoId: z.number().exactOptional(),
                        sourceless: z.boolean().exactOptional(),
                        type: z.literal('github').exactOptional(),
                        updatedAt: z.number().exactOptional(),
                      }),
                      z.object({
                        createdAt: z.number().exactOptional(),
                        deployHooks: z.array(
                          z.object({
                            createdAt: z.number().exactOptional(),
                            id: z.string(),
                            name: z.string(),
                            ref: z.string(),
                            url: z.string(),
                          }),
                        ),
                        gitCredentialId: z.string().exactOptional(),
                        productionBranch: z.string().exactOptional(),
                        projectId: z.string().exactOptional(),
                        projectName: z.string().exactOptional(),
                        projectNameWithNamespace: z.string().exactOptional(),
                        projectNamespace: z.string().exactOptional(),
                        projectUrl: z.string().exactOptional(),
                        sourceless: z.boolean().exactOptional(),
                        type: z.literal('gitlab').exactOptional(),
                        updatedAt: z.number().exactOptional(),
                      }),
                      z.object({
                        createdAt: z.number().exactOptional(),
                        deployHooks: z.array(
                          z.object({
                            createdAt: z.number().exactOptional(),
                            id: z.string(),
                            name: z.string(),
                            ref: z.string(),
                            url: z.string(),
                          }),
                        ),
                        gitCredentialId: z.string().exactOptional(),
                        name: z.string().exactOptional(),
                        owner: z.string().exactOptional(),
                        productionBranch: z.string().exactOptional(),
                        slug: z.string().exactOptional(),
                        sourceless: z.boolean().exactOptional(),
                        type: z.literal('bitbucket').exactOptional(),
                        updatedAt: z.number().exactOptional(),
                        uuid: z.string().exactOptional(),
                        workspaceUuid: z.string().exactOptional(),
                      }),
                    ])
                    .exactOptional(),
                  live: z.boolean().exactOptional(),
                  name: z.string(),
                  nodeVersion: z.enum(['18.x', '16.x', '14.x', '12.x', '10.x']),
                  outputDirectory: z.string().nullable().exactOptional(),
                  passwordProtection: z
                    .object({ deploymentType: z.enum(['all', 'preview']) })
                    .nullable()
                    .exactOptional(),
                  permissions: z
                    .object({
                      Monitoring: z.array(ACLActionSchema).exactOptional(),
                      aliasGlobal: z.array(ACLActionSchema).exactOptional(),
                      aliasProject: z.array(ACLActionSchema).exactOptional(),
                      aliasProtectionBypass: z.array(ACLActionSchema).exactOptional(),
                      analytics: z.array(ACLActionSchema).exactOptional(),
                      analyticsSampling: z.array(ACLActionSchema).exactOptional(),
                      analyticsUsage: z.array(ACLActionSchema).exactOptional(),
                      auditLog: z.array(ACLActionSchema).exactOptional(),
                      awsBillingIntegration: z.array(ACLActionSchema).exactOptional(),
                      billingAddress: z.array(ACLActionSchema).exactOptional(),
                      billingInformation: z.array(ACLActionSchema).exactOptional(),
                      billingInvoice: z.array(ACLActionSchema).exactOptional(),
                      billingInvoiceEmailRecipient: z.array(ACLActionSchema).exactOptional(),
                      billingInvoiceLanguage: z.array(ACLActionSchema).exactOptional(),
                      billingPlan: z.array(ACLActionSchema).exactOptional(),
                      billingPurchaseOrder: z.array(ACLActionSchema).exactOptional(),
                      billingTaxId: z.array(ACLActionSchema).exactOptional(),
                      cacheArtifact: z.array(ACLActionSchema).exactOptional(),
                      cacheArtifactUsageEvent: z.array(ACLActionSchema).exactOptional(),
                      concurrentBuilds: z.array(ACLActionSchema).exactOptional(),
                      connect: z.array(ACLActionSchema).exactOptional(),
                      connectConfiguration: z.array(ACLActionSchema).exactOptional(),
                      connectConfigurationLink: z.array(ACLActionSchema).exactOptional(),
                      deployment: z.array(ACLActionSchema).exactOptional(),
                      deploymentCheck: z.array(ACLActionSchema).exactOptional(),
                      deploymentCheckPreview: z.array(ACLActionSchema).exactOptional(),
                      deploymentPreview: z.array(ACLActionSchema).exactOptional(),
                      deploymentPrivate: z.array(ACLActionSchema).exactOptional(),
                      deploymentProductionGit: z.array(ACLActionSchema).exactOptional(),
                      deploymentRollback: z.array(ACLActionSchema).exactOptional(),
                      domain: z.array(ACLActionSchema).exactOptional(),
                      domainAcceptDelegation: z.array(ACLActionSchema).exactOptional(),
                      domainAuthCodes: z.array(ACLActionSchema).exactOptional(),
                      domainCertificate: z.array(ACLActionSchema).exactOptional(),
                      domainCheckConfig: z.array(ACLActionSchema).exactOptional(),
                      domainMove: z.array(ACLActionSchema).exactOptional(),
                      domainPurchase: z.array(ACLActionSchema).exactOptional(),
                      domainRecord: z.array(ACLActionSchema).exactOptional(),
                      domainTransferIn: z.array(ACLActionSchema).exactOptional(),
                      edgeConfig: z.array(ACLActionSchema).exactOptional(),
                      edgeConfigItem: z.array(ACLActionSchema).exactOptional(),
                      edgeConfigToken: z.array(ACLActionSchema).exactOptional(),
                      endpointVerification: z.array(ACLActionSchema).exactOptional(),
                      event: z.array(ACLActionSchema).exactOptional(),
                      fileUpload: z.array(ACLActionSchema).exactOptional(),
                      gitRepository: z.array(ACLActionSchema).exactOptional(),
                      integration: z.array(ACLActionSchema).exactOptional(),
                      integrationConfiguration: z.array(ACLActionSchema).exactOptional(),
                      integrationConfigurationProjects: z.array(ACLActionSchema).exactOptional(),
                      integrationConfigurationTransfer: z.array(ACLActionSchema).exactOptional(),
                      integrationVercelConfigurationOverride: z
                        .array(ACLActionSchema)
                        .exactOptional(),
                      job: z.array(ACLActionSchema).exactOptional(),
                      logDrain: z.array(ACLActionSchema).exactOptional(),
                      monitoringChart: z.array(ACLActionSchema).exactOptional(),
                      monitoringQuery: z.array(ACLActionSchema).exactOptional(),
                      notificationDomainConfiguration: z.array(ACLActionSchema).exactOptional(),
                      notificationDomainExpire: z.array(ACLActionSchema).exactOptional(),
                      notificationDomainMoved: z.array(ACLActionSchema).exactOptional(),
                      notificationDomainPurchase: z.array(ACLActionSchema).exactOptional(),
                      notificationDomainRenewal: z.array(ACLActionSchema).exactOptional(),
                      notificationDomainTransfer: z.array(ACLActionSchema).exactOptional(),
                      notificationDomainUnverified: z.array(ACLActionSchema).exactOptional(),
                      notificationPaymentFailed: z.array(ACLActionSchema).exactOptional(),
                      notificationSpendCap: z.array(ACLActionSchema).exactOptional(),
                      notificationUsageAlert: z.array(ACLActionSchema).exactOptional(),
                      openTelemetryEndpoint: z.array(ACLActionSchema).exactOptional(),
                      passwordProtection: z.array(ACLActionSchema).exactOptional(),
                      paymentMethod: z.array(ACLActionSchema).exactOptional(),
                      permissions: z.array(ACLActionSchema).exactOptional(),
                      previewDeploymentSuffix: z.array(ACLActionSchema).exactOptional(),
                      proTrialOnboarding: z.array(ACLActionSchema).exactOptional(),
                      project: z.array(ACLActionSchema).exactOptional(),
                      projectDeploymentHook: z.array(ACLActionSchema).exactOptional(),
                      projectDomain: z.array(ACLActionSchema).exactOptional(),
                      projectDomainMove: z.array(ACLActionSchema).exactOptional(),
                      projectEnvVars: z.array(ACLActionSchema).exactOptional(),
                      projectEnvVarsProduction: z.array(ACLActionSchema).exactOptional(),
                      projectEnvVarsUnownedByIntegration: z.array(ACLActionSchema).exactOptional(),
                      projectIntegrationConfiguration: z.array(ACLActionSchema).exactOptional(),
                      projectLink: z.array(ACLActionSchema).exactOptional(),
                      projectMember: z.array(ACLActionSchema).exactOptional(),
                      projectProductionBranch: z.array(ACLActionSchema).exactOptional(),
                      projectProtectionBypass: z.array(ACLActionSchema).exactOptional(),
                      projectTransfer: z.array(ACLActionSchema).exactOptional(),
                      rateLimit: z.array(ACLActionSchema).exactOptional(),
                      redis: z.array(ACLActionSchema).exactOptional(),
                      remoteCaching: z.array(ACLActionSchema).exactOptional(),
                      samlConfig: z.array(ACLActionSchema).exactOptional(),
                      secret: z.array(ACLActionSchema).exactOptional(),
                      sensitiveEnvironmentVariablePolicy: z.array(ACLActionSchema).exactOptional(),
                      sharedEnvVars: z.array(ACLActionSchema).exactOptional(),
                      sharedEnvVarsProduction: z.array(ACLActionSchema).exactOptional(),
                      spendCapConfiguration: z.array(ACLActionSchema).exactOptional(),
                      spendCapState: z.array(ACLActionSchema).exactOptional(),
                      supportCase: z.array(ACLActionSchema).exactOptional(),
                      supportCaseComment: z.array(ACLActionSchema).exactOptional(),
                      team: z.array(ACLActionSchema).exactOptional(),
                      teamAccessRequest: z.array(ACLActionSchema).exactOptional(),
                      teamFellowMembership: z.array(ACLActionSchema).exactOptional(),
                      teamInvite: z.array(ACLActionSchema).exactOptional(),
                      teamInviteCode: z.array(ACLActionSchema).exactOptional(),
                      teamJoin: z.array(ACLActionSchema).exactOptional(),
                      teamOwnMembership: z.array(ACLActionSchema).exactOptional(),
                      teamOwnMembershipDisconnectSAML: z.array(ACLActionSchema).exactOptional(),
                      token: z.array(ACLActionSchema).exactOptional(),
                      usage: z.array(ACLActionSchema).exactOptional(),
                      user: z.array(ACLActionSchema).exactOptional(),
                      userConnection: z.array(ACLActionSchema).exactOptional(),
                      webAnalytics: z.array(ACLActionSchema).exactOptional(),
                      webhook: z.array(ACLActionSchema).exactOptional(),
                      'webhook-event': z.array(ACLActionSchema).exactOptional(),
                    })
                    .exactOptional(),
                  protectionBypass: z
                    .record(z.string(), z.string())
                    .meta({ description: 'Construct a type with a set of properties K of type T' })
                    .exactOptional(),
                  publicSource: z.boolean().nullable().exactOptional(),
                  rootDirectory: z.string().nullable().exactOptional(),
                  serverlessFunctionRegion: z.string().nullable().exactOptional(),
                  skipGitConnectDuringLink: z.boolean().exactOptional(),
                  sourceFilesOutsideRootDirectory: z.boolean().exactOptional(),
                  ssoProtection: z
                    .object({ deploymentType: z.enum(['all', 'preview']) })
                    .nullable()
                    .exactOptional(),
                  targets: z
                    .record(
                      z.string(),
                      z
                        .string()
                        .meta({
                          description: "An object containing the deployment's metadata",
                          examples: [{ foo: 'bar' }],
                        }),
                    )
                    .meta({
                      description: "An object containing the deployment's metadata",
                      examples: [{ foo: 'bar' }],
                    })
                    .exactOptional(),
                  transferCompletedAt: z.number().exactOptional(),
                  transferStartedAt: z.number().exactOptional(),
                  transferToAccountId: z.string().exactOptional(),
                  transferredFromAccountId: z.string().exactOptional(),
                  updatedAt: z.number().exactOptional(),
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
      z.object({
        idOrName: z
          .string()
          .meta({
            description: 'The unique project identifier or the project name',
            examples: ['prj_12HKQaOmR5t5Uy6vdcQsNIiZgHGB'],
          }),
      }),
    ),
    validator('query', z.object({ teamId: z.string().exactOptional() })),
    validator(
      'json',
      z.strictObject({
        autoExposeSystemEnvs: z.boolean().exactOptional(),
        buildCommand: z
          .string()
          .max(256)
          .nullable()
          .meta({
            description:
              'The build command for this project. When `null` is used this value will be automatically detected',
          })
          .exactOptional(),
        commandForIgnoringBuildStep: z.string().max(256).nullable().exactOptional(),
        devCommand: z
          .string()
          .max(256)
          .nullable()
          .meta({
            description:
              'The dev command for this project. When `null` is used this value will be automatically detected',
          })
          .exactOptional(),
        directoryListing: z.boolean().exactOptional(),
        enablePreviewFeedback: z
          .boolean()
          .nullable()
          .meta({ description: 'Opt-in to Preview comments on the project level' })
          .exactOptional(),
        framework: z
          .enum([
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
          ])
          .nullable()
          .meta({
            description:
              'The framework that is being used for this project. When `null` is used no framework is selected',
          })
          .exactOptional(),
        gitForkProtection: z
          .boolean()
          .meta({
            description:
              "Specifies whether PRs from Git forks should require a team member's authorization before it can be deployed",
          })
          .exactOptional(),
        installCommand: z
          .string()
          .max(256)
          .nullable()
          .meta({
            description:
              'The install command for this project. When `null` is used this value will be automatically detected',
          })
          .exactOptional(),
        name: z
          .string()
          .regex(/^[a-z0-9]([a-z0-9]|-[a-z0-9])*$/)
          .max(100)
          .meta({ description: 'The desired name for the project', examples: ['a-project-name'] })
          .exactOptional(),
        nodeVersion: z.enum(['18.x', '16.x', '14.x', '12.x', '10.x']).exactOptional(),
        outputDirectory: z
          .string()
          .max(256)
          .nullable()
          .meta({
            description:
              'The output directory of the project. When `null` is used this value will be automatically detected',
          })
          .exactOptional(),
        passwordProtection: z
          .strictObject({
            deploymentType: z
              .enum(['all', 'preview'])
              .meta({
                description:
                  'Specify if the password will apply to every Deployment Target or just Preview',
              }),
            password: z
              .string()
              .max(72)
              .nullable()
              .meta({
                description: 'The password that will be used to protect Project Deployments',
              })
              .exactOptional(),
          })
          .nullable()
          .meta({ description: 'Allows to protect project deployments with a password' })
          .exactOptional(),
        publicSource: z
          .boolean()
          .nullable()
          .meta({
            description:
              'Specifies whether the source code and logs of the deployments for this project should be public or not',
          })
          .exactOptional(),
        rootDirectory: z
          .string()
          .max(256)
          .nullable()
          .meta({
            description:
              'The name of a directory or relative path to the source code of your project. When `null` is used it will default to the project root',
          })
          .exactOptional(),
        serverlessFunctionRegion: z
          .string()
          .max(4)
          .nullable()
          .meta({ description: 'The region to deploy Serverless Functions in this project' })
          .exactOptional(),
        skipGitConnectDuringLink: z
          .boolean()
          .meta({
            description:
              'Opts-out of the message prompting a CLI user to connect a Git repository in `vercel link`.',
            deprecated: true,
          })
          .exactOptional(),
        sourceFilesOutsideRootDirectory: z
          .boolean()
          .meta({
            description: 'Indicates if there are source files outside of the root directory',
          })
          .exactOptional(),
        ssoProtection: z
          .strictObject({
            deploymentType: z
              .enum(['all', 'preview'])
              .default('preview')
              .meta({
                description:
                  'Specify if the Vercel Authentication (SSO Protection) will apply to every Deployment Target or just Preview',
              }),
          })
          .nullable()
          .meta({
            description:
              'Ensures visitors to your Preview Deployments are logged into Vercel and have a minimum of Viewer access on your team',
          })
          .exactOptional(),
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
                z.object({
                  domains: z.array(
                    z.object({
                      apexName: z.string(),
                      createdAt: z.number().exactOptional(),
                      gitBranch: z.string().nullable().exactOptional(),
                      name: z.string(),
                      projectId: z.string(),
                      redirect: z.string().nullable().exactOptional(),
                      redirectStatusCode: z
                        .union([z.literal(307), z.literal(301), z.literal(302), z.literal(308)])
                        .nullable()
                        .exactOptional(),
                      updatedAt: z.number().exactOptional(),
                      verification: z
                        .array(
                          z
                            .object({
                              domain: z.string(),
                              reason: z.string(),
                              type: z.string(),
                              value: z.string(),
                            })
                            .meta({
                              description:
                                'A list of verification challenges, one of which must be completed to verify the domain for use on the project. After the challenge is complete `POST /projects/:idOrName/domains/:domain/verify` to verify the domain. Possible challenges: - If `verification.type = TXT` the `verification.domain` will be checked for a TXT record matching `verification.value`.',
                            }),
                        )
                        .meta({
                          description:
                            'A list of verification challenges, one of which must be completed to verify the domain for use on the project. After the challenge is complete `POST /projects/:idOrName/domains/:domain/verify` to verify the domain. Possible challenges: - If `verification.type = TXT` the `verification.domain` will be checked for a TXT record matching `verification.value`.',
                        })
                        .exactOptional(),
                      verified: z
                        .boolean()
                        .meta({
                          description:
                            '`true` if the domain is verified for use with the project. If `false` it will not be used as an alias on this project until the challenge in `verification` is completed.',
                        }),
                    }),
                  ),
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
      z.object({
        idOrName: z
          .union([
            z.string(),
            z.preprocess(
              (val) =>
                typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
              z.number().int(),
            ),
          ])
          .meta({ description: 'The unique project identifier or the project name' }),
      }),
    ),
    validator(
      'query',
      z.object({
        production: z
          .enum(['true', 'false'])
          .default('false')
          .meta({ description: 'Filters only production domains when set to `true`.' })
          .exactOptional(),
        gitBranch: z
          .string()
          .meta({ description: 'Filters domains based on specific branch.' })
          .exactOptional(),
        redirects: z
          .enum(['true', 'false'])
          .default('true')
          .meta({
            description:
              'Excludes redirect project domains when \\"false\\". Includes redirect project domains when \\"true\\" (default).',
          })
          .exactOptional(),
        redirect: z
          .string()
          .meta({
            description: 'Filters domains based on their redirect target.',
            examples: ['example.com'],
          })
          .exactOptional(),
        verified: z
          .enum(['true', 'false'])
          .meta({ description: 'Filters domains based on their verification status.' })
          .exactOptional(),
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.number(),
          )
          .meta({
            description: 'Maximum number of domains to list from a request (max 100).',
            examples: [20],
          })
          .exactOptional(),
        since: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.number(),
          )
          .meta({
            description: 'Get domains created after this JavaScript timestamp.',
            examples: [1609499532000],
          })
          .exactOptional(),
        until: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.number(),
          )
          .meta({
            description: 'Get domains created before this JavaScript timestamp.',
            examples: [1612264332000],
          })
          .exactOptional(),
        order: z
          .enum(['ASC', 'DESC'])
          .default('DESC')
          .meta({ description: 'Domains sort order by createdAt' })
          .exactOptional(),
        teamId: z.string().exactOptional(),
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
                z.object({
                  apexName: z.string(),
                  createdAt: z.number().exactOptional(),
                  gitBranch: z.string().nullable().exactOptional(),
                  name: z.string(),
                  projectId: z.string(),
                  redirect: z.string().nullable().exactOptional(),
                  redirectStatusCode: z
                    .union([z.literal(307), z.literal(301), z.literal(302), z.literal(308)])
                    .nullable()
                    .exactOptional(),
                  updatedAt: z.number().exactOptional(),
                  verification: z
                    .array(
                      z
                        .object({
                          domain: z.string(),
                          reason: z.string(),
                          type: z.string(),
                          value: z.string(),
                        })
                        .meta({
                          description:
                            'A list of verification challenges, one of which must be completed to verify the domain for use on the project. After the challenge is complete `POST /projects/:idOrName/domains/:domain/verify` to verify the domain. Possible challenges: - If `verification.type = TXT` the `verification.domain` will be checked for a TXT record matching `verification.value`.',
                        }),
                    )
                    .meta({
                      description:
                        'A list of verification challenges, one of which must be completed to verify the domain for use on the project. After the challenge is complete `POST /projects/:idOrName/domains/:domain/verify` to verify the domain. Possible challenges: - If `verification.type = TXT` the `verification.domain` will be checked for a TXT record matching `verification.value`.',
                    })
                    .exactOptional(),
                  verified: z
                    .boolean()
                    .meta({
                      description:
                        '`true` if the domain is verified for use with the project. If `false` it will not be used as an alias on this project until the challenge in `verification` is completed.',
                    }),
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
      z.object({
        idOrName: z
          .string()
          .meta({ description: 'The unique project identifier or the project name' }),
      }),
    ),
    validator('query', z.object({ teamId: z.string().exactOptional() })),
    validator(
      'json',
      z.object({
        gitBranch: z
          .string()
          .max(250)
          .nullable()
          .meta({ description: 'Git branch to link the project domain', examples: [null] })
          .exactOptional(),
        name: z
          .string()
          .meta({ description: 'The project domain name', examples: ['www.example.com'] }),
        redirect: z
          .string()
          .nullable()
          .meta({ description: 'Target destination domain for redirect', examples: ['foobar.com'] })
          .exactOptional(),
        redirectStatusCode: z
          .union([z.literal(301), z.literal(302), z.literal(307), z.literal(308)])
          .nullable()
          .meta({ description: 'Status code for domain redirect', examples: [307] })
          .exactOptional(),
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
                z.object({
                  apexName: z.string(),
                  createdAt: z.number().exactOptional(),
                  gitBranch: z.string().nullable().exactOptional(),
                  name: z.string(),
                  projectId: z.string(),
                  redirect: z.string().nullable().exactOptional(),
                  redirectStatusCode: z
                    .union([z.literal(307), z.literal(301), z.literal(302), z.literal(308)])
                    .nullable()
                    .exactOptional(),
                  updatedAt: z.number().exactOptional(),
                  verification: z
                    .array(
                      z
                        .object({
                          domain: z.string(),
                          reason: z.string(),
                          type: z.string(),
                          value: z.string(),
                        })
                        .meta({
                          description:
                            'A list of verification challenges, one of which must be completed to verify the domain for use on the project. After the challenge is complete `POST /projects/:idOrName/domains/:domain/verify` to verify the domain. Possible challenges: - If `verification.type = TXT` the `verification.domain` will be checked for a TXT record matching `verification.value`.',
                        }),
                    )
                    .meta({
                      description:
                        'A list of verification challenges, one of which must be completed to verify the domain for use on the project. After the challenge is complete `POST /projects/:idOrName/domains/:domain/verify` to verify the domain. Possible challenges: - If `verification.type = TXT` the `verification.domain` will be checked for a TXT record matching `verification.value`.',
                    })
                    .exactOptional(),
                  verified: z
                    .boolean()
                    .meta({
                      description:
                        '`true` if the domain is verified for use with the project. If `false` it will not be used as an alias on this project until the challenge in `verification` is completed.',
                    }),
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
      z.object({
        idOrName: z
          .string()
          .meta({ description: 'The unique project identifier or the project name' }),
        domain: z
          .string()
          .meta({ description: 'The project domain name', examples: ['www.example.com'] }),
      }),
    ),
    validator('query', z.object({ teamId: z.string().exactOptional() })),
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
          content: { 'application/json': { schema: resolver(z.object({})) } },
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
      z.object({
        idOrName: z
          .string()
          .meta({ description: 'The unique project identifier or the project name' }),
        domain: z
          .string()
          .meta({ description: 'The project domain name', examples: ['www.example.com'] }),
      }),
    ),
    validator('query', z.object({ teamId: z.string().exactOptional() })),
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
                z.object({
                  apexName: z.string(),
                  createdAt: z.number().exactOptional(),
                  gitBranch: z.string().nullable().exactOptional(),
                  name: z.string(),
                  projectId: z.string(),
                  redirect: z.string().nullable().exactOptional(),
                  redirectStatusCode: z
                    .union([z.literal(307), z.literal(301), z.literal(302), z.literal(308)])
                    .nullable()
                    .exactOptional(),
                  updatedAt: z.number().exactOptional(),
                  verification: z
                    .array(
                      z
                        .object({
                          domain: z.string(),
                          reason: z.string(),
                          type: z.string(),
                          value: z.string(),
                        })
                        .meta({
                          description:
                            'A list of verification challenges, one of which must be completed to verify the domain for use on the project. After the challenge is complete `POST /projects/:idOrName/domains/:domain/verify` to verify the domain. Possible challenges: - If `verification.type = TXT` the `verification.domain` will be checked for a TXT record matching `verification.value`.',
                        }),
                    )
                    .meta({
                      description:
                        'A list of verification challenges, one of which must be completed to verify the domain for use on the project. After the challenge is complete `POST /projects/:idOrName/domains/:domain/verify` to verify the domain. Possible challenges: - If `verification.type = TXT` the `verification.domain` will be checked for a TXT record matching `verification.value`.',
                    })
                    .exactOptional(),
                  verified: z
                    .boolean()
                    .meta({
                      description:
                        '`true` if the domain is verified for use with the project. If `false` it will not be used as an alias on this project until the challenge in `verification` is completed.',
                    }),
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
      z.object({
        idOrName: z
          .string()
          .meta({ description: 'The unique project identifier or the project name' }),
        domain: z
          .string()
          .meta({ description: 'The project domain name', examples: ['www.example.com'] }),
      }),
    ),
    validator('query', z.object({ teamId: z.string().exactOptional() })),
    validator(
      'json',
      z.object({
        gitBranch: z
          .string()
          .max(250)
          .nullable()
          .meta({ description: 'Git branch to link the project domain', examples: [null] })
          .exactOptional(),
        redirect: z
          .string()
          .nullable()
          .meta({ description: 'Target destination domain for redirect', examples: ['foobar.com'] })
          .exactOptional(),
        redirectStatusCode: z
          .union([z.literal(301), z.literal(302), z.literal(307), z.literal(308)])
          .nullable()
          .meta({ description: 'Status code for domain redirect', examples: [307] })
          .exactOptional(),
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
                z.object({
                  apexName: z.string(),
                  createdAt: z.number().exactOptional(),
                  gitBranch: z.string().nullable().exactOptional(),
                  name: z.string(),
                  projectId: z.string(),
                  redirect: z.string().nullable().exactOptional(),
                  redirectStatusCode: z
                    .union([z.literal(307), z.literal(301), z.literal(302), z.literal(308)])
                    .nullable()
                    .exactOptional(),
                  updatedAt: z.number().exactOptional(),
                  verification: z
                    .array(
                      z
                        .object({
                          domain: z.string(),
                          reason: z.string(),
                          type: z.string(),
                          value: z.string(),
                        })
                        .meta({
                          description:
                            'A list of verification challenges, one of which must be completed to verify the domain for use on the project. After the challenge is complete `POST /projects/:idOrName/domains/:domain/verify` to verify the domain. Possible challenges: - If `verification.type = TXT` the `verification.domain` will be checked for a TXT record matching `verification.value`.',
                        }),
                    )
                    .meta({
                      description:
                        'A list of verification challenges, one of which must be completed to verify the domain for use on the project. After the challenge is complete `POST /projects/:idOrName/domains/:domain/verify` to verify the domain. Possible challenges: - If `verification.type = TXT` the `verification.domain` will be checked for a TXT record matching `verification.value`.',
                    })
                    .exactOptional(),
                  verified: z
                    .boolean()
                    .meta({
                      description:
                        '`true` if the domain is verified for use with the project. If `false` it will not be used as an alias on this project until the challenge in `verification` is completed.',
                    }),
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
      z.object({
        idOrName: z
          .string()
          .meta({
            description: 'The unique project identifier or the project name',
            examples: ['prj_12HKQaOmR5t5Uy6vdcQsNIiZgHGB'],
          }),
        domain: z
          .string()
          .meta({ description: 'The domain name you want to verify', examples: ['example.com'] }),
      }),
    ),
    validator('query', z.object({ teamId: z.string().exactOptional() })),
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
                z.xor([
                  z.object({
                    configurationId: z.string().nullable().exactOptional(),
                    createdAt: z.number().exactOptional(),
                    createdBy: z.string().nullable().exactOptional(),
                    decrypted: z
                      .boolean()
                      .meta({ description: 'Whether `value` is decrypted.' })
                      .exactOptional(),
                    edgeConfigId: z.string().nullable().exactOptional(),
                    edgeConfigTokenId: z.string().nullable().exactOptional(),
                    gitBranch: z.string().exactOptional(),
                    id: z.string().exactOptional(),
                    key: z.string().exactOptional(),
                    system: z.boolean().exactOptional(),
                    target: z
                      .xor([
                        z.array(
                          z.enum([
                            'production',
                            'preview',
                            'development',
                            'preview',
                            'development',
                          ]),
                        ),
                        z.enum(['production', 'preview', 'development', 'preview', 'development']),
                      ])
                      .exactOptional(),
                    type: z
                      .enum(['secret', 'system', 'encrypted', 'plain', 'sensitive'])
                      .exactOptional(),
                    updatedAt: z.number().exactOptional(),
                    updatedBy: z.string().nullable().exactOptional(),
                    value: z.string().exactOptional(),
                  }),
                  z.object({
                    envs: z.array(
                      z.object({
                        configurationId: z.string().nullable().exactOptional(),
                        createdAt: z.number().exactOptional(),
                        createdBy: z.string().nullable().exactOptional(),
                        decrypted: z
                          .boolean()
                          .meta({ description: 'Whether `value` is decrypted.' })
                          .exactOptional(),
                        edgeConfigId: z.string().nullable().exactOptional(),
                        edgeConfigTokenId: z.string().nullable().exactOptional(),
                        gitBranch: z.string().exactOptional(),
                        id: z.string().exactOptional(),
                        key: z.string().exactOptional(),
                        system: z.boolean().exactOptional(),
                        target: z
                          .xor([
                            z.array(
                              z.enum([
                                'production',
                                'preview',
                                'development',
                                'preview',
                                'development',
                              ]),
                            ),
                            z.enum([
                              'production',
                              'preview',
                              'development',
                              'preview',
                              'development',
                            ]),
                          ])
                          .exactOptional(),
                        type: z
                          .enum(['secret', 'system', 'encrypted', 'plain', 'sensitive'])
                          .exactOptional(),
                        updatedAt: z.number().exactOptional(),
                        updatedBy: z.string().nullable().exactOptional(),
                        value: z.string().exactOptional(),
                      }),
                    ),
                    pagination: PaginationSchema,
                  }),
                  z
                    .object({
                      envs: z.array(
                        z.object({
                          configurationId: z.string().nullable().exactOptional(),
                          createdAt: z.number().exactOptional(),
                          createdBy: z.string().nullable().exactOptional(),
                          decrypted: z
                            .boolean()
                            .meta({ description: 'Whether `value` is decrypted.' })
                            .exactOptional(),
                          edgeConfigId: z.string().nullable().exactOptional(),
                          edgeConfigTokenId: z.string().nullable().exactOptional(),
                          gitBranch: z.string().exactOptional(),
                          id: z.string().exactOptional(),
                          key: z.string().exactOptional(),
                          system: z.boolean().exactOptional(),
                          target: z
                            .xor([
                              z.array(
                                z.enum([
                                  'production',
                                  'preview',
                                  'development',
                                  'preview',
                                  'development',
                                ]),
                              ),
                              z.enum([
                                'production',
                                'preview',
                                'development',
                                'preview',
                                'development',
                              ]),
                            ])
                            .exactOptional(),
                          type: z
                            .enum(['secret', 'system', 'encrypted', 'plain', 'sensitive'])
                            .exactOptional(),
                          updatedAt: z.number().exactOptional(),
                          updatedBy: z.string().nullable().exactOptional(),
                          value: z.string().exactOptional(),
                        }),
                      ),
                    })
                    .meta({
                      description: 'The list of environment variables for the given project',
                    }),
                ]),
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
      z.object({
        idOrName: z
          .string()
          .meta({
            description: 'The unique project identifier or the project name',
            examples: ['prj_XLKmu1DyR1eY7zq8UgeRKbA7yVLA'],
          }),
      }),
    ),
    validator(
      'query',
      z.object({
        gitBranch: z
          .string()
          .max(250)
          .meta({
            description:
              'If defined, the git branch of the environment variable to filter the results',
            examples: ['feature-1'],
          })
          .exactOptional(),
        decrypt: z
          .enum(['true', 'false'])
          .meta({
            description: 'If true, the environment variable value will be decrypted',
            examples: ['true'],
            deprecated: true,
          })
          .exactOptional(),
        source: z
          .string()
          .meta({
            description: 'The source that is calling the endpoint.',
            examples: ['vercel-cli:pull'],
          })
          .exactOptional(),
        teamId: z.string().exactOptional(),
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
                z.xor([
                  z.array(
                    z.object({
                      configurationId: z.string().nullable().exactOptional(),
                      createdAt: z.number().exactOptional(),
                      createdBy: z.string().nullable().exactOptional(),
                      decrypted: z
                        .boolean()
                        .meta({ description: 'Whether `value` is decrypted.' })
                        .exactOptional(),
                      edgeConfigId: z.string().nullable().exactOptional(),
                      edgeConfigTokenId: z.string().nullable().exactOptional(),
                      gitBranch: z.string().exactOptional(),
                      id: z.string().exactOptional(),
                      key: z.string(),
                      target: z
                        .xor([
                          z.array(
                            z.enum([
                              'production',
                              'preview',
                              'development',
                              'preview',
                              'development',
                              'preview',
                              'development',
                            ]),
                          ),
                          z.enum([
                            'production',
                            'preview',
                            'development',
                            'preview',
                            'development',
                            'preview',
                            'development',
                          ]),
                        ])
                        .exactOptional(),
                      type: z.enum(['secret', 'system', 'encrypted', 'plain', 'sensitive']),
                      updatedAt: z.number().exactOptional(),
                      updatedBy: z.string().nullable().exactOptional(),
                      value: z.string(),
                    }),
                  ),
                  z.object({
                    configurationId: z.string().nullable().exactOptional(),
                    createdAt: z.number().exactOptional(),
                    createdBy: z.string().nullable().exactOptional(),
                    decrypted: z
                      .boolean()
                      .meta({ description: 'Whether `value` is decrypted.' })
                      .exactOptional(),
                    edgeConfigId: z.string().nullable().exactOptional(),
                    edgeConfigTokenId: z.string().nullable().exactOptional(),
                    gitBranch: z.string().exactOptional(),
                    id: z.string().exactOptional(),
                    key: z.string(),
                    system: z.boolean().exactOptional(),
                    target: z
                      .xor([
                        z.array(
                          z.enum([
                            'production',
                            'preview',
                            'development',
                            'preview',
                            'development',
                            'preview',
                            'development',
                          ]),
                        ),
                        z.enum([
                          'production',
                          'preview',
                          'development',
                          'preview',
                          'development',
                          'preview',
                          'development',
                        ]),
                      ])
                      .exactOptional(),
                    type: z.enum(['secret', 'system', 'encrypted', 'plain', 'sensitive']),
                    updatedAt: z.number().exactOptional(),
                    updatedBy: z.string().nullable().exactOptional(),
                    value: z.string(),
                  }),
                  z.object({
                    configurationId: z.string().nullable().exactOptional(),
                    createdAt: z.number().exactOptional(),
                    createdBy: z.string().nullable().exactOptional(),
                    decrypted: z
                      .boolean()
                      .meta({ description: 'Whether `value` is decrypted.' })
                      .exactOptional(),
                    edgeConfigId: z.string().nullable().exactOptional(),
                    edgeConfigTokenId: z.string().nullable().exactOptional(),
                    gitBranch: z.string().exactOptional(),
                    id: z.string().exactOptional(),
                    key: z.string(),
                    target: z
                      .xor([
                        z.array(
                          z.enum([
                            'production',
                            'preview',
                            'development',
                            'preview',
                            'development',
                            'preview',
                            'development',
                          ]),
                        ),
                        z.enum([
                          'production',
                          'preview',
                          'development',
                          'preview',
                          'development',
                          'preview',
                          'development',
                        ]),
                      ])
                      .exactOptional(),
                    type: z.enum(['secret', 'system', 'encrypted', 'plain', 'sensitive']),
                    updatedAt: z.number().exactOptional(),
                    updatedBy: z.string().nullable().exactOptional(),
                    value: z.string(),
                  }),
                ]),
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
      z.object({
        idOrName: z
          .string()
          .meta({
            description: 'The unique project identifier or the project name',
            examples: ['prj_XLKmu1DyR1eY7zq8UgeRKbA7yVLA'],
          }),
        id: z
          .string()
          .meta({
            description: 'The unique environment variable identifier',
            examples: ['XMbOEya1gUUO1ir4'],
          }),
      }),
    ),
    validator('query', z.object({ teamId: z.string().exactOptional() })),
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
                z.object({
                  configurationId: z.string().nullable().exactOptional(),
                  createdAt: z.number().exactOptional(),
                  createdBy: z.string().nullable().exactOptional(),
                  decrypted: z
                    .boolean()
                    .meta({ description: 'Whether `value` is decrypted.' })
                    .exactOptional(),
                  edgeConfigId: z.string().nullable().exactOptional(),
                  edgeConfigTokenId: z.string().nullable().exactOptional(),
                  gitBranch: z.string().exactOptional(),
                  id: z.string().exactOptional(),
                  key: z.string(),
                  target: z
                    .xor([
                      z.array(
                        z.enum(['production', 'preview', 'development', 'preview', 'development']),
                      ),
                      z.enum(['production', 'preview', 'development', 'preview', 'development']),
                    ])
                    .exactOptional(),
                  type: z.enum(['system', 'encrypted', 'plain', 'sensitive', 'secret']),
                  updatedAt: z.number().exactOptional(),
                  updatedBy: z.string().nullable().exactOptional(),
                  value: z.string(),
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
      z.object({
        idOrName: z
          .string()
          .meta({
            description: 'The unique project identifier or the project name',
            examples: ['prj_XLKmu1DyR1eY7zq8UgeRKbA7yVLA'],
          }),
        id: z
          .string()
          .meta({
            description: 'The unique environment variable identifier',
            examples: ['XMbOEya1gUUO1ir4'],
          }),
      }),
    ),
    validator('query', z.object({ teamId: z.string().exactOptional() })),
    validator(
      'json',
      z.strictObject({
        gitBranch: z
          .string()
          .max(250)
          .nullable()
          .meta({
            description: 'The git branch of the environment variable',
            examples: ['feature-1'],
          })
          .exactOptional(),
        key: z
          .string()
          .meta({
            description: 'The name of the environment variable',
            examples: ['GITHUB_APP_ID'],
          })
          .exactOptional(),
        target: z
          .array(
            z.enum([
              'mport("/vercel/path0/utils/env-variable-util/types").EnvTarget.Productio',
              'mport("/vercel/path0/utils/env-variable-util/types").EnvTarget.Previe',
              'mport("/vercel/path0/utils/env-variable-util/types").EnvTarget.Developmen',
            ]),
          )
          .meta({
            description: 'The target environment of the environment variable',
            examples: [['preview']],
          })
          .exactOptional(),
        type: z
          .enum(['system', 'secret', 'encrypted', 'plain', 'sensitive'])
          .meta({ description: 'The type of environment variable', examples: ['plain'] })
          .exactOptional(),
        value: z
          .string()
          .meta({
            description: 'The value of the environment variable',
            examples: ['bkWIjbnxcvo78'],
          })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
