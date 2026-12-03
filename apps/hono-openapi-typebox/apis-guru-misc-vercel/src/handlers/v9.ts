import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Type, Codec, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
import { Compile } from 'typebox/compile'
import { ACLActionSchema, PaginationSchema } from '../components'

const toStandardSchemaV1 = <T extends TSchema>(schema: T) => {
  const validator = Compile(schema)
  return Object.assign(validator, {
    '~standard': {
      version: 1 as const,
      vendor: 'typebox',
      validate: (value: unknown) =>
        validator.Check(value)
          ? { value: validator.Decode(value) }
          : {
              issues: validator.Errors(value).map((error) => ({
                message: error.message,
                path: error.instancePath
                  .split('/')
                  .slice(1)
                  .map((key) => key.replaceAll('~1', '/').replaceAll('~0', '~')),
              })),
            },
      types: undefined as
        | { readonly input: StaticEncode<T>; readonly output: StaticDecode<T> }
        | undefined,
    },
  })
}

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
                toStandardSchemaV1(
                  Type.Object({
                    pagination: PaginationSchema,
                    projects: Type.Array(
                      Type.Object({
                        accountId: Type.String(),
                        analytics: Type.Optional(
                          Type.Object({
                            canceledAt: Type.Union([Type.Number(), Type.Null()]),
                            disabledAt: Type.Number(),
                            enabledAt: Type.Number(),
                            id: Type.String(),
                            paidAt: Type.Optional(Type.Number()),
                            sampleRatePercent: Type.Optional(
                              Type.Union([Type.Number(), Type.Null()]),
                            ),
                            spendLimitInDollars: Type.Optional(
                              Type.Union([Type.Number(), Type.Null()]),
                            ),
                          }),
                        ),
                        autoExposeSystemEnvs: Type.Optional(Type.Boolean()),
                        buildCommand: Type.Optional(Type.Union([Type.String(), Type.Null()])),
                        commandForIgnoringBuildStep: Type.Optional(
                          Type.Union([Type.String(), Type.Null()]),
                        ),
                        connectConfigurationId: Type.Optional(
                          Type.Union([Type.String(), Type.Null()]),
                        ),
                        createdAt: Type.Optional(Type.Number()),
                        devCommand: Type.Optional(Type.Union([Type.String(), Type.Null()])),
                        directoryListing: Type.Boolean(),
                        enablePreviewFeedback: Type.Optional(
                          Type.Union([Type.Boolean(), Type.Null()]),
                        ),
                        env: Type.Optional(
                          Type.Array(
                            Type.Object({
                              configurationId: Type.Optional(
                                Type.Union([Type.String(), Type.Null()]),
                              ),
                              createdAt: Type.Optional(Type.Number()),
                              createdBy: Type.Optional(Type.Union([Type.String(), Type.Null()])),
                              decrypted: Type.Optional(
                                Type.Boolean({ description: 'Whether `value` is decrypted.' }),
                              ),
                              edgeConfigId: Type.Optional(Type.Union([Type.String(), Type.Null()])),
                              edgeConfigTokenId: Type.Optional(
                                Type.Union([Type.String(), Type.Null()]),
                              ),
                              gitBranch: Type.Optional(Type.String()),
                              id: Type.Optional(Type.String()),
                              key: Type.String(),
                              target: Type.Optional(
                                Type.Union([
                                  Type.Array(
                                    Type.Union([
                                      Type.Literal('production'),
                                      Type.Literal('preview'),
                                      Type.Literal('development'),
                                      Type.Literal('preview'),
                                      Type.Literal('development'),
                                    ]),
                                  ),
                                  Type.Union([
                                    Type.Literal('production'),
                                    Type.Literal('preview'),
                                    Type.Literal('development'),
                                    Type.Literal('preview'),
                                    Type.Literal('development'),
                                  ]),
                                ]),
                              ),
                              type: Type.Union([
                                Type.Literal('secret'),
                                Type.Literal('system'),
                                Type.Literal('encrypted'),
                                Type.Literal('plain'),
                                Type.Literal('sensitive'),
                              ]),
                              updatedAt: Type.Optional(Type.Number()),
                              updatedBy: Type.Optional(Type.Union([Type.String(), Type.Null()])),
                              value: Type.String(),
                            }),
                          ),
                        ),
                        framework: Type.Optional(
                          Type.Union([
                            Type.Union([
                              Type.Literal('blitzjs'),
                              Type.Literal('nextjs'),
                              Type.Literal('gatsby'),
                              Type.Literal('remix'),
                              Type.Literal('astro'),
                              Type.Literal('hexo'),
                              Type.Literal('eleventy'),
                              Type.Literal('docusaurus-2'),
                              Type.Literal('docusaurus'),
                              Type.Literal('preact'),
                              Type.Literal('solidstart'),
                              Type.Literal('dojo'),
                              Type.Literal('ember'),
                              Type.Literal('vue'),
                              Type.Literal('scully'),
                              Type.Literal('ionic-angular'),
                              Type.Literal('angular'),
                              Type.Literal('polymer'),
                              Type.Literal('svelte'),
                              Type.Literal('sveltekit'),
                              Type.Literal('sveltekit-1'),
                              Type.Literal('ionic-react'),
                              Type.Literal('create-react-app'),
                              Type.Literal('gridsome'),
                              Type.Literal('umijs'),
                              Type.Literal('sapper'),
                              Type.Literal('saber'),
                              Type.Literal('stencil'),
                              Type.Literal('nuxtjs'),
                              Type.Literal('redwoodjs'),
                              Type.Literal('hugo'),
                              Type.Literal('jekyll'),
                              Type.Literal('brunch'),
                              Type.Literal('middleman'),
                              Type.Literal('zola'),
                              Type.Literal('hydrogen'),
                              Type.Literal('vite'),
                              Type.Literal('vitepress'),
                              Type.Literal('vuepress'),
                              Type.Literal('parcel'),
                              Type.Literal('sanity'),
                            ]),
                            Type.Null(),
                          ]),
                        ),
                        gitForkProtection: Type.Optional(Type.Boolean()),
                        hasFloatingAliases: Type.Optional(Type.Boolean()),
                        id: Type.String(),
                        installCommand: Type.Optional(Type.Union([Type.String(), Type.Null()])),
                        lastRollbackTarget: Type.Optional(
                          Type.Union([
                            Type.Object({
                              fromDeploymentId: Type.String(),
                              jobStatus: Type.Union([
                                Type.Literal('succeeded'),
                                Type.Literal('failed'),
                                Type.Literal('skipped'),
                                Type.Literal('pending'),
                                Type.Literal('in-progress'),
                              ]),
                              requestedAt: Type.Number(),
                              toDeploymentId: Type.String(),
                            }),
                            Type.Null(),
                          ]),
                        ),
                        latestDeployments: Type.Optional(
                          Type.Array(
                            Type.Object({
                              alias: Type.Optional(Type.Array(Type.String())),
                              aliasAssigned: Type.Optional(
                                Type.Union([
                                  Type.Union([Type.Number(), Type.Boolean()]),
                                  Type.Null(),
                                ]),
                              ),
                              aliasError: Type.Optional(
                                Type.Union([
                                  Type.Object({ code: Type.String(), message: Type.String() }),
                                  Type.Null(),
                                ]),
                              ),
                              aliasFinal: Type.Optional(Type.Union([Type.String(), Type.Null()])),
                              automaticAliases: Type.Optional(Type.Array(Type.String())),
                              buildingAt: Type.Optional(Type.Number()),
                              builds: Type.Optional(
                                Type.Array(
                                  Type.Object({
                                    dest: Type.Optional(Type.String()),
                                    src: Type.Optional(Type.String()),
                                    use: Type.String(),
                                  }),
                                ),
                              ),
                              checksConclusion: Type.Optional(
                                Type.Union([
                                  Type.Literal('succeeded'),
                                  Type.Literal('failed'),
                                  Type.Literal('skipped'),
                                  Type.Literal('canceled'),
                                ]),
                              ),
                              checksState: Type.Optional(
                                Type.Union([
                                  Type.Literal('registered'),
                                  Type.Literal('running'),
                                  Type.Literal('completed'),
                                ]),
                              ),
                              createdAt: Type.Number(),
                              createdIn: Type.String(),
                              creator: Type.Union([
                                Type.Object({
                                  email: Type.String(),
                                  githubLogin: Type.Optional(Type.String()),
                                  gitlabLogin: Type.Optional(Type.String()),
                                  uid: Type.String(),
                                  username: Type.String(),
                                }),
                                Type.Null(),
                              ]),
                              deploymentHostname: Type.String(),
                              forced: Type.Optional(Type.Boolean()),
                              id: Type.String(),
                              meta: Type.Optional(
                                Type.Record(Type.String(), Type.String(), {
                                  description:
                                    'Construct a type with a set of properties K of type T',
                                }),
                              ),
                              monorepoManager: Type.Optional(
                                Type.Union([Type.String(), Type.Null()]),
                              ),
                              name: Type.String(),
                              plan: Type.Union([
                                Type.Literal('hobby'),
                                Type.Literal('enterprise'),
                                Type.Literal('pro'),
                                Type.Literal('oss'),
                              ]),
                              previewCommentsEnabled: Type.Optional(
                                Type.Boolean({
                                  description:
                                    'Whether or not preview comments are enabled for the deployment',
                                  examples: [false],
                                }),
                              ),
                              private: Type.Boolean(),
                              readyAt: Type.Optional(Type.Number()),
                              readyState: Type.Union([
                                Type.Literal('BUILDING'),
                                Type.Literal('ERROR'),
                                Type.Literal('INITIALIZING'),
                                Type.Literal('QUEUED'),
                                Type.Literal('READY'),
                                Type.Literal('CANCELED'),
                              ]),
                              requestedAt: Type.Optional(Type.Number()),
                              target: Type.Optional(Type.Union([Type.String(), Type.Null()])),
                              teamId: Type.Optional(Type.Union([Type.String(), Type.Null()])),
                              type: Type.Literal('LAMBDAS'),
                              url: Type.String(),
                              userId: Type.String(),
                              withCache: Type.Optional(Type.Boolean()),
                            }),
                          ),
                        ),
                        link: Type.Optional(
                          Type.Union([
                            Type.Object({
                              createdAt: Type.Optional(Type.Number()),
                              deployHooks: Type.Array(
                                Type.Object({
                                  createdAt: Type.Optional(Type.Number()),
                                  id: Type.String(),
                                  name: Type.String(),
                                  ref: Type.String(),
                                  url: Type.String(),
                                }),
                              ),
                              gitCredentialId: Type.Optional(Type.String()),
                              org: Type.Optional(Type.String()),
                              productionBranch: Type.Optional(Type.String()),
                              repo: Type.Optional(Type.String()),
                              repoId: Type.Optional(Type.Number()),
                              sourceless: Type.Optional(Type.Boolean()),
                              type: Type.Optional(Type.Literal('github')),
                              updatedAt: Type.Optional(Type.Number()),
                            }),
                            Type.Object({
                              createdAt: Type.Optional(Type.Number()),
                              deployHooks: Type.Array(
                                Type.Object({
                                  createdAt: Type.Optional(Type.Number()),
                                  id: Type.String(),
                                  name: Type.String(),
                                  ref: Type.String(),
                                  url: Type.String(),
                                }),
                              ),
                              gitCredentialId: Type.Optional(Type.String()),
                              productionBranch: Type.Optional(Type.String()),
                              projectId: Type.Optional(Type.String()),
                              projectName: Type.Optional(Type.String()),
                              projectNameWithNamespace: Type.Optional(Type.String()),
                              projectNamespace: Type.Optional(Type.String()),
                              projectUrl: Type.Optional(Type.String()),
                              sourceless: Type.Optional(Type.Boolean()),
                              type: Type.Optional(Type.Literal('gitlab')),
                              updatedAt: Type.Optional(Type.Number()),
                            }),
                            Type.Object({
                              createdAt: Type.Optional(Type.Number()),
                              deployHooks: Type.Array(
                                Type.Object({
                                  createdAt: Type.Optional(Type.Number()),
                                  id: Type.String(),
                                  name: Type.String(),
                                  ref: Type.String(),
                                  url: Type.String(),
                                }),
                              ),
                              gitCredentialId: Type.Optional(Type.String()),
                              name: Type.Optional(Type.String()),
                              owner: Type.Optional(Type.String()),
                              productionBranch: Type.Optional(Type.String()),
                              slug: Type.Optional(Type.String()),
                              sourceless: Type.Optional(Type.Boolean()),
                              type: Type.Optional(Type.Literal('bitbucket')),
                              updatedAt: Type.Optional(Type.Number()),
                              uuid: Type.Optional(Type.String()),
                              workspaceUuid: Type.Optional(Type.String()),
                            }),
                          ]),
                        ),
                        live: Type.Optional(Type.Boolean()),
                        name: Type.String(),
                        nodeVersion: Type.Union([
                          Type.Literal('18.x'),
                          Type.Literal('16.x'),
                          Type.Literal('14.x'),
                          Type.Literal('12.x'),
                          Type.Literal('10.x'),
                        ]),
                        outputDirectory: Type.Optional(Type.Union([Type.String(), Type.Null()])),
                        passwordProtection: Type.Optional(
                          Type.Union([
                            Type.Object({
                              deploymentType: Type.Union([
                                Type.Literal('preview'),
                                Type.Literal('all'),
                              ]),
                            }),
                            Type.Null(),
                          ]),
                        ),
                        permissions: Type.Optional(
                          Type.Object({
                            Monitoring: Type.Optional(Type.Array(ACLActionSchema)),
                            aliasGlobal: Type.Optional(Type.Array(ACLActionSchema)),
                            aliasProject: Type.Optional(Type.Array(ACLActionSchema)),
                            aliasProtectionBypass: Type.Optional(Type.Array(ACLActionSchema)),
                            analytics: Type.Optional(Type.Array(ACLActionSchema)),
                            analyticsSampling: Type.Optional(Type.Array(ACLActionSchema)),
                            analyticsUsage: Type.Optional(Type.Array(ACLActionSchema)),
                            auditLog: Type.Optional(Type.Array(ACLActionSchema)),
                            awsBillingIntegration: Type.Optional(Type.Array(ACLActionSchema)),
                            billingAddress: Type.Optional(Type.Array(ACLActionSchema)),
                            billingInformation: Type.Optional(Type.Array(ACLActionSchema)),
                            billingInvoice: Type.Optional(Type.Array(ACLActionSchema)),
                            billingInvoiceEmailRecipient: Type.Optional(
                              Type.Array(ACLActionSchema),
                            ),
                            billingInvoiceLanguage: Type.Optional(Type.Array(ACLActionSchema)),
                            billingPlan: Type.Optional(Type.Array(ACLActionSchema)),
                            billingPurchaseOrder: Type.Optional(Type.Array(ACLActionSchema)),
                            billingTaxId: Type.Optional(Type.Array(ACLActionSchema)),
                            cacheArtifact: Type.Optional(Type.Array(ACLActionSchema)),
                            cacheArtifactUsageEvent: Type.Optional(Type.Array(ACLActionSchema)),
                            concurrentBuilds: Type.Optional(Type.Array(ACLActionSchema)),
                            connect: Type.Optional(Type.Array(ACLActionSchema)),
                            connectConfiguration: Type.Optional(Type.Array(ACLActionSchema)),
                            connectConfigurationLink: Type.Optional(Type.Array(ACLActionSchema)),
                            deployment: Type.Optional(Type.Array(ACLActionSchema)),
                            deploymentCheck: Type.Optional(Type.Array(ACLActionSchema)),
                            deploymentCheckPreview: Type.Optional(Type.Array(ACLActionSchema)),
                            deploymentPreview: Type.Optional(Type.Array(ACLActionSchema)),
                            deploymentPrivate: Type.Optional(Type.Array(ACLActionSchema)),
                            deploymentProductionGit: Type.Optional(Type.Array(ACLActionSchema)),
                            deploymentRollback: Type.Optional(Type.Array(ACLActionSchema)),
                            domain: Type.Optional(Type.Array(ACLActionSchema)),
                            domainAcceptDelegation: Type.Optional(Type.Array(ACLActionSchema)),
                            domainAuthCodes: Type.Optional(Type.Array(ACLActionSchema)),
                            domainCertificate: Type.Optional(Type.Array(ACLActionSchema)),
                            domainCheckConfig: Type.Optional(Type.Array(ACLActionSchema)),
                            domainMove: Type.Optional(Type.Array(ACLActionSchema)),
                            domainPurchase: Type.Optional(Type.Array(ACLActionSchema)),
                            domainRecord: Type.Optional(Type.Array(ACLActionSchema)),
                            domainTransferIn: Type.Optional(Type.Array(ACLActionSchema)),
                            edgeConfig: Type.Optional(Type.Array(ACLActionSchema)),
                            edgeConfigItem: Type.Optional(Type.Array(ACLActionSchema)),
                            edgeConfigToken: Type.Optional(Type.Array(ACLActionSchema)),
                            endpointVerification: Type.Optional(Type.Array(ACLActionSchema)),
                            event: Type.Optional(Type.Array(ACLActionSchema)),
                            fileUpload: Type.Optional(Type.Array(ACLActionSchema)),
                            gitRepository: Type.Optional(Type.Array(ACLActionSchema)),
                            integration: Type.Optional(Type.Array(ACLActionSchema)),
                            integrationConfiguration: Type.Optional(Type.Array(ACLActionSchema)),
                            integrationConfigurationProjects: Type.Optional(
                              Type.Array(ACLActionSchema),
                            ),
                            integrationConfigurationTransfer: Type.Optional(
                              Type.Array(ACLActionSchema),
                            ),
                            integrationVercelConfigurationOverride: Type.Optional(
                              Type.Array(ACLActionSchema),
                            ),
                            job: Type.Optional(Type.Array(ACLActionSchema)),
                            logDrain: Type.Optional(Type.Array(ACLActionSchema)),
                            monitoringChart: Type.Optional(Type.Array(ACLActionSchema)),
                            monitoringQuery: Type.Optional(Type.Array(ACLActionSchema)),
                            notificationDomainConfiguration: Type.Optional(
                              Type.Array(ACLActionSchema),
                            ),
                            notificationDomainExpire: Type.Optional(Type.Array(ACLActionSchema)),
                            notificationDomainMoved: Type.Optional(Type.Array(ACLActionSchema)),
                            notificationDomainPurchase: Type.Optional(Type.Array(ACLActionSchema)),
                            notificationDomainRenewal: Type.Optional(Type.Array(ACLActionSchema)),
                            notificationDomainTransfer: Type.Optional(Type.Array(ACLActionSchema)),
                            notificationDomainUnverified: Type.Optional(
                              Type.Array(ACLActionSchema),
                            ),
                            notificationPaymentFailed: Type.Optional(Type.Array(ACLActionSchema)),
                            notificationSpendCap: Type.Optional(Type.Array(ACLActionSchema)),
                            notificationUsageAlert: Type.Optional(Type.Array(ACLActionSchema)),
                            openTelemetryEndpoint: Type.Optional(Type.Array(ACLActionSchema)),
                            passwordProtection: Type.Optional(Type.Array(ACLActionSchema)),
                            paymentMethod: Type.Optional(Type.Array(ACLActionSchema)),
                            permissions: Type.Optional(Type.Array(ACLActionSchema)),
                            previewDeploymentSuffix: Type.Optional(Type.Array(ACLActionSchema)),
                            proTrialOnboarding: Type.Optional(Type.Array(ACLActionSchema)),
                            project: Type.Optional(Type.Array(ACLActionSchema)),
                            projectDeploymentHook: Type.Optional(Type.Array(ACLActionSchema)),
                            projectDomain: Type.Optional(Type.Array(ACLActionSchema)),
                            projectDomainMove: Type.Optional(Type.Array(ACLActionSchema)),
                            projectEnvVars: Type.Optional(Type.Array(ACLActionSchema)),
                            projectEnvVarsProduction: Type.Optional(Type.Array(ACLActionSchema)),
                            projectEnvVarsUnownedByIntegration: Type.Optional(
                              Type.Array(ACLActionSchema),
                            ),
                            projectIntegrationConfiguration: Type.Optional(
                              Type.Array(ACLActionSchema),
                            ),
                            projectLink: Type.Optional(Type.Array(ACLActionSchema)),
                            projectMember: Type.Optional(Type.Array(ACLActionSchema)),
                            projectProductionBranch: Type.Optional(Type.Array(ACLActionSchema)),
                            projectProtectionBypass: Type.Optional(Type.Array(ACLActionSchema)),
                            projectTransfer: Type.Optional(Type.Array(ACLActionSchema)),
                            rateLimit: Type.Optional(Type.Array(ACLActionSchema)),
                            redis: Type.Optional(Type.Array(ACLActionSchema)),
                            remoteCaching: Type.Optional(Type.Array(ACLActionSchema)),
                            samlConfig: Type.Optional(Type.Array(ACLActionSchema)),
                            secret: Type.Optional(Type.Array(ACLActionSchema)),
                            sensitiveEnvironmentVariablePolicy: Type.Optional(
                              Type.Array(ACLActionSchema),
                            ),
                            sharedEnvVars: Type.Optional(Type.Array(ACLActionSchema)),
                            sharedEnvVarsProduction: Type.Optional(Type.Array(ACLActionSchema)),
                            spendCapConfiguration: Type.Optional(Type.Array(ACLActionSchema)),
                            spendCapState: Type.Optional(Type.Array(ACLActionSchema)),
                            supportCase: Type.Optional(Type.Array(ACLActionSchema)),
                            supportCaseComment: Type.Optional(Type.Array(ACLActionSchema)),
                            team: Type.Optional(Type.Array(ACLActionSchema)),
                            teamAccessRequest: Type.Optional(Type.Array(ACLActionSchema)),
                            teamFellowMembership: Type.Optional(Type.Array(ACLActionSchema)),
                            teamInvite: Type.Optional(Type.Array(ACLActionSchema)),
                            teamInviteCode: Type.Optional(Type.Array(ACLActionSchema)),
                            teamJoin: Type.Optional(Type.Array(ACLActionSchema)),
                            teamOwnMembership: Type.Optional(Type.Array(ACLActionSchema)),
                            teamOwnMembershipDisconnectSAML: Type.Optional(
                              Type.Array(ACLActionSchema),
                            ),
                            token: Type.Optional(Type.Array(ACLActionSchema)),
                            usage: Type.Optional(Type.Array(ACLActionSchema)),
                            user: Type.Optional(Type.Array(ACLActionSchema)),
                            userConnection: Type.Optional(Type.Array(ACLActionSchema)),
                            webAnalytics: Type.Optional(Type.Array(ACLActionSchema)),
                            webhook: Type.Optional(Type.Array(ACLActionSchema)),
                            'webhook-event': Type.Optional(Type.Array(ACLActionSchema)),
                          }),
                        ),
                        protectionBypass: Type.Optional(
                          Type.Record(Type.String(), Type.String(), {
                            description: 'Construct a type with a set of properties K of type T',
                          }),
                        ),
                        publicSource: Type.Optional(Type.Union([Type.Boolean(), Type.Null()])),
                        rootDirectory: Type.Optional(Type.Union([Type.String(), Type.Null()])),
                        serverlessFunctionRegion: Type.Optional(
                          Type.Union([Type.String(), Type.Null()]),
                        ),
                        skipGitConnectDuringLink: Type.Optional(Type.Boolean()),
                        sourceFilesOutsideRootDirectory: Type.Optional(Type.Boolean()),
                        ssoProtection: Type.Optional(
                          Type.Union([
                            Type.Object({
                              deploymentType: Type.Union([
                                Type.Literal('preview'),
                                Type.Literal('all'),
                              ]),
                            }),
                            Type.Null(),
                          ]),
                        ),
                        targets: Type.Optional(
                          Type.Record(
                            Type.String(),
                            Type.String({
                              description: "An object containing the deployment's metadata",
                              examples: [{ foo: 'bar' }],
                            }),
                            {
                              description: "An object containing the deployment's metadata",
                              examples: [{ foo: 'bar' }],
                            },
                          ),
                        ),
                        transferCompletedAt: Type.Optional(Type.Number()),
                        transferStartedAt: Type.Optional(Type.Number()),
                        transferToAccountId: Type.Optional(Type.String()),
                        transferredFromAccountId: Type.Optional(Type.String()),
                        updatedAt: Type.Optional(Type.Number()),
                      }),
                    ),
                  }),
                ),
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
      toStandardSchemaV1(
        Type.Object({
          from: Type.Optional(
            Type.String({ description: 'Query only projects updated after the given timestamp' }),
          ),
          gitForkProtection: Type.Optional(
            Type.Union([Type.Literal('1'), Type.Literal('0')], {
              description:
                "Specifies whether PRs from Git forks should require a team member's authorization before it can be deployed",
              examples: ['1'],
            }),
          ),
          limit: Type.Optional(
            Type.String({ description: 'Limit the number of projects returned' }),
          ),
          search: Type.Optional(Type.String({ description: 'Search projects by the name field' })),
          repo: Type.Optional(
            Type.String({ description: 'Filter results by repo. Also used for project count' }),
          ),
          repoId: Type.Optional(Type.String({ description: 'Filter results by Repository ID.' })),
          repoUrl: Type.Optional(
            Type.String({
              description: 'Filter results by Repository URL.',
              examples: ['https://github.com/vercel/next.js'],
            }),
          ),
          excludeRepos: Type.Optional(
            Type.String({
              description: 'Filter results by excluding those projects that belong to a repo',
            }),
          ),
          edgeConfigId: Type.Optional(
            Type.String({ description: 'Filter results by connected Edge Config ID' }),
          ),
          edgeConfigTokenId: Type.Optional(
            Type.String({ description: 'Filter results by connected Edge Config Token ID' }),
          ),
          connectConfigurationId: Type.Optional(
            Type.String({ description: 'Filter results by linked Connect configuration ID' }),
          ),
          teamId: Type.Optional(Type.String()),
        }),
      ),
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
                toStandardSchemaV1(
                  Type.Object({
                    accountId: Type.String(),
                    analytics: Type.Optional(
                      Type.Object({
                        canceledAt: Type.Union([Type.Number(), Type.Null()]),
                        disabledAt: Type.Number(),
                        enabledAt: Type.Number(),
                        id: Type.String(),
                        paidAt: Type.Optional(Type.Number()),
                        sampleRatePercent: Type.Optional(Type.Union([Type.Number(), Type.Null()])),
                        spendLimitInDollars: Type.Optional(
                          Type.Union([Type.Number(), Type.Null()]),
                        ),
                      }),
                    ),
                    autoExposeSystemEnvs: Type.Optional(Type.Boolean()),
                    buildCommand: Type.Optional(Type.Union([Type.String(), Type.Null()])),
                    commandForIgnoringBuildStep: Type.Optional(
                      Type.Union([Type.String(), Type.Null()]),
                    ),
                    connectConfigurationId: Type.Optional(Type.Union([Type.String(), Type.Null()])),
                    createdAt: Type.Optional(Type.Number()),
                    devCommand: Type.Optional(Type.Union([Type.String(), Type.Null()])),
                    directoryListing: Type.Boolean(),
                    enablePreviewFeedback: Type.Optional(Type.Union([Type.Boolean(), Type.Null()])),
                    env: Type.Optional(
                      Type.Array(
                        Type.Object({
                          configurationId: Type.Optional(Type.Union([Type.String(), Type.Null()])),
                          createdAt: Type.Optional(Type.Number()),
                          createdBy: Type.Optional(Type.Union([Type.String(), Type.Null()])),
                          decrypted: Type.Optional(
                            Type.Boolean({ description: 'Whether `value` is decrypted.' }),
                          ),
                          edgeConfigId: Type.Optional(Type.Union([Type.String(), Type.Null()])),
                          edgeConfigTokenId: Type.Optional(
                            Type.Union([Type.String(), Type.Null()]),
                          ),
                          gitBranch: Type.Optional(Type.String()),
                          id: Type.Optional(Type.String()),
                          key: Type.String(),
                          target: Type.Optional(
                            Type.Union([
                              Type.Array(
                                Type.Union([
                                  Type.Literal('production'),
                                  Type.Literal('preview'),
                                  Type.Literal('development'),
                                  Type.Literal('preview'),
                                  Type.Literal('development'),
                                ]),
                              ),
                              Type.Union([
                                Type.Literal('production'),
                                Type.Literal('preview'),
                                Type.Literal('development'),
                                Type.Literal('preview'),
                                Type.Literal('development'),
                              ]),
                            ]),
                          ),
                          type: Type.Union([
                            Type.Literal('secret'),
                            Type.Literal('system'),
                            Type.Literal('encrypted'),
                            Type.Literal('plain'),
                            Type.Literal('sensitive'),
                          ]),
                          updatedAt: Type.Optional(Type.Number()),
                          updatedBy: Type.Optional(Type.Union([Type.String(), Type.Null()])),
                          value: Type.String(),
                        }),
                      ),
                    ),
                    framework: Type.Optional(
                      Type.Union([
                        Type.Union([
                          Type.Literal('blitzjs'),
                          Type.Literal('nextjs'),
                          Type.Literal('gatsby'),
                          Type.Literal('remix'),
                          Type.Literal('astro'),
                          Type.Literal('hexo'),
                          Type.Literal('eleventy'),
                          Type.Literal('docusaurus-2'),
                          Type.Literal('docusaurus'),
                          Type.Literal('preact'),
                          Type.Literal('solidstart'),
                          Type.Literal('dojo'),
                          Type.Literal('ember'),
                          Type.Literal('vue'),
                          Type.Literal('scully'),
                          Type.Literal('ionic-angular'),
                          Type.Literal('angular'),
                          Type.Literal('polymer'),
                          Type.Literal('svelte'),
                          Type.Literal('sveltekit'),
                          Type.Literal('sveltekit-1'),
                          Type.Literal('ionic-react'),
                          Type.Literal('create-react-app'),
                          Type.Literal('gridsome'),
                          Type.Literal('umijs'),
                          Type.Literal('sapper'),
                          Type.Literal('saber'),
                          Type.Literal('stencil'),
                          Type.Literal('nuxtjs'),
                          Type.Literal('redwoodjs'),
                          Type.Literal('hugo'),
                          Type.Literal('jekyll'),
                          Type.Literal('brunch'),
                          Type.Literal('middleman'),
                          Type.Literal('zola'),
                          Type.Literal('hydrogen'),
                          Type.Literal('vite'),
                          Type.Literal('vitepress'),
                          Type.Literal('vuepress'),
                          Type.Literal('parcel'),
                          Type.Literal('sanity'),
                        ]),
                        Type.Null(),
                      ]),
                    ),
                    gitForkProtection: Type.Optional(Type.Boolean()),
                    hasFloatingAliases: Type.Optional(Type.Boolean()),
                    id: Type.String(),
                    installCommand: Type.Optional(Type.Union([Type.String(), Type.Null()])),
                    lastRollbackTarget: Type.Optional(
                      Type.Union([
                        Type.Object({
                          fromDeploymentId: Type.String(),
                          jobStatus: Type.Union([
                            Type.Literal('succeeded'),
                            Type.Literal('failed'),
                            Type.Literal('skipped'),
                            Type.Literal('pending'),
                            Type.Literal('in-progress'),
                          ]),
                          requestedAt: Type.Number(),
                          toDeploymentId: Type.String(),
                        }),
                        Type.Null(),
                      ]),
                    ),
                    latestDeployments: Type.Optional(
                      Type.Array(
                        Type.Object({
                          alias: Type.Optional(Type.Array(Type.String())),
                          aliasAssigned: Type.Optional(
                            Type.Union([Type.Union([Type.Number(), Type.Boolean()]), Type.Null()]),
                          ),
                          aliasError: Type.Optional(
                            Type.Union([
                              Type.Object({ code: Type.String(), message: Type.String() }),
                              Type.Null(),
                            ]),
                          ),
                          aliasFinal: Type.Optional(Type.Union([Type.String(), Type.Null()])),
                          automaticAliases: Type.Optional(Type.Array(Type.String())),
                          buildingAt: Type.Optional(Type.Number()),
                          builds: Type.Optional(
                            Type.Array(
                              Type.Object({
                                dest: Type.Optional(Type.String()),
                                src: Type.Optional(Type.String()),
                                use: Type.String(),
                              }),
                            ),
                          ),
                          checksConclusion: Type.Optional(
                            Type.Union([
                              Type.Literal('succeeded'),
                              Type.Literal('failed'),
                              Type.Literal('skipped'),
                              Type.Literal('canceled'),
                            ]),
                          ),
                          checksState: Type.Optional(
                            Type.Union([
                              Type.Literal('registered'),
                              Type.Literal('running'),
                              Type.Literal('completed'),
                            ]),
                          ),
                          createdAt: Type.Number(),
                          createdIn: Type.String(),
                          creator: Type.Union([
                            Type.Object({
                              email: Type.String(),
                              githubLogin: Type.Optional(Type.String()),
                              gitlabLogin: Type.Optional(Type.String()),
                              uid: Type.String(),
                              username: Type.String(),
                            }),
                            Type.Null(),
                          ]),
                          deploymentHostname: Type.String(),
                          forced: Type.Optional(Type.Boolean()),
                          id: Type.String(),
                          meta: Type.Optional(
                            Type.Record(Type.String(), Type.String(), {
                              description: 'Construct a type with a set of properties K of type T',
                            }),
                          ),
                          monorepoManager: Type.Optional(Type.Union([Type.String(), Type.Null()])),
                          name: Type.String(),
                          plan: Type.Union([
                            Type.Literal('hobby'),
                            Type.Literal('enterprise'),
                            Type.Literal('pro'),
                            Type.Literal('oss'),
                          ]),
                          previewCommentsEnabled: Type.Optional(
                            Type.Boolean({
                              description:
                                'Whether or not preview comments are enabled for the deployment',
                              examples: [false],
                            }),
                          ),
                          private: Type.Boolean(),
                          readyAt: Type.Optional(Type.Number()),
                          readyState: Type.Union([
                            Type.Literal('BUILDING'),
                            Type.Literal('ERROR'),
                            Type.Literal('INITIALIZING'),
                            Type.Literal('QUEUED'),
                            Type.Literal('READY'),
                            Type.Literal('CANCELED'),
                          ]),
                          requestedAt: Type.Optional(Type.Number()),
                          target: Type.Optional(Type.Union([Type.String(), Type.Null()])),
                          teamId: Type.Optional(Type.Union([Type.String(), Type.Null()])),
                          type: Type.Literal('LAMBDAS'),
                          url: Type.String(),
                          userId: Type.String(),
                          withCache: Type.Optional(Type.Boolean()),
                        }),
                      ),
                    ),
                    link: Type.Optional(
                      Type.Union([
                        Type.Object({
                          createdAt: Type.Optional(Type.Number()),
                          deployHooks: Type.Array(
                            Type.Object({
                              createdAt: Type.Optional(Type.Number()),
                              id: Type.String(),
                              name: Type.String(),
                              ref: Type.String(),
                              url: Type.String(),
                            }),
                          ),
                          gitCredentialId: Type.Optional(Type.String()),
                          org: Type.Optional(Type.String()),
                          productionBranch: Type.Optional(Type.String()),
                          repo: Type.Optional(Type.String()),
                          repoId: Type.Optional(Type.Number()),
                          sourceless: Type.Optional(Type.Boolean()),
                          type: Type.Optional(Type.Literal('github')),
                          updatedAt: Type.Optional(Type.Number()),
                        }),
                        Type.Object({
                          createdAt: Type.Optional(Type.Number()),
                          deployHooks: Type.Array(
                            Type.Object({
                              createdAt: Type.Optional(Type.Number()),
                              id: Type.String(),
                              name: Type.String(),
                              ref: Type.String(),
                              url: Type.String(),
                            }),
                          ),
                          gitCredentialId: Type.Optional(Type.String()),
                          productionBranch: Type.Optional(Type.String()),
                          projectId: Type.Optional(Type.String()),
                          projectName: Type.Optional(Type.String()),
                          projectNameWithNamespace: Type.Optional(Type.String()),
                          projectNamespace: Type.Optional(Type.String()),
                          projectUrl: Type.Optional(Type.String()),
                          sourceless: Type.Optional(Type.Boolean()),
                          type: Type.Optional(Type.Literal('gitlab')),
                          updatedAt: Type.Optional(Type.Number()),
                        }),
                        Type.Object({
                          createdAt: Type.Optional(Type.Number()),
                          deployHooks: Type.Array(
                            Type.Object({
                              createdAt: Type.Optional(Type.Number()),
                              id: Type.String(),
                              name: Type.String(),
                              ref: Type.String(),
                              url: Type.String(),
                            }),
                          ),
                          gitCredentialId: Type.Optional(Type.String()),
                          name: Type.Optional(Type.String()),
                          owner: Type.Optional(Type.String()),
                          productionBranch: Type.Optional(Type.String()),
                          slug: Type.Optional(Type.String()),
                          sourceless: Type.Optional(Type.Boolean()),
                          type: Type.Optional(Type.Literal('bitbucket')),
                          updatedAt: Type.Optional(Type.Number()),
                          uuid: Type.Optional(Type.String()),
                          workspaceUuid: Type.Optional(Type.String()),
                        }),
                      ]),
                    ),
                    live: Type.Optional(Type.Boolean()),
                    name: Type.String(),
                    nodeVersion: Type.Union([
                      Type.Literal('18.x'),
                      Type.Literal('16.x'),
                      Type.Literal('14.x'),
                      Type.Literal('12.x'),
                      Type.Literal('10.x'),
                    ]),
                    outputDirectory: Type.Optional(Type.Union([Type.String(), Type.Null()])),
                    passwordProtection: Type.Optional(
                      Type.Union([
                        Type.Object({
                          deploymentType: Type.Union([
                            Type.Literal('preview'),
                            Type.Literal('all'),
                          ]),
                        }),
                        Type.Null(),
                      ]),
                    ),
                    permissions: Type.Optional(
                      Type.Object({
                        Monitoring: Type.Optional(Type.Array(ACLActionSchema)),
                        aliasGlobal: Type.Optional(Type.Array(ACLActionSchema)),
                        aliasProject: Type.Optional(Type.Array(ACLActionSchema)),
                        aliasProtectionBypass: Type.Optional(Type.Array(ACLActionSchema)),
                        analytics: Type.Optional(Type.Array(ACLActionSchema)),
                        analyticsSampling: Type.Optional(Type.Array(ACLActionSchema)),
                        analyticsUsage: Type.Optional(Type.Array(ACLActionSchema)),
                        auditLog: Type.Optional(Type.Array(ACLActionSchema)),
                        awsBillingIntegration: Type.Optional(Type.Array(ACLActionSchema)),
                        billingAddress: Type.Optional(Type.Array(ACLActionSchema)),
                        billingInformation: Type.Optional(Type.Array(ACLActionSchema)),
                        billingInvoice: Type.Optional(Type.Array(ACLActionSchema)),
                        billingInvoiceEmailRecipient: Type.Optional(Type.Array(ACLActionSchema)),
                        billingInvoiceLanguage: Type.Optional(Type.Array(ACLActionSchema)),
                        billingPlan: Type.Optional(Type.Array(ACLActionSchema)),
                        billingPurchaseOrder: Type.Optional(Type.Array(ACLActionSchema)),
                        billingTaxId: Type.Optional(Type.Array(ACLActionSchema)),
                        cacheArtifact: Type.Optional(Type.Array(ACLActionSchema)),
                        cacheArtifactUsageEvent: Type.Optional(Type.Array(ACLActionSchema)),
                        concurrentBuilds: Type.Optional(Type.Array(ACLActionSchema)),
                        connect: Type.Optional(Type.Array(ACLActionSchema)),
                        connectConfiguration: Type.Optional(Type.Array(ACLActionSchema)),
                        connectConfigurationLink: Type.Optional(Type.Array(ACLActionSchema)),
                        deployment: Type.Optional(Type.Array(ACLActionSchema)),
                        deploymentCheck: Type.Optional(Type.Array(ACLActionSchema)),
                        deploymentCheckPreview: Type.Optional(Type.Array(ACLActionSchema)),
                        deploymentPreview: Type.Optional(Type.Array(ACLActionSchema)),
                        deploymentPrivate: Type.Optional(Type.Array(ACLActionSchema)),
                        deploymentProductionGit: Type.Optional(Type.Array(ACLActionSchema)),
                        deploymentRollback: Type.Optional(Type.Array(ACLActionSchema)),
                        domain: Type.Optional(Type.Array(ACLActionSchema)),
                        domainAcceptDelegation: Type.Optional(Type.Array(ACLActionSchema)),
                        domainAuthCodes: Type.Optional(Type.Array(ACLActionSchema)),
                        domainCertificate: Type.Optional(Type.Array(ACLActionSchema)),
                        domainCheckConfig: Type.Optional(Type.Array(ACLActionSchema)),
                        domainMove: Type.Optional(Type.Array(ACLActionSchema)),
                        domainPurchase: Type.Optional(Type.Array(ACLActionSchema)),
                        domainRecord: Type.Optional(Type.Array(ACLActionSchema)),
                        domainTransferIn: Type.Optional(Type.Array(ACLActionSchema)),
                        edgeConfig: Type.Optional(Type.Array(ACLActionSchema)),
                        edgeConfigItem: Type.Optional(Type.Array(ACLActionSchema)),
                        edgeConfigToken: Type.Optional(Type.Array(ACLActionSchema)),
                        endpointVerification: Type.Optional(Type.Array(ACLActionSchema)),
                        event: Type.Optional(Type.Array(ACLActionSchema)),
                        fileUpload: Type.Optional(Type.Array(ACLActionSchema)),
                        gitRepository: Type.Optional(Type.Array(ACLActionSchema)),
                        integration: Type.Optional(Type.Array(ACLActionSchema)),
                        integrationConfiguration: Type.Optional(Type.Array(ACLActionSchema)),
                        integrationConfigurationProjects: Type.Optional(
                          Type.Array(ACLActionSchema),
                        ),
                        integrationConfigurationTransfer: Type.Optional(
                          Type.Array(ACLActionSchema),
                        ),
                        integrationVercelConfigurationOverride: Type.Optional(
                          Type.Array(ACLActionSchema),
                        ),
                        job: Type.Optional(Type.Array(ACLActionSchema)),
                        logDrain: Type.Optional(Type.Array(ACLActionSchema)),
                        monitoringChart: Type.Optional(Type.Array(ACLActionSchema)),
                        monitoringQuery: Type.Optional(Type.Array(ACLActionSchema)),
                        notificationDomainConfiguration: Type.Optional(Type.Array(ACLActionSchema)),
                        notificationDomainExpire: Type.Optional(Type.Array(ACLActionSchema)),
                        notificationDomainMoved: Type.Optional(Type.Array(ACLActionSchema)),
                        notificationDomainPurchase: Type.Optional(Type.Array(ACLActionSchema)),
                        notificationDomainRenewal: Type.Optional(Type.Array(ACLActionSchema)),
                        notificationDomainTransfer: Type.Optional(Type.Array(ACLActionSchema)),
                        notificationDomainUnverified: Type.Optional(Type.Array(ACLActionSchema)),
                        notificationPaymentFailed: Type.Optional(Type.Array(ACLActionSchema)),
                        notificationSpendCap: Type.Optional(Type.Array(ACLActionSchema)),
                        notificationUsageAlert: Type.Optional(Type.Array(ACLActionSchema)),
                        openTelemetryEndpoint: Type.Optional(Type.Array(ACLActionSchema)),
                        passwordProtection: Type.Optional(Type.Array(ACLActionSchema)),
                        paymentMethod: Type.Optional(Type.Array(ACLActionSchema)),
                        permissions: Type.Optional(Type.Array(ACLActionSchema)),
                        previewDeploymentSuffix: Type.Optional(Type.Array(ACLActionSchema)),
                        proTrialOnboarding: Type.Optional(Type.Array(ACLActionSchema)),
                        project: Type.Optional(Type.Array(ACLActionSchema)),
                        projectDeploymentHook: Type.Optional(Type.Array(ACLActionSchema)),
                        projectDomain: Type.Optional(Type.Array(ACLActionSchema)),
                        projectDomainMove: Type.Optional(Type.Array(ACLActionSchema)),
                        projectEnvVars: Type.Optional(Type.Array(ACLActionSchema)),
                        projectEnvVarsProduction: Type.Optional(Type.Array(ACLActionSchema)),
                        projectEnvVarsUnownedByIntegration: Type.Optional(
                          Type.Array(ACLActionSchema),
                        ),
                        projectIntegrationConfiguration: Type.Optional(Type.Array(ACLActionSchema)),
                        projectLink: Type.Optional(Type.Array(ACLActionSchema)),
                        projectMember: Type.Optional(Type.Array(ACLActionSchema)),
                        projectProductionBranch: Type.Optional(Type.Array(ACLActionSchema)),
                        projectProtectionBypass: Type.Optional(Type.Array(ACLActionSchema)),
                        projectTransfer: Type.Optional(Type.Array(ACLActionSchema)),
                        rateLimit: Type.Optional(Type.Array(ACLActionSchema)),
                        redis: Type.Optional(Type.Array(ACLActionSchema)),
                        remoteCaching: Type.Optional(Type.Array(ACLActionSchema)),
                        samlConfig: Type.Optional(Type.Array(ACLActionSchema)),
                        secret: Type.Optional(Type.Array(ACLActionSchema)),
                        sensitiveEnvironmentVariablePolicy: Type.Optional(
                          Type.Array(ACLActionSchema),
                        ),
                        sharedEnvVars: Type.Optional(Type.Array(ACLActionSchema)),
                        sharedEnvVarsProduction: Type.Optional(Type.Array(ACLActionSchema)),
                        spendCapConfiguration: Type.Optional(Type.Array(ACLActionSchema)),
                        spendCapState: Type.Optional(Type.Array(ACLActionSchema)),
                        supportCase: Type.Optional(Type.Array(ACLActionSchema)),
                        supportCaseComment: Type.Optional(Type.Array(ACLActionSchema)),
                        team: Type.Optional(Type.Array(ACLActionSchema)),
                        teamAccessRequest: Type.Optional(Type.Array(ACLActionSchema)),
                        teamFellowMembership: Type.Optional(Type.Array(ACLActionSchema)),
                        teamInvite: Type.Optional(Type.Array(ACLActionSchema)),
                        teamInviteCode: Type.Optional(Type.Array(ACLActionSchema)),
                        teamJoin: Type.Optional(Type.Array(ACLActionSchema)),
                        teamOwnMembership: Type.Optional(Type.Array(ACLActionSchema)),
                        teamOwnMembershipDisconnectSAML: Type.Optional(Type.Array(ACLActionSchema)),
                        token: Type.Optional(Type.Array(ACLActionSchema)),
                        usage: Type.Optional(Type.Array(ACLActionSchema)),
                        user: Type.Optional(Type.Array(ACLActionSchema)),
                        userConnection: Type.Optional(Type.Array(ACLActionSchema)),
                        webAnalytics: Type.Optional(Type.Array(ACLActionSchema)),
                        webhook: Type.Optional(Type.Array(ACLActionSchema)),
                        'webhook-event': Type.Optional(Type.Array(ACLActionSchema)),
                      }),
                    ),
                    protectionBypass: Type.Optional(
                      Type.Record(Type.String(), Type.String(), {
                        description: 'Construct a type with a set of properties K of type T',
                      }),
                    ),
                    publicSource: Type.Optional(Type.Union([Type.Boolean(), Type.Null()])),
                    rootDirectory: Type.Optional(Type.Union([Type.String(), Type.Null()])),
                    serverlessFunctionRegion: Type.Optional(
                      Type.Union([Type.String(), Type.Null()]),
                    ),
                    skipGitConnectDuringLink: Type.Optional(Type.Boolean()),
                    sourceFilesOutsideRootDirectory: Type.Optional(Type.Boolean()),
                    ssoProtection: Type.Optional(
                      Type.Union([
                        Type.Object({
                          deploymentType: Type.Union([
                            Type.Literal('preview'),
                            Type.Literal('all'),
                          ]),
                        }),
                        Type.Null(),
                      ]),
                    ),
                    targets: Type.Optional(
                      Type.Record(
                        Type.String(),
                        Type.String({
                          description: "An object containing the deployment's metadata",
                          examples: [{ foo: 'bar' }],
                        }),
                        {
                          description: "An object containing the deployment's metadata",
                          examples: [{ foo: 'bar' }],
                        },
                      ),
                    ),
                    transferCompletedAt: Type.Optional(Type.Number()),
                    transferStartedAt: Type.Optional(Type.Number()),
                    transferToAccountId: Type.Optional(Type.String()),
                    transferredFromAccountId: Type.Optional(Type.String()),
                    updatedAt: Type.Optional(Type.Number()),
                  }),
                ),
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
    validator('query', toStandardSchemaV1(Type.Object({ teamId: Type.Optional(Type.String()) }))),
    validator(
      'json',
      toStandardSchemaV1(
        Type.Object(
          {
            buildCommand: Type.Optional(
              Type.Union([
                Type.String({
                  maxLength: 256,
                  description:
                    'The build command for this project. When `null` is used this value will be automatically detected',
                }),
                Type.Null(),
              ]),
            ),
            commandForIgnoringBuildStep: Type.Optional(
              Type.Union([Type.String({ maxLength: 256 }), Type.Null()]),
            ),
            devCommand: Type.Optional(
              Type.Union([
                Type.String({
                  maxLength: 256,
                  description:
                    'The dev command for this project. When `null` is used this value will be automatically detected',
                }),
                Type.Null(),
              ]),
            ),
            environmentVariables: Type.Optional(
              Type.Array(
                Type.Object({
                  gitBranch: Type.Optional(
                    Type.String({
                      maxLength: 250,
                      description: 'The git branch of the environment variable',
                      examples: ['feature-1'],
                    }),
                  ),
                  key: Type.String({ description: 'Name of the ENV variable' }),
                  target: Type.Union(
                    [
                      Type.Union([
                        Type.Literal(
                          'mport("/vercel/path0/utils/env-variable-util/types").EnvTarget.Productio',
                        ),
                        Type.Literal(
                          'mport("/vercel/path0/utils/env-variable-util/types").EnvTarget.Previe',
                        ),
                        Type.Literal(
                          'mport("/vercel/path0/utils/env-variable-util/types").EnvTarget.Developmen',
                        ),
                      ]),
                      Type.Array(
                        Type.Union([
                          Type.Literal(
                            'mport("/vercel/path0/utils/env-variable-util/types").EnvTarget.Productio',
                          ),
                          Type.Literal(
                            'mport("/vercel/path0/utils/env-variable-util/types").EnvTarget.Previe',
                          ),
                          Type.Literal(
                            'mport("/vercel/path0/utils/env-variable-util/types").EnvTarget.Developmen',
                          ),
                        ]),
                      ),
                    ],
                    {
                      description:
                        'Deployment Target or Targets in which the ENV variable will be used',
                    },
                  ),
                  type: Type.Optional(
                    Type.Union(
                      [
                        Type.Literal('system'),
                        Type.Literal('secret'),
                        Type.Literal('encrypted'),
                        Type.Literal('plain'),
                      ],
                      { description: 'Type of the ENV variable' },
                    ),
                  ),
                  value: Type.String({ description: 'Value for the ENV variable' }),
                }),
                { description: 'Collection of ENV Variables the Project will use' },
              ),
            ),
            framework: Type.Optional(
              Type.Union(
                [
                  Type.Null(),
                  Type.Literal('blitzjs'),
                  Type.Literal('nextjs'),
                  Type.Literal('gatsby'),
                  Type.Literal('remix'),
                  Type.Literal('astro'),
                  Type.Literal('hexo'),
                  Type.Literal('eleventy'),
                  Type.Literal('docusaurus-2'),
                  Type.Literal('docusaurus'),
                  Type.Literal('preact'),
                  Type.Literal('solidstart'),
                  Type.Literal('dojo'),
                  Type.Literal('ember'),
                  Type.Literal('vue'),
                  Type.Literal('scully'),
                  Type.Literal('ionic-angular'),
                  Type.Literal('angular'),
                  Type.Literal('polymer'),
                  Type.Literal('svelte'),
                  Type.Literal('sveltekit'),
                  Type.Literal('sveltekit-1'),
                  Type.Literal('ionic-react'),
                  Type.Literal('create-react-app'),
                  Type.Literal('gridsome'),
                  Type.Literal('umijs'),
                  Type.Literal('sapper'),
                  Type.Literal('saber'),
                  Type.Literal('stencil'),
                  Type.Literal('nuxtjs'),
                  Type.Literal('redwoodjs'),
                  Type.Literal('hugo'),
                  Type.Literal('jekyll'),
                  Type.Literal('brunch'),
                  Type.Literal('middleman'),
                  Type.Literal('zola'),
                  Type.Literal('hydrogen'),
                  Type.Literal('vite'),
                  Type.Literal('vitepress'),
                  Type.Literal('vuepress'),
                  Type.Literal('parcel'),
                  Type.Literal('sanity'),
                ],
                {
                  description:
                    'The framework that is being used for this project. When `null` is used no framework is selected',
                },
              ),
            ),
            gitRepository: Type.Optional(
              Type.Object(
                {
                  repo: Type.String({
                    description:
                      'The name of the git repository. For example: \\"vercel/next.js\\"',
                  }),
                  type: Type.Union(
                    [Type.Literal('github'), Type.Literal('gitlab'), Type.Literal('bitbucket')],
                    { description: 'The Git Provider of the repository' },
                  ),
                },
                {
                  description:
                    'The Git Repository that will be connected to the project. When this is defined, any pushes to the specified connected Git Repository will be automatically deployed',
                },
              ),
            ),
            installCommand: Type.Optional(
              Type.Union([
                Type.String({
                  maxLength: 256,
                  description:
                    'The install command for this project. When `null` is used this value will be automatically detected',
                }),
                Type.Null(),
              ]),
            ),
            name: Type.String({
              pattern: '^[a-z0-9]([a-z0-9]|-[a-z0-9])*$',
              maxLength: 100,
              description: 'The desired name for the project',
              examples: ['a-project-name'],
            }),
            outputDirectory: Type.Optional(
              Type.Union([
                Type.String({
                  maxLength: 256,
                  description:
                    'The output directory of the project. When `null` is used this value will be automatically detected',
                }),
                Type.Null(),
              ]),
            ),
            publicSource: Type.Optional(
              Type.Union([
                Type.Boolean({
                  description:
                    'Specifies whether the source code and logs of the deployments for this project should be public or not',
                }),
                Type.Null(),
              ]),
            ),
            rootDirectory: Type.Optional(
              Type.Union([
                Type.String({
                  maxLength: 256,
                  description:
                    'The name of a directory or relative path to the source code of your project. When `null` is used it will default to the project root',
                }),
                Type.Null(),
              ]),
            ),
            serverlessFunctionRegion: Type.Optional(
              Type.Union([
                Type.String({
                  maxLength: 4,
                  description: 'The region to deploy Serverless Functions in this project',
                }),
                Type.Null(),
              ]),
            ),
            skipGitConnectDuringLink: Type.Optional(
              Type.Boolean({
                description:
                  'Opts-out of the message prompting a CLI user to connect a Git repository in `vercel link`.',
                deprecated: true,
              }),
            ),
          },
          { additionalProperties: false },
        ),
      ),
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
                toStandardSchemaV1(
                  Type.Object({
                    accountId: Type.String(),
                    analytics: Type.Optional(
                      Type.Object({
                        canceledAt: Type.Union([Type.Number(), Type.Null()]),
                        disabledAt: Type.Number(),
                        enabledAt: Type.Number(),
                        id: Type.String(),
                        paidAt: Type.Optional(Type.Number()),
                        sampleRatePercent: Type.Optional(Type.Union([Type.Number(), Type.Null()])),
                        spendLimitInDollars: Type.Optional(
                          Type.Union([Type.Number(), Type.Null()]),
                        ),
                      }),
                    ),
                    autoExposeSystemEnvs: Type.Optional(Type.Boolean()),
                    buildCommand: Type.Optional(Type.Union([Type.String(), Type.Null()])),
                    commandForIgnoringBuildStep: Type.Optional(
                      Type.Union([Type.String(), Type.Null()]),
                    ),
                    connectConfigurationId: Type.Optional(Type.Union([Type.String(), Type.Null()])),
                    createdAt: Type.Optional(Type.Number()),
                    devCommand: Type.Optional(Type.Union([Type.String(), Type.Null()])),
                    directoryListing: Type.Boolean(),
                    enablePreviewFeedback: Type.Optional(Type.Union([Type.Boolean(), Type.Null()])),
                    env: Type.Optional(
                      Type.Array(
                        Type.Object({
                          configurationId: Type.Optional(Type.Union([Type.String(), Type.Null()])),
                          createdAt: Type.Optional(Type.Number()),
                          createdBy: Type.Optional(Type.Union([Type.String(), Type.Null()])),
                          decrypted: Type.Optional(
                            Type.Boolean({ description: 'Whether `value` is decrypted.' }),
                          ),
                          edgeConfigId: Type.Optional(Type.Union([Type.String(), Type.Null()])),
                          edgeConfigTokenId: Type.Optional(
                            Type.Union([Type.String(), Type.Null()]),
                          ),
                          gitBranch: Type.Optional(Type.String()),
                          id: Type.Optional(Type.String()),
                          key: Type.String(),
                          target: Type.Optional(
                            Type.Union([
                              Type.Array(
                                Type.Union([
                                  Type.Literal('production'),
                                  Type.Literal('preview'),
                                  Type.Literal('development'),
                                  Type.Literal('preview'),
                                  Type.Literal('development'),
                                ]),
                              ),
                              Type.Union([
                                Type.Literal('production'),
                                Type.Literal('preview'),
                                Type.Literal('development'),
                                Type.Literal('preview'),
                                Type.Literal('development'),
                              ]),
                            ]),
                          ),
                          type: Type.Union([
                            Type.Literal('secret'),
                            Type.Literal('system'),
                            Type.Literal('encrypted'),
                            Type.Literal('plain'),
                            Type.Literal('sensitive'),
                          ]),
                          updatedAt: Type.Optional(Type.Number()),
                          updatedBy: Type.Optional(Type.Union([Type.String(), Type.Null()])),
                          value: Type.String(),
                        }),
                      ),
                    ),
                    framework: Type.Optional(
                      Type.Union([
                        Type.Union([
                          Type.Literal('blitzjs'),
                          Type.Literal('nextjs'),
                          Type.Literal('gatsby'),
                          Type.Literal('remix'),
                          Type.Literal('astro'),
                          Type.Literal('hexo'),
                          Type.Literal('eleventy'),
                          Type.Literal('docusaurus-2'),
                          Type.Literal('docusaurus'),
                          Type.Literal('preact'),
                          Type.Literal('solidstart'),
                          Type.Literal('dojo'),
                          Type.Literal('ember'),
                          Type.Literal('vue'),
                          Type.Literal('scully'),
                          Type.Literal('ionic-angular'),
                          Type.Literal('angular'),
                          Type.Literal('polymer'),
                          Type.Literal('svelte'),
                          Type.Literal('sveltekit'),
                          Type.Literal('sveltekit-1'),
                          Type.Literal('ionic-react'),
                          Type.Literal('create-react-app'),
                          Type.Literal('gridsome'),
                          Type.Literal('umijs'),
                          Type.Literal('sapper'),
                          Type.Literal('saber'),
                          Type.Literal('stencil'),
                          Type.Literal('nuxtjs'),
                          Type.Literal('redwoodjs'),
                          Type.Literal('hugo'),
                          Type.Literal('jekyll'),
                          Type.Literal('brunch'),
                          Type.Literal('middleman'),
                          Type.Literal('zola'),
                          Type.Literal('hydrogen'),
                          Type.Literal('vite'),
                          Type.Literal('vitepress'),
                          Type.Literal('vuepress'),
                          Type.Literal('parcel'),
                          Type.Literal('sanity'),
                        ]),
                        Type.Null(),
                      ]),
                    ),
                    gitForkProtection: Type.Optional(Type.Boolean()),
                    hasFloatingAliases: Type.Optional(Type.Boolean()),
                    id: Type.String(),
                    installCommand: Type.Optional(Type.Union([Type.String(), Type.Null()])),
                    lastRollbackTarget: Type.Optional(
                      Type.Union([
                        Type.Object({
                          fromDeploymentId: Type.String(),
                          jobStatus: Type.Union([
                            Type.Literal('succeeded'),
                            Type.Literal('failed'),
                            Type.Literal('skipped'),
                            Type.Literal('pending'),
                            Type.Literal('in-progress'),
                          ]),
                          requestedAt: Type.Number(),
                          toDeploymentId: Type.String(),
                        }),
                        Type.Null(),
                      ]),
                    ),
                    latestDeployments: Type.Optional(
                      Type.Array(
                        Type.Object({
                          alias: Type.Optional(Type.Array(Type.String())),
                          aliasAssigned: Type.Optional(
                            Type.Union([Type.Union([Type.Number(), Type.Boolean()]), Type.Null()]),
                          ),
                          aliasError: Type.Optional(
                            Type.Union([
                              Type.Object({ code: Type.String(), message: Type.String() }),
                              Type.Null(),
                            ]),
                          ),
                          aliasFinal: Type.Optional(Type.Union([Type.String(), Type.Null()])),
                          automaticAliases: Type.Optional(Type.Array(Type.String())),
                          buildingAt: Type.Optional(Type.Number()),
                          builds: Type.Optional(
                            Type.Array(
                              Type.Object({
                                dest: Type.Optional(Type.String()),
                                src: Type.Optional(Type.String()),
                                use: Type.String(),
                              }),
                            ),
                          ),
                          checksConclusion: Type.Optional(
                            Type.Union([
                              Type.Literal('succeeded'),
                              Type.Literal('failed'),
                              Type.Literal('skipped'),
                              Type.Literal('canceled'),
                            ]),
                          ),
                          checksState: Type.Optional(
                            Type.Union([
                              Type.Literal('registered'),
                              Type.Literal('running'),
                              Type.Literal('completed'),
                            ]),
                          ),
                          createdAt: Type.Number(),
                          createdIn: Type.String(),
                          creator: Type.Union([
                            Type.Object({
                              email: Type.String(),
                              githubLogin: Type.Optional(Type.String()),
                              gitlabLogin: Type.Optional(Type.String()),
                              uid: Type.String(),
                              username: Type.String(),
                            }),
                            Type.Null(),
                          ]),
                          deploymentHostname: Type.String(),
                          forced: Type.Optional(Type.Boolean()),
                          id: Type.String(),
                          meta: Type.Optional(
                            Type.Record(Type.String(), Type.String(), {
                              description: 'Construct a type with a set of properties K of type T',
                            }),
                          ),
                          monorepoManager: Type.Optional(Type.Union([Type.String(), Type.Null()])),
                          name: Type.String(),
                          plan: Type.Union([
                            Type.Literal('hobby'),
                            Type.Literal('enterprise'),
                            Type.Literal('pro'),
                            Type.Literal('oss'),
                          ]),
                          previewCommentsEnabled: Type.Optional(
                            Type.Boolean({
                              description:
                                'Whether or not preview comments are enabled for the deployment',
                              examples: [false],
                            }),
                          ),
                          private: Type.Boolean(),
                          readyAt: Type.Optional(Type.Number()),
                          readyState: Type.Union([
                            Type.Literal('BUILDING'),
                            Type.Literal('ERROR'),
                            Type.Literal('INITIALIZING'),
                            Type.Literal('QUEUED'),
                            Type.Literal('READY'),
                            Type.Literal('CANCELED'),
                          ]),
                          requestedAt: Type.Optional(Type.Number()),
                          target: Type.Optional(Type.Union([Type.String(), Type.Null()])),
                          teamId: Type.Optional(Type.Union([Type.String(), Type.Null()])),
                          type: Type.Literal('LAMBDAS'),
                          url: Type.String(),
                          userId: Type.String(),
                          withCache: Type.Optional(Type.Boolean()),
                        }),
                      ),
                    ),
                    link: Type.Optional(
                      Type.Union([
                        Type.Object({
                          createdAt: Type.Optional(Type.Number()),
                          deployHooks: Type.Array(
                            Type.Object({
                              createdAt: Type.Optional(Type.Number()),
                              id: Type.String(),
                              name: Type.String(),
                              ref: Type.String(),
                              url: Type.String(),
                            }),
                          ),
                          gitCredentialId: Type.Optional(Type.String()),
                          org: Type.Optional(Type.String()),
                          productionBranch: Type.Optional(Type.String()),
                          repo: Type.Optional(Type.String()),
                          repoId: Type.Optional(Type.Number()),
                          sourceless: Type.Optional(Type.Boolean()),
                          type: Type.Optional(Type.Literal('github')),
                          updatedAt: Type.Optional(Type.Number()),
                        }),
                        Type.Object({
                          createdAt: Type.Optional(Type.Number()),
                          deployHooks: Type.Array(
                            Type.Object({
                              createdAt: Type.Optional(Type.Number()),
                              id: Type.String(),
                              name: Type.String(),
                              ref: Type.String(),
                              url: Type.String(),
                            }),
                          ),
                          gitCredentialId: Type.Optional(Type.String()),
                          productionBranch: Type.Optional(Type.String()),
                          projectId: Type.Optional(Type.String()),
                          projectName: Type.Optional(Type.String()),
                          projectNameWithNamespace: Type.Optional(Type.String()),
                          projectNamespace: Type.Optional(Type.String()),
                          projectUrl: Type.Optional(Type.String()),
                          sourceless: Type.Optional(Type.Boolean()),
                          type: Type.Optional(Type.Literal('gitlab')),
                          updatedAt: Type.Optional(Type.Number()),
                        }),
                        Type.Object({
                          createdAt: Type.Optional(Type.Number()),
                          deployHooks: Type.Array(
                            Type.Object({
                              createdAt: Type.Optional(Type.Number()),
                              id: Type.String(),
                              name: Type.String(),
                              ref: Type.String(),
                              url: Type.String(),
                            }),
                          ),
                          gitCredentialId: Type.Optional(Type.String()),
                          name: Type.Optional(Type.String()),
                          owner: Type.Optional(Type.String()),
                          productionBranch: Type.Optional(Type.String()),
                          slug: Type.Optional(Type.String()),
                          sourceless: Type.Optional(Type.Boolean()),
                          type: Type.Optional(Type.Literal('bitbucket')),
                          updatedAt: Type.Optional(Type.Number()),
                          uuid: Type.Optional(Type.String()),
                          workspaceUuid: Type.Optional(Type.String()),
                        }),
                      ]),
                    ),
                    live: Type.Optional(Type.Boolean()),
                    name: Type.String(),
                    nodeVersion: Type.Union([
                      Type.Literal('18.x'),
                      Type.Literal('16.x'),
                      Type.Literal('14.x'),
                      Type.Literal('12.x'),
                      Type.Literal('10.x'),
                    ]),
                    outputDirectory: Type.Optional(Type.Union([Type.String(), Type.Null()])),
                    passwordProtection: Type.Optional(
                      Type.Union([
                        Type.Object({
                          deploymentType: Type.Union([
                            Type.Literal('preview'),
                            Type.Literal('all'),
                          ]),
                        }),
                        Type.Null(),
                      ]),
                    ),
                    permissions: Type.Optional(
                      Type.Object({
                        Monitoring: Type.Optional(Type.Array(ACLActionSchema)),
                        aliasGlobal: Type.Optional(Type.Array(ACLActionSchema)),
                        aliasProject: Type.Optional(Type.Array(ACLActionSchema)),
                        aliasProtectionBypass: Type.Optional(Type.Array(ACLActionSchema)),
                        analytics: Type.Optional(Type.Array(ACLActionSchema)),
                        analyticsSampling: Type.Optional(Type.Array(ACLActionSchema)),
                        analyticsUsage: Type.Optional(Type.Array(ACLActionSchema)),
                        auditLog: Type.Optional(Type.Array(ACLActionSchema)),
                        awsBillingIntegration: Type.Optional(Type.Array(ACLActionSchema)),
                        billingAddress: Type.Optional(Type.Array(ACLActionSchema)),
                        billingInformation: Type.Optional(Type.Array(ACLActionSchema)),
                        billingInvoice: Type.Optional(Type.Array(ACLActionSchema)),
                        billingInvoiceEmailRecipient: Type.Optional(Type.Array(ACLActionSchema)),
                        billingInvoiceLanguage: Type.Optional(Type.Array(ACLActionSchema)),
                        billingPlan: Type.Optional(Type.Array(ACLActionSchema)),
                        billingPurchaseOrder: Type.Optional(Type.Array(ACLActionSchema)),
                        billingTaxId: Type.Optional(Type.Array(ACLActionSchema)),
                        cacheArtifact: Type.Optional(Type.Array(ACLActionSchema)),
                        cacheArtifactUsageEvent: Type.Optional(Type.Array(ACLActionSchema)),
                        concurrentBuilds: Type.Optional(Type.Array(ACLActionSchema)),
                        connect: Type.Optional(Type.Array(ACLActionSchema)),
                        connectConfiguration: Type.Optional(Type.Array(ACLActionSchema)),
                        connectConfigurationLink: Type.Optional(Type.Array(ACLActionSchema)),
                        deployment: Type.Optional(Type.Array(ACLActionSchema)),
                        deploymentCheck: Type.Optional(Type.Array(ACLActionSchema)),
                        deploymentCheckPreview: Type.Optional(Type.Array(ACLActionSchema)),
                        deploymentPreview: Type.Optional(Type.Array(ACLActionSchema)),
                        deploymentPrivate: Type.Optional(Type.Array(ACLActionSchema)),
                        deploymentProductionGit: Type.Optional(Type.Array(ACLActionSchema)),
                        deploymentRollback: Type.Optional(Type.Array(ACLActionSchema)),
                        domain: Type.Optional(Type.Array(ACLActionSchema)),
                        domainAcceptDelegation: Type.Optional(Type.Array(ACLActionSchema)),
                        domainAuthCodes: Type.Optional(Type.Array(ACLActionSchema)),
                        domainCertificate: Type.Optional(Type.Array(ACLActionSchema)),
                        domainCheckConfig: Type.Optional(Type.Array(ACLActionSchema)),
                        domainMove: Type.Optional(Type.Array(ACLActionSchema)),
                        domainPurchase: Type.Optional(Type.Array(ACLActionSchema)),
                        domainRecord: Type.Optional(Type.Array(ACLActionSchema)),
                        domainTransferIn: Type.Optional(Type.Array(ACLActionSchema)),
                        edgeConfig: Type.Optional(Type.Array(ACLActionSchema)),
                        edgeConfigItem: Type.Optional(Type.Array(ACLActionSchema)),
                        edgeConfigToken: Type.Optional(Type.Array(ACLActionSchema)),
                        endpointVerification: Type.Optional(Type.Array(ACLActionSchema)),
                        event: Type.Optional(Type.Array(ACLActionSchema)),
                        fileUpload: Type.Optional(Type.Array(ACLActionSchema)),
                        gitRepository: Type.Optional(Type.Array(ACLActionSchema)),
                        integration: Type.Optional(Type.Array(ACLActionSchema)),
                        integrationConfiguration: Type.Optional(Type.Array(ACLActionSchema)),
                        integrationConfigurationProjects: Type.Optional(
                          Type.Array(ACLActionSchema),
                        ),
                        integrationConfigurationTransfer: Type.Optional(
                          Type.Array(ACLActionSchema),
                        ),
                        integrationVercelConfigurationOverride: Type.Optional(
                          Type.Array(ACLActionSchema),
                        ),
                        job: Type.Optional(Type.Array(ACLActionSchema)),
                        logDrain: Type.Optional(Type.Array(ACLActionSchema)),
                        monitoringChart: Type.Optional(Type.Array(ACLActionSchema)),
                        monitoringQuery: Type.Optional(Type.Array(ACLActionSchema)),
                        notificationDomainConfiguration: Type.Optional(Type.Array(ACLActionSchema)),
                        notificationDomainExpire: Type.Optional(Type.Array(ACLActionSchema)),
                        notificationDomainMoved: Type.Optional(Type.Array(ACLActionSchema)),
                        notificationDomainPurchase: Type.Optional(Type.Array(ACLActionSchema)),
                        notificationDomainRenewal: Type.Optional(Type.Array(ACLActionSchema)),
                        notificationDomainTransfer: Type.Optional(Type.Array(ACLActionSchema)),
                        notificationDomainUnverified: Type.Optional(Type.Array(ACLActionSchema)),
                        notificationPaymentFailed: Type.Optional(Type.Array(ACLActionSchema)),
                        notificationSpendCap: Type.Optional(Type.Array(ACLActionSchema)),
                        notificationUsageAlert: Type.Optional(Type.Array(ACLActionSchema)),
                        openTelemetryEndpoint: Type.Optional(Type.Array(ACLActionSchema)),
                        passwordProtection: Type.Optional(Type.Array(ACLActionSchema)),
                        paymentMethod: Type.Optional(Type.Array(ACLActionSchema)),
                        permissions: Type.Optional(Type.Array(ACLActionSchema)),
                        previewDeploymentSuffix: Type.Optional(Type.Array(ACLActionSchema)),
                        proTrialOnboarding: Type.Optional(Type.Array(ACLActionSchema)),
                        project: Type.Optional(Type.Array(ACLActionSchema)),
                        projectDeploymentHook: Type.Optional(Type.Array(ACLActionSchema)),
                        projectDomain: Type.Optional(Type.Array(ACLActionSchema)),
                        projectDomainMove: Type.Optional(Type.Array(ACLActionSchema)),
                        projectEnvVars: Type.Optional(Type.Array(ACLActionSchema)),
                        projectEnvVarsProduction: Type.Optional(Type.Array(ACLActionSchema)),
                        projectEnvVarsUnownedByIntegration: Type.Optional(
                          Type.Array(ACLActionSchema),
                        ),
                        projectIntegrationConfiguration: Type.Optional(Type.Array(ACLActionSchema)),
                        projectLink: Type.Optional(Type.Array(ACLActionSchema)),
                        projectMember: Type.Optional(Type.Array(ACLActionSchema)),
                        projectProductionBranch: Type.Optional(Type.Array(ACLActionSchema)),
                        projectProtectionBypass: Type.Optional(Type.Array(ACLActionSchema)),
                        projectTransfer: Type.Optional(Type.Array(ACLActionSchema)),
                        rateLimit: Type.Optional(Type.Array(ACLActionSchema)),
                        redis: Type.Optional(Type.Array(ACLActionSchema)),
                        remoteCaching: Type.Optional(Type.Array(ACLActionSchema)),
                        samlConfig: Type.Optional(Type.Array(ACLActionSchema)),
                        secret: Type.Optional(Type.Array(ACLActionSchema)),
                        sensitiveEnvironmentVariablePolicy: Type.Optional(
                          Type.Array(ACLActionSchema),
                        ),
                        sharedEnvVars: Type.Optional(Type.Array(ACLActionSchema)),
                        sharedEnvVarsProduction: Type.Optional(Type.Array(ACLActionSchema)),
                        spendCapConfiguration: Type.Optional(Type.Array(ACLActionSchema)),
                        spendCapState: Type.Optional(Type.Array(ACLActionSchema)),
                        supportCase: Type.Optional(Type.Array(ACLActionSchema)),
                        supportCaseComment: Type.Optional(Type.Array(ACLActionSchema)),
                        team: Type.Optional(Type.Array(ACLActionSchema)),
                        teamAccessRequest: Type.Optional(Type.Array(ACLActionSchema)),
                        teamFellowMembership: Type.Optional(Type.Array(ACLActionSchema)),
                        teamInvite: Type.Optional(Type.Array(ACLActionSchema)),
                        teamInviteCode: Type.Optional(Type.Array(ACLActionSchema)),
                        teamJoin: Type.Optional(Type.Array(ACLActionSchema)),
                        teamOwnMembership: Type.Optional(Type.Array(ACLActionSchema)),
                        teamOwnMembershipDisconnectSAML: Type.Optional(Type.Array(ACLActionSchema)),
                        token: Type.Optional(Type.Array(ACLActionSchema)),
                        usage: Type.Optional(Type.Array(ACLActionSchema)),
                        user: Type.Optional(Type.Array(ACLActionSchema)),
                        userConnection: Type.Optional(Type.Array(ACLActionSchema)),
                        webAnalytics: Type.Optional(Type.Array(ACLActionSchema)),
                        webhook: Type.Optional(Type.Array(ACLActionSchema)),
                        'webhook-event': Type.Optional(Type.Array(ACLActionSchema)),
                      }),
                    ),
                    protectionBypass: Type.Optional(
                      Type.Record(Type.String(), Type.String(), {
                        description: 'Construct a type with a set of properties K of type T',
                      }),
                    ),
                    publicSource: Type.Optional(Type.Union([Type.Boolean(), Type.Null()])),
                    rootDirectory: Type.Optional(Type.Union([Type.String(), Type.Null()])),
                    serverlessFunctionRegion: Type.Optional(
                      Type.Union([Type.String(), Type.Null()]),
                    ),
                    skipGitConnectDuringLink: Type.Optional(Type.Boolean()),
                    sourceFilesOutsideRootDirectory: Type.Optional(Type.Boolean()),
                    ssoProtection: Type.Optional(
                      Type.Union([
                        Type.Object({
                          deploymentType: Type.Union([
                            Type.Literal('preview'),
                            Type.Literal('all'),
                          ]),
                        }),
                        Type.Null(),
                      ]),
                    ),
                    targets: Type.Optional(
                      Type.Record(
                        Type.String(),
                        Type.String({
                          description: "An object containing the deployment's metadata",
                          examples: [{ foo: 'bar' }],
                        }),
                        {
                          description: "An object containing the deployment's metadata",
                          examples: [{ foo: 'bar' }],
                        },
                      ),
                    ),
                    transferCompletedAt: Type.Optional(Type.Number()),
                    transferStartedAt: Type.Optional(Type.Number()),
                    transferToAccountId: Type.Optional(Type.String()),
                    transferredFromAccountId: Type.Optional(Type.String()),
                    updatedAt: Type.Optional(Type.Number()),
                  }),
                ),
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
      toStandardSchemaV1(
        Type.Object({
          idOrName: Type.Union(
            [
              Type.String(),
              Codec(
                Type.String({
                  pattern:
                    '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
                }),
              )
                .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
                .Encode((value) => (value ? 'true' : 'false')),
            ],
            { description: 'The unique project identifier or the project name' },
          ),
        }),
      ),
    ),
    validator('query', toStandardSchemaV1(Type.Object({ teamId: Type.Optional(Type.String()) }))),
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
      toStandardSchemaV1(
        Type.Object({
          idOrName: Type.String({
            description: 'The unique project identifier or the project name',
            examples: ['prj_12HKQaOmR5t5Uy6vdcQsNIiZgHGB'],
          }),
        }),
      ),
    ),
    validator('query', toStandardSchemaV1(Type.Object({ teamId: Type.Optional(Type.String()) }))),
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
                toStandardSchemaV1(
                  Type.Object({
                    accountId: Type.String(),
                    analytics: Type.Optional(
                      Type.Object({
                        canceledAt: Type.Union([Type.Number(), Type.Null()]),
                        disabledAt: Type.Number(),
                        enabledAt: Type.Number(),
                        id: Type.String(),
                        paidAt: Type.Optional(Type.Number()),
                        sampleRatePercent: Type.Optional(Type.Union([Type.Number(), Type.Null()])),
                        spendLimitInDollars: Type.Optional(
                          Type.Union([Type.Number(), Type.Null()]),
                        ),
                      }),
                    ),
                    autoExposeSystemEnvs: Type.Optional(Type.Boolean()),
                    buildCommand: Type.Optional(Type.Union([Type.String(), Type.Null()])),
                    commandForIgnoringBuildStep: Type.Optional(
                      Type.Union([Type.String(), Type.Null()]),
                    ),
                    connectConfigurationId: Type.Optional(Type.Union([Type.String(), Type.Null()])),
                    createdAt: Type.Optional(Type.Number()),
                    devCommand: Type.Optional(Type.Union([Type.String(), Type.Null()])),
                    directoryListing: Type.Boolean(),
                    enablePreviewFeedback: Type.Optional(Type.Union([Type.Boolean(), Type.Null()])),
                    env: Type.Optional(
                      Type.Array(
                        Type.Object({
                          configurationId: Type.Optional(Type.Union([Type.String(), Type.Null()])),
                          createdAt: Type.Optional(Type.Number()),
                          createdBy: Type.Optional(Type.Union([Type.String(), Type.Null()])),
                          decrypted: Type.Optional(
                            Type.Boolean({ description: 'Whether `value` is decrypted.' }),
                          ),
                          edgeConfigId: Type.Optional(Type.Union([Type.String(), Type.Null()])),
                          edgeConfigTokenId: Type.Optional(
                            Type.Union([Type.String(), Type.Null()]),
                          ),
                          gitBranch: Type.Optional(Type.String()),
                          id: Type.Optional(Type.String()),
                          key: Type.String(),
                          target: Type.Optional(
                            Type.Union([
                              Type.Array(
                                Type.Union([
                                  Type.Literal('production'),
                                  Type.Literal('preview'),
                                  Type.Literal('development'),
                                  Type.Literal('preview'),
                                  Type.Literal('development'),
                                ]),
                              ),
                              Type.Union([
                                Type.Literal('production'),
                                Type.Literal('preview'),
                                Type.Literal('development'),
                                Type.Literal('preview'),
                                Type.Literal('development'),
                              ]),
                            ]),
                          ),
                          type: Type.Union([
                            Type.Literal('secret'),
                            Type.Literal('system'),
                            Type.Literal('encrypted'),
                            Type.Literal('plain'),
                            Type.Literal('sensitive'),
                          ]),
                          updatedAt: Type.Optional(Type.Number()),
                          updatedBy: Type.Optional(Type.Union([Type.String(), Type.Null()])),
                          value: Type.String(),
                        }),
                      ),
                    ),
                    framework: Type.Optional(
                      Type.Union([
                        Type.Union([
                          Type.Literal('blitzjs'),
                          Type.Literal('nextjs'),
                          Type.Literal('gatsby'),
                          Type.Literal('remix'),
                          Type.Literal('astro'),
                          Type.Literal('hexo'),
                          Type.Literal('eleventy'),
                          Type.Literal('docusaurus-2'),
                          Type.Literal('docusaurus'),
                          Type.Literal('preact'),
                          Type.Literal('solidstart'),
                          Type.Literal('dojo'),
                          Type.Literal('ember'),
                          Type.Literal('vue'),
                          Type.Literal('scully'),
                          Type.Literal('ionic-angular'),
                          Type.Literal('angular'),
                          Type.Literal('polymer'),
                          Type.Literal('svelte'),
                          Type.Literal('sveltekit'),
                          Type.Literal('sveltekit-1'),
                          Type.Literal('ionic-react'),
                          Type.Literal('create-react-app'),
                          Type.Literal('gridsome'),
                          Type.Literal('umijs'),
                          Type.Literal('sapper'),
                          Type.Literal('saber'),
                          Type.Literal('stencil'),
                          Type.Literal('nuxtjs'),
                          Type.Literal('redwoodjs'),
                          Type.Literal('hugo'),
                          Type.Literal('jekyll'),
                          Type.Literal('brunch'),
                          Type.Literal('middleman'),
                          Type.Literal('zola'),
                          Type.Literal('hydrogen'),
                          Type.Literal('vite'),
                          Type.Literal('vitepress'),
                          Type.Literal('vuepress'),
                          Type.Literal('parcel'),
                          Type.Literal('sanity'),
                        ]),
                        Type.Null(),
                      ]),
                    ),
                    gitForkProtection: Type.Optional(Type.Boolean()),
                    hasFloatingAliases: Type.Optional(Type.Boolean()),
                    id: Type.String(),
                    installCommand: Type.Optional(Type.Union([Type.String(), Type.Null()])),
                    lastRollbackTarget: Type.Optional(
                      Type.Union([
                        Type.Object({
                          fromDeploymentId: Type.String(),
                          jobStatus: Type.Union([
                            Type.Literal('succeeded'),
                            Type.Literal('failed'),
                            Type.Literal('skipped'),
                            Type.Literal('pending'),
                            Type.Literal('in-progress'),
                          ]),
                          requestedAt: Type.Number(),
                          toDeploymentId: Type.String(),
                        }),
                        Type.Null(),
                      ]),
                    ),
                    latestDeployments: Type.Optional(
                      Type.Array(
                        Type.Object({
                          alias: Type.Optional(Type.Array(Type.String())),
                          aliasAssigned: Type.Optional(
                            Type.Union([Type.Union([Type.Number(), Type.Boolean()]), Type.Null()]),
                          ),
                          aliasError: Type.Optional(
                            Type.Union([
                              Type.Object({ code: Type.String(), message: Type.String() }),
                              Type.Null(),
                            ]),
                          ),
                          aliasFinal: Type.Optional(Type.Union([Type.String(), Type.Null()])),
                          automaticAliases: Type.Optional(Type.Array(Type.String())),
                          buildingAt: Type.Optional(Type.Number()),
                          builds: Type.Optional(
                            Type.Array(
                              Type.Object({
                                dest: Type.Optional(Type.String()),
                                src: Type.Optional(Type.String()),
                                use: Type.String(),
                              }),
                            ),
                          ),
                          checksConclusion: Type.Optional(
                            Type.Union([
                              Type.Literal('succeeded'),
                              Type.Literal('failed'),
                              Type.Literal('skipped'),
                              Type.Literal('canceled'),
                            ]),
                          ),
                          checksState: Type.Optional(
                            Type.Union([
                              Type.Literal('registered'),
                              Type.Literal('running'),
                              Type.Literal('completed'),
                            ]),
                          ),
                          createdAt: Type.Number(),
                          createdIn: Type.String(),
                          creator: Type.Union([
                            Type.Object({
                              email: Type.String(),
                              githubLogin: Type.Optional(Type.String()),
                              gitlabLogin: Type.Optional(Type.String()),
                              uid: Type.String(),
                              username: Type.String(),
                            }),
                            Type.Null(),
                          ]),
                          deploymentHostname: Type.String(),
                          forced: Type.Optional(Type.Boolean()),
                          id: Type.String(),
                          meta: Type.Optional(
                            Type.Record(Type.String(), Type.String(), {
                              description: 'Construct a type with a set of properties K of type T',
                            }),
                          ),
                          monorepoManager: Type.Optional(Type.Union([Type.String(), Type.Null()])),
                          name: Type.String(),
                          plan: Type.Union([
                            Type.Literal('hobby'),
                            Type.Literal('enterprise'),
                            Type.Literal('pro'),
                            Type.Literal('oss'),
                          ]),
                          previewCommentsEnabled: Type.Optional(
                            Type.Boolean({
                              description:
                                'Whether or not preview comments are enabled for the deployment',
                              examples: [false],
                            }),
                          ),
                          private: Type.Boolean(),
                          readyAt: Type.Optional(Type.Number()),
                          readyState: Type.Union([
                            Type.Literal('BUILDING'),
                            Type.Literal('ERROR'),
                            Type.Literal('INITIALIZING'),
                            Type.Literal('QUEUED'),
                            Type.Literal('READY'),
                            Type.Literal('CANCELED'),
                          ]),
                          requestedAt: Type.Optional(Type.Number()),
                          target: Type.Optional(Type.Union([Type.String(), Type.Null()])),
                          teamId: Type.Optional(Type.Union([Type.String(), Type.Null()])),
                          type: Type.Literal('LAMBDAS'),
                          url: Type.String(),
                          userId: Type.String(),
                          withCache: Type.Optional(Type.Boolean()),
                        }),
                      ),
                    ),
                    link: Type.Optional(
                      Type.Union([
                        Type.Object({
                          createdAt: Type.Optional(Type.Number()),
                          deployHooks: Type.Array(
                            Type.Object({
                              createdAt: Type.Optional(Type.Number()),
                              id: Type.String(),
                              name: Type.String(),
                              ref: Type.String(),
                              url: Type.String(),
                            }),
                          ),
                          gitCredentialId: Type.Optional(Type.String()),
                          org: Type.Optional(Type.String()),
                          productionBranch: Type.Optional(Type.String()),
                          repo: Type.Optional(Type.String()),
                          repoId: Type.Optional(Type.Number()),
                          sourceless: Type.Optional(Type.Boolean()),
                          type: Type.Optional(Type.Literal('github')),
                          updatedAt: Type.Optional(Type.Number()),
                        }),
                        Type.Object({
                          createdAt: Type.Optional(Type.Number()),
                          deployHooks: Type.Array(
                            Type.Object({
                              createdAt: Type.Optional(Type.Number()),
                              id: Type.String(),
                              name: Type.String(),
                              ref: Type.String(),
                              url: Type.String(),
                            }),
                          ),
                          gitCredentialId: Type.Optional(Type.String()),
                          productionBranch: Type.Optional(Type.String()),
                          projectId: Type.Optional(Type.String()),
                          projectName: Type.Optional(Type.String()),
                          projectNameWithNamespace: Type.Optional(Type.String()),
                          projectNamespace: Type.Optional(Type.String()),
                          projectUrl: Type.Optional(Type.String()),
                          sourceless: Type.Optional(Type.Boolean()),
                          type: Type.Optional(Type.Literal('gitlab')),
                          updatedAt: Type.Optional(Type.Number()),
                        }),
                        Type.Object({
                          createdAt: Type.Optional(Type.Number()),
                          deployHooks: Type.Array(
                            Type.Object({
                              createdAt: Type.Optional(Type.Number()),
                              id: Type.String(),
                              name: Type.String(),
                              ref: Type.String(),
                              url: Type.String(),
                            }),
                          ),
                          gitCredentialId: Type.Optional(Type.String()),
                          name: Type.Optional(Type.String()),
                          owner: Type.Optional(Type.String()),
                          productionBranch: Type.Optional(Type.String()),
                          slug: Type.Optional(Type.String()),
                          sourceless: Type.Optional(Type.Boolean()),
                          type: Type.Optional(Type.Literal('bitbucket')),
                          updatedAt: Type.Optional(Type.Number()),
                          uuid: Type.Optional(Type.String()),
                          workspaceUuid: Type.Optional(Type.String()),
                        }),
                      ]),
                    ),
                    live: Type.Optional(Type.Boolean()),
                    name: Type.String(),
                    nodeVersion: Type.Union([
                      Type.Literal('18.x'),
                      Type.Literal('16.x'),
                      Type.Literal('14.x'),
                      Type.Literal('12.x'),
                      Type.Literal('10.x'),
                    ]),
                    outputDirectory: Type.Optional(Type.Union([Type.String(), Type.Null()])),
                    passwordProtection: Type.Optional(
                      Type.Union([
                        Type.Object({
                          deploymentType: Type.Union([
                            Type.Literal('all'),
                            Type.Literal('preview'),
                          ]),
                        }),
                        Type.Null(),
                      ]),
                    ),
                    permissions: Type.Optional(
                      Type.Object({
                        Monitoring: Type.Optional(Type.Array(ACLActionSchema)),
                        aliasGlobal: Type.Optional(Type.Array(ACLActionSchema)),
                        aliasProject: Type.Optional(Type.Array(ACLActionSchema)),
                        aliasProtectionBypass: Type.Optional(Type.Array(ACLActionSchema)),
                        analytics: Type.Optional(Type.Array(ACLActionSchema)),
                        analyticsSampling: Type.Optional(Type.Array(ACLActionSchema)),
                        analyticsUsage: Type.Optional(Type.Array(ACLActionSchema)),
                        auditLog: Type.Optional(Type.Array(ACLActionSchema)),
                        awsBillingIntegration: Type.Optional(Type.Array(ACLActionSchema)),
                        billingAddress: Type.Optional(Type.Array(ACLActionSchema)),
                        billingInformation: Type.Optional(Type.Array(ACLActionSchema)),
                        billingInvoice: Type.Optional(Type.Array(ACLActionSchema)),
                        billingInvoiceEmailRecipient: Type.Optional(Type.Array(ACLActionSchema)),
                        billingInvoiceLanguage: Type.Optional(Type.Array(ACLActionSchema)),
                        billingPlan: Type.Optional(Type.Array(ACLActionSchema)),
                        billingPurchaseOrder: Type.Optional(Type.Array(ACLActionSchema)),
                        billingTaxId: Type.Optional(Type.Array(ACLActionSchema)),
                        cacheArtifact: Type.Optional(Type.Array(ACLActionSchema)),
                        cacheArtifactUsageEvent: Type.Optional(Type.Array(ACLActionSchema)),
                        concurrentBuilds: Type.Optional(Type.Array(ACLActionSchema)),
                        connect: Type.Optional(Type.Array(ACLActionSchema)),
                        connectConfiguration: Type.Optional(Type.Array(ACLActionSchema)),
                        connectConfigurationLink: Type.Optional(Type.Array(ACLActionSchema)),
                        deployment: Type.Optional(Type.Array(ACLActionSchema)),
                        deploymentCheck: Type.Optional(Type.Array(ACLActionSchema)),
                        deploymentCheckPreview: Type.Optional(Type.Array(ACLActionSchema)),
                        deploymentPreview: Type.Optional(Type.Array(ACLActionSchema)),
                        deploymentPrivate: Type.Optional(Type.Array(ACLActionSchema)),
                        deploymentProductionGit: Type.Optional(Type.Array(ACLActionSchema)),
                        deploymentRollback: Type.Optional(Type.Array(ACLActionSchema)),
                        domain: Type.Optional(Type.Array(ACLActionSchema)),
                        domainAcceptDelegation: Type.Optional(Type.Array(ACLActionSchema)),
                        domainAuthCodes: Type.Optional(Type.Array(ACLActionSchema)),
                        domainCertificate: Type.Optional(Type.Array(ACLActionSchema)),
                        domainCheckConfig: Type.Optional(Type.Array(ACLActionSchema)),
                        domainMove: Type.Optional(Type.Array(ACLActionSchema)),
                        domainPurchase: Type.Optional(Type.Array(ACLActionSchema)),
                        domainRecord: Type.Optional(Type.Array(ACLActionSchema)),
                        domainTransferIn: Type.Optional(Type.Array(ACLActionSchema)),
                        edgeConfig: Type.Optional(Type.Array(ACLActionSchema)),
                        edgeConfigItem: Type.Optional(Type.Array(ACLActionSchema)),
                        edgeConfigToken: Type.Optional(Type.Array(ACLActionSchema)),
                        endpointVerification: Type.Optional(Type.Array(ACLActionSchema)),
                        event: Type.Optional(Type.Array(ACLActionSchema)),
                        fileUpload: Type.Optional(Type.Array(ACLActionSchema)),
                        gitRepository: Type.Optional(Type.Array(ACLActionSchema)),
                        integration: Type.Optional(Type.Array(ACLActionSchema)),
                        integrationConfiguration: Type.Optional(Type.Array(ACLActionSchema)),
                        integrationConfigurationProjects: Type.Optional(
                          Type.Array(ACLActionSchema),
                        ),
                        integrationConfigurationTransfer: Type.Optional(
                          Type.Array(ACLActionSchema),
                        ),
                        integrationVercelConfigurationOverride: Type.Optional(
                          Type.Array(ACLActionSchema),
                        ),
                        job: Type.Optional(Type.Array(ACLActionSchema)),
                        logDrain: Type.Optional(Type.Array(ACLActionSchema)),
                        monitoringChart: Type.Optional(Type.Array(ACLActionSchema)),
                        monitoringQuery: Type.Optional(Type.Array(ACLActionSchema)),
                        notificationDomainConfiguration: Type.Optional(Type.Array(ACLActionSchema)),
                        notificationDomainExpire: Type.Optional(Type.Array(ACLActionSchema)),
                        notificationDomainMoved: Type.Optional(Type.Array(ACLActionSchema)),
                        notificationDomainPurchase: Type.Optional(Type.Array(ACLActionSchema)),
                        notificationDomainRenewal: Type.Optional(Type.Array(ACLActionSchema)),
                        notificationDomainTransfer: Type.Optional(Type.Array(ACLActionSchema)),
                        notificationDomainUnverified: Type.Optional(Type.Array(ACLActionSchema)),
                        notificationPaymentFailed: Type.Optional(Type.Array(ACLActionSchema)),
                        notificationSpendCap: Type.Optional(Type.Array(ACLActionSchema)),
                        notificationUsageAlert: Type.Optional(Type.Array(ACLActionSchema)),
                        openTelemetryEndpoint: Type.Optional(Type.Array(ACLActionSchema)),
                        passwordProtection: Type.Optional(Type.Array(ACLActionSchema)),
                        paymentMethod: Type.Optional(Type.Array(ACLActionSchema)),
                        permissions: Type.Optional(Type.Array(ACLActionSchema)),
                        previewDeploymentSuffix: Type.Optional(Type.Array(ACLActionSchema)),
                        proTrialOnboarding: Type.Optional(Type.Array(ACLActionSchema)),
                        project: Type.Optional(Type.Array(ACLActionSchema)),
                        projectDeploymentHook: Type.Optional(Type.Array(ACLActionSchema)),
                        projectDomain: Type.Optional(Type.Array(ACLActionSchema)),
                        projectDomainMove: Type.Optional(Type.Array(ACLActionSchema)),
                        projectEnvVars: Type.Optional(Type.Array(ACLActionSchema)),
                        projectEnvVarsProduction: Type.Optional(Type.Array(ACLActionSchema)),
                        projectEnvVarsUnownedByIntegration: Type.Optional(
                          Type.Array(ACLActionSchema),
                        ),
                        projectIntegrationConfiguration: Type.Optional(Type.Array(ACLActionSchema)),
                        projectLink: Type.Optional(Type.Array(ACLActionSchema)),
                        projectMember: Type.Optional(Type.Array(ACLActionSchema)),
                        projectProductionBranch: Type.Optional(Type.Array(ACLActionSchema)),
                        projectProtectionBypass: Type.Optional(Type.Array(ACLActionSchema)),
                        projectTransfer: Type.Optional(Type.Array(ACLActionSchema)),
                        rateLimit: Type.Optional(Type.Array(ACLActionSchema)),
                        redis: Type.Optional(Type.Array(ACLActionSchema)),
                        remoteCaching: Type.Optional(Type.Array(ACLActionSchema)),
                        samlConfig: Type.Optional(Type.Array(ACLActionSchema)),
                        secret: Type.Optional(Type.Array(ACLActionSchema)),
                        sensitiveEnvironmentVariablePolicy: Type.Optional(
                          Type.Array(ACLActionSchema),
                        ),
                        sharedEnvVars: Type.Optional(Type.Array(ACLActionSchema)),
                        sharedEnvVarsProduction: Type.Optional(Type.Array(ACLActionSchema)),
                        spendCapConfiguration: Type.Optional(Type.Array(ACLActionSchema)),
                        spendCapState: Type.Optional(Type.Array(ACLActionSchema)),
                        supportCase: Type.Optional(Type.Array(ACLActionSchema)),
                        supportCaseComment: Type.Optional(Type.Array(ACLActionSchema)),
                        team: Type.Optional(Type.Array(ACLActionSchema)),
                        teamAccessRequest: Type.Optional(Type.Array(ACLActionSchema)),
                        teamFellowMembership: Type.Optional(Type.Array(ACLActionSchema)),
                        teamInvite: Type.Optional(Type.Array(ACLActionSchema)),
                        teamInviteCode: Type.Optional(Type.Array(ACLActionSchema)),
                        teamJoin: Type.Optional(Type.Array(ACLActionSchema)),
                        teamOwnMembership: Type.Optional(Type.Array(ACLActionSchema)),
                        teamOwnMembershipDisconnectSAML: Type.Optional(Type.Array(ACLActionSchema)),
                        token: Type.Optional(Type.Array(ACLActionSchema)),
                        usage: Type.Optional(Type.Array(ACLActionSchema)),
                        user: Type.Optional(Type.Array(ACLActionSchema)),
                        userConnection: Type.Optional(Type.Array(ACLActionSchema)),
                        webAnalytics: Type.Optional(Type.Array(ACLActionSchema)),
                        webhook: Type.Optional(Type.Array(ACLActionSchema)),
                        'webhook-event': Type.Optional(Type.Array(ACLActionSchema)),
                      }),
                    ),
                    protectionBypass: Type.Optional(
                      Type.Record(Type.String(), Type.String(), {
                        description: 'Construct a type with a set of properties K of type T',
                      }),
                    ),
                    publicSource: Type.Optional(Type.Union([Type.Boolean(), Type.Null()])),
                    rootDirectory: Type.Optional(Type.Union([Type.String(), Type.Null()])),
                    serverlessFunctionRegion: Type.Optional(
                      Type.Union([Type.String(), Type.Null()]),
                    ),
                    skipGitConnectDuringLink: Type.Optional(Type.Boolean()),
                    sourceFilesOutsideRootDirectory: Type.Optional(Type.Boolean()),
                    ssoProtection: Type.Optional(
                      Type.Union([
                        Type.Object({
                          deploymentType: Type.Union([
                            Type.Literal('all'),
                            Type.Literal('preview'),
                          ]),
                        }),
                        Type.Null(),
                      ]),
                    ),
                    targets: Type.Optional(
                      Type.Record(
                        Type.String(),
                        Type.String({
                          description: "An object containing the deployment's metadata",
                          examples: [{ foo: 'bar' }],
                        }),
                        {
                          description: "An object containing the deployment's metadata",
                          examples: [{ foo: 'bar' }],
                        },
                      ),
                    ),
                    transferCompletedAt: Type.Optional(Type.Number()),
                    transferStartedAt: Type.Optional(Type.Number()),
                    transferToAccountId: Type.Optional(Type.String()),
                    transferredFromAccountId: Type.Optional(Type.String()),
                    updatedAt: Type.Optional(Type.Number()),
                  }),
                ),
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
      toStandardSchemaV1(
        Type.Object({
          idOrName: Type.String({
            description: 'The unique project identifier or the project name',
            examples: ['prj_12HKQaOmR5t5Uy6vdcQsNIiZgHGB'],
          }),
        }),
      ),
    ),
    validator('query', toStandardSchemaV1(Type.Object({ teamId: Type.Optional(Type.String()) }))),
    validator(
      'json',
      toStandardSchemaV1(
        Type.Object(
          {
            autoExposeSystemEnvs: Type.Optional(Type.Boolean()),
            buildCommand: Type.Optional(
              Type.Union([
                Type.String({
                  maxLength: 256,
                  description:
                    'The build command for this project. When `null` is used this value will be automatically detected',
                }),
                Type.Null(),
              ]),
            ),
            commandForIgnoringBuildStep: Type.Optional(
              Type.Union([Type.String({ maxLength: 256 }), Type.Null()]),
            ),
            devCommand: Type.Optional(
              Type.Union([
                Type.String({
                  maxLength: 256,
                  description:
                    'The dev command for this project. When `null` is used this value will be automatically detected',
                }),
                Type.Null(),
              ]),
            ),
            directoryListing: Type.Optional(Type.Boolean()),
            enablePreviewFeedback: Type.Optional(
              Type.Union([
                Type.Boolean({ description: 'Opt-in to Preview comments on the project level' }),
                Type.Null(),
              ]),
            ),
            framework: Type.Optional(
              Type.Union([
                Type.Union(
                  [
                    Type.Literal('blitzjs'),
                    Type.Literal('nextjs'),
                    Type.Literal('gatsby'),
                    Type.Literal('remix'),
                    Type.Literal('astro'),
                    Type.Literal('hexo'),
                    Type.Literal('eleventy'),
                    Type.Literal('docusaurus-2'),
                    Type.Literal('docusaurus'),
                    Type.Literal('preact'),
                    Type.Literal('solidstart'),
                    Type.Literal('dojo'),
                    Type.Literal('ember'),
                    Type.Literal('vue'),
                    Type.Literal('scully'),
                    Type.Literal('ionic-angular'),
                    Type.Literal('angular'),
                    Type.Literal('polymer'),
                    Type.Literal('svelte'),
                    Type.Literal('sveltekit'),
                    Type.Literal('sveltekit-1'),
                    Type.Literal('ionic-react'),
                    Type.Literal('create-react-app'),
                    Type.Literal('gridsome'),
                    Type.Literal('umijs'),
                    Type.Literal('sapper'),
                    Type.Literal('saber'),
                    Type.Literal('stencil'),
                    Type.Literal('nuxtjs'),
                    Type.Literal('redwoodjs'),
                    Type.Literal('hugo'),
                    Type.Literal('jekyll'),
                    Type.Literal('brunch'),
                    Type.Literal('middleman'),
                    Type.Literal('zola'),
                    Type.Literal('hydrogen'),
                    Type.Literal('vite'),
                    Type.Literal('vitepress'),
                    Type.Literal('vuepress'),
                    Type.Literal('parcel'),
                    Type.Literal('sanity'),
                  ],
                  {
                    description:
                      'The framework that is being used for this project. When `null` is used no framework is selected',
                  },
                ),
                Type.Null(),
              ]),
            ),
            gitForkProtection: Type.Optional(
              Type.Boolean({
                description:
                  "Specifies whether PRs from Git forks should require a team member's authorization before it can be deployed",
              }),
            ),
            installCommand: Type.Optional(
              Type.Union([
                Type.String({
                  maxLength: 256,
                  description:
                    'The install command for this project. When `null` is used this value will be automatically detected',
                }),
                Type.Null(),
              ]),
            ),
            name: Type.Optional(
              Type.String({
                pattern: '^[a-z0-9]([a-z0-9]|-[a-z0-9])*$',
                maxLength: 100,
                description: 'The desired name for the project',
                examples: ['a-project-name'],
              }),
            ),
            nodeVersion: Type.Optional(
              Type.Union([
                Type.Literal('18.x'),
                Type.Literal('16.x'),
                Type.Literal('14.x'),
                Type.Literal('12.x'),
                Type.Literal('10.x'),
              ]),
            ),
            outputDirectory: Type.Optional(
              Type.Union([
                Type.String({
                  maxLength: 256,
                  description:
                    'The output directory of the project. When `null` is used this value will be automatically detected',
                }),
                Type.Null(),
              ]),
            ),
            passwordProtection: Type.Optional(
              Type.Union([
                Type.Object(
                  {
                    deploymentType: Type.Union([Type.Literal('all'), Type.Literal('preview')], {
                      description:
                        'Specify if the password will apply to every Deployment Target or just Preview',
                    }),
                    password: Type.Optional(
                      Type.Union([
                        Type.String({
                          maxLength: 72,
                          description:
                            'The password that will be used to protect Project Deployments',
                        }),
                        Type.Null(),
                      ]),
                    ),
                  },
                  {
                    additionalProperties: false,
                    description: 'Allows to protect project deployments with a password',
                  },
                ),
                Type.Null(),
              ]),
            ),
            publicSource: Type.Optional(
              Type.Union([
                Type.Boolean({
                  description:
                    'Specifies whether the source code and logs of the deployments for this project should be public or not',
                }),
                Type.Null(),
              ]),
            ),
            rootDirectory: Type.Optional(
              Type.Union([
                Type.String({
                  maxLength: 256,
                  description:
                    'The name of a directory or relative path to the source code of your project. When `null` is used it will default to the project root',
                }),
                Type.Null(),
              ]),
            ),
            serverlessFunctionRegion: Type.Optional(
              Type.Union([
                Type.String({
                  maxLength: 4,
                  description: 'The region to deploy Serverless Functions in this project',
                }),
                Type.Null(),
              ]),
            ),
            skipGitConnectDuringLink: Type.Optional(
              Type.Boolean({
                description:
                  'Opts-out of the message prompting a CLI user to connect a Git repository in `vercel link`.',
                deprecated: true,
              }),
            ),
            sourceFilesOutsideRootDirectory: Type.Optional(
              Type.Boolean({
                description: 'Indicates if there are source files outside of the root directory',
              }),
            ),
            ssoProtection: Type.Optional(
              Type.Union([
                Type.Object(
                  {
                    deploymentType: Type.Optional(
                      Type.Union([Type.Literal('all'), Type.Literal('preview')], {
                        description:
                          'Specify if the Vercel Authentication (SSO Protection) will apply to every Deployment Target or just Preview',
                        default: 'preview',
                      }),
                    ),
                  },
                  {
                    additionalProperties: false,
                    description:
                      'Ensures visitors to your Preview Deployments are logged into Vercel and have a minimum of Viewer access on your team',
                  },
                ),
                Type.Null(),
              ]),
            ),
          },
          { additionalProperties: false },
        ),
      ),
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
                toStandardSchemaV1(
                  Type.Object({
                    domains: Type.Array(
                      Type.Object({
                        apexName: Type.String(),
                        createdAt: Type.Optional(Type.Number()),
                        gitBranch: Type.Optional(Type.Union([Type.String(), Type.Null()])),
                        name: Type.String(),
                        projectId: Type.String(),
                        redirect: Type.Optional(Type.Union([Type.String(), Type.Null()])),
                        redirectStatusCode: Type.Optional(
                          Type.Union([
                            Type.Union([
                              Type.Literal(307),
                              Type.Literal(301),
                              Type.Literal(302),
                              Type.Literal(308),
                            ]),
                            Type.Null(),
                          ]),
                        ),
                        updatedAt: Type.Optional(Type.Number()),
                        verification: Type.Optional(
                          Type.Array(
                            Type.Object(
                              {
                                domain: Type.String(),
                                reason: Type.String(),
                                type: Type.String(),
                                value: Type.String(),
                              },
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
                        verified: Type.Boolean({
                          description:
                            '`true` if the domain is verified for use with the project. If `false` it will not be used as an alias on this project until the challenge in `verification` is completed.',
                        }),
                      }),
                    ),
                    pagination: PaginationSchema,
                  }),
                ),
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
      toStandardSchemaV1(
        Type.Object({
          idOrName: Type.Union(
            [
              Type.String(),
              Codec(
                Type.Refine(
                  Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                  (value) => Number.isSafeInteger(Number(value)),
                  () => 'must be a safe integer',
                ),
              )
                .Decode((value) => Number(value))
                .Encode((value) => String(value)),
            ],
            { description: 'The unique project identifier or the project name' },
          ),
        }),
      ),
    ),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          production: Type.Optional(
            Type.Union([Type.Literal('true'), Type.Literal('false')], {
              description: 'Filters only production domains when set to `true`.',
              default: 'false',
            }),
          ),
          gitBranch: Type.Optional(
            Type.String({ description: 'Filters domains based on specific branch.' }),
          ),
          redirects: Type.Optional(
            Type.Union([Type.Literal('true'), Type.Literal('false')], {
              description:
                'Excludes redirect project domains when \\"false\\". Includes redirect project domains when \\"true\\" (default).',
              default: 'true',
            }),
          ),
          redirect: Type.Optional(
            Type.String({
              description: 'Filters domains based on their redirect target.',
              examples: ['example.com'],
            }),
          ),
          verified: Type.Optional(
            Type.Union([Type.Literal('true'), Type.Literal('false')], {
              description: 'Filters domains based on their verification status.',
            }),
          ),
          limit: Type.Optional(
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
          since: Type.Optional(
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
          until: Type.Optional(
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
          order: Type.Optional(
            Type.Union([Type.Literal('ASC'), Type.Literal('DESC')], {
              description: 'Domains sort order by createdAt',
              default: 'DESC',
            }),
          ),
          teamId: Type.Optional(Type.String()),
        }),
      ),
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
                toStandardSchemaV1(
                  Type.Object({
                    apexName: Type.String(),
                    createdAt: Type.Optional(Type.Number()),
                    gitBranch: Type.Optional(Type.Union([Type.String(), Type.Null()])),
                    name: Type.String(),
                    projectId: Type.String(),
                    redirect: Type.Optional(Type.Union([Type.String(), Type.Null()])),
                    redirectStatusCode: Type.Optional(
                      Type.Union([
                        Type.Union([
                          Type.Literal(307),
                          Type.Literal(301),
                          Type.Literal(302),
                          Type.Literal(308),
                        ]),
                        Type.Null(),
                      ]),
                    ),
                    updatedAt: Type.Optional(Type.Number()),
                    verification: Type.Optional(
                      Type.Array(
                        Type.Object(
                          {
                            domain: Type.String(),
                            reason: Type.String(),
                            type: Type.String(),
                            value: Type.String(),
                          },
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
                    verified: Type.Boolean({
                      description:
                        '`true` if the domain is verified for use with the project. If `false` it will not be used as an alias on this project until the challenge in `verification` is completed.',
                    }),
                  }),
                ),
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
      toStandardSchemaV1(
        Type.Object({
          idOrName: Type.String({
            description: 'The unique project identifier or the project name',
          }),
        }),
      ),
    ),
    validator('query', toStandardSchemaV1(Type.Object({ teamId: Type.Optional(Type.String()) }))),
    validator(
      'json',
      toStandardSchemaV1(
        Type.Object({
          gitBranch: Type.Optional(
            Type.Union([
              Type.String({
                maxLength: 250,
                description: 'Git branch to link the project domain',
                examples: [null],
              }),
              Type.Null(),
            ]),
          ),
          name: Type.String({
            description: 'The project domain name',
            examples: ['www.example.com'],
          }),
          redirect: Type.Optional(
            Type.Union([
              Type.String({
                description: 'Target destination domain for redirect',
                examples: ['foobar.com'],
              }),
              Type.Null(),
            ]),
          ),
          redirectStatusCode: Type.Optional(
            Type.Union([
              Type.Union(
                [Type.Literal(301), Type.Literal(302), Type.Literal(307), Type.Literal(308)],
                { description: 'Status code for domain redirect', examples: [307] },
              ),
              Type.Null(),
            ]),
          ),
        }),
      ),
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
                toStandardSchemaV1(
                  Type.Object({
                    apexName: Type.String(),
                    createdAt: Type.Optional(Type.Number()),
                    gitBranch: Type.Optional(Type.Union([Type.String(), Type.Null()])),
                    name: Type.String(),
                    projectId: Type.String(),
                    redirect: Type.Optional(Type.Union([Type.String(), Type.Null()])),
                    redirectStatusCode: Type.Optional(
                      Type.Union([
                        Type.Union([
                          Type.Literal(307),
                          Type.Literal(301),
                          Type.Literal(302),
                          Type.Literal(308),
                        ]),
                        Type.Null(),
                      ]),
                    ),
                    updatedAt: Type.Optional(Type.Number()),
                    verification: Type.Optional(
                      Type.Array(
                        Type.Object(
                          {
                            domain: Type.String(),
                            reason: Type.String(),
                            type: Type.String(),
                            value: Type.String(),
                          },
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
                    verified: Type.Boolean({
                      description:
                        '`true` if the domain is verified for use with the project. If `false` it will not be used as an alias on this project until the challenge in `verification` is completed.',
                    }),
                  }),
                ),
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
      toStandardSchemaV1(
        Type.Object({
          idOrName: Type.String({
            description: 'The unique project identifier or the project name',
          }),
          domain: Type.String({
            description: 'The project domain name',
            examples: ['www.example.com'],
          }),
        }),
      ),
    ),
    validator('query', toStandardSchemaV1(Type.Object({ teamId: Type.Optional(Type.String()) }))),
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
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(Type.Object({}))) },
          },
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
      toStandardSchemaV1(
        Type.Object({
          idOrName: Type.String({
            description: 'The unique project identifier or the project name',
          }),
          domain: Type.String({
            description: 'The project domain name',
            examples: ['www.example.com'],
          }),
        }),
      ),
    ),
    validator('query', toStandardSchemaV1(Type.Object({ teamId: Type.Optional(Type.String()) }))),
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
                toStandardSchemaV1(
                  Type.Object({
                    apexName: Type.String(),
                    createdAt: Type.Optional(Type.Number()),
                    gitBranch: Type.Optional(Type.Union([Type.String(), Type.Null()])),
                    name: Type.String(),
                    projectId: Type.String(),
                    redirect: Type.Optional(Type.Union([Type.String(), Type.Null()])),
                    redirectStatusCode: Type.Optional(
                      Type.Union([
                        Type.Union([
                          Type.Literal(307),
                          Type.Literal(301),
                          Type.Literal(302),
                          Type.Literal(308),
                        ]),
                        Type.Null(),
                      ]),
                    ),
                    updatedAt: Type.Optional(Type.Number()),
                    verification: Type.Optional(
                      Type.Array(
                        Type.Object(
                          {
                            domain: Type.String(),
                            reason: Type.String(),
                            type: Type.String(),
                            value: Type.String(),
                          },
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
                    verified: Type.Boolean({
                      description:
                        '`true` if the domain is verified for use with the project. If `false` it will not be used as an alias on this project until the challenge in `verification` is completed.',
                    }),
                  }),
                ),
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
      toStandardSchemaV1(
        Type.Object({
          idOrName: Type.String({
            description: 'The unique project identifier or the project name',
          }),
          domain: Type.String({
            description: 'The project domain name',
            examples: ['www.example.com'],
          }),
        }),
      ),
    ),
    validator('query', toStandardSchemaV1(Type.Object({ teamId: Type.Optional(Type.String()) }))),
    validator(
      'json',
      toStandardSchemaV1(
        Type.Object({
          gitBranch: Type.Optional(
            Type.Union([
              Type.String({
                maxLength: 250,
                description: 'Git branch to link the project domain',
                examples: [null],
              }),
              Type.Null(),
            ]),
          ),
          redirect: Type.Optional(
            Type.Union([
              Type.String({
                description: 'Target destination domain for redirect',
                examples: ['foobar.com'],
              }),
              Type.Null(),
            ]),
          ),
          redirectStatusCode: Type.Optional(
            Type.Union([
              Type.Union(
                [Type.Literal(301), Type.Literal(302), Type.Literal(307), Type.Literal(308)],
                { description: 'Status code for domain redirect', examples: [307] },
              ),
              Type.Null(),
            ]),
          ),
        }),
      ),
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
                toStandardSchemaV1(
                  Type.Object({
                    apexName: Type.String(),
                    createdAt: Type.Optional(Type.Number()),
                    gitBranch: Type.Optional(Type.Union([Type.String(), Type.Null()])),
                    name: Type.String(),
                    projectId: Type.String(),
                    redirect: Type.Optional(Type.Union([Type.String(), Type.Null()])),
                    redirectStatusCode: Type.Optional(
                      Type.Union([
                        Type.Union([
                          Type.Literal(307),
                          Type.Literal(301),
                          Type.Literal(302),
                          Type.Literal(308),
                        ]),
                        Type.Null(),
                      ]),
                    ),
                    updatedAt: Type.Optional(Type.Number()),
                    verification: Type.Optional(
                      Type.Array(
                        Type.Object(
                          {
                            domain: Type.String(),
                            reason: Type.String(),
                            type: Type.String(),
                            value: Type.String(),
                          },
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
                    verified: Type.Boolean({
                      description:
                        '`true` if the domain is verified for use with the project. If `false` it will not be used as an alias on this project until the challenge in `verification` is completed.',
                    }),
                  }),
                ),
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
      toStandardSchemaV1(
        Type.Object({
          idOrName: Type.String({
            description: 'The unique project identifier or the project name',
            examples: ['prj_12HKQaOmR5t5Uy6vdcQsNIiZgHGB'],
          }),
          domain: Type.String({
            description: 'The domain name you want to verify',
            examples: ['example.com'],
          }),
        }),
      ),
    ),
    validator('query', toStandardSchemaV1(Type.Object({ teamId: Type.Optional(Type.String()) }))),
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
                toStandardSchemaV1(
                  Type.Union([
                    Type.Object({
                      configurationId: Type.Optional(Type.Union([Type.String(), Type.Null()])),
                      createdAt: Type.Optional(Type.Number()),
                      createdBy: Type.Optional(Type.Union([Type.String(), Type.Null()])),
                      decrypted: Type.Optional(
                        Type.Boolean({ description: 'Whether `value` is decrypted.' }),
                      ),
                      edgeConfigId: Type.Optional(Type.Union([Type.String(), Type.Null()])),
                      edgeConfigTokenId: Type.Optional(Type.Union([Type.String(), Type.Null()])),
                      gitBranch: Type.Optional(Type.String()),
                      id: Type.Optional(Type.String()),
                      key: Type.Optional(Type.String()),
                      system: Type.Optional(Type.Boolean()),
                      target: Type.Optional(
                        Type.Union([
                          Type.Array(
                            Type.Union([
                              Type.Literal('production'),
                              Type.Literal('preview'),
                              Type.Literal('development'),
                              Type.Literal('preview'),
                              Type.Literal('development'),
                            ]),
                          ),
                          Type.Union([
                            Type.Literal('production'),
                            Type.Literal('preview'),
                            Type.Literal('development'),
                            Type.Literal('preview'),
                            Type.Literal('development'),
                          ]),
                        ]),
                      ),
                      type: Type.Optional(
                        Type.Union([
                          Type.Literal('secret'),
                          Type.Literal('system'),
                          Type.Literal('encrypted'),
                          Type.Literal('plain'),
                          Type.Literal('sensitive'),
                        ]),
                      ),
                      updatedAt: Type.Optional(Type.Number()),
                      updatedBy: Type.Optional(Type.Union([Type.String(), Type.Null()])),
                      value: Type.Optional(Type.String()),
                    }),
                    Type.Object({
                      envs: Type.Array(
                        Type.Object({
                          configurationId: Type.Optional(Type.Union([Type.String(), Type.Null()])),
                          createdAt: Type.Optional(Type.Number()),
                          createdBy: Type.Optional(Type.Union([Type.String(), Type.Null()])),
                          decrypted: Type.Optional(
                            Type.Boolean({ description: 'Whether `value` is decrypted.' }),
                          ),
                          edgeConfigId: Type.Optional(Type.Union([Type.String(), Type.Null()])),
                          edgeConfigTokenId: Type.Optional(
                            Type.Union([Type.String(), Type.Null()]),
                          ),
                          gitBranch: Type.Optional(Type.String()),
                          id: Type.Optional(Type.String()),
                          key: Type.Optional(Type.String()),
                          system: Type.Optional(Type.Boolean()),
                          target: Type.Optional(
                            Type.Union([
                              Type.Array(
                                Type.Union([
                                  Type.Literal('production'),
                                  Type.Literal('preview'),
                                  Type.Literal('development'),
                                  Type.Literal('preview'),
                                  Type.Literal('development'),
                                ]),
                              ),
                              Type.Union([
                                Type.Literal('production'),
                                Type.Literal('preview'),
                                Type.Literal('development'),
                                Type.Literal('preview'),
                                Type.Literal('development'),
                              ]),
                            ]),
                          ),
                          type: Type.Optional(
                            Type.Union([
                              Type.Literal('secret'),
                              Type.Literal('system'),
                              Type.Literal('encrypted'),
                              Type.Literal('plain'),
                              Type.Literal('sensitive'),
                            ]),
                          ),
                          updatedAt: Type.Optional(Type.Number()),
                          updatedBy: Type.Optional(Type.Union([Type.String(), Type.Null()])),
                          value: Type.Optional(Type.String()),
                        }),
                      ),
                      pagination: PaginationSchema,
                    }),
                    Type.Object(
                      {
                        envs: Type.Array(
                          Type.Object({
                            configurationId: Type.Optional(
                              Type.Union([Type.String(), Type.Null()]),
                            ),
                            createdAt: Type.Optional(Type.Number()),
                            createdBy: Type.Optional(Type.Union([Type.String(), Type.Null()])),
                            decrypted: Type.Optional(
                              Type.Boolean({ description: 'Whether `value` is decrypted.' }),
                            ),
                            edgeConfigId: Type.Optional(Type.Union([Type.String(), Type.Null()])),
                            edgeConfigTokenId: Type.Optional(
                              Type.Union([Type.String(), Type.Null()]),
                            ),
                            gitBranch: Type.Optional(Type.String()),
                            id: Type.Optional(Type.String()),
                            key: Type.Optional(Type.String()),
                            system: Type.Optional(Type.Boolean()),
                            target: Type.Optional(
                              Type.Union([
                                Type.Array(
                                  Type.Union([
                                    Type.Literal('production'),
                                    Type.Literal('preview'),
                                    Type.Literal('development'),
                                    Type.Literal('preview'),
                                    Type.Literal('development'),
                                  ]),
                                ),
                                Type.Union([
                                  Type.Literal('production'),
                                  Type.Literal('preview'),
                                  Type.Literal('development'),
                                  Type.Literal('preview'),
                                  Type.Literal('development'),
                                ]),
                              ]),
                            ),
                            type: Type.Optional(
                              Type.Union([
                                Type.Literal('secret'),
                                Type.Literal('system'),
                                Type.Literal('encrypted'),
                                Type.Literal('plain'),
                                Type.Literal('sensitive'),
                              ]),
                            ),
                            updatedAt: Type.Optional(Type.Number()),
                            updatedBy: Type.Optional(Type.Union([Type.String(), Type.Null()])),
                            value: Type.Optional(Type.String()),
                          }),
                        ),
                      },
                      { description: 'The list of environment variables for the given project' },
                    ),
                  ]),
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
      toStandardSchemaV1(
        Type.Object({
          idOrName: Type.String({
            description: 'The unique project identifier or the project name',
            examples: ['prj_XLKmu1DyR1eY7zq8UgeRKbA7yVLA'],
          }),
        }),
      ),
    ),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          gitBranch: Type.Optional(
            Type.String({
              maxLength: 250,
              description:
                'If defined, the git branch of the environment variable to filter the results',
              examples: ['feature-1'],
            }),
          ),
          decrypt: Type.Optional(
            Type.Union([Type.Literal('true'), Type.Literal('false')], {
              description: 'If true, the environment variable value will be decrypted',
              examples: ['true'],
              deprecated: true,
            }),
          ),
          source: Type.Optional(
            Type.String({
              description: 'The source that is calling the endpoint.',
              examples: ['vercel-cli:pull'],
            }),
          ),
          teamId: Type.Optional(Type.String()),
        }),
      ),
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
                toStandardSchemaV1(
                  Type.Union([
                    Type.Array(
                      Type.Object({
                        configurationId: Type.Optional(Type.Union([Type.String(), Type.Null()])),
                        createdAt: Type.Optional(Type.Number()),
                        createdBy: Type.Optional(Type.Union([Type.String(), Type.Null()])),
                        decrypted: Type.Optional(
                          Type.Boolean({ description: 'Whether `value` is decrypted.' }),
                        ),
                        edgeConfigId: Type.Optional(Type.Union([Type.String(), Type.Null()])),
                        edgeConfigTokenId: Type.Optional(Type.Union([Type.String(), Type.Null()])),
                        gitBranch: Type.Optional(Type.String()),
                        id: Type.Optional(Type.String()),
                        key: Type.String(),
                        target: Type.Optional(
                          Type.Union([
                            Type.Array(
                              Type.Union([
                                Type.Literal('production'),
                                Type.Literal('preview'),
                                Type.Literal('development'),
                                Type.Literal('preview'),
                                Type.Literal('development'),
                                Type.Literal('preview'),
                                Type.Literal('development'),
                              ]),
                            ),
                            Type.Union([
                              Type.Literal('production'),
                              Type.Literal('preview'),
                              Type.Literal('development'),
                              Type.Literal('preview'),
                              Type.Literal('development'),
                              Type.Literal('preview'),
                              Type.Literal('development'),
                            ]),
                          ]),
                        ),
                        type: Type.Union([
                          Type.Literal('secret'),
                          Type.Literal('system'),
                          Type.Literal('encrypted'),
                          Type.Literal('plain'),
                          Type.Literal('sensitive'),
                        ]),
                        updatedAt: Type.Optional(Type.Number()),
                        updatedBy: Type.Optional(Type.Union([Type.String(), Type.Null()])),
                        value: Type.String(),
                      }),
                    ),
                    Type.Object({
                      configurationId: Type.Optional(Type.Union([Type.String(), Type.Null()])),
                      createdAt: Type.Optional(Type.Number()),
                      createdBy: Type.Optional(Type.Union([Type.String(), Type.Null()])),
                      decrypted: Type.Optional(
                        Type.Boolean({ description: 'Whether `value` is decrypted.' }),
                      ),
                      edgeConfigId: Type.Optional(Type.Union([Type.String(), Type.Null()])),
                      edgeConfigTokenId: Type.Optional(Type.Union([Type.String(), Type.Null()])),
                      gitBranch: Type.Optional(Type.String()),
                      id: Type.Optional(Type.String()),
                      key: Type.String(),
                      system: Type.Optional(Type.Boolean()),
                      target: Type.Optional(
                        Type.Union([
                          Type.Array(
                            Type.Union([
                              Type.Literal('production'),
                              Type.Literal('preview'),
                              Type.Literal('development'),
                              Type.Literal('preview'),
                              Type.Literal('development'),
                              Type.Literal('preview'),
                              Type.Literal('development'),
                            ]),
                          ),
                          Type.Union([
                            Type.Literal('production'),
                            Type.Literal('preview'),
                            Type.Literal('development'),
                            Type.Literal('preview'),
                            Type.Literal('development'),
                            Type.Literal('preview'),
                            Type.Literal('development'),
                          ]),
                        ]),
                      ),
                      type: Type.Union([
                        Type.Literal('secret'),
                        Type.Literal('system'),
                        Type.Literal('encrypted'),
                        Type.Literal('plain'),
                        Type.Literal('sensitive'),
                      ]),
                      updatedAt: Type.Optional(Type.Number()),
                      updatedBy: Type.Optional(Type.Union([Type.String(), Type.Null()])),
                      value: Type.String(),
                    }),
                    Type.Object({
                      configurationId: Type.Optional(Type.Union([Type.String(), Type.Null()])),
                      createdAt: Type.Optional(Type.Number()),
                      createdBy: Type.Optional(Type.Union([Type.String(), Type.Null()])),
                      decrypted: Type.Optional(
                        Type.Boolean({ description: 'Whether `value` is decrypted.' }),
                      ),
                      edgeConfigId: Type.Optional(Type.Union([Type.String(), Type.Null()])),
                      edgeConfigTokenId: Type.Optional(Type.Union([Type.String(), Type.Null()])),
                      gitBranch: Type.Optional(Type.String()),
                      id: Type.Optional(Type.String()),
                      key: Type.String(),
                      target: Type.Optional(
                        Type.Union([
                          Type.Array(
                            Type.Union([
                              Type.Literal('production'),
                              Type.Literal('preview'),
                              Type.Literal('development'),
                              Type.Literal('preview'),
                              Type.Literal('development'),
                              Type.Literal('preview'),
                              Type.Literal('development'),
                            ]),
                          ),
                          Type.Union([
                            Type.Literal('production'),
                            Type.Literal('preview'),
                            Type.Literal('development'),
                            Type.Literal('preview'),
                            Type.Literal('development'),
                            Type.Literal('preview'),
                            Type.Literal('development'),
                          ]),
                        ]),
                      ),
                      type: Type.Union([
                        Type.Literal('secret'),
                        Type.Literal('system'),
                        Type.Literal('encrypted'),
                        Type.Literal('plain'),
                        Type.Literal('sensitive'),
                      ]),
                      updatedAt: Type.Optional(Type.Number()),
                      updatedBy: Type.Optional(Type.Union([Type.String(), Type.Null()])),
                      value: Type.String(),
                    }),
                  ]),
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
      toStandardSchemaV1(
        Type.Object({
          idOrName: Type.String({
            description: 'The unique project identifier or the project name',
            examples: ['prj_XLKmu1DyR1eY7zq8UgeRKbA7yVLA'],
          }),
          id: Type.String({
            description: 'The unique environment variable identifier',
            examples: ['XMbOEya1gUUO1ir4'],
          }),
        }),
      ),
    ),
    validator('query', toStandardSchemaV1(Type.Object({ teamId: Type.Optional(Type.String()) }))),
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
                toStandardSchemaV1(
                  Type.Object({
                    configurationId: Type.Optional(Type.Union([Type.String(), Type.Null()])),
                    createdAt: Type.Optional(Type.Number()),
                    createdBy: Type.Optional(Type.Union([Type.String(), Type.Null()])),
                    decrypted: Type.Optional(
                      Type.Boolean({ description: 'Whether `value` is decrypted.' }),
                    ),
                    edgeConfigId: Type.Optional(Type.Union([Type.String(), Type.Null()])),
                    edgeConfigTokenId: Type.Optional(Type.Union([Type.String(), Type.Null()])),
                    gitBranch: Type.Optional(Type.String()),
                    id: Type.Optional(Type.String()),
                    key: Type.String(),
                    target: Type.Optional(
                      Type.Union([
                        Type.Array(
                          Type.Union([
                            Type.Literal('production'),
                            Type.Literal('preview'),
                            Type.Literal('development'),
                            Type.Literal('preview'),
                            Type.Literal('development'),
                          ]),
                        ),
                        Type.Union([
                          Type.Literal('production'),
                          Type.Literal('preview'),
                          Type.Literal('development'),
                          Type.Literal('preview'),
                          Type.Literal('development'),
                        ]),
                      ]),
                    ),
                    type: Type.Union([
                      Type.Literal('system'),
                      Type.Literal('encrypted'),
                      Type.Literal('plain'),
                      Type.Literal('sensitive'),
                      Type.Literal('secret'),
                    ]),
                    updatedAt: Type.Optional(Type.Number()),
                    updatedBy: Type.Optional(Type.Union([Type.String(), Type.Null()])),
                    value: Type.String(),
                  }),
                ),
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
      toStandardSchemaV1(
        Type.Object({
          idOrName: Type.String({
            description: 'The unique project identifier or the project name',
            examples: ['prj_XLKmu1DyR1eY7zq8UgeRKbA7yVLA'],
          }),
          id: Type.String({
            description: 'The unique environment variable identifier',
            examples: ['XMbOEya1gUUO1ir4'],
          }),
        }),
      ),
    ),
    validator('query', toStandardSchemaV1(Type.Object({ teamId: Type.Optional(Type.String()) }))),
    validator(
      'json',
      toStandardSchemaV1(
        Type.Object(
          {
            gitBranch: Type.Optional(
              Type.Union([
                Type.String({
                  maxLength: 250,
                  description: 'The git branch of the environment variable',
                  examples: ['feature-1'],
                }),
                Type.Null(),
              ]),
            ),
            key: Type.Optional(
              Type.String({
                description: 'The name of the environment variable',
                examples: ['GITHUB_APP_ID'],
              }),
            ),
            target: Type.Optional(
              Type.Array(
                Type.Union([
                  Type.Literal(
                    'mport("/vercel/path0/utils/env-variable-util/types").EnvTarget.Productio',
                  ),
                  Type.Literal(
                    'mport("/vercel/path0/utils/env-variable-util/types").EnvTarget.Previe',
                  ),
                  Type.Literal(
                    'mport("/vercel/path0/utils/env-variable-util/types").EnvTarget.Developmen',
                  ),
                ]),
                {
                  description: 'The target environment of the environment variable',
                  examples: [['preview']],
                },
              ),
            ),
            type: Type.Optional(
              Type.Union(
                [
                  Type.Literal('system'),
                  Type.Literal('secret'),
                  Type.Literal('encrypted'),
                  Type.Literal('plain'),
                  Type.Literal('sensitive'),
                ],
                { description: 'The type of environment variable', examples: ['plain'] },
              ),
            ),
            value: Type.Optional(
              Type.String({
                description: 'The value of the environment variable',
                examples: ['bkWIjbnxcvo78'],
              }),
            ),
          },
          { additionalProperties: false },
        ),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
