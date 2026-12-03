import { t, type UnwrapSchema } from 'elysia'
import { ACLActionSchema, PaginationSchema } from '../../components/schemas'

export const V9Model = {
  getDomainVerificationRecordParams: t.Object({
    domain: t.String({
      example: 'example.com',
      description: 'The domain name to get the verification record for',
    }),
  }),
  getDomainVerificationRecordQuery: t.Object({
    teamId: t.Optional(t.String({ example: 'team_1a2b3c4d5e6f7g8h9i0j1k2l' })),
    slug: t.Optional(t.String({ example: 'my-team-url-slug' })),
  }),
  getDomainVerificationRecordResponse200: t.Object({
    expiresAt: t.Number(),
    txtRecord: t.String(),
    verificationDomain: t.String(),
  }),
  claimDomainOwnershipParams: t.Object({
    domain: t.String({
      example: 'example.com',
      description: 'The domain name to claim ownership of',
    }),
  }),
  claimDomainOwnershipQuery: t.Object({
    teamId: t.Optional(t.String({ example: 'team_1a2b3c4d5e6f7g8h9i0j1k2l' })),
    slug: t.Optional(t.String({ example: 'my-team-url-slug' })),
  }),
  claimDomainOwnershipResponse200: t.Object({
    domain: t.Object({
      boughtAt: t.Union([
        t.Number({
          example: 1613602938882,
          description:
            'If it was purchased through Vercel, the timestamp in milliseconds when it was purchased.',
        }),
        t.Null(),
      ]),
      createdAt: t.Number({
        example: 1613602938882,
        description: 'Timestamp in milliseconds when the domain was created in the registry.',
      }),
      creator: t.Object(
        {
          customerId: t.Optional(t.Union([t.String(), t.Null()])),
          email: t.String(),
          id: t.String(),
          isDomainReseller: t.Optional(t.Union([t.Literal(false), t.Literal(true)])),
          username: t.String(),
        },
        {
          example: {
            id: 'ZspSRT4ljIEEmMHgoDwKWDei',
            username: 'vercel_user',
            email: 'demo@example.com',
          },
          description:
            "An object containing information of the domain creator, including the user's id, username, and email.",
        },
      ),
      customNameservers: t.Optional(
        t.Array(t.String(), {
          example: ['ns1.nameserver.net', 'ns2.nameserver.net'],
          description:
            'A list of custom nameservers for the domain to point to. Only applies to domains purchased with Vercel.',
        }),
      ),
      echMode: t.UnionEnum(['auto', 'disabled', 'enabled'], {
        example: 'auto',
        description:
          'Whether the domain is enrolled in Encrypted Client Hello. `auto` leaves the decision to Vercel, `enabled` always enrolls, and `disabled` never enrolls and opts out of automatic enrollment.',
        default: undefined,
      }),
      expiresAt: t.Union([
        t.Number({
          description:
            'Timestamp in milliseconds at which the domain is set to expire. null if not bought with Vercel.',
        }),
        t.Null(),
      ]),
      id: t.String({
        example: 'EmTbe5CEJyTk2yVAHBUWy4A3sRusca3GCwRjTC1bpeVnt1',
        description: 'The unique identifier of the domain.',
      }),
      intendedNameservers: t.Array(t.String(), {
        example: ['ns1.vercel-dns.com', 'ns2.vercel-dns.com'],
        description: 'A list of the intended nameservers for the domain to point to Vercel DNS.',
      }),
      name: t.String({ example: 'example.com', description: 'The domain name.' }),
      nameservers: t.Array(t.String(), {
        example: ['ns1.nameserver.net', 'ns2.nameserver.net'],
        description: 'A list of the current nameservers of the domain.',
      }),
      renew: t.Optional(
        t.Union([t.Literal(false), t.Literal(true)], {
          example: true,
          description: 'Indicates whether the domain is set to automatically renew.',
        }),
      ),
      serviceType: t.UnionEnum(['external', 'na', 'zeit.world'], {
        example: 'zeit.world',
        description:
          'The type of service the domain is handled by. `external` if the DNS is externally handled, `zeit.world` if handled with Vercel, or `na` if the service is not available.',
        default: undefined,
      }),
      teamId: t.Union([t.String(), t.Null()]),
      transferredAt: t.Optional(
        t.Union([
          t.Number({
            example: 1613602938882,
            description:
              'Timestamp in milliseconds at which the domain was successfully transferred into Vercel. `null` if the transfer is still processing or was never transferred in.',
          }),
          t.Null(),
        ]),
      ),
      transferStartedAt: t.Optional(
        t.Number({
          example: 1613602938882,
          description:
            'If transferred into Vercel, timestamp in milliseconds when the domain transfer was initiated.',
        }),
      ),
      userId: t.String(),
      verified: t.Union([t.Literal(false), t.Literal(true)], {
        example: true,
        description: 'If the domain has the ownership verified.',
      }),
    }),
  }),
  getProjectParams: t.Object({
    idOrName: t.String({
      example: 'prj_12HKQaOmR5t5Uy6vdcQsNIiZgHGB',
      description: 'The unique project identifier or the project name',
    }),
  }),
  getProjectQuery: t.Object({
    rollbackInfo: t.Optional(
      t.Boolean({
        description:
          'Include the status of the last promote or rollback request in `lastAliasRequest` (and its legacy mirror `lastRollbackTarget`). When omitted or `false`, both fields are always `null` regardless of project state.',
      }),
    ),
    teamId: t.Optional(t.String({ example: 'team_1a2b3c4d5e6f7g8h9i0j1k2l' })),
    slug: t.Optional(t.String({ example: 'my-team-url-slug' })),
  }),
  getProjectResponse200: t.Object({
    accountId: t.String(),
    alias: t.Array(
      t.Object({
        configuredBy: t.Optional(
          t.Union([
            t.Union([
              t.Literal('A'),
              t.Literal('CNAME'),
              t.Literal('dns-01'),
              t.Literal('http'),
              t.Null(),
            ]),
            t.Null(),
          ]),
        ),
        configuredChangedAt: t.Optional(t.Union([t.Number(), t.Null()])),
        createdAt: t.Optional(t.Union([t.Number(), t.Null()])),
        deployment: t.Union([
          t.Object({
            alias: t.Optional(t.Array(t.String())),
            aliasAssigned: t.Optional(
              t.Union([
                t.Union([t.Number(), t.Union([t.Literal(false), t.Literal(true)])]),
                t.Null(),
              ]),
            ),
            aliasError: t.Optional(
              t.Union([t.Object({ code: t.String(), message: t.String() }), t.Null()]),
            ),
            aliasFinal: t.Optional(t.Union([t.String(), t.Null()])),
            automaticAliases: t.Optional(t.Array(t.String())),
            branchMatcher: t.Optional(
              t.Object({
                pattern: t.String({ description: 'The pattern to match against branch names' }),
                type: t.UnionEnum(['endsWith', 'equals', 'startsWith'], {
                  description: 'The type of matching to perform',
                  default: undefined,
                }),
              }),
            ),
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
              t.UnionEnum(['canceled', 'failed', 'skipped', 'succeeded'], { default: undefined }),
            ),
            checksState: t.Optional(
              t.UnionEnum(['completed', 'registered', 'running'], { default: undefined }),
            ),
            connectBuildsEnabled: t.Optional(t.Union([t.Literal(false), t.Literal(true)])),
            connectConfigurationId: t.Optional(t.String()),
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
            deletedAt: t.Optional(t.Number()),
            deploymentHostname: t.String(),
            forced: t.Optional(t.Union([t.Literal(false), t.Literal(true)])),
            id: t.String(),
            meta: t.Optional(t.Record(t.String(), t.String())),
            monorepoManager: t.Optional(t.Union([t.String(), t.Null()])),
            name: t.String(),
            oidcTokenClaims: t.Optional(
              t.Object({
                aud: t.String(),
                custom_environment_id: t.Optional(t.String()),
                deployment_id: t.Optional(t.String()),
                environment: t.String(),
                iss: t.String(),
                mfe_group_ids: t.Optional(t.Array(t.String())),
                owner: t.String(),
                owner_id: t.String(),
                plan: t.Optional(t.String()),
                project: t.String(),
                project_id: t.String(),
                scope: t.String(),
                sub: t.String(),
              }),
            ),
            plan: t.UnionEnum(['enterprise', 'hobby', 'pro'], { default: undefined }),
            previewCommentsEnabled: t.Optional(
              t.Union([t.Literal(false), t.Literal(true)], {
                example: false,
                description: 'Whether or not preview comments are enabled for the deployment',
              }),
            ),
            private: t.Union([t.Literal(false), t.Literal(true)]),
            readyAt: t.Optional(t.Number()),
            readyState: t.UnionEnum(
              ['BLOCKED', 'BUILDING', 'CANCELED', 'ERROR', 'INITIALIZING', 'QUEUED', 'READY'],
              { default: undefined },
            ),
            readySubstate: t.Optional(
              t.UnionEnum(['PROMOTED', 'ROLLING', 'STAGED'], { default: undefined }),
            ),
            requestedAt: t.Optional(t.Number()),
            target: t.Optional(t.Union([t.String(), t.Null()])),
            teamId: t.Optional(t.Union([t.String(), t.Null()])),
            type: t.Literal('LAMBDAS'),
            url: t.String(),
            userId: t.Optional(
              t.String({
                description:
                  'Present for user creators; omitted for app/integration/system creators.',
              }),
            ),
            withCache: t.Optional(t.Union([t.Literal(false), t.Literal(true)])),
          }),
          t.Null(),
        ]),
        domain: t.String(),
        environment: t.UnionEnum(['preview', 'production'], { default: undefined }),
        gitBranch: t.Optional(t.Union([t.String(), t.Null()])),
        redirect: t.Optional(t.Union([t.String(), t.Null()])),
        redirectStatusCode: t.Optional(
          t.Union([
            t.Union([t.Literal(301), t.Literal(302), t.Literal(307), t.Literal(308), t.Null()]),
            t.Null(),
          ]),
        ),
        target: t.UnionEnum(['PREVIEW', 'PRODUCTION', 'STAGING'], { default: undefined }),
      }),
    ),
    analytics: t.Optional(
      t.Object({
        canceledAt: t.Optional(t.Union([t.Number(), t.Null()])),
        disabledAt: t.Number(),
        enabledAt: t.Number(),
        id: t.String(),
        paidAt: t.Optional(t.Number()),
        sampleRatePercent: t.Optional(t.Union([t.Number(), t.Null()])),
        spendLimitInDollars: t.Optional(t.Union([t.Number(), t.Null()])),
      }),
    ),
    appliedCve55182Migration: t.Optional(t.Union([t.Literal(false), t.Literal(true)])),
    autoAssignCustomDomains: t.Optional(t.Union([t.Literal(false), t.Literal(true)])),
    autoAssignCustomDomainsUpdatedBy: t.Optional(t.String()),
    autoExposeSystemEnvs: t.Optional(t.Union([t.Literal(false), t.Literal(true)])),
    avatar: t.Optional(t.Union([t.String(), t.Null()])),
    avatarDarkMode: t.Optional(t.Union([t.String(), t.Null()])),
    blobs: t.Optional(
      t.Object({
        isDefaultApp: t.Optional(
          t.Union([t.Literal(false), t.Literal(true)], {
            description:
              'Marks the team-level, Vercel-managed default blob project (`vercel-blob-default-project`) that orphan blob stores are scoped to when connected without an explicit project. Set only by internal storage flows and immutable after creation — guards rely on it to protect the connected stores from being lost when the project is deleted or transferred.',
          }),
        ),
      }),
    ),
    buildCommand: t.Optional(t.Union([t.String(), t.Null()])),
    commandForIgnoringBuildStep: t.Optional(t.Union([t.String(), t.Null()])),
    concurrencyBucketName: t.Optional(t.String()),
    connectBuildsEnabled: t.Optional(t.Union([t.Literal(false), t.Literal(true)])),
    connectConfigurationId: t.Optional(t.Union([t.String(), t.Null()])),
    connectConfigurations: t.Optional(
      t.Union([
        t.Array(
          t.Object({
            aws: t.Optional(
              t.Object({ securityGroupId: t.Optional(t.String()), subnetIds: t.Array(t.String()) }),
            ),
            buildsEnabled: t.Union([t.Literal(false), t.Literal(true)]),
            connectConfigurationId: t.String(),
            createdAt: t.Number(),
            dc: t.Optional(t.String()),
            envId: t.Union([
              t.String(),
              t.UnionEnum(['preview', 'production'], { default: undefined }),
            ]),
            passive: t.Union([t.Literal(false), t.Literal(true)]),
            updatedAt: t.Number(),
          }),
        ),
        t.Null(),
      ]),
    ),
    createdAt: t.Optional(t.Number()),
    creator: t.Optional(
      t.Union([
        t.Object({
          type: t.Literal('user'),
          via: t.Union([
            t.Union([
              t.Object(
                {
                  app: t.Object({
                    clientId: t.Optional(
                      t.String({
                        description:
                          'The protocol-facing OAuth client ID. This may differ from {@link id} when Client ID Metadata Documents (CIMD) are used.',
                      }),
                    ),
                    id: t.String({
                      description: 'The internal ID of the Vercel App backing this principal.',
                    }),
                  }),
                  type: t.Literal('app'),
                },
                {
                  description:
                    'Set when a Vercel App or Integration acts on behalf of a {@link User}. Captures user-consented OAuth delegation that the ACL layer may inspect to evaluate scope restrictions. This is NOT for impersonation or token-exchange provenance — those live on `auth.token`, not on the principal.',
                },
              ),
              t.Object(
                {
                  integration: t.Object({ configurationId: t.String(), integrationId: t.String() }),
                  type: t.Literal('integration'),
                },
                {
                  description:
                    'Set when a Vercel App or Integration acts on behalf of a {@link User}. Captures user-consented OAuth delegation that the ACL layer may inspect to evaluate scope restrictions. This is NOT for impersonation or token-exchange provenance — those live on `auth.token`, not on the principal.',
                },
              ),
            ]),
            t.Null(),
          ]),
          user: t.Object({ id: t.String() }),
        }),
        t.Object({ project: t.Object({ id: t.String() }), type: t.Literal('project') }),
        t.Object({
          app: t.Object({
            clientId: t.Optional(
              t.String({
                description:
                  'The protocol-facing OAuth client ID. This may differ from {@link id} when Client ID Metadata Documents (CIMD) are used.',
              }),
            ),
            id: t.String({
              description: 'The internal ID of the Vercel App backing this principal.',
            }),
          }),
          type: t.Literal('app'),
        }),
        t.Object({
          integration: t.Object({ configurationId: t.String(), integrationId: t.String() }),
          type: t.Literal('integration'),
        }),
        t.Object({ type: t.Literal('system') }),
      ]),
    ),
    crons: t.Optional(
      t.Object({
        definitions: t.Array(
          t.Object({
            description: t.Optional(
              t.String({ description: 'A human-readable description of what this cron job does.' }),
            ),
            host: t.String({
              example: 'vercel.com',
              description: 'The hostname that should be used.',
            }),
            hostInferred: t.Optional(
              t.Union([t.Literal(false), t.Literal(true)], {
                description:
                  'Whether the host was inferred from the production deployment URL rather than explicitly provided.',
              }),
            ),
            path: t.String({
              example: '/api/crons/sync-something?hello=world',
              description: 'The path that should be called for the cronjob.',
            }),
            schedule: t.String({ example: '0 0 * * *', description: 'The cron expression.' }),
            source: t.Optional(
              t.Literal('api', {
                description:
                  "The origin of this definition. 'api' means created via the API. Undefined means it originated from a deployment (vercel.json).",
              }),
            ),
          }),
        ),
        deploymentId: t.Union([
          t.String({
            description: 'The ID of the Deployment from which the definitions originated.',
          }),
          t.Null(),
        ]),
        disabledAt: t.Union([
          t.Number({ description: 'The time the feature was disabled for this project.' }),
          t.Null(),
        ]),
        enabledAt: t.Number({
          description:
            'The time the feature was enabled for this project. Note: It enables automatically with the first Deployment that outputs cronjobs.',
        }),
        updatedAt: t.Number(),
      }),
    ),
    customEnvironments: t.Optional(
      t.Array(
        t.Object(
          {
            branchMatcher: t.Optional(
              t.Object(
                {
                  pattern: t.String({ description: 'The pattern to match against branch names' }),
                  type: t.UnionEnum(['endsWith', 'equals', 'startsWith'], {
                    description: 'The type of matching to perform',
                    default: undefined,
                  }),
                },
                { description: 'Configuration for matching git branches to this environment' },
              ),
            ),
            createdAt: t.Number({ description: 'Timestamp when the environment was created' }),
            currentDeploymentAliases: t.Optional(
              t.Array(t.String(), { description: 'List of aliases for the current deployment' }),
            ),
            description: t.Optional(
              t.String({ description: "Optional description of the environment's purpose" }),
            ),
            domains: t.Optional(
              t.Array(
                t.Object(
                  {
                    apexName: t.String(),
                    createdAt: t.Optional(t.Number()),
                    customEnvironmentId: t.Optional(t.Union([t.String(), t.Null()])),
                    gitBranch: t.Optional(t.Union([t.String(), t.Null()])),
                    name: t.String(),
                    projectId: t.String(),
                    redirect: t.Optional(t.Union([t.String(), t.Null()])),
                    redirectStatusCode: t.Optional(
                      t.Union([
                        t.Union([
                          t.Literal(301),
                          t.Literal(302),
                          t.Literal(307),
                          t.Literal(308),
                          t.Null(),
                        ]),
                        t.Null(),
                      ]),
                    ),
                    updatedAt: t.Optional(t.Number()),
                    verification: t.Optional(
                      t.Array(
                        t.Object(
                          {
                            domain: t.String(),
                            reason: t.String(),
                            type: t.String(),
                            value: t.String(),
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
                    verified: t.Union([t.Literal(false), t.Literal(true)], {
                      description:
                        '`true` if the domain is verified for use with the project. If `false` it will not be used as an alias on this project until the challenge in `verification` is completed.',
                    }),
                  },
                  { description: 'List of domains associated with this environment' },
                ),
                { description: 'List of domains associated with this environment' },
              ),
            ),
            id: t.String({
              description: 'Unique identifier for the custom environment (format: env_*)',
            }),
            slug: t.String({ description: 'URL-friendly name of the environment' }),
            type: t.UnionEnum(['development', 'preview', 'production'], {
              description: 'The type of environment (production, preview, or development)',
              default: undefined,
            }),
            updatedAt: t.Number({ description: 'Timestamp when the environment was last updated' }),
          },
          {
            description:
              'Internal representation of a custom environment with all required properties',
          },
        ),
      ),
    ),
    customerSupportCodeVisibility: t.Optional(t.Union([t.Literal(false), t.Literal(true)])),
    dataCache: t.Optional(
      t.Object({
        storageSizeBytes: t.Optional(t.Union([t.Number(), t.Null()])),
        unlimited: t.Optional(t.Union([t.Literal(false), t.Literal(true)])),
        userDisabled: t.Union([t.Literal(false), t.Literal(true)]),
      }),
    ),
    defaultResourceConfig: t.Object(
      {
        buildMachineElasticLastUpdated: t.Optional(t.Number()),
        buildMachineElasticReason: t.Optional(
          t.UnionEnum(
            [
              'basic-floor',
              'build-timeout-failure',
              'enospc-failure',
              'enterprise-floor',
              'high-peak-disk',
              'high-peak-memory',
              'long-build-duration',
              'oom-failure',
              'short-build-duration',
              'sustained-high-cpu',
            ],
            { default: undefined },
          ),
        ),
        buildMachineElasticTransition: t.Optional(
          t.Object({
            algorithmVersion: t.String(),
            at: t.Number(),
            direction: t.UnionEnum(['downgrade', 'upgrade'], { default: undefined }),
          }),
        ),
        buildMachineSelection: t.Optional(
          t.UnionEnum(['elastic', 'fixed'], { default: undefined }),
        ),
        buildQueue: t.Optional(
          t.Object({
            configuration: t.Optional(
              t.UnionEnum(['SKIP_NAMESPACE_QUEUE', 'WAIT_FOR_NAMESPACE_QUEUE'], {
                default: undefined,
              }),
            ),
          }),
        ),
        elasticBuildMachine: t.Optional(
          t.Union([
            t.Object(
              { cores: t.Literal(4), label: t.Literal('standard'), memory: t.Literal(8192) },
              {
                description:
                  'Server-owned Elastic assignment; responses may fall back to the legacy label. Not accepted as input. Memory is measured in MiB.',
              },
            ),
            t.Object(
              { cores: t.Literal(8), label: t.Literal('enhanced'), memory: t.Literal(16384) },
              {
                description:
                  'Server-owned Elastic assignment; responses may fall back to the legacy label. Not accepted as input. Memory is measured in MiB.',
              },
            ),
            t.Object(
              { cores: t.Literal(14), label: t.Literal('14cpu-28gb'), memory: t.Literal(28672) },
              {
                description:
                  'Server-owned Elastic assignment; responses may fall back to the legacy label. Not accepted as input. Memory is measured in MiB.',
              },
            ),
            t.Object(
              { cores: t.Literal(30), label: t.Literal('turbo'), memory: t.Literal(61440) },
              {
                description:
                  'Server-owned Elastic assignment; responses may fall back to the legacy label. Not accepted as input. Memory is measured in MiB.',
              },
            ),
          ]),
        ),
        elasticConcurrencyEnabled: t.Optional(t.Union([t.Literal(false), t.Literal(true)])),
        enableFunctionsBeta: t.Optional(t.Union([t.Literal(false), t.Literal(true)])),
        fluid: t.Optional(t.Union([t.Literal(false), t.Literal(true)])),
        functionDefaultMemoryType: t.Optional(
          t.UnionEnum(['performance', 'performance_xl', 'standard', 'standard_legacy'], {
            default: undefined,
          }),
        ),
        functionDefaultRegions: t.Array(t.String()),
        functionDefaultTimeout: t.Optional(t.Number()),
        functionZeroConfigFailover: t.Optional(t.Union([t.Literal(false), t.Literal(true)])),
        isNSNBDisabled: t.Optional(t.Union([t.Literal(false), t.Literal(true)])),
        buildMachineType: t.Optional(
          t.UnionEnum(['basic', 'elastic', 'enhanced', 'standard', 'turbo'], {
            default: undefined,
          }),
        ),
      },
      {
        description:
          'Project resource config returned by the API. `buildMachineType` is a fixed machine type or `elastic`; the active Elastic machine is reported through `elasticBuildMachine`.',
      },
    ),
    deploymentExpiration: t.Object(
      {
        deploymentsToKeep: t.Optional(
          t.Number({
            description:
              'Minimum number of production deployments to keep for this project, even if they are over the production expiration limit.',
          }),
        ),
        expirationDays: t.Optional(
          t.Number({
            description:
              'Number of days to keep non-production deployments (mostly preview deployments) before soft deletion.',
          }),
        ),
        expirationDaysCanceled: t.Optional(
          t.Number({
            description: 'Number of days to keep canceled deployments before soft deletion.',
          }),
        ),
        expirationDaysErrored: t.Optional(
          t.Number({
            description: 'Number of days to keep errored deployments before soft deletion.',
          }),
        ),
        expirationDaysProduction: t.Optional(
          t.Number({
            description: 'Number of days to keep production deployments before soft deletion.',
          }),
        ),
      },
      {
        description:
          'Retention policies for deployments. These are enforced at the project level, but we also maintain an instance of this at the team level as a default policy that gets applied to new projects.',
      },
    ),
    deploymentPolicy: t.Optional(
      t.Union([
        t.Object(
          {
            deploymentSources: t.Optional(
              t.Union([
                t.Array(
                  t.Object(
                    {
                      enabled: t.Union([t.Literal(false), t.Literal(true)]),
                      environments: t.Array(
                        t.Union([
                          t.Object({
                            target: t.UnionEnum(['preview', 'production'], { default: undefined }),
                            type: t.Literal('system'),
                          }),
                          t.Object({ environmentId: t.String(), type: t.Literal('custom') }),
                        ]),
                      ),
                      sources: t.Array(
                        t.UnionEnum(
                          ['cli', 'deploy-hook', 'git', 'integration', 'rest-api', 'v0'],
                          {
                            description:
                              "Customer-configurable deployment sources. Every deploy classifies to exactly one. JSON schema in `packages/deployment-policy/schemas/body.ts` enumerates exactly these values. - `'git'` — git provider webhook. - `'cli'` — Vercel CLI (legacy classic-token CLI and SIWV CLI both). - `'rest-api'` — direct user/team-token REST upload. Does NOT cover deploy hooks, Marketplace integrations, or first-party app tokens. - `'deploy-hook'` — project deploy-hook URL. The URL is the credential. - `'integration'` — third-party Marketplace actor: Marketplace integration token, user-delegated OAuth from a Marketplace app, or an unrecognized third-party Vercel App. First-party Vercel Apps are never `'integration'`. - `'v0'` — the v0 product surface (entitlement-gated). v0 deploys through the CLI under the hood, but classifies as its own source so a team can allow or deny v0 independently of `'cli'`. First-party Vercel apps (Toolbar, etc.) classify as `'first-party'` — see `ClassifiedSource` in `./checks`. They're not in this union because they aren't customer-configurable; they bypass `checkDeploymentSources` entirely. v0 is intentionally NOT among them: like the CLI, it's a real product surface and is policy-controllable.",
                            default: undefined,
                          },
                        ),
                      ),
                    },
                    { description: '`enabled: true` with empty `sources` is deny-all.' },
                  ),
                ),
                t.Null(),
              ]),
            ),
            gitSources: t.Optional(
              t.Union([
                t.Array(
                  t.Object(
                    {
                      enabled: t.Union([t.Literal(false), t.Literal(true)]),
                      environments: t.Array(
                        t.Union([
                          t.Object({
                            target: t.UnionEnum(['preview', 'production'], { default: undefined }),
                            type: t.Literal('system'),
                          }),
                          t.Object({ environmentId: t.String(), type: t.Literal('custom') }),
                        ]),
                      ),
                      sources: t.Array(
                        t.Union([
                          t.Object(
                            {
                              org: t.String(),
                              provider: t.UnionEnum(['bitbucket', 'github'], {
                                default: undefined,
                              }),
                              repo: t.Optional(t.String()),
                            },
                            {
                              description:
                                "Allowlist entry for GitHub and Bitbucket, whose repos are identified by a flat `org`/`repo` (Bitbucket's workspace/owner maps to `org`, its repo slug to `repo`). Omit `repo` to match any repo in the org. Org is matched case-insensitively.",
                            },
                          ),
                          t.Object(
                            {
                              namespace: t.String(),
                              project: t.Optional(t.String()),
                              provider: t.Literal('gitlab'),
                            },
                            {
                              description:
                                'Allowlist entry for GitLab, which uses nested groups rather than a flat org/repo. `namespace` is the full group path (e.g. `group` or `group/subgroup`); `project` is the leaf project name. Omit `project` to match any project under the namespace. Namespace is matched case-insensitively.',
                            },
                          ),
                        ]),
                      ),
                    },
                    { description: '`enabled: true` with empty `sources` is deny-all.' },
                  ),
                ),
                t.Null(),
              ]),
            ),
          },
          {
            description:
              "Project shape. `null` on a rule list clears the project's override for that rule type (fall back to team for every env); omitting is equivalent. Setting `deploymentPolicy` itself to `null` clears every override at once. Kept structurally distinct from {@link TeamDeploymentPolicy} so the two storage locations don't share a type by accident.",
          },
        ),
        t.Null(),
      ]),
    ),
    devCommand: t.Optional(t.Union([t.String(), t.Null()])),
    directoryListing: t.Union([t.Literal(false), t.Literal(true)]),
    dismissedToasts: t.Optional(
      t.Array(
        t.Object({
          action: t.UnionEnum(['accept', 'cancel', 'delete'], { default: undefined }),
          dismissedAt: t.Number(),
          key: t.String(),
          value: t.Union([
            t.Union([
              t.String(),
              t.Number(),
              t.Object({
                currentValue: t.Union([
                  t.String(),
                  t.Number(),
                  t.Union([t.Literal(false), t.Literal(true)]),
                ]),
                previousValue: t.Union([
                  t.String(),
                  t.Number(),
                  t.Union([t.Literal(false), t.Literal(true)]),
                ]),
              }),
              t.Union([t.Literal(false), t.Literal(true)]),
            ]),
            t.Null(),
          ]),
        }),
      ),
    ),
    enableAffectedProjectsDeployments: t.Optional(t.Union([t.Literal(false), t.Literal(true)])),
    enableExternalRewriteCaching: t.Optional(t.Union([t.Literal(false), t.Literal(true)])),
    enablePreviewFeedback: t.Optional(
      t.Union([t.Union([t.Literal(false), t.Literal(true), t.Null()]), t.Null()]),
    ),
    enableProductionFeedback: t.Optional(
      t.Union([t.Union([t.Literal(false), t.Literal(true), t.Null()]), t.Null()]),
    ),
    env: t.Optional(
      t.Array(
        t.Object({
          comment: t.Optional(t.String()),
          configurationId: t.Optional(t.Union([t.String(), t.Null()])),
          contentHint: t.Optional(
            t.Union([
              t.Union([
                t.Object({ storeId: t.String(), type: t.Literal('redis-url') }),
                t.Object({ storeId: t.String(), type: t.Literal('redis-rest-api-url') }),
                t.Object({ storeId: t.String(), type: t.Literal('redis-rest-api-token') }),
                t.Object({
                  storeId: t.String(),
                  type: t.Literal('redis-rest-api-read-only-token'),
                }),
                t.Object({ storeId: t.String(), type: t.Literal('blob-read-write-token') }),
                t.Object({ storeId: t.String(), type: t.Literal('blob-store-id') }),
                t.Object({ storeId: t.String(), type: t.Literal('blob-webhook-public-key') }),
                t.Object({ storeId: t.String(), type: t.Literal('postgres-url') }),
                t.Object({ storeId: t.String(), type: t.Literal('postgres-url-non-pooling') }),
                t.Object({ storeId: t.String(), type: t.Literal('postgres-prisma-url') }),
                t.Object({ storeId: t.String(), type: t.Literal('postgres-user') }),
                t.Object({ storeId: t.String(), type: t.Literal('postgres-host') }),
                t.Object({ storeId: t.String(), type: t.Literal('postgres-password') }),
                t.Object({ storeId: t.String(), type: t.Literal('postgres-database') }),
                t.Object({ storeId: t.String(), type: t.Literal('postgres-url-no-ssl') }),
                t.Object({
                  integrationConfigurationId: t.String(),
                  integrationId: t.String(),
                  integrationProductId: t.String(),
                  storeId: t.String(),
                  type: t.Literal('integration-store-secret'),
                }),
                t.Object({ projectId: t.String(), type: t.Literal('flags-connection-string') }),
              ]),
              t.Null(),
            ]),
          ),
          createdAt: t.Optional(t.Number()),
          createdBy: t.Optional(t.Union([t.String(), t.Null()])),
          customEnvironmentIds: t.Optional(t.Array(t.String())),
          decrypted: t.Optional(t.Union([t.Literal(false), t.Literal(true)])),
          edgeConfigId: t.Optional(t.Union([t.String(), t.Null()])),
          edgeConfigTokenId: t.Optional(t.Union([t.String(), t.Null()])),
          gitBranch: t.Optional(t.String()),
          id: t.Optional(t.String()),
          internalContentHint: t.Optional(
            t.Union([
              t.Object(
                {
                  encryptedValue: t.String({
                    description:
                      'Contains the `value` of the env variable, encrypted with a special key to make decryption possible in the subscriber Lambda.',
                  }),
                  type: t.Literal('flags-secret'),
                },
                {
                  description: 'Similar to `contentHints`, but should not be exposed to the user.',
                },
              ),
              t.Null(),
            ]),
          ),
          key: t.String(),
          legacyValue: t.Optional(
            t.String({
              description:
                'Legacy now-encryption ciphertext, present after migration swaps value/vsmValue',
            }),
          ),
          sunsetSecretId: t.Optional(
            t.String({
              description:
                'This is used to identify variables that have been migrated from type secret to sensitive.',
            }),
          ),
          target: t.Optional(
            t.Union([
              t.Array(
                t.UnionEnum(['development', 'development', 'preview', 'preview', 'production'], {
                  default: undefined,
                }),
              ),
              t.UnionEnum(['production', 'preview', 'development'], { default: undefined }),
            ]),
          ),
          type: t.UnionEnum(['encrypted', 'plain', 'secret', 'sensitive', 'system'], {
            default: undefined,
          }),
          updatedAt: t.Optional(t.Number()),
          updatedBy: t.Optional(t.Union([t.String(), t.Null()])),
          value: t.String(),
          visibility: t.Optional(
            t.UnionEnum(['config', 'secret'], {
              description:
                'User-facing config/secret model. When set, authoritative for new code paths. Legacy rows omit this field and callers fall back to existing `type` behavior.',
              default: undefined,
            }),
          ),
          vsmValue: t.Optional(t.String()),
        }),
      ),
    ),
    expiration: t.Optional(
      t.Union([
        t.Object({
          expiresAt: t.Number({
            description: 'Unix ms timestamp when the project is scheduled to expire.',
          }),
        }),
        t.Object({
          lockedAt: t.Number({ description: 'Unix ms timestamp when the project was locked.' }),
          lockedBy: t.String({
            description:
              'ID of the user, app, or integration that locked the project, or `system`.',
          }),
        }),
      ]),
    ),
    features: t.Optional(
      t.Object({ webAnalytics: t.Optional(t.Union([t.Literal(false), t.Literal(true)])) }),
    ),
    framework: t.Optional(
      t.Union([
        t.Union([
          t.Literal('actix-web'),
          t.Literal('angular'),
          t.Literal('ash'),
          t.Literal('astro'),
          t.Literal('axum'),
          t.Literal('blitzjs'),
          t.Literal('brunch'),
          t.Literal('bun'),
          t.Literal('container'),
          t.Literal('create-react-app'),
          t.Literal('django'),
          t.Literal('docusaurus'),
          t.Literal('docusaurus-2'),
          t.Literal('dojo'),
          t.Literal('eleventy'),
          t.Literal('elysia'),
          t.Literal('ember'),
          t.Literal('eve'),
          t.Literal('express'),
          t.Literal('factory-eve'),
          t.Literal('fastapi'),
          t.Literal('fasthtml'),
          t.Literal('fastify'),
          t.Literal('flask'),
          t.Literal('gatsby'),
          t.Literal('go'),
          t.Literal('gridsome'),
          t.Literal('h3'),
          t.Literal('hexo'),
          t.Literal('hono'),
          t.Literal('hugo'),
          t.Literal('hydrogen'),
          t.Literal('ionic-angular'),
          t.Literal('ionic-react'),
          t.Literal('jekyll'),
          t.Literal('koa'),
          t.Literal('mastra'),
          t.Literal('middleman'),
          t.Literal('nestjs'),
          t.Literal('nextjs'),
          t.Literal('nitro'),
          t.Literal('node'),
          t.Literal('nuxtjs'),
          t.Literal('parcel'),
          t.Literal('polymer'),
          t.Literal('preact'),
          t.Literal('python'),
          t.Literal('react-router'),
          t.Literal('redwoodjs'),
          t.Literal('remix'),
          t.Literal('ruby'),
          t.Literal('rust'),
          t.Literal('saber'),
          t.Literal('sanity'),
          t.Literal('sanity-v2'),
          t.Literal('sapper'),
          t.Literal('scully'),
          t.Literal('services'),
          t.Literal('solidstart'),
          t.Literal('solidstart-1'),
          t.Literal('stencil'),
          t.Literal('storybook'),
          t.Literal('svelte'),
          t.Literal('sveltekit'),
          t.Literal('sveltekit-1'),
          t.Literal('tanstack-start'),
          t.Literal('tanstack-start-lovable'),
          t.Literal('umijs'),
          t.Literal('vite'),
          t.Literal('vitepress'),
          t.Literal('vue'),
          t.Literal('vuepress'),
          t.Literal('xmcp'),
          t.Literal('zola'),
          t.Null(),
        ]),
        t.Null(),
      ]),
    ),
    gitComments: t.Optional(
      t.Object({
        onCommit: t.Union([t.Literal(false), t.Literal(true)], {
          description: 'Whether the Vercel bot should comment on commits',
        }),
        onPullRequest: t.Union([t.Literal(false), t.Literal(true)], {
          description: 'Whether the Vercel bot should comment on PRs',
        }),
      }),
    ),
    gitForkProtection: t.Optional(t.Union([t.Literal(false), t.Literal(true)])),
    gitLFS: t.Optional(t.Union([t.Literal(false), t.Literal(true)])),
    gitProviderOptions: t.Optional(
      t.Object({
        consolidatedGitCommitStatus: t.Optional(
          t.Object(
            {
              enabled: t.Union([t.Literal(false), t.Literal(true)], {
                description: 'Whether consolidated commit status is enabled.',
              }),
              propagateFailures: t.Union([t.Literal(false), t.Literal(true)], {
                description:
                  'Whether to propagate individual deployment failures to the consolidated status.',
              }),
            },
            {
              description:
                'Configuration for consolidated git commit status reporting. When enabled, Vercel will post a single consolidated commit status instead of individual statuses for each deployment.',
            },
          ),
        ),
        createDeployments: t.UnionEnum(['disabled', 'enabled'], {
          description:
            'Whether the Vercel bot should automatically create GitHub deployments https://docs.github.com/en/rest/deployments/deployments#about-deployments NOTE: repository-dispatch events should be used instead',
          default: undefined,
        }),
        disableRepositoryDispatchEvents: t.Optional(
          t.Union([t.Literal(false), t.Literal(true)], {
            description:
              'Whether the Vercel bot should not automatically create GitHub repository-dispatch events on deployment events. https://vercel.com/docs/git/vercel-for-github#repository-dispatch-events - `true`: disable repository-dispatch events for this project (explicit override of the team setting). - `false`: enable repository-dispatch events for this project (explicit override of the team setting). - absent: inherit from `team.disableRepositoryDispatchEvents`.',
          }),
        ),
        gitCommitStatus: t.Optional(
          t.Union([t.Literal(false), t.Literal(true)], {
            description:
              'Whether Vercel should post commit statuses for this project. When omitted, commit statuses remain enabled.',
          }),
        ),
        requireVerifiedCommits: t.Optional(
          t.Union([t.Literal(false), t.Literal(true)], {
            description:
              'Whether the project requires commits to be signed & verified before deployments will be created. - `true`: require verified commits for this project (explicit override of the team setting). - `false`: do not require verified commits (explicit override of the team setting). - absent: inherit from `team.requireVerifiedCommits`.',
          }),
        ),
      }),
    ),
    hasActiveBranches: t.Optional(t.Union([t.Literal(false), t.Literal(true)])),
    hasDeployments: t.Optional(t.Union([t.Literal(false), t.Literal(true)])),
    id: t.String(),
    installCommand: t.Optional(t.Union([t.String(), t.Null()])),
    integrations: t.Optional(
      t.Array(
        t.Object(
          {
            installationId: t.String({
              example: 'icfg_3bwCLgxL8qt5kjRLcv2Dit7F',
              description: 'The integration installation ID.',
            }),
            resources: t.Optional(
              t.Array(
                t.Object(
                  { externalResourceId: t.String() },
                  {
                    description: 'The list of the installation resources connected to the project.',
                  },
                ),
                { description: 'The list of the installation resources connected to the project.' },
              ),
            ),
          },
          { description: 'Integration installation enabled on the project.' },
        ),
      ),
    ),
    internalRoutes: t.Optional(
      t.Array(
        t.Union([
          t.Object({ expiry: t.Optional(t.Number()), src: t.String(), status: t.Number() }),
          t.Object({
            has: t.Array(
              t.Union([
                t.Object({
                  key: t.Literal('x-vercel-ip-country'),
                  type: t.Literal('header'),
                  value: t.Object({ eq: t.String() }),
                }),
                t.Object({ type: t.Literal('host'), value: t.Object({ eq: t.String() }) }),
              ]),
            ),
            mitigate: t.Object({ action: t.Literal('block_legal_cwc') }),
            src: t.Optional(t.String()),
          }),
        ]),
      ),
    ),
    ipBuckets: t.Optional(
      t.Array(
        t.Object({
          bucket: t.String(),
          default: t.Optional(t.Union([t.Literal(false), t.Literal(true)])),
          supportUntil: t.Optional(t.Number()),
        }),
      ),
    ),
    jobs: t.Optional(
      t.Object({
        'flag-definitions-present': t.Optional(t.Object({ targets: t.Array(t.String()) })),
        'health-check': t.Optional(t.Object({ targets: t.Array(t.String()) })),
        lint: t.Optional(t.Object({ targets: t.Array(t.String()) })),
        'mfe-config-present': t.Optional(t.Object({ targets: t.Array(t.String()) })),
        typecheck: t.Optional(t.Object({ targets: t.Array(t.String()) })),
      }),
    ),
    lastAliasRequest: t.Optional(
      t.Union([
        t.Object(
          {
            fromDeploymentId: t.Union([t.String(), t.Null()]),
            fromRollingReleaseId: t.Optional(
              t.String({
                description:
                  'If rolling back from a rolling release, fromDeploymentId captures the "base" of that rolling release, and fromRollingReleaseId captures the "target" of that rolling release.',
              }),
            ),
            jobStatus: t.UnionEnum(['failed', 'in-progress', 'pending', 'skipped', 'succeeded'], {
              default: undefined,
            }),
            requestedAt: t.Number(),
            toDeploymentId: t.String(),
            type: t.UnionEnum(['promote', 'rollback'], { default: undefined }),
          },
          {
            description:
              'The last promote or rollback request for the project and its job status. Only populated by `GET /v9/projects/{idOrName}` when called with `rollbackInfo=true`; `null` in every other response, even if a request exists.',
          },
        ),
        t.Null(),
      ]),
    ),
    lastRollbackTarget: t.Optional(
      t.Union([
        t.Object(
          {},
          {
            description:
              'Legacy mirror of `lastAliasRequest` without `type`, kept for CLI compatibility. Only populated by `GET /v9/projects/{idOrName}` when called with `rollbackInfo=true`; `null` in every other response.',
          },
        ),
        t.Null(),
      ]),
    ),
    latestDeployments: t.Optional(
      t.Array(
        t.Object({
          alias: t.Optional(t.Array(t.String())),
          aliasAssigned: t.Optional(
            t.Union([
              t.Union([t.Number(), t.Union([t.Literal(false), t.Literal(true)])]),
              t.Null(),
            ]),
          ),
          aliasError: t.Optional(
            t.Union([t.Object({ code: t.String(), message: t.String() }), t.Null()]),
          ),
          aliasFinal: t.Optional(t.Union([t.String(), t.Null()])),
          automaticAliases: t.Optional(t.Array(t.String())),
          branchMatcher: t.Optional(
            t.Object({
              pattern: t.String({ description: 'The pattern to match against branch names' }),
              type: t.UnionEnum(['endsWith', 'equals', 'startsWith'], {
                description: 'The type of matching to perform',
                default: undefined,
              }),
            }),
          ),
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
            t.UnionEnum(['canceled', 'failed', 'skipped', 'succeeded'], { default: undefined }),
          ),
          checksState: t.Optional(
            t.UnionEnum(['completed', 'registered', 'running'], { default: undefined }),
          ),
          connectBuildsEnabled: t.Optional(t.Union([t.Literal(false), t.Literal(true)])),
          connectConfigurationId: t.Optional(t.String()),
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
          deletedAt: t.Optional(t.Number()),
          deploymentHostname: t.String(),
          forced: t.Optional(t.Union([t.Literal(false), t.Literal(true)])),
          id: t.String(),
          meta: t.Optional(t.Record(t.String(), t.String())),
          monorepoManager: t.Optional(t.Union([t.String(), t.Null()])),
          name: t.String(),
          oidcTokenClaims: t.Optional(
            t.Object({
              aud: t.String(),
              custom_environment_id: t.Optional(t.String()),
              deployment_id: t.Optional(t.String()),
              environment: t.String(),
              iss: t.String(),
              mfe_group_ids: t.Optional(t.Array(t.String())),
              owner: t.String(),
              owner_id: t.String(),
              plan: t.Optional(t.String()),
              project: t.String(),
              project_id: t.String(),
              scope: t.String(),
              sub: t.String(),
            }),
          ),
          plan: t.UnionEnum(['enterprise', 'hobby', 'pro'], { default: undefined }),
          previewCommentsEnabled: t.Optional(
            t.Union([t.Literal(false), t.Literal(true)], {
              example: false,
              description: 'Whether or not preview comments are enabled for the deployment',
            }),
          ),
          private: t.Union([t.Literal(false), t.Literal(true)]),
          readyAt: t.Optional(t.Number()),
          readyState: t.UnionEnum(
            ['BLOCKED', 'BUILDING', 'CANCELED', 'ERROR', 'INITIALIZING', 'QUEUED', 'READY'],
            { default: undefined },
          ),
          readySubstate: t.Optional(
            t.UnionEnum(['PROMOTED', 'ROLLING', 'STAGED'], { default: undefined }),
          ),
          requestedAt: t.Optional(t.Number()),
          target: t.Optional(t.Union([t.String(), t.Null()])),
          teamId: t.Optional(t.Union([t.String(), t.Null()])),
          type: t.Literal('LAMBDAS'),
          url: t.String(),
          userId: t.Optional(
            t.String({
              description:
                'Present for user creators; omitted for app/integration/system creators.',
            }),
          ),
          withCache: t.Optional(t.Union([t.Literal(false), t.Literal(true)])),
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
          gitCredentialId: t.String(),
          org: t.String(),
          productionBranch: t.String(),
          repo: t.Optional(t.String()),
          repoId: t.Optional(t.Number()),
          repoOwnerId: t.Optional(
            t.Number({
              description:
                'A new field, should be included in all new project links, is being added just in time when a deployment is created. This is needed for Protected Git scopes.',
            }),
          ),
          sourceless: t.Optional(t.Union([t.Literal(false), t.Literal(true)])),
          type: t.Literal('github'),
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
          gitCredentialId: t.String(),
          org: t.String(),
          productionBranch: t.String(),
          repo: t.Optional(t.String()),
          repoId: t.Optional(t.Number()),
          repoOwnerId: t.Optional(
            t.Number({
              description:
                'A new field, should be included in all new project links, is being added just in time when a deployment is created. This is needed for Protected Git scopes.',
            }),
          ),
          sourceless: t.Optional(t.Union([t.Literal(false), t.Literal(true)])),
          type: t.Literal('github-limited'),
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
          gitCredentialId: t.String(),
          host: t.String(),
          org: t.String(),
          productionBranch: t.String(),
          repo: t.Optional(t.String()),
          repoId: t.Optional(t.Number()),
          repoOwnerId: t.Optional(
            t.Number({
              description:
                'A new field, should be included in all new project links, is being added just in time when a deployment is created. This is needed for Protected Git scopes.',
            }),
          ),
          sourceless: t.Optional(t.Union([t.Literal(false), t.Literal(true)])),
          type: t.Literal('github-custom-host'),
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
          gitCredentialId: t.String(),
          productionBranch: t.String(),
          projectId: t.String(),
          projectName: t.String(),
          projectNamespace: t.String(),
          projectNameWithNamespace: t.String(),
          projectOwnerId: t.Optional(
            t.Number({
              description:
                'A new field, should be included in all new project links, is being added just in time when a deployment is created. This is needed for Protected Git scopes. This is the id of the top level group that a namespace belongs to. Gitlab supports group nesting (up to 20 levels).',
            }),
          ),
          projectUrl: t.String(),
          sourceless: t.Optional(t.Union([t.Literal(false), t.Literal(true)])),
          type: t.Literal('gitlab'),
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
          gitCredentialId: t.String(),
          name: t.String(),
          owner: t.String(),
          productionBranch: t.String(),
          slug: t.String(),
          sourceless: t.Optional(t.Union([t.Literal(false), t.Literal(true)])),
          type: t.Literal('bitbucket'),
          updatedAt: t.Optional(t.Number()),
          uuid: t.String(),
          workspaceUuid: t.String(),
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
          gitCredentialId: t.String(),
          org: t.String(),
          productionBranch: t.String(),
          repo: t.String(),
          repoId: t.String(),
          sourceless: t.Optional(t.Union([t.Literal(false), t.Literal(true)])),
          type: t.Literal('vercel'),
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
          gitCredentialId: t.String(),
          org: t.String(),
          productionBranch: t.String(),
          repo: t.String(),
          repoId: t.String(),
          sourceless: t.Optional(t.Union([t.Literal(false), t.Literal(true)])),
          type: t.Literal('v0'),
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
          gitCredentialId: t.String(),
          owner: t.String({ description: 'Owner (namespace) slug, e.g. `acme`.' }),
          ownerId: t.String({ description: 'Origin namespace id (`ns_…`) of the owner.' }),
          productionBranch: t.String(),
          repo: t.String(),
          repoId: t.String({ description: 'Origin repository id.' }),
          sourceless: t.Optional(t.Union([t.Literal(false), t.Literal(true)])),
          type: t.Literal('cursor-origin'),
          updatedAt: t.Optional(t.Number()),
        }),
      ]),
    ),
    live: t.Optional(t.Union([t.Literal(false), t.Literal(true)])),
    microfrontends: t.Optional(
      t.Union([
        t.Object({
          defaultRoute: t.Optional(
            t.String({
              description:
                'A path that is used to take screenshots and as the default path in preview links when a domain for this microfrontend is shown in the UI. Includes the leading slash, e.g. `/docs`',
            }),
          ),
          enabled: t.Literal(true, {
            description: 'Whether microfrontends are enabled for this project.',
          }),
          freeProjectForLegacyLimits: t.Optional(
            t.Union([t.Literal(false), t.Literal(true)], {
              description:
                'Whether the project was part of the legacy limits for hobby and pro-trial before billing was added. This field is only set when the team is upgraded to a paid plan and we are backfilling the subscription status. We cap the subscription to 2 projects and set this field for the 3rd project. When this field is set, the project is not charged for and we do not call any billing APIs for this project.',
            }),
          ),
          groupIds: t.Array(t.String(), {
            minItems: 1,
            description:
              'The group IDs of microfrontends that this project belongs to. Each microfrontend project must belong to a microfrontends group that is the set of microfrontends that are used together.',
          }),
          isDefaultApp: t.Literal(true),
          updatedAt: t.Number({
            description: 'Timestamp when the microfrontends settings were last updated.',
          }),
        }),
        t.Object({
          defaultRoute: t.Optional(
            t.String({
              description:
                'A path that is used to take screenshots and as the default path in preview links when a domain for this microfrontend is shown in the UI. Includes the leading slash, e.g. `/docs`',
            }),
          ),
          doNotInheritDefaultAppManagedRules: t.Optional(
            t.Union([t.Literal(false), t.Literal(true)], {
              description:
                "Whether requests routed to this microfrontend skip the default app's managed rulesets (OWASP Core Ruleset, Bot Protection, AI Bots), so only this project's own managed rulesets apply to its routes. The default app's custom firewall rules apply either way.",
            }),
          ),
          doNotRouteWithMicrofrontendsRouting: t.Optional(
            t.Union([t.Literal(false), t.Literal(true)], {
              description:
                'Whether to add microfrontends routing to aliases. This means domains in this project will route as a microfrontend.',
            }),
          ),
          enabled: t.Literal(true, {
            description: 'Whether microfrontends are enabled for this project.',
          }),
          freeProjectForLegacyLimits: t.Optional(
            t.Union([t.Literal(false), t.Literal(true)], {
              description:
                'Whether the project was part of the legacy limits for hobby and pro-trial before billing was added. This field is only set when the team is upgraded to a paid plan and we are backfilling the subscription status. We cap the subscription to 2 projects and set this field for the 3rd project. When this field is set, the project is not charged for and we do not call any billing APIs for this project.',
            }),
          ),
          groupIds: t.Array(t.String(), {
            minItems: 1,
            description:
              'The group IDs of microfrontends that this project belongs to. Each microfrontend project must belong to a microfrontends group that is the set of microfrontends that are used together.',
          }),
          isDefaultApp: t.Optional(t.Literal(false)),
          routeObservabilityToThisProject: t.Optional(
            t.Union([t.Literal(false), t.Literal(true)], {
              description:
                'Whether observability data should be routed to this microfrontend project or a root project.',
            }),
          ),
          updatedAt: t.Number({
            description: 'Timestamp when the microfrontends settings were last updated.',
          }),
        }),
        t.Object({
          enabled: t.Literal(false),
          freeProjectForLegacyLimits: t.Optional(t.Union([t.Literal(false), t.Literal(true)])),
          groupIds: t.Array(t.Unknown(), { minItems: 0, maxItems: 0 }),
          updatedAt: t.Number(),
        }),
      ]),
    ),
    name: t.String(),
    nodeVersion: t.UnionEnum(
      ['10.x', '12.x', '14.x', '16.x', '18.x', '20.x', '22.x', '24.x', '26.x', '8.10.x'],
      { default: undefined },
    ),
    oidcTokenConfig: t.Optional(
      t.Object({
        enabled: t.Optional(
          t.Union([t.Literal(false), t.Literal(true)], {
            description: 'Whether or not to generate OpenID Connect JSON Web Tokens.',
          }),
        ),
        issuerMode: t.Optional(
          t.UnionEnum(['global', 'team'], {
            description:
              '- team: `https://oidc.vercel.com/[team_slug]` - global: `https://oidc.vercel.com`',
            default: undefined,
          }),
        ),
      }),
    ),
    optionsAllowlist: t.Optional(
      t.Union([t.Object({ paths: t.Array(t.Object({ value: t.String() })) }), t.Null()]),
    ),
    outputDirectory: t.Optional(t.Union([t.String(), t.Null()])),
    passiveConnectConfigurationId: t.Optional(t.Union([t.String(), t.Null()])),
    passport: t.Optional(
      t.Union([
        t.Object({
          connectorId: t.String(),
          deploymentType: t.UnionEnum(
            [
              'all',
              'all_except_custom_domains',
              'preview',
              'prod_deployment_urls_and_all_previews',
            ],
            { default: undefined },
          ),
        }),
        t.Null(),
      ]),
    ),
    passwordProtection: t.Optional(
      t.Union([
        t.Object(
          {
            deploymentType: t.UnionEnum(
              [
                'all',
                'all_except_custom_domains',
                'preview',
                'prod_deployment_urls_and_all_previews',
              ],
              { default: undefined },
            ),
          },
          {
            description: 'Password protection settings returned without the secret password hash.',
          },
        ),
        t.Null(),
      ]),
    ),
    paused: t.Optional(t.Union([t.Literal(false), t.Literal(true)])),
    permissions: t.Optional(
      t.Object(
        {
          accessGroup: t.Optional(
            t.Array(ACLActionSchema, {
              description:
                'Requested and authorized operations when `checkPermissions` is used. Legacy `includePermissions` responses contain a broader, non-authoritative permission summary.',
            }),
          ),
          agent: t.Optional(
            t.Array(ACLActionSchema, {
              description:
                'Requested and authorized operations when `checkPermissions` is used. Legacy `includePermissions` responses contain a broader, non-authoritative permission summary.',
            }),
          ),
          aiGatewayApiKey: t.Optional(
            t.Array(ACLActionSchema, {
              description:
                'Requested and authorized operations when `checkPermissions` is used. Legacy `includePermissions` responses contain a broader, non-authoritative permission summary.',
            }),
          ),
          aiGatewayApiKeyBypassAll: t.Optional(
            t.Array(ACLActionSchema, {
              description:
                'Requested and authorized operations when `checkPermissions` is used. Legacy `includePermissions` responses contain a broader, non-authoritative permission summary.',
            }),
          ),
          aiGatewayApiKeyOwnedBySelf: t.Optional(
            t.Array(ACLActionSchema, {
              description:
                'Requested and authorized operations when `checkPermissions` is used. Legacy `includePermissions` responses contain a broader, non-authoritative permission summary.',
            }),
          ),
          aiGatewayApiKeySpendAttribution: t.Optional(
            t.Array(ACLActionSchema, {
              description:
                'Requested and authorized operations when `checkPermissions` is used. Legacy `includePermissions` responses contain a broader, non-authoritative permission summary.',
            }),
          ),
          aiGatewayApiKeyZdrExemption: t.Optional(
            t.Array(ACLActionSchema, {
              description:
                'Requested and authorized operations when `checkPermissions` is used. Legacy `includePermissions` responses contain a broader, non-authoritative permission summary.',
            }),
          ),
          aiGatewayBudget: t.Optional(
            t.Array(ACLActionSchema, {
              description:
                'Requested and authorized operations when `checkPermissions` is used. Legacy `includePermissions` responses contain a broader, non-authoritative permission summary.',
            }),
          ),
          aiGatewayBudgetOwnedBySelf: t.Optional(
            t.Array(ACLActionSchema, {
              description:
                'Requested and authorized operations when `checkPermissions` is used. Legacy `includePermissions` responses contain a broader, non-authoritative permission summary.',
            }),
          ),
          aiGatewayByokCredentials: t.Optional(
            t.Array(ACLActionSchema, {
              description:
                'Requested and authorized operations when `checkPermissions` is used. Legacy `includePermissions` responses contain a broader, non-authoritative permission summary.',
            }),
          ),
          aiGatewayCredits: t.Optional(
            t.Array(ACLActionSchema, {
              description:
                'Requested and authorized operations when `checkPermissions` is used. Legacy `includePermissions` responses contain a broader, non-authoritative permission summary.',
            }),
          ),
          aiGatewayGuardrails: t.Optional(
            t.Array(ACLActionSchema, {
              description:
                'Requested and authorized operations when `checkPermissions` is used. Legacy `includePermissions` responses contain a broader, non-authoritative permission summary.',
            }),
          ),
          aiGatewayPrivateModels: t.Optional(
            t.Array(ACLActionSchema, {
              description:
                'Requested and authorized operations when `checkPermissions` is used. Legacy `includePermissions` responses contain a broader, non-authoritative permission summary.',
            }),
          ),
          aiGatewayRules: t.Optional(
            t.Array(ACLActionSchema, {
              description:
                'Requested and authorized operations when `checkPermissions` is used. Legacy `includePermissions` responses contain a broader, non-authoritative permission summary.',
            }),
          ),
          aiGatewaySettings: t.Optional(
            t.Array(ACLActionSchema, {
              description:
                'Requested and authorized operations when `checkPermissions` is used. Legacy `includePermissions` responses contain a broader, non-authoritative permission summary.',
            }),
          ),
          aiGatewayTranscripts: t.Optional(
            t.Array(ACLActionSchema, {
              description:
                'Requested and authorized operations when `checkPermissions` is used. Legacy `includePermissions` responses contain a broader, non-authoritative permission summary.',
            }),
          ),
          aiGatewayTranscriptsSettings: t.Optional(
            t.Array(ACLActionSchema, {
              description:
                'Requested and authorized operations when `checkPermissions` is used. Legacy `includePermissions` responses contain a broader, non-authoritative permission summary.',
            }),
          ),
          aiGatewayUsage: t.Optional(
            t.Array(ACLActionSchema, {
              description:
                'Requested and authorized operations when `checkPermissions` is used. Legacy `includePermissions` responses contain a broader, non-authoritative permission summary.',
            }),
          ),
          aiGatewayVirtualModelConfigs: t.Optional(
            t.Array(ACLActionSchema, {
              description:
                'Requested and authorized operations when `checkPermissions` is used. Legacy `includePermissions` responses contain a broader, non-authoritative permission summary.',
            }),
          ),
          alertRules: t.Optional(
            t.Array(ACLActionSchema, {
              description:
                'Requested and authorized operations when `checkPermissions` is used. Legacy `includePermissions` responses contain a broader, non-authoritative permission summary.',
            }),
          ),
          alerts: t.Optional(
            t.Array(ACLActionSchema, {
              description:
                'Requested and authorized operations when `checkPermissions` is used. Legacy `includePermissions` responses contain a broader, non-authoritative permission summary.',
            }),
          ),
          aliasGlobal: t.Optional(
            t.Array(ACLActionSchema, {
              description:
                'Requested and authorized operations when `checkPermissions` is used. Legacy `includePermissions` responses contain a broader, non-authoritative permission summary.',
            }),
          ),
          aliasProject: t.Optional(
            t.Array(ACLActionSchema, {
              description:
                'Requested and authorized operations when `checkPermissions` is used. Legacy `includePermissions` responses contain a broader, non-authoritative permission summary.',
            }),
          ),
          aliasProtectionBypass: t.Optional(
            t.Array(ACLActionSchema, {
              description:
                'Requested and authorized operations when `checkPermissions` is used. Legacy `includePermissions` responses contain a broader, non-authoritative permission summary.',
            }),
          ),
          analytics: t.Optional(
            t.Array(ACLActionSchema, {
              description:
                'Requested and authorized operations when `checkPermissions` is used. Legacy `includePermissions` responses contain a broader, non-authoritative permission summary.',
            }),
          ),
          analyticsSampling: t.Optional(
            t.Array(ACLActionSchema, {
              description:
                'Requested and authorized operations when `checkPermissions` is used. Legacy `includePermissions` responses contain a broader, non-authoritative permission summary.',
            }),
          ),
          analyticsUsage: t.Optional(
            t.Array(ACLActionSchema, {
              description:
                'Requested and authorized operations when `checkPermissions` is used. Legacy `includePermissions` responses contain a broader, non-authoritative permission summary.',
            }),
          ),
          apiKey: t.Optional(
            t.Array(ACLActionSchema, {
              description:
                'Requested and authorized operations when `checkPermissions` is used. Legacy `includePermissions` responses contain a broader, non-authoritative permission summary.',
            }),
          ),
          apiKeyAiGateway: t.Optional(
            t.Array(ACLActionSchema, {
              description:
                'Requested and authorized operations when `checkPermissions` is used. Legacy `includePermissions` responses contain a broader, non-authoritative permission summary.',
            }),
          ),
          apiKeyOwnedBySelf: t.Optional(
            t.Array(ACLActionSchema, {
              description:
                'Requested and authorized operations when `checkPermissions` is used. Legacy `includePermissions` responses contain a broader, non-authoritative permission summary.',
            }),
          ),
          auditLog: t.Optional(
            t.Array(ACLActionSchema, {
              description:
                'Requested and authorized operations when `checkPermissions` is used. Legacy `includePermissions` responses contain a broader, non-authoritative permission summary.',
            }),
          ),
          automation: t.Optional(
            t.Array(ACLActionSchema, {
              description:
                'Requested and authorized operations when `checkPermissions` is used. Legacy `includePermissions` responses contain a broader, non-authoritative permission summary.',
            }),
          ),
          billingAddress: t.Optional(
            t.Array(ACLActionSchema, {
              description:
                'Requested and authorized operations when `checkPermissions` is used. Legacy `includePermissions` responses contain a broader, non-authoritative permission summary.',
            }),
          ),
          billingInformation: t.Optional(
            t.Array(ACLActionSchema, {
              description:
                'Requested and authorized operations when `checkPermissions` is used. Legacy `includePermissions` responses contain a broader, non-authoritative permission summary.',
            }),
          ),
          billingInvoice: t.Optional(
            t.Array(ACLActionSchema, {
              description:
                'Requested and authorized operations when `checkPermissions` is used. Legacy `includePermissions` responses contain a broader, non-authoritative permission summary.',
            }),
          ),
          billingInvoiceEmailRecipient: t.Optional(
            t.Array(ACLActionSchema, {
              description:
                'Requested and authorized operations when `checkPermissions` is used. Legacy `includePermissions` responses contain a broader, non-authoritative permission summary.',
            }),
          ),
          billingInvoiceLanguage: t.Optional(
            t.Array(ACLActionSchema, {
              description:
                'Requested and authorized operations when `checkPermissions` is used. Legacy `includePermissions` responses contain a broader, non-authoritative permission summary.',
            }),
          ),
          billingPlan: t.Optional(
            t.Array(ACLActionSchema, {
              description:
                'Requested and authorized operations when `checkPermissions` is used. Legacy `includePermissions` responses contain a broader, non-authoritative permission summary.',
            }),
          ),
          billingPurchaseOrder: t.Optional(
            t.Array(ACLActionSchema, {
              description:
                'Requested and authorized operations when `checkPermissions` is used. Legacy `includePermissions` responses contain a broader, non-authoritative permission summary.',
            }),
          ),
          billingRefund: t.Optional(
            t.Array(ACLActionSchema, {
              description:
                'Requested and authorized operations when `checkPermissions` is used. Legacy `includePermissions` responses contain a broader, non-authoritative permission summary.',
            }),
          ),
          billingTaxId: t.Optional(
            t.Array(ACLActionSchema, {
              description:
                'Requested and authorized operations when `checkPermissions` is used. Legacy `includePermissions` responses contain a broader, non-authoritative permission summary.',
            }),
          ),
          blob: t.Optional(
            t.Array(ACLActionSchema, {
              description:
                'Requested and authorized operations when `checkPermissions` is used. Legacy `includePermissions` responses contain a broader, non-authoritative permission summary.',
            }),
          ),
          blobStoreTokenSet: t.Optional(
            t.Array(ACLActionSchema, {
              description:
                'Requested and authorized operations when `checkPermissions` is used. Legacy `includePermissions` responses contain a broader, non-authoritative permission summary.',
            }),
          ),
          budget: t.Optional(
            t.Array(ACLActionSchema, {
              description:
                'Requested and authorized operations when `checkPermissions` is used. Legacy `includePermissions` responses contain a broader, non-authoritative permission summary.',
            }),
          ),
          buildMachine: t.Optional(
            t.Array(ACLActionSchema, {
              description:
                'Requested and authorized operations when `checkPermissions` is used. Legacy `includePermissions` responses contain a broader, non-authoritative permission summary.',
            }),
          ),
          buildMachineDefault: t.Optional(
            t.Array(ACLActionSchema, {
              description:
                'Requested and authorized operations when `checkPermissions` is used. Legacy `includePermissions` responses contain a broader, non-authoritative permission summary.',
            }),
          ),
          bulkRedirects: t.Optional(
            t.Array(ACLActionSchema, {
              description:
                'Requested and authorized operations when `checkPermissions` is used. Legacy `includePermissions` responses contain a broader, non-authoritative permission summary.',
            }),
          ),
          cacheArtifact: t.Optional(
            t.Array(ACLActionSchema, {
              description:
                'Requested and authorized operations when `checkPermissions` is used. Legacy `includePermissions` responses contain a broader, non-authoritative permission summary.',
            }),
          ),
          cacheArtifactUsageEvent: t.Optional(
            t.Array(ACLActionSchema, {
              description:
                'Requested and authorized operations when `checkPermissions` is used. Legacy `includePermissions` responses contain a broader, non-authoritative permission summary.',
            }),
          ),
          ciInvocations: t.Optional(
            t.Array(ACLActionSchema, {
              description:
                'Requested and authorized operations when `checkPermissions` is used. Legacy `includePermissions` responses contain a broader, non-authoritative permission summary.',
            }),
          ),
          ciLogs: t.Optional(
            t.Array(ACLActionSchema, {
              description:
                'Requested and authorized operations when `checkPermissions` is used. Legacy `includePermissions` responses contain a broader, non-authoritative permission summary.',
            }),
          ),
          ciRepository: t.Optional(
            t.Array(ACLActionSchema, {
              description:
                'Requested and authorized operations when `checkPermissions` is used. Legacy `includePermissions` responses contain a broader, non-authoritative permission summary.',
            }),
          ),
          codeChecks: t.Optional(
            t.Array(ACLActionSchema, {
              description:
                'Requested and authorized operations when `checkPermissions` is used. Legacy `includePermissions` responses contain a broader, non-authoritative permission summary.',
            }),
          ),
          codeOwners: t.Optional(
            t.Array(ACLActionSchema, {
              description:
                'Requested and authorized operations when `checkPermissions` is used. Legacy `includePermissions` responses contain a broader, non-authoritative permission summary.',
            }),
          ),
          concurrentBuilds: t.Optional(
            t.Array(ACLActionSchema, {
              description:
                'Requested and authorized operations when `checkPermissions` is used. Legacy `includePermissions` responses contain a broader, non-authoritative permission summary.',
            }),
          ),
          connect: t.Optional(
            t.Array(ACLActionSchema, {
              description:
                'Requested and authorized operations when `checkPermissions` is used. Legacy `includePermissions` responses contain a broader, non-authoritative permission summary.',
            }),
          ),
          connectConfiguration: t.Optional(
            t.Array(ACLActionSchema, {
              description:
                'Requested and authorized operations when `checkPermissions` is used. Legacy `includePermissions` responses contain a broader, non-authoritative permission summary.',
            }),
          ),
          connectConfigurationLink: t.Optional(
            t.Array(ACLActionSchema, {
              description:
                'Requested and authorized operations when `checkPermissions` is used. Legacy `includePermissions` responses contain a broader, non-authoritative permission summary.',
            }),
          ),
          connectLogs: t.Optional(
            t.Array(ACLActionSchema, {
              description:
                'Requested and authorized operations when `checkPermissions` is used. Legacy `includePermissions` responses contain a broader, non-authoritative permission summary.',
            }),
          ),
          connexClient: t.Optional(
            t.Array(ACLActionSchema, {
              description:
                'Requested and authorized operations when `checkPermissions` is used. Legacy `includePermissions` responses contain a broader, non-authoritative permission summary.',
            }),
          ),
          connexClientAccess: t.Optional(
            t.Array(ACLActionSchema, {
              description:
                'Requested and authorized operations when `checkPermissions` is used. Legacy `includePermissions` responses contain a broader, non-authoritative permission summary.',
            }),
          ),
          connexClientProject: t.Optional(
            t.Array(ACLActionSchema, {
              description:
                'Requested and authorized operations when `checkPermissions` is used. Legacy `includePermissions` responses contain a broader, non-authoritative permission summary.',
            }),
          ),
          connexContact: t.Optional(
            t.Array(ACLActionSchema, {
              description:
                'Requested and authorized operations when `checkPermissions` is used. Legacy `includePermissions` responses contain a broader, non-authoritative permission summary.',
            }),
          ),
          connexInstallation: t.Optional(
            t.Array(ACLActionSchema, {
              description:
                'Requested and authorized operations when `checkPermissions` is used. Legacy `includePermissions` responses contain a broader, non-authoritative permission summary.',
            }),
          ),
          connexToken: t.Optional(
            t.Array(ACLActionSchema, {
              description:
                'Requested and authorized operations when `checkPermissions` is used. Legacy `includePermissions` responses contain a broader, non-authoritative permission summary.',
            }),
          ),
          cursorOriginInstallation: t.Optional(
            t.Array(ACLActionSchema, {
              description:
                'Requested and authorized operations when `checkPermissions` is used. Legacy `includePermissions` responses contain a broader, non-authoritative permission summary.',
            }),
          ),
          dataCacheBillingSettings: t.Optional(
            t.Array(ACLActionSchema, {
              description:
                'Requested and authorized operations when `checkPermissions` is used. Legacy `includePermissions` responses contain a broader, non-authoritative permission summary.',
            }),
          ),
          dataCacheNamespace: t.Optional(
            t.Array(ACLActionSchema, {
              description:
                'Requested and authorized operations when `checkPermissions` is used. Legacy `includePermissions` responses contain a broader, non-authoritative permission summary.',
            }),
          ),
          defaultDeploymentProtection: t.Optional(
            t.Array(ACLActionSchema, {
              description:
                'Requested and authorized operations when `checkPermissions` is used. Legacy `includePermissions` responses contain a broader, non-authoritative permission summary.',
            }),
          ),
          deployment: t.Optional(
            t.Array(ACLActionSchema, {
              description:
                'Requested and authorized operations when `checkPermissions` is used. Legacy `includePermissions` responses contain a broader, non-authoritative permission summary.',
            }),
          ),
          deploymentBuildLogs: t.Optional(
            t.Array(ACLActionSchema, {
              description:
                'Requested and authorized operations when `checkPermissions` is used. Legacy `includePermissions` responses contain a broader, non-authoritative permission summary.',
            }),
          ),
          deploymentCheck: t.Optional(
            t.Array(ACLActionSchema, {
              description:
                'Requested and authorized operations when `checkPermissions` is used. Legacy `includePermissions` responses contain a broader, non-authoritative permission summary.',
            }),
          ),
          deploymentCheckPreview: t.Optional(
            t.Array(ACLActionSchema, {
              description:
                'Requested and authorized operations when `checkPermissions` is used. Legacy `includePermissions` responses contain a broader, non-authoritative permission summary.',
            }),
          ),
          deploymentCheckReRunFromProductionBranch: t.Optional(
            t.Array(ACLActionSchema, {
              description:
                'Requested and authorized operations when `checkPermissions` is used. Legacy `includePermissions` responses contain a broader, non-authoritative permission summary.',
            }),
          ),
          deploymentPolicy: t.Optional(
            t.Array(ACLActionSchema, {
              description:
                'Requested and authorized operations when `checkPermissions` is used. Legacy `includePermissions` responses contain a broader, non-authoritative permission summary.',
            }),
          ),
          deploymentPreview: t.Optional(
            t.Array(ACLActionSchema, {
              description:
                'Requested and authorized operations when `checkPermissions` is used. Legacy `includePermissions` responses contain a broader, non-authoritative permission summary.',
            }),
          ),
          deploymentPrivate: t.Optional(
            t.Array(ACLActionSchema, {
              description:
                'Requested and authorized operations when `checkPermissions` is used. Legacy `includePermissions` responses contain a broader, non-authoritative permission summary.',
            }),
          ),
          deploymentProductionGit: t.Optional(
            t.Array(ACLActionSchema, {
              description:
                'Requested and authorized operations when `checkPermissions` is used. Legacy `includePermissions` responses contain a broader, non-authoritative permission summary.',
            }),
          ),
          deploymentPromote: t.Optional(
            t.Array(ACLActionSchema, {
              description:
                'Requested and authorized operations when `checkPermissions` is used. Legacy `includePermissions` responses contain a broader, non-authoritative permission summary.',
            }),
          ),
          deploymentProtectionException: t.Optional(
            t.Array(ACLActionSchema, {
              description:
                'Requested and authorized operations when `checkPermissions` is used. Legacy `includePermissions` responses contain a broader, non-authoritative permission summary.',
            }),
          ),
          deploymentRollback: t.Optional(
            t.Array(ACLActionSchema, {
              description:
                'Requested and authorized operations when `checkPermissions` is used. Legacy `includePermissions` responses contain a broader, non-authoritative permission summary.',
            }),
          ),
          deploymentV0: t.Optional(
            t.Array(ACLActionSchema, {
              description:
                'Requested and authorized operations when `checkPermissions` is used. Legacy `includePermissions` responses contain a broader, non-authoritative permission summary.',
            }),
          ),
          desktopDevice: t.Optional(
            t.Array(ACLActionSchema, {
              description:
                'Requested and authorized operations when `checkPermissions` is used. Legacy `includePermissions` responses contain a broader, non-authoritative permission summary.',
            }),
          ),
          domain: t.Optional(
            t.Array(ACLActionSchema, {
              description:
                'Requested and authorized operations when `checkPermissions` is used. Legacy `includePermissions` responses contain a broader, non-authoritative permission summary.',
            }),
          ),
          domainAcceptDelegation: t.Optional(
            t.Array(ACLActionSchema, {
              description:
                'Requested and authorized operations when `checkPermissions` is used. Legacy `includePermissions` responses contain a broader, non-authoritative permission summary.',
            }),
          ),
          domainAuthCodes: t.Optional(
            t.Array(ACLActionSchema, {
              description:
                'Requested and authorized operations when `checkPermissions` is used. Legacy `includePermissions` responses contain a broader, non-authoritative permission summary.',
            }),
          ),
          domainCertificate: t.Optional(
            t.Array(ACLActionSchema, {
              description:
                'Requested and authorized operations when `checkPermissions` is used. Legacy `includePermissions` responses contain a broader, non-authoritative permission summary.',
            }),
          ),
          domainCheckConfig: t.Optional(
            t.Array(ACLActionSchema, {
              description:
                'Requested and authorized operations when `checkPermissions` is used. Legacy `includePermissions` responses contain a broader, non-authoritative permission summary.',
            }),
          ),
          domainMove: t.Optional(
            t.Array(ACLActionSchema, {
              description:
                'Requested and authorized operations when `checkPermissions` is used. Legacy `includePermissions` responses contain a broader, non-authoritative permission summary.',
            }),
          ),
          domainPurchase: t.Optional(
            t.Array(ACLActionSchema, {
              description:
                'Requested and authorized operations when `checkPermissions` is used. Legacy `includePermissions` responses contain a broader, non-authoritative permission summary.',
            }),
          ),
          domainRecord: t.Optional(
            t.Array(ACLActionSchema, {
              description:
                'Requested and authorized operations when `checkPermissions` is used. Legacy `includePermissions` responses contain a broader, non-authoritative permission summary.',
            }),
          ),
          domainTransferIn: t.Optional(
            t.Array(ACLActionSchema, {
              description:
                'Requested and authorized operations when `checkPermissions` is used. Legacy `includePermissions` responses contain a broader, non-authoritative permission summary.',
            }),
          ),
          drain: t.Optional(
            t.Array(ACLActionSchema, {
              description:
                'Requested and authorized operations when `checkPermissions` is used. Legacy `includePermissions` responses contain a broader, non-authoritative permission summary.',
            }),
          ),
          drive: t.Optional(
            t.Array(ACLActionSchema, {
              description:
                'Requested and authorized operations when `checkPermissions` is used. Legacy `includePermissions` responses contain a broader, non-authoritative permission summary.',
            }),
          ),
          edgeCacheNamespace: t.Optional(
            t.Array(ACLActionSchema, {
              description:
                'Requested and authorized operations when `checkPermissions` is used. Legacy `includePermissions` responses contain a broader, non-authoritative permission summary.',
            }),
          ),
          edgeConfig: t.Optional(
            t.Array(ACLActionSchema, {
              description:
                'Requested and authorized operations when `checkPermissions` is used. Legacy `includePermissions` responses contain a broader, non-authoritative permission summary.',
            }),
          ),
          edgeConfigItem: t.Optional(
            t.Array(ACLActionSchema, {
              description:
                'Requested and authorized operations when `checkPermissions` is used. Legacy `includePermissions` responses contain a broader, non-authoritative permission summary.',
            }),
          ),
          edgeConfigSchema: t.Optional(
            t.Array(ACLActionSchema, {
              description:
                'Requested and authorized operations when `checkPermissions` is used. Legacy `includePermissions` responses contain a broader, non-authoritative permission summary.',
            }),
          ),
          edgeConfigToken: t.Optional(
            t.Array(ACLActionSchema, {
              description:
                'Requested and authorized operations when `checkPermissions` is used. Legacy `includePermissions` responses contain a broader, non-authoritative permission summary.',
            }),
          ),
          emaSetup: t.Optional(
            t.Array(ACLActionSchema, {
              description:
                'Requested and authorized operations when `checkPermissions` is used. Legacy `includePermissions` responses contain a broader, non-authoritative permission summary.',
            }),
          ),
          endpointVerification: t.Optional(
            t.Array(ACLActionSchema, {
              description:
                'Requested and authorized operations when `checkPermissions` is used. Legacy `includePermissions` responses contain a broader, non-authoritative permission summary.',
            }),
          ),
          environments: t.Optional(
            t.Array(ACLActionSchema, {
              description:
                'Requested and authorized operations when `checkPermissions` is used. Legacy `includePermissions` responses contain a broader, non-authoritative permission summary.',
            }),
          ),
          event: t.Optional(
            t.Array(ACLActionSchema, {
              description:
                'Requested and authorized operations when `checkPermissions` is used. Legacy `includePermissions` responses contain a broader, non-authoritative permission summary.',
            }),
          ),
          fileUpload: t.Optional(
            t.Array(ACLActionSchema, {
              description:
                'Requested and authorized operations when `checkPermissions` is used. Legacy `includePermissions` responses contain a broader, non-authoritative permission summary.',
            }),
          ),
          flagsExplorerSubscription: t.Optional(
            t.Array(ACLActionSchema, {
              description:
                'Requested and authorized operations when `checkPermissions` is used. Legacy `includePermissions` responses contain a broader, non-authoritative permission summary.',
            }),
          ),
          gitCredentialGrant: t.Optional(
            t.Array(ACLActionSchema, {
              description:
                'Requested and authorized operations when `checkPermissions` is used. Legacy `includePermissions` responses contain a broader, non-authoritative permission summary.',
            }),
          ),
          githubUsage: t.Optional(
            t.Array(ACLActionSchema, {
              description:
                'Requested and authorized operations when `checkPermissions` is used. Legacy `includePermissions` responses contain a broader, non-authoritative permission summary.',
            }),
          ),
          gitRepository: t.Optional(
            t.Array(ACLActionSchema, {
              description:
                'Requested and authorized operations when `checkPermissions` is used. Legacy `includePermissions` responses contain a broader, non-authoritative permission summary.',
            }),
          ),
          imageOptimizationNewPrice: t.Optional(
            t.Array(ACLActionSchema, {
              description:
                'Requested and authorized operations when `checkPermissions` is used. Legacy `includePermissions` responses contain a broader, non-authoritative permission summary.',
            }),
          ),
          integration: t.Optional(
            t.Array(ACLActionSchema, {
              description:
                'Requested and authorized operations when `checkPermissions` is used. Legacy `includePermissions` responses contain a broader, non-authoritative permission summary.',
            }),
          ),
          integrationAccount: t.Optional(
            t.Array(ACLActionSchema, {
              description:
                'Requested and authorized operations when `checkPermissions` is used. Legacy `includePermissions` responses contain a broader, non-authoritative permission summary.',
            }),
          ),
          integrationConfiguration: t.Optional(
            t.Array(ACLActionSchema, {
              description:
                'Requested and authorized operations when `checkPermissions` is used. Legacy `includePermissions` responses contain a broader, non-authoritative permission summary.',
            }),
          ),
          integrationConfigurationProjects: t.Optional(
            t.Array(ACLActionSchema, {
              description:
                'Requested and authorized operations when `checkPermissions` is used. Legacy `includePermissions` responses contain a broader, non-authoritative permission summary.',
            }),
          ),
          integrationConfigurationRole: t.Optional(
            t.Array(ACLActionSchema, {
              description:
                'Requested and authorized operations when `checkPermissions` is used. Legacy `includePermissions` responses contain a broader, non-authoritative permission summary.',
            }),
          ),
          integrationConfigurationTransfer: t.Optional(
            t.Array(ACLActionSchema, {
              description:
                'Requested and authorized operations when `checkPermissions` is used. Legacy `includePermissions` responses contain a broader, non-authoritative permission summary.',
            }),
          ),
          integrationDeploymentAction: t.Optional(
            t.Array(ACLActionSchema, {
              description:
                'Requested and authorized operations when `checkPermissions` is used. Legacy `includePermissions` responses contain a broader, non-authoritative permission summary.',
            }),
          ),
          integrationEvent: t.Optional(
            t.Array(ACLActionSchema, {
              description:
                'Requested and authorized operations when `checkPermissions` is used. Legacy `includePermissions` responses contain a broader, non-authoritative permission summary.',
            }),
          ),
          integrationLog: t.Optional(
            t.Array(ACLActionSchema, {
              description:
                'Requested and authorized operations when `checkPermissions` is used. Legacy `includePermissions` responses contain a broader, non-authoritative permission summary.',
            }),
          ),
          integrationPullRequest: t.Optional(
            t.Array(ACLActionSchema, {
              description:
                'Requested and authorized operations when `checkPermissions` is used. Legacy `includePermissions` responses contain a broader, non-authoritative permission summary.',
            }),
          ),
          integrationResource: t.Optional(
            t.Array(ACLActionSchema, {
              description:
                'Requested and authorized operations when `checkPermissions` is used. Legacy `includePermissions` responses contain a broader, non-authoritative permission summary.',
            }),
          ),
          integrationResourceData: t.Optional(
            t.Array(ACLActionSchema, {
              description:
                'Requested and authorized operations when `checkPermissions` is used. Legacy `includePermissions` responses contain a broader, non-authoritative permission summary.',
            }),
          ),
          integrationResourceReplCommand: t.Optional(
            t.Array(ACLActionSchema, {
              description:
                'Requested and authorized operations when `checkPermissions` is used. Legacy `includePermissions` responses contain a broader, non-authoritative permission summary.',
            }),
          ),
          integrationResourceSecrets: t.Optional(
            t.Array(ACLActionSchema, {
              description:
                'Requested and authorized operations when `checkPermissions` is used. Legacy `includePermissions` responses contain a broader, non-authoritative permission summary.',
            }),
          ),
          integrationSSOSession: t.Optional(
            t.Array(ACLActionSchema, {
              description:
                'Requested and authorized operations when `checkPermissions` is used. Legacy `includePermissions` responses contain a broader, non-authoritative permission summary.',
            }),
          ),
          integrationStoreTokenSet: t.Optional(
            t.Array(ACLActionSchema, {
              description:
                'Requested and authorized operations when `checkPermissions` is used. Legacy `includePermissions` responses contain a broader, non-authoritative permission summary.',
            }),
          ),
          integrationStrict: t.Optional(
            t.Array(ACLActionSchema, {
              description:
                'Requested and authorized operations when `checkPermissions` is used. Legacy `includePermissions` responses contain a broader, non-authoritative permission summary.',
            }),
          ),
          integrationVercelConfigurationOverride: t.Optional(
            t.Array(ACLActionSchema, {
              description:
                'Requested and authorized operations when `checkPermissions` is used. Legacy `includePermissions` responses contain a broader, non-authoritative permission summary.',
            }),
          ),
          ipBlocking: t.Optional(
            t.Array(ACLActionSchema, {
              description:
                'Requested and authorized operations when `checkPermissions` is used. Legacy `includePermissions` responses contain a broader, non-authoritative permission summary.',
            }),
          ),
          job: t.Optional(
            t.Array(ACLActionSchema, {
              description:
                'Requested and authorized operations when `checkPermissions` is used. Legacy `includePermissions` responses contain a broader, non-authoritative permission summary.',
            }),
          ),
          jobGlobal: t.Optional(
            t.Array(ACLActionSchema, {
              description:
                'Requested and authorized operations when `checkPermissions` is used. Legacy `includePermissions` responses contain a broader, non-authoritative permission summary.',
            }),
          ),
          kmsIssuer: t.Optional(
            t.Array(ACLActionSchema, {
              description:
                'Requested and authorized operations when `checkPermissions` is used. Legacy `includePermissions` responses contain a broader, non-authoritative permission summary.',
            }),
          ),
          kmsProjectGrant: t.Optional(
            t.Array(ACLActionSchema, {
              description:
                'Requested and authorized operations when `checkPermissions` is used. Legacy `includePermissions` responses contain a broader, non-authoritative permission summary.',
            }),
          ),
          logDrain: t.Optional(
            t.Array(ACLActionSchema, {
              description:
                'Requested and authorized operations when `checkPermissions` is used. Legacy `includePermissions` responses contain a broader, non-authoritative permission summary.',
            }),
          ),
          logs: t.Optional(
            t.Array(ACLActionSchema, {
              description:
                'Requested and authorized operations when `checkPermissions` is used. Legacy `includePermissions` responses contain a broader, non-authoritative permission summary.',
            }),
          ),
          logsPreset: t.Optional(
            t.Array(ACLActionSchema, {
              description:
                'Requested and authorized operations when `checkPermissions` is used. Legacy `includePermissions` responses contain a broader, non-authoritative permission summary.',
            }),
          ),
          marketplaceBillingData: t.Optional(
            t.Array(ACLActionSchema, {
              description:
                'Requested and authorized operations when `checkPermissions` is used. Legacy `includePermissions` responses contain a broader, non-authoritative permission summary.',
            }),
          ),
          marketplaceExperimentationEdgeConfigData: t.Optional(
            t.Array(ACLActionSchema, {
              description:
                'Requested and authorized operations when `checkPermissions` is used. Legacy `includePermissions` responses contain a broader, non-authoritative permission summary.',
            }),
          ),
          marketplaceExperimentationItem: t.Optional(
            t.Array(ACLActionSchema, {
              description:
                'Requested and authorized operations when `checkPermissions` is used. Legacy `includePermissions` responses contain a broader, non-authoritative permission summary.',
            }),
          ),
          marketplaceFlexCommit: t.Optional(
            t.Array(ACLActionSchema, {
              description:
                'Requested and authorized operations when `checkPermissions` is used. Legacy `includePermissions` responses contain a broader, non-authoritative permission summary.',
            }),
          ),
          marketplaceInstallationMember: t.Optional(
            t.Array(ACLActionSchema, {
              description:
                'Requested and authorized operations when `checkPermissions` is used. Legacy `includePermissions` responses contain a broader, non-authoritative permission summary.',
            }),
          ),
          marketplaceInvoice: t.Optional(
            t.Array(ACLActionSchema, {
              description:
                'Requested and authorized operations when `checkPermissions` is used. Legacy `includePermissions` responses contain a broader, non-authoritative permission summary.',
            }),
          ),
          marketplaceSettings: t.Optional(
            t.Array(ACLActionSchema, {
              description:
                'Requested and authorized operations when `checkPermissions` is used. Legacy `includePermissions` responses contain a broader, non-authoritative permission summary.',
            }),
          ),
          messageboard: t.Optional(
            t.Array(ACLActionSchema, {
              description:
                'Requested and authorized operations when `checkPermissions` is used. Legacy `includePermissions` responses contain a broader, non-authoritative permission summary.',
            }),
          ),
          messageboardChannel: t.Optional(
            t.Array(ACLActionSchema, {
              description:
                'Requested and authorized operations when `checkPermissions` is used. Legacy `includePermissions` responses contain a broader, non-authoritative permission summary.',
            }),
          ),
          messageboardMessage: t.Optional(
            t.Array(ACLActionSchema, {
              description:
                'Requested and authorized operations when `checkPermissions` is used. Legacy `includePermissions` responses contain a broader, non-authoritative permission summary.',
            }),
          ),
          messageboardModeration: t.Optional(
            t.Array(ACLActionSchema, {
              description:
                'Requested and authorized operations when `checkPermissions` is used. Legacy `includePermissions` responses contain a broader, non-authoritative permission summary.',
            }),
          ),
          messageboardReaction: t.Optional(
            t.Array(ACLActionSchema, {
              description:
                'Requested and authorized operations when `checkPermissions` is used. Legacy `includePermissions` responses contain a broader, non-authoritative permission summary.',
            }),
          ),
          messageboardTask: t.Optional(
            t.Array(ACLActionSchema, {
              description:
                'Requested and authorized operations when `checkPermissions` is used. Legacy `includePermissions` responses contain a broader, non-authoritative permission summary.',
            }),
          ),
          Monitoring: t.Optional(
            t.Array(ACLActionSchema, {
              description:
                'Requested and authorized operations when `checkPermissions` is used. Legacy `includePermissions` responses contain a broader, non-authoritative permission summary.',
            }),
          ),
          monitoringAlert: t.Optional(
            t.Array(ACLActionSchema, {
              description:
                'Requested and authorized operations when `checkPermissions` is used. Legacy `includePermissions` responses contain a broader, non-authoritative permission summary.',
            }),
          ),
          monitoringChart: t.Optional(
            t.Array(ACLActionSchema, {
              description:
                'Requested and authorized operations when `checkPermissions` is used. Legacy `includePermissions` responses contain a broader, non-authoritative permission summary.',
            }),
          ),
          monitoringQuery: t.Optional(
            t.Array(ACLActionSchema, {
              description:
                'Requested and authorized operations when `checkPermissions` is used. Legacy `includePermissions` responses contain a broader, non-authoritative permission summary.',
            }),
          ),
          monitoringSettings: t.Optional(
            t.Array(ACLActionSchema, {
              description:
                'Requested and authorized operations when `checkPermissions` is used. Legacy `includePermissions` responses contain a broader, non-authoritative permission summary.',
            }),
          ),
          notificationCustomerBudget: t.Optional(
            t.Array(ACLActionSchema, {
              description:
                'Requested and authorized operations when `checkPermissions` is used. Legacy `includePermissions` responses contain a broader, non-authoritative permission summary.',
            }),
          ),
          notificationDeploymentFailed: t.Optional(
            t.Array(ACLActionSchema, {
              description:
                'Requested and authorized operations when `checkPermissions` is used. Legacy `includePermissions` responses contain a broader, non-authoritative permission summary.',
            }),
          ),
          notificationDomainConfiguration: t.Optional(
            t.Array(ACLActionSchema, {
              description:
                'Requested and authorized operations when `checkPermissions` is used. Legacy `includePermissions` responses contain a broader, non-authoritative permission summary.',
            }),
          ),
          notificationDomainExpire: t.Optional(
            t.Array(ACLActionSchema, {
              description:
                'Requested and authorized operations when `checkPermissions` is used. Legacy `includePermissions` responses contain a broader, non-authoritative permission summary.',
            }),
          ),
          notificationDomainMoved: t.Optional(
            t.Array(ACLActionSchema, {
              description:
                'Requested and authorized operations when `checkPermissions` is used. Legacy `includePermissions` responses contain a broader, non-authoritative permission summary.',
            }),
          ),
          notificationDomainPurchase: t.Optional(
            t.Array(ACLActionSchema, {
              description:
                'Requested and authorized operations when `checkPermissions` is used. Legacy `includePermissions` responses contain a broader, non-authoritative permission summary.',
            }),
          ),
          notificationDomainRenewal: t.Optional(
            t.Array(ACLActionSchema, {
              description:
                'Requested and authorized operations when `checkPermissions` is used. Legacy `includePermissions` responses contain a broader, non-authoritative permission summary.',
            }),
          ),
          notificationDomainTransfer: t.Optional(
            t.Array(ACLActionSchema, {
              description:
                'Requested and authorized operations when `checkPermissions` is used. Legacy `includePermissions` responses contain a broader, non-authoritative permission summary.',
            }),
          ),
          notificationDomainUnverified: t.Optional(
            t.Array(ACLActionSchema, {
              description:
                'Requested and authorized operations when `checkPermissions` is used. Legacy `includePermissions` responses contain a broader, non-authoritative permission summary.',
            }),
          ),
          NotificationMonitoringAlert: t.Optional(
            t.Array(ACLActionSchema, {
              description:
                'Requested and authorized operations when `checkPermissions` is used. Legacy `includePermissions` responses contain a broader, non-authoritative permission summary.',
            }),
          ),
          notificationPaymentFailed: t.Optional(
            t.Array(ACLActionSchema, {
              description:
                'Requested and authorized operations when `checkPermissions` is used. Legacy `includePermissions` responses contain a broader, non-authoritative permission summary.',
            }),
          ),
          notificationPreferences: t.Optional(
            t.Array(ACLActionSchema, {
              description:
                'Requested and authorized operations when `checkPermissions` is used. Legacy `includePermissions` responses contain a broader, non-authoritative permission summary.',
            }),
          ),
          notificationStatementOfReasons: t.Optional(
            t.Array(ACLActionSchema, {
              description:
                'Requested and authorized operations when `checkPermissions` is used. Legacy `includePermissions` responses contain a broader, non-authoritative permission summary.',
            }),
          ),
          notificationUsageAlert: t.Optional(
            t.Array(ACLActionSchema, {
              description:
                'Requested and authorized operations when `checkPermissions` is used. Legacy `includePermissions` responses contain a broader, non-authoritative permission summary.',
            }),
          ),
          oauth2Application: t.Optional(
            t.Array(ACLActionSchema, {
              description:
                'Requested and authorized operations when `checkPermissions` is used. Legacy `includePermissions` responses contain a broader, non-authoritative permission summary.',
            }),
          ),
          oauth2Connection: t.Optional(
            t.Array(ACLActionSchema, {
              description:
                'Requested and authorized operations when `checkPermissions` is used. Legacy `includePermissions` responses contain a broader, non-authoritative permission summary.',
            }),
          ),
          observabilityConfiguration: t.Optional(
            t.Array(ACLActionSchema, {
              description:
                'Requested and authorized operations when `checkPermissions` is used. Legacy `includePermissions` responses contain a broader, non-authoritative permission summary.',
            }),
          ),
          observabilityData: t.Optional(
            t.Array(ACLActionSchema, {
              description:
                'Requested and authorized operations when `checkPermissions` is used. Legacy `includePermissions` responses contain a broader, non-authoritative permission summary.',
            }),
          ),
          observabilityFunnel: t.Optional(
            t.Array(ACLActionSchema, {
              description:
                'Requested and authorized operations when `checkPermissions` is used. Legacy `includePermissions` responses contain a broader, non-authoritative permission summary.',
            }),
          ),
          observabilityNotebook: t.Optional(
            t.Array(ACLActionSchema, {
              description:
                'Requested and authorized operations when `checkPermissions` is used. Legacy `includePermissions` responses contain a broader, non-authoritative permission summary.',
            }),
          ),
          oidcFederationPolicy: t.Optional(
            t.Array(ACLActionSchema, {
              description:
                'Requested and authorized operations when `checkPermissions` is used. Legacy `includePermissions` responses contain a broader, non-authoritative permission summary.',
            }),
          ),
          onDemandBuild: t.Optional(
            t.Array(ACLActionSchema, {
              description:
                'Requested and authorized operations when `checkPermissions` is used. Legacy `includePermissions` responses contain a broader, non-authoritative permission summary.',
            }),
          ),
          onDemandConcurrency: t.Optional(
            t.Array(ACLActionSchema, {
              description:
                'Requested and authorized operations when `checkPermissions` is used. Legacy `includePermissions` responses contain a broader, non-authoritative permission summary.',
            }),
          ),
          openTelemetryEndpoint: t.Optional(
            t.Array(ACLActionSchema, {
              description:
                'Requested and authorized operations when `checkPermissions` is used. Legacy `includePermissions` responses contain a broader, non-authoritative permission summary.',
            }),
          ),
          optionsAllowlist: t.Optional(
            t.Array(ACLActionSchema, {
              description:
                'Requested and authorized operations when `checkPermissions` is used. Legacy `includePermissions` responses contain a broader, non-authoritative permission summary.',
            }),
          ),
          organization: t.Optional(
            t.Array(ACLActionSchema, {
              description:
                'Requested and authorized operations when `checkPermissions` is used. Legacy `includePermissions` responses contain a broader, non-authoritative permission summary.',
            }),
          ),
          organizationAdmin: t.Optional(
            t.Array(ACLActionSchema, {
              description:
                'Requested and authorized operations when `checkPermissions` is used. Legacy `includePermissions` responses contain a broader, non-authoritative permission summary.',
            }),
          ),
          organizationDomain: t.Optional(
            t.Array(ACLActionSchema, {
              description:
                'Requested and authorized operations when `checkPermissions` is used. Legacy `includePermissions` responses contain a broader, non-authoritative permission summary.',
            }),
          ),
          organizationMember: t.Optional(
            t.Array(ACLActionSchema, {
              description:
                'Requested and authorized operations when `checkPermissions` is used. Legacy `includePermissions` responses contain a broader, non-authoritative permission summary.',
            }),
          ),
          organizationTeam: t.Optional(
            t.Array(ACLActionSchema, {
              description:
                'Requested and authorized operations when `checkPermissions` is used. Legacy `includePermissions` responses contain a broader, non-authoritative permission summary.',
            }),
          ),
          ownEvent: t.Optional(
            t.Array(ACLActionSchema, {
              description:
                'Requested and authorized operations when `checkPermissions` is used. Legacy `includePermissions` responses contain a broader, non-authoritative permission summary.',
            }),
          ),
          pageIntegrity: t.Optional(
            t.Array(ACLActionSchema, {
              description:
                'Requested and authorized operations when `checkPermissions` is used. Legacy `includePermissions` responses contain a broader, non-authoritative permission summary.',
            }),
          ),
          passwordProtection: t.Optional(
            t.Array(ACLActionSchema, {
              description:
                'Requested and authorized operations when `checkPermissions` is used. Legacy `includePermissions` responses contain a broader, non-authoritative permission summary.',
            }),
          ),
          passwordProtectionInvoiceItem: t.Optional(
            t.Array(ACLActionSchema, {
              description:
                'Requested and authorized operations when `checkPermissions` is used. Legacy `includePermissions` responses contain a broader, non-authoritative permission summary.',
            }),
          ),
          paymentMethod: t.Optional(
            t.Array(ACLActionSchema, {
              description:
                'Requested and authorized operations when `checkPermissions` is used. Legacy `includePermissions` responses contain a broader, non-authoritative permission summary.',
            }),
          ),
          perimeter: t.Optional(
            t.Array(ACLActionSchema, {
              description:
                'Requested and authorized operations when `checkPermissions` is used. Legacy `includePermissions` responses contain a broader, non-authoritative permission summary.',
            }),
          ),
          perimeterLink: t.Optional(
            t.Array(ACLActionSchema, {
              description:
                'Requested and authorized operations when `checkPermissions` is used. Legacy `includePermissions` responses contain a broader, non-authoritative permission summary.',
            }),
          ),
          permissions: t.Optional(
            t.Array(ACLActionSchema, {
              description:
                'Requested and authorized operations when `checkPermissions` is used. Legacy `includePermissions` responses contain a broader, non-authoritative permission summary.',
            }),
          ),
          postgres: t.Optional(
            t.Array(ACLActionSchema, {
              description:
                'Requested and authorized operations when `checkPermissions` is used. Legacy `includePermissions` responses contain a broader, non-authoritative permission summary.',
            }),
          ),
          postgresStoreTokenSet: t.Optional(
            t.Array(ACLActionSchema, {
              description:
                'Requested and authorized operations when `checkPermissions` is used. Legacy `includePermissions` responses contain a broader, non-authoritative permission summary.',
            }),
          ),
          previewDeploymentSuffix: t.Optional(
            t.Array(ACLActionSchema, {
              description:
                'Requested and authorized operations when `checkPermissions` is used. Legacy `includePermissions` responses contain a broader, non-authoritative permission summary.',
            }),
          ),
          privateCloudAccount: t.Optional(
            t.Array(ACLActionSchema, {
              description:
                'Requested and authorized operations when `checkPermissions` is used. Legacy `includePermissions` responses contain a broader, non-authoritative permission summary.',
            }),
          ),
          privateLinkEndpoint: t.Optional(
            t.Array(ACLActionSchema, {
              description:
                'Requested and authorized operations when `checkPermissions` is used. Legacy `includePermissions` responses contain a broader, non-authoritative permission summary.',
            }),
          ),
          privateNpmUsage: t.Optional(
            t.Array(ACLActionSchema, {
              description:
                'Requested and authorized operations when `checkPermissions` is used. Legacy `includePermissions` responses contain a broader, non-authoritative permission summary.',
            }),
          ),
          productionAliasProtectionBypass: t.Optional(
            t.Array(ACLActionSchema, {
              description:
                'Requested and authorized operations when `checkPermissions` is used. Legacy `includePermissions` responses contain a broader, non-authoritative permission summary.',
            }),
          ),
          productionShareableLink: t.Optional(
            t.Array(ACLActionSchema, {
              description:
                'Requested and authorized operations when `checkPermissions` is used. Legacy `includePermissions` responses contain a broader, non-authoritative permission summary.',
            }),
          ),
          project: t.Optional(
            t.Array(ACLActionSchema, {
              description:
                'Requested and authorized operations when `checkPermissions` is used. Legacy `includePermissions` responses contain a broader, non-authoritative permission summary.',
            }),
          ),
          projectAccessGroup: t.Optional(
            t.Array(ACLActionSchema, {
              description:
                'Requested and authorized operations when `checkPermissions` is used. Legacy `includePermissions` responses contain a broader, non-authoritative permission summary.',
            }),
          ),
          projectAnalyticsSampling: t.Optional(
            t.Array(ACLActionSchema, {
              description:
                'Requested and authorized operations when `checkPermissions` is used. Legacy `includePermissions` responses contain a broader, non-authoritative permission summary.',
            }),
          ),
          projectAnalyticsUsage: t.Optional(
            t.Array(ACLActionSchema, {
              description:
                'Requested and authorized operations when `checkPermissions` is used. Legacy `includePermissions` responses contain a broader, non-authoritative permission summary.',
            }),
          ),
          projectCheck: t.Optional(
            t.Array(ACLActionSchema, {
              description:
                'Requested and authorized operations when `checkPermissions` is used. Legacy `includePermissions` responses contain a broader, non-authoritative permission summary.',
            }),
          ),
          projectCheckRun: t.Optional(
            t.Array(ACLActionSchema, {
              description:
                'Requested and authorized operations when `checkPermissions` is used. Legacy `includePermissions` responses contain a broader, non-authoritative permission summary.',
            }),
          ),
          projectDeploymentExpiration: t.Optional(
            t.Array(ACLActionSchema, {
              description:
                'Requested and authorized operations when `checkPermissions` is used. Legacy `includePermissions` responses contain a broader, non-authoritative permission summary.',
            }),
          ),
          projectDeploymentHook: t.Optional(
            t.Array(ACLActionSchema, {
              description:
                'Requested and authorized operations when `checkPermissions` is used. Legacy `includePermissions` responses contain a broader, non-authoritative permission summary.',
            }),
          ),
          projectDeploymentProtectionStrict: t.Optional(
            t.Array(ACLActionSchema, {
              description:
                'Requested and authorized operations when `checkPermissions` is used. Legacy `includePermissions` responses contain a broader, non-authoritative permission summary.',
            }),
          ),
          projectDomain: t.Optional(
            t.Array(ACLActionSchema, {
              description:
                'Requested and authorized operations when `checkPermissions` is used. Legacy `includePermissions` responses contain a broader, non-authoritative permission summary.',
            }),
          ),
          projectDomainCheckConfig: t.Optional(
            t.Array(ACLActionSchema, {
              description:
                'Requested and authorized operations when `checkPermissions` is used. Legacy `includePermissions` responses contain a broader, non-authoritative permission summary.',
            }),
          ),
          projectDomainMove: t.Optional(
            t.Array(ACLActionSchema, {
              description:
                'Requested and authorized operations when `checkPermissions` is used. Legacy `includePermissions` responses contain a broader, non-authoritative permission summary.',
            }),
          ),
          projectDomainVerify: t.Optional(
            t.Array(ACLActionSchema, {
              description:
                'Requested and authorized operations when `checkPermissions` is used. Legacy `includePermissions` responses contain a broader, non-authoritative permission summary.',
            }),
          ),
          projectEnvVars: t.Optional(
            t.Array(ACLActionSchema, {
              description:
                'Requested and authorized operations when `checkPermissions` is used. Legacy `includePermissions` responses contain a broader, non-authoritative permission summary.',
            }),
          ),
          projectEnvVarsProduction: t.Optional(
            t.Array(ACLActionSchema, {
              description:
                'Requested and authorized operations when `checkPermissions` is used. Legacy `includePermissions` responses contain a broader, non-authoritative permission summary.',
            }),
          ),
          projectEnvVarsUnownedByIntegration: t.Optional(
            t.Array(ACLActionSchema, {
              description:
                'Requested and authorized operations when `checkPermissions` is used. Legacy `includePermissions` responses contain a broader, non-authoritative permission summary.',
            }),
          ),
          projectEvent: t.Optional(
            t.Array(ACLActionSchema, {
              description:
                'Requested and authorized operations when `checkPermissions` is used. Legacy `includePermissions` responses contain a broader, non-authoritative permission summary.',
            }),
          ),
          projectFlags: t.Optional(
            t.Array(ACLActionSchema, {
              description:
                'Requested and authorized operations when `checkPermissions` is used. Legacy `includePermissions` responses contain a broader, non-authoritative permission summary.',
            }),
          ),
          projectFlagsOverride: t.Optional(
            t.Array(ACLActionSchema, {
              description:
                'Requested and authorized operations when `checkPermissions` is used. Legacy `includePermissions` responses contain a broader, non-authoritative permission summary.',
            }),
          ),
          projectFlagsOverrideProduction: t.Optional(
            t.Array(ACLActionSchema, {
              description:
                'Requested and authorized operations when `checkPermissions` is used. Legacy `includePermissions` responses contain a broader, non-authoritative permission summary.',
            }),
          ),
          projectFlagsProduction: t.Optional(
            t.Array(ACLActionSchema, {
              description:
                'Requested and authorized operations when `checkPermissions` is used. Legacy `includePermissions` responses contain a broader, non-authoritative permission summary.',
            }),
          ),
          projectFlagsSdkKey: t.Optional(
            t.Array(ACLActionSchema, {
              description:
                'Requested and authorized operations when `checkPermissions` is used. Legacy `includePermissions` responses contain a broader, non-authoritative permission summary.',
            }),
          ),
          projectFromV0: t.Optional(
            t.Array(ACLActionSchema, {
              description:
                'Requested and authorized operations when `checkPermissions` is used. Legacy `includePermissions` responses contain a broader, non-authoritative permission summary.',
            }),
          ),
          projectId: t.Optional(
            t.Array(ACLActionSchema, {
              description:
                'Requested and authorized operations when `checkPermissions` is used. Legacy `includePermissions` responses contain a broader, non-authoritative permission summary.',
            }),
          ),
          projectIntegrationConfiguration: t.Optional(
            t.Array(ACLActionSchema, {
              description:
                'Requested and authorized operations when `checkPermissions` is used. Legacy `includePermissions` responses contain a broader, non-authoritative permission summary.',
            }),
          ),
          projectLink: t.Optional(
            t.Array(ACLActionSchema, {
              description:
                'Requested and authorized operations when `checkPermissions` is used. Legacy `includePermissions` responses contain a broader, non-authoritative permission summary.',
            }),
          ),
          projectMember: t.Optional(
            t.Array(ACLActionSchema, {
              description:
                'Requested and authorized operations when `checkPermissions` is used. Legacy `includePermissions` responses contain a broader, non-authoritative permission summary.',
            }),
          ),
          projectMonitoring: t.Optional(
            t.Array(ACLActionSchema, {
              description:
                'Requested and authorized operations when `checkPermissions` is used. Legacy `includePermissions` responses contain a broader, non-authoritative permission summary.',
            }),
          ),
          projectOIDCToken: t.Optional(
            t.Array(ACLActionSchema, {
              description:
                'Requested and authorized operations when `checkPermissions` is used. Legacy `includePermissions` responses contain a broader, non-authoritative permission summary.',
            }),
          ),
          projectPermissions: t.Optional(
            t.Array(ACLActionSchema, {
              description:
                'Requested and authorized operations when `checkPermissions` is used. Legacy `includePermissions` responses contain a broader, non-authoritative permission summary.',
            }),
          ),
          projectProductionBranch: t.Optional(
            t.Array(ACLActionSchema, {
              description:
                'Requested and authorized operations when `checkPermissions` is used. Legacy `includePermissions` responses contain a broader, non-authoritative permission summary.',
            }),
          ),
          projectProtectionBypass: t.Optional(
            t.Array(ACLActionSchema, {
              description:
                'Requested and authorized operations when `checkPermissions` is used. Legacy `includePermissions` responses contain a broader, non-authoritative permission summary.',
            }),
          ),
          projectRollingRelease: t.Optional(
            t.Array(ACLActionSchema, {
              description:
                'Requested and authorized operations when `checkPermissions` is used. Legacy `includePermissions` responses contain a broader, non-authoritative permission summary.',
            }),
          ),
          projectRoutes: t.Optional(
            t.Array(ACLActionSchema, {
              description:
                'Requested and authorized operations when `checkPermissions` is used. Legacy `includePermissions` responses contain a broader, non-authoritative permission summary.',
            }),
          ),
          projectSetting: t.Optional(
            t.Array(ACLActionSchema, {
              description:
                'Requested and authorized operations when `checkPermissions` is used. Legacy `includePermissions` responses contain a broader, non-authoritative permission summary.',
            }),
          ),
          projectSupportCase: t.Optional(
            t.Array(ACLActionSchema, {
              description:
                'Requested and authorized operations when `checkPermissions` is used. Legacy `includePermissions` responses contain a broader, non-authoritative permission summary.',
            }),
          ),
          projectSupportCaseComment: t.Optional(
            t.Array(ACLActionSchema, {
              description:
                'Requested and authorized operations when `checkPermissions` is used. Legacy `includePermissions` responses contain a broader, non-authoritative permission summary.',
            }),
          ),
          projectTier: t.Optional(
            t.Array(ACLActionSchema, {
              description:
                'Requested and authorized operations when `checkPermissions` is used. Legacy `includePermissions` responses contain a broader, non-authoritative permission summary.',
            }),
          ),
          projectTransfer: t.Optional(
            t.Array(ACLActionSchema, {
              description:
                'Requested and authorized operations when `checkPermissions` is used. Legacy `includePermissions` responses contain a broader, non-authoritative permission summary.',
            }),
          ),
          projectTransferIn: t.Optional(
            t.Array(ACLActionSchema, {
              description:
                'Requested and authorized operations when `checkPermissions` is used. Legacy `includePermissions` responses contain a broader, non-authoritative permission summary.',
            }),
          ),
          projectTransferOut: t.Optional(
            t.Array(ACLActionSchema, {
              description:
                'Requested and authorized operations when `checkPermissions` is used. Legacy `includePermissions` responses contain a broader, non-authoritative permission summary.',
            }),
          ),
          projectTransferRequest: t.Optional(
            t.Array(ACLActionSchema, {
              description:
                'Requested and authorized operations when `checkPermissions` is used. Legacy `includePermissions` responses contain a broader, non-authoritative permission summary.',
            }),
          ),
          projectUsage: t.Optional(
            t.Array(ACLActionSchema, {
              description:
                'Requested and authorized operations when `checkPermissions` is used. Legacy `includePermissions` responses contain a broader, non-authoritative permission summary.',
            }),
          ),
          proTrialOnboarding: t.Optional(
            t.Array(ACLActionSchema, {
              description:
                'Requested and authorized operations when `checkPermissions` is used. Legacy `includePermissions` responses contain a broader, non-authoritative permission summary.',
            }),
          ),
          rateLimit: t.Optional(
            t.Array(ACLActionSchema, {
              description:
                'Requested and authorized operations when `checkPermissions` is used. Legacy `includePermissions` responses contain a broader, non-authoritative permission summary.',
            }),
          ),
          redis: t.Optional(
            t.Array(ACLActionSchema, {
              description:
                'Requested and authorized operations when `checkPermissions` is used. Legacy `includePermissions` responses contain a broader, non-authoritative permission summary.',
            }),
          ),
          redisStoreTokenSet: t.Optional(
            t.Array(ACLActionSchema, {
              description:
                'Requested and authorized operations when `checkPermissions` is used. Legacy `includePermissions` responses contain a broader, non-authoritative permission summary.',
            }),
          ),
          remoteCaching: t.Optional(
            t.Array(ACLActionSchema, {
              description:
                'Requested and authorized operations when `checkPermissions` is used. Legacy `includePermissions` responses contain a broader, non-authoritative permission summary.',
            }),
          ),
          repository: t.Optional(
            t.Array(ACLActionSchema, {
              description:
                'Requested and authorized operations when `checkPermissions` is used. Legacy `includePermissions` responses contain a broader, non-authoritative permission summary.',
            }),
          ),
          samlConfig: t.Optional(
            t.Array(ACLActionSchema, {
              description:
                'Requested and authorized operations when `checkPermissions` is used. Legacy `includePermissions` responses contain a broader, non-authoritative permission summary.',
            }),
          ),
          schedule: t.Optional(
            t.Array(ACLActionSchema, {
              description:
                'Requested and authorized operations when `checkPermissions` is used. Legacy `includePermissions` responses contain a broader, non-authoritative permission summary.',
            }),
          ),
          schedulePreview: t.Optional(
            t.Array(ACLActionSchema, {
              description:
                'Requested and authorized operations when `checkPermissions` is used. Legacy `includePermissions` responses contain a broader, non-authoritative permission summary.',
            }),
          ),
          seawallConfig: t.Optional(
            t.Array(ACLActionSchema, {
              description:
                'Requested and authorized operations when `checkPermissions` is used. Legacy `includePermissions` responses contain a broader, non-authoritative permission summary.',
            }),
          ),
          secret: t.Optional(
            t.Array(ACLActionSchema, {
              description:
                'Requested and authorized operations when `checkPermissions` is used. Legacy `includePermissions` responses contain a broader, non-authoritative permission summary.',
            }),
          ),
          securityConfig: t.Optional(
            t.Array(ACLActionSchema, {
              description:
                'Requested and authorized operations when `checkPermissions` is used. Legacy `includePermissions` responses contain a broader, non-authoritative permission summary.',
            }),
          ),
          securityPlusConfiguration: t.Optional(
            t.Array(ACLActionSchema, {
              description:
                'Requested and authorized operations when `checkPermissions` is used. Legacy `includePermissions` responses contain a broader, non-authoritative permission summary.',
            }),
          ),
          sensitiveEnvironmentVariablePolicy: t.Optional(
            t.Array(ACLActionSchema, {
              description:
                'Requested and authorized operations when `checkPermissions` is used. Legacy `includePermissions` responses contain a broader, non-authoritative permission summary.',
            }),
          ),
          setting: t.Optional(
            t.Array(ACLActionSchema, {
              description:
                'Requested and authorized operations when `checkPermissions` is used. Legacy `includePermissions` responses contain a broader, non-authoritative permission summary.',
            }),
          ),
          shareableLink: t.Optional(
            t.Array(ACLActionSchema, {
              description:
                'Requested and authorized operations when `checkPermissions` is used. Legacy `includePermissions` responses contain a broader, non-authoritative permission summary.',
            }),
          ),
          shareableLinkStrict: t.Optional(
            t.Array(ACLActionSchema, {
              description:
                'Requested and authorized operations when `checkPermissions` is used. Legacy `includePermissions` responses contain a broader, non-authoritative permission summary.',
            }),
          ),
          sharedEnvVarConnection: t.Optional(
            t.Array(ACLActionSchema, {
              description:
                'Requested and authorized operations when `checkPermissions` is used. Legacy `includePermissions` responses contain a broader, non-authoritative permission summary.',
            }),
          ),
          sharedEnvVars: t.Optional(
            t.Array(ACLActionSchema, {
              description:
                'Requested and authorized operations when `checkPermissions` is used. Legacy `includePermissions` responses contain a broader, non-authoritative permission summary.',
            }),
          ),
          sharedEnvVarsProduction: t.Optional(
            t.Array(ACLActionSchema, {
              description:
                'Requested and authorized operations when `checkPermissions` is used. Legacy `includePermissions` responses contain a broader, non-authoritative permission summary.',
            }),
          ),
          skewProtection: t.Optional(
            t.Array(ACLActionSchema, {
              description:
                'Requested and authorized operations when `checkPermissions` is used. Legacy `includePermissions` responses contain a broader, non-authoritative permission summary.',
            }),
          ),
          space: t.Optional(
            t.Array(ACLActionSchema, {
              description:
                'Requested and authorized operations when `checkPermissions` is used. Legacy `includePermissions` responses contain a broader, non-authoritative permission summary.',
            }),
          ),
          spaceRun: t.Optional(
            t.Array(ACLActionSchema, {
              description:
                'Requested and authorized operations when `checkPermissions` is used. Legacy `includePermissions` responses contain a broader, non-authoritative permission summary.',
            }),
          ),
          storeIsLocked: t.Optional(
            t.Array(ACLActionSchema, {
              description:
                'Requested and authorized operations when `checkPermissions` is used. Legacy `includePermissions` responses contain a broader, non-authoritative permission summary.',
            }),
          ),
          storeTokenSetSensitive: t.Optional(
            t.Array(ACLActionSchema, {
              description:
                'Requested and authorized operations when `checkPermissions` is used. Legacy `includePermissions` responses contain a broader, non-authoritative permission summary.',
            }),
          ),
          storeTransfer: t.Optional(
            t.Array(ACLActionSchema, {
              description:
                'Requested and authorized operations when `checkPermissions` is used. Legacy `includePermissions` responses contain a broader, non-authoritative permission summary.',
            }),
          ),
          supportCase: t.Optional(
            t.Array(ACLActionSchema, {
              description:
                'Requested and authorized operations when `checkPermissions` is used. Legacy `includePermissions` responses contain a broader, non-authoritative permission summary.',
            }),
          ),
          supportCaseComment: t.Optional(
            t.Array(ACLActionSchema, {
              description:
                'Requested and authorized operations when `checkPermissions` is used. Legacy `includePermissions` responses contain a broader, non-authoritative permission summary.',
            }),
          ),
          team: t.Optional(
            t.Array(ACLActionSchema, {
              description:
                'Requested and authorized operations when `checkPermissions` is used. Legacy `includePermissions` responses contain a broader, non-authoritative permission summary.',
            }),
          ),
          teamAccessRequest: t.Optional(
            t.Array(ACLActionSchema, {
              description:
                'Requested and authorized operations when `checkPermissions` is used. Legacy `includePermissions` responses contain a broader, non-authoritative permission summary.',
            }),
          ),
          teamFellowMembership: t.Optional(
            t.Array(ACLActionSchema, {
              description:
                'Requested and authorized operations when `checkPermissions` is used. Legacy `includePermissions` responses contain a broader, non-authoritative permission summary.',
            }),
          ),
          teamGitExclusivity: t.Optional(
            t.Array(ACLActionSchema, {
              description:
                'Requested and authorized operations when `checkPermissions` is used. Legacy `includePermissions` responses contain a broader, non-authoritative permission summary.',
            }),
          ),
          teamInvite: t.Optional(
            t.Array(ACLActionSchema, {
              description:
                'Requested and authorized operations when `checkPermissions` is used. Legacy `includePermissions` responses contain a broader, non-authoritative permission summary.',
            }),
          ),
          teamInviteCode: t.Optional(
            t.Array(ACLActionSchema, {
              description:
                'Requested and authorized operations when `checkPermissions` is used. Legacy `includePermissions` responses contain a broader, non-authoritative permission summary.',
            }),
          ),
          teamInviteLink: t.Optional(
            t.Array(ACLActionSchema, {
              description:
                'Requested and authorized operations when `checkPermissions` is used. Legacy `includePermissions` responses contain a broader, non-authoritative permission summary.',
            }),
          ),
          teamJoin: t.Optional(
            t.Array(ACLActionSchema, {
              description:
                'Requested and authorized operations when `checkPermissions` is used. Legacy `includePermissions` responses contain a broader, non-authoritative permission summary.',
            }),
          ),
          teamMemberMfaStatus: t.Optional(
            t.Array(ACLActionSchema, {
              description:
                'Requested and authorized operations when `checkPermissions` is used. Legacy `includePermissions` responses contain a broader, non-authoritative permission summary.',
            }),
          ),
          teamMicrofrontends: t.Optional(
            t.Array(ACLActionSchema, {
              description:
                'Requested and authorized operations when `checkPermissions` is used. Legacy `includePermissions` responses contain a broader, non-authoritative permission summary.',
            }),
          ),
          teamOwnMembership: t.Optional(
            t.Array(ACLActionSchema, {
              description:
                'Requested and authorized operations when `checkPermissions` is used. Legacy `includePermissions` responses contain a broader, non-authoritative permission summary.',
            }),
          ),
          teamOwnMembershipDisconnectSAML: t.Optional(
            t.Array(ACLActionSchema, {
              description:
                'Requested and authorized operations when `checkPermissions` is used. Legacy `includePermissions` responses contain a broader, non-authoritative permission summary.',
            }),
          ),
          teamSudo: t.Optional(
            t.Array(ACLActionSchema, {
              description:
                'Requested and authorized operations when `checkPermissions` is used. Legacy `includePermissions` responses contain a broader, non-authoritative permission summary.',
            }),
          ),
          teamTokenInvalidation: t.Optional(
            t.Array(ACLActionSchema, {
              description:
                'Requested and authorized operations when `checkPermissions` is used. Legacy `includePermissions` responses contain a broader, non-authoritative permission summary.',
            }),
          ),
          token: t.Optional(
            t.Array(ACLActionSchema, {
              description:
                'Requested and authorized operations when `checkPermissions` is used. Legacy `includePermissions` responses contain a broader, non-authoritative permission summary.',
            }),
          ),
          toolbarComment: t.Optional(
            t.Array(ACLActionSchema, {
              description:
                'Requested and authorized operations when `checkPermissions` is used. Legacy `includePermissions` responses contain a broader, non-authoritative permission summary.',
            }),
          ),
          trustedIps: t.Optional(
            t.Array(ACLActionSchema, {
              description:
                'Requested and authorized operations when `checkPermissions` is used. Legacy `includePermissions` responses contain a broader, non-authoritative permission summary.',
            }),
          ),
          trustedSources: t.Optional(
            t.Array(ACLActionSchema, {
              description:
                'Requested and authorized operations when `checkPermissions` is used. Legacy `includePermissions` responses contain a broader, non-authoritative permission summary.',
            }),
          ),
          usage: t.Optional(
            t.Array(ACLActionSchema, {
              description:
                'Requested and authorized operations when `checkPermissions` is used. Legacy `includePermissions` responses contain a broader, non-authoritative permission summary.',
            }),
          ),
          usageCycle: t.Optional(
            t.Array(ACLActionSchema, {
              description:
                'Requested and authorized operations when `checkPermissions` is used. Legacy `includePermissions` responses contain a broader, non-authoritative permission summary.',
            }),
          ),
          user: t.Optional(
            t.Array(ACLActionSchema, {
              description:
                'Requested and authorized operations when `checkPermissions` is used. Legacy `includePermissions` responses contain a broader, non-authoritative permission summary.',
            }),
          ),
          userConnection: t.Optional(
            t.Array(ACLActionSchema, {
              description:
                'Requested and authorized operations when `checkPermissions` is used. Legacy `includePermissions` responses contain a broader, non-authoritative permission summary.',
            }),
          ),
          userMfaConfiguration: t.Optional(
            t.Array(ACLActionSchema, {
              description:
                'Requested and authorized operations when `checkPermissions` is used. Legacy `includePermissions` responses contain a broader, non-authoritative permission summary.',
            }),
          ),
          userPreference: t.Optional(
            t.Array(ACLActionSchema, {
              description:
                'Requested and authorized operations when `checkPermissions` is used. Legacy `includePermissions` responses contain a broader, non-authoritative permission summary.',
            }),
          ),
          userSudo: t.Optional(
            t.Array(ACLActionSchema, {
              description:
                'Requested and authorized operations when `checkPermissions` is used. Legacy `includePermissions` responses contain a broader, non-authoritative permission summary.',
            }),
          ),
          v0Chat: t.Optional(
            t.Array(ACLActionSchema, {
              description:
                'Requested and authorized operations when `checkPermissions` is used. Legacy `includePermissions` responses contain a broader, non-authoritative permission summary.',
            }),
          ),
          vcrRepository: t.Optional(
            t.Array(ACLActionSchema, {
              description:
                'Requested and authorized operations when `checkPermissions` is used. Legacy `includePermissions` responses contain a broader, non-authoritative permission summary.',
            }),
          ),
          vercelAppInstallation: t.Optional(
            t.Array(ACLActionSchema, {
              description:
                'Requested and authorized operations when `checkPermissions` is used. Legacy `includePermissions` responses contain a broader, non-authoritative permission summary.',
            }),
          ),
          vercelAppInstallationRequest: t.Optional(
            t.Array(ACLActionSchema, {
              description:
                'Requested and authorized operations when `checkPermissions` is used. Legacy `includePermissions` responses contain a broader, non-authoritative permission summary.',
            }),
          ),
          vercelAuth: t.Optional(
            t.Array(ACLActionSchema, {
              description:
                'Requested and authorized operations when `checkPermissions` is used. Legacy `includePermissions` responses contain a broader, non-authoritative permission summary.',
            }),
          ),
          vercelRun: t.Optional(
            t.Array(ACLActionSchema, {
              description:
                'Requested and authorized operations when `checkPermissions` is used. Legacy `includePermissions` responses contain a broader, non-authoritative permission summary.',
            }),
          ),
          vpcPeeringConnection: t.Optional(
            t.Array(ACLActionSchema, {
              description:
                'Requested and authorized operations when `checkPermissions` is used. Legacy `includePermissions` responses contain a broader, non-authoritative permission summary.',
            }),
          ),
          webAnalytics: t.Optional(
            t.Array(ACLActionSchema, {
              description:
                'Requested and authorized operations when `checkPermissions` is used. Legacy `includePermissions` responses contain a broader, non-authoritative permission summary.',
            }),
          ),
          webAnalyticsPlan: t.Optional(
            t.Array(ACLActionSchema, {
              description:
                'Requested and authorized operations when `checkPermissions` is used. Legacy `includePermissions` responses contain a broader, non-authoritative permission summary.',
            }),
          ),
          webAuthn: t.Optional(
            t.Array(ACLActionSchema, {
              description:
                'Requested and authorized operations when `checkPermissions` is used. Legacy `includePermissions` responses contain a broader, non-authoritative permission summary.',
            }),
          ),
          webhook: t.Optional(
            t.Array(ACLActionSchema, {
              description:
                'Requested and authorized operations when `checkPermissions` is used. Legacy `includePermissions` responses contain a broader, non-authoritative permission summary.',
            }),
          ),
          'webhook-event': t.Optional(
            t.Array(ACLActionSchema, {
              description:
                'Requested and authorized operations when `checkPermissions` is used. Legacy `includePermissions` responses contain a broader, non-authoritative permission summary.',
            }),
          ),
          workflowRunData: t.Optional(
            t.Array(ACLActionSchema, {
              description:
                'Requested and authorized operations when `checkPermissions` is used. Legacy `includePermissions` responses contain a broader, non-authoritative permission summary.',
            }),
          ),
        },
        {
          description:
            'Requested and authorized operations when `checkPermissions` is used. Legacy `includePermissions` responses contain a broader, non-authoritative permission summary.',
        },
      ),
    ),
    productionDeploymentsFastLane: t.Optional(t.Union([t.Literal(false), t.Literal(true)])),
    protectedSourcemaps: t.Optional(t.Union([t.Literal(false), t.Literal(true)])),
    protectionBypass: t.Optional(
      t.Record(
        t.String(),
        t.Union([
          t.Object({
            configurationId: t.String(),
            createdAt: t.Number(),
            createdBy: t.String(),
            integrationId: t.String(),
            scope: t.Literal('integration-automation-bypass'),
          }),
          t.Object({
            createdAt: t.Number(),
            createdBy: t.String(),
            isEnvVar: t.Optional(
              t.Union([t.Literal(false), t.Literal(true)], {
                description:
                  'When there was only one bypass, it was automatically set as an env var on deployments. With multiple bypasses, there is always one bypass that is selected as the default, and gets set as an env var on deployments. As this is a new field, undefined means that the bypass is the env var. If there are any automation bypasses, exactly one must be the env var.',
              }),
            ),
            note: t.Optional(
              t.String({ description: 'Optional note about the bypass to be displayed in the UI' }),
            ),
            scope: t.Literal('automation-bypass'),
          }),
        ]),
      ),
    ),
    protectionConfig: t.Optional(
      t.Object({
        sandboxUrls: t.Optional(
          t.Object({
            inheritDeploymentProtection: t.Optional(t.Union([t.Literal(false), t.Literal(true)])),
          }),
        ),
      }),
    ),
    resourceConfig: t.Object(
      {
        buildMachineElasticLastUpdated: t.Optional(t.Number()),
        buildMachineElasticReason: t.Optional(
          t.UnionEnum(
            [
              'basic-floor',
              'build-timeout-failure',
              'enospc-failure',
              'enterprise-floor',
              'high-peak-disk',
              'high-peak-memory',
              'long-build-duration',
              'oom-failure',
              'short-build-duration',
              'sustained-high-cpu',
            ],
            { default: undefined },
          ),
        ),
        buildMachineElasticTransition: t.Optional(
          t.Object({
            algorithmVersion: t.String(),
            at: t.Number(),
            direction: t.UnionEnum(['downgrade', 'upgrade'], { default: undefined }),
          }),
        ),
        buildMachineSelection: t.Optional(
          t.UnionEnum(['elastic', 'fixed'], { default: undefined }),
        ),
        buildQueue: t.Optional(
          t.Object({
            configuration: t.Optional(
              t.UnionEnum(['SKIP_NAMESPACE_QUEUE', 'WAIT_FOR_NAMESPACE_QUEUE'], {
                default: undefined,
              }),
            ),
          }),
        ),
        elasticBuildMachine: t.Optional(
          t.Union([
            t.Object(
              { cores: t.Literal(4), label: t.Literal('standard'), memory: t.Literal(8192) },
              {
                description:
                  'Server-owned Elastic assignment; responses may fall back to the legacy label. Not accepted as input. Memory is measured in MiB.',
              },
            ),
            t.Object(
              { cores: t.Literal(8), label: t.Literal('enhanced'), memory: t.Literal(16384) },
              {
                description:
                  'Server-owned Elastic assignment; responses may fall back to the legacy label. Not accepted as input. Memory is measured in MiB.',
              },
            ),
            t.Object(
              { cores: t.Literal(14), label: t.Literal('14cpu-28gb'), memory: t.Literal(28672) },
              {
                description:
                  'Server-owned Elastic assignment; responses may fall back to the legacy label. Not accepted as input. Memory is measured in MiB.',
              },
            ),
            t.Object(
              { cores: t.Literal(30), label: t.Literal('turbo'), memory: t.Literal(61440) },
              {
                description:
                  'Server-owned Elastic assignment; responses may fall back to the legacy label. Not accepted as input. Memory is measured in MiB.',
              },
            ),
          ]),
        ),
        elasticConcurrencyEnabled: t.Optional(t.Union([t.Literal(false), t.Literal(true)])),
        enableFunctionsBeta: t.Optional(t.Union([t.Literal(false), t.Literal(true)])),
        fluid: t.Optional(t.Union([t.Literal(false), t.Literal(true)])),
        functionDefaultMemoryType: t.Optional(
          t.UnionEnum(['performance', 'performance_xl', 'standard', 'standard_legacy'], {
            default: undefined,
          }),
        ),
        functionDefaultRegions: t.Array(t.String()),
        functionDefaultTimeout: t.Optional(t.Number()),
        functionZeroConfigFailover: t.Optional(t.Union([t.Literal(false), t.Literal(true)])),
        isNSNBDisabled: t.Optional(t.Union([t.Literal(false), t.Literal(true)])),
        buildMachineType: t.Optional(
          t.UnionEnum(['basic', 'elastic', 'enhanced', 'standard', 'turbo'], {
            default: undefined,
          }),
        ),
      },
      {
        description:
          'Project resource config returned by the API. `buildMachineType` is a fixed machine type or `elastic`; the active Elastic machine is reported through `elasticBuildMachine`.',
      },
    ),
    rollbackDescription: t.Optional(
      t.Object(
        {
          createdAt: t.Number({ description: 'Timestamp of when the rollback was requested.' }),
          description: t.String({
            description:
              'User-supplied explanation of why they rolled back the project. Limited to 250 characters.',
          }),
          principal: t.Optional(
            t.Union([
              t.Object(
                {
                  type: t.Literal('user'),
                  via: t.Union([
                    t.Union([
                      t.Object(
                        {
                          app: t.Object({
                            clientId: t.Optional(
                              t.String({
                                description:
                                  'The protocol-facing OAuth client ID. This may differ from {@link id} when Client ID Metadata Documents (CIMD) are used.',
                              }),
                            ),
                            id: t.String({
                              description:
                                'The internal ID of the Vercel App backing this principal.',
                            }),
                          }),
                          type: t.Literal('app'),
                        },
                        {
                          description:
                            'Set when a Vercel App or Integration acts on behalf of a {@link User}. Captures user-consented OAuth delegation that the ACL layer may inspect to evaluate scope restrictions. This is NOT for impersonation or token-exchange provenance — those live on `auth.token`, not on the principal.',
                        },
                      ),
                      t.Object(
                        {
                          integration: t.Object({
                            configurationId: t.String(),
                            integrationId: t.String(),
                          }),
                          type: t.Literal('integration'),
                        },
                        {
                          description:
                            'Set when a Vercel App or Integration acts on behalf of a {@link User}. Captures user-consented OAuth delegation that the ACL layer may inspect to evaluate scope restrictions. This is NOT for impersonation or token-exchange provenance — those live on `auth.token`, not on the principal.',
                        },
                      ),
                    ]),
                    t.Null(),
                  ]),
                  user: t.Object({ id: t.String() }),
                },
                {
                  description:
                    'The principal who rolled back the project. Absent on historical rollbacks where the principal was a user (in this case, see `userId`).',
                },
              ),
              t.Object(
                { project: t.Object({ id: t.String() }), type: t.Literal('project') },
                {
                  description:
                    'The principal who rolled back the project. Absent on historical rollbacks where the principal was a user (in this case, see `userId`).',
                },
              ),
              t.Object(
                {
                  app: t.Object({
                    clientId: t.Optional(
                      t.String({
                        description:
                          'The protocol-facing OAuth client ID. This may differ from {@link id} when Client ID Metadata Documents (CIMD) are used.',
                      }),
                    ),
                    id: t.String({
                      description: 'The internal ID of the Vercel App backing this principal.',
                    }),
                  }),
                  type: t.Literal('app'),
                },
                {
                  description:
                    'The principal who rolled back the project. Absent on historical rollbacks where the principal was a user (in this case, see `userId`).',
                },
              ),
              t.Object(
                {
                  integration: t.Object({ configurationId: t.String(), integrationId: t.String() }),
                  type: t.Literal('integration'),
                },
                {
                  description:
                    'The principal who rolled back the project. Absent on historical rollbacks where the principal was a user (in this case, see `userId`).',
                },
              ),
              t.Object(
                { type: t.Literal('system') },
                {
                  description:
                    'The principal who rolled back the project. Absent on historical rollbacks where the principal was a user (in this case, see `userId`).',
                },
              ),
            ]),
          ),
          userId: t.Optional(
            t.String({
              description:
                'The ID of the user who rolled back the project, when the principal was a user.',
            }),
          ),
          username: t.Optional(
            t.String({
              description:
                'The username of the user who rolled back the project, when the principal was a user.',
            }),
          ),
        },
        {
          description:
            'Description of why a project was rolled back, and by whom. Note that lastAliasRequest contains the from/to details of the rollback.',
        },
      ),
    ),
    rollingRelease: t.Optional(
      t.Union([
        t.Object(
          {
            canaryResponseHeader: t.Optional(
              t.Union([t.Literal(false), t.Literal(true)], {
                example: false,
                description:
                  'Whether the request served by a canary deployment should return a header indicating a canary was served. Defaults to `false` when omitted.',
              }),
            ),
            stages: t.Optional(
              t.Union([
                t.Array(
                  t.Object(
                    {
                      duration: t.Optional(
                        t.Number({
                          example: 600,
                          description:
                            'Duration in minutes for automatic advancement to the next stage',
                        }),
                      ),
                      linearShift: t.Optional(
                        t.Union([t.Literal(false), t.Literal(true)], {
                          example: false,
                          description:
                            'Whether to linearly shift traffic over the duration of this stage',
                        }),
                      ),
                      requireApproval: t.Optional(
                        t.Union([t.Literal(false), t.Literal(true)], {
                          example: false,
                          description:
                            'Whether or not this stage requires manual approval to proceed',
                        }),
                      ),
                      targetPercentage: t.Number({
                        example: 25,
                        description:
                          'The percentage of traffic to serve to the canary deployment (0-100)',
                      }),
                    },
                    {
                      description:
                        'An array of all the stages required during a deployment release. Each stage defines a target percentage and advancement rules. The final stage must always have targetPercentage: 100.',
                    },
                  ),
                  {
                    description:
                      'An array of all the stages required during a deployment release. Each stage defines a target percentage and advancement rules. The final stage must always have targetPercentage: 100.',
                  },
                ),
                t.Null(),
              ]),
            ),
            target: t.String({
              example: 'production',
              description:
                'The environment that the release targets, currently only supports production. Adding in case we want to configure with alias groups or custom environments.',
            }),
          },
          {
            description:
              'Project-level rolling release configuration that defines how deployments should be gradually rolled out',
          },
        ),
        t.Null(),
      ]),
    ),
    rootDirectory: t.Optional(t.Union([t.String(), t.Null()])),
    sandbox: t.Optional(
      t.Object({
        failoverRegions: t.Optional(
          t.Array(
            t.UnionEnum(
              [
                'arn1',
                'bom1',
                'cdg1',
                'cle1',
                'cpt1',
                'dub1',
                'fra1',
                'gru1',
                'hkg1',
                'hnd1',
                'iad1',
                'icn1',
                'kix1',
                'lhr1',
                'pdx1',
                'sfo1',
                'sin1',
                'syd1',
                'yul1',
              ],
              { default: undefined },
            ),
          ),
        ),
        region: t.Optional(
          t.UnionEnum(
            [
              'arn1',
              'bom1',
              'cdg1',
              'cle1',
              'cpt1',
              'dub1',
              'fra1',
              'gru1',
              'hkg1',
              'hnd1',
              'iad1',
              'icn1',
              'kix1',
              'lhr1',
              'pdx1',
              'sfo1',
              'sin1',
              'syd1',
              'yul1',
            ],
            { default: undefined },
          ),
        ),
      }),
    ),
    security: t.Optional(
      t.Object({
        attackModeActiveUntil: t.Optional(t.Union([t.Number(), t.Null()])),
        attackModeEnabled: t.Optional(t.Union([t.Literal(false), t.Literal(true)])),
        attackModeUpdatedAt: t.Optional(t.Number()),
        botIdEnabled: t.Optional(t.Union([t.Literal(false), t.Literal(true)])),
        firewallBypassIps: t.Optional(t.Array(t.String())),
        firewallConfigVersion: t.Optional(t.Number()),
        firewallEnabled: t.Optional(t.Union([t.Literal(false), t.Literal(true)])),
        firewallSeawallEnabled: t.Optional(t.Union([t.Literal(false), t.Literal(true)])),
        firewallUpdatedAt: t.Optional(t.Number()),
        ja3Enabled: t.Optional(t.Union([t.Literal(false), t.Literal(true)])),
        ja4Enabled: t.Optional(t.Union([t.Literal(false), t.Literal(true)])),
        log_headers: t.Optional(t.Union([t.Array(t.String()), t.Literal('*')])),
        managedRules: t.Optional(
          t.Union([
            t.Object({
              ai_bots: t.Object({
                action: t.Optional(
                  t.UnionEnum(['challenge', 'deny', 'log'], { default: undefined }),
                ),
                active: t.Union([t.Literal(false), t.Literal(true)]),
              }),
              bot_filter: t.Object({
                action: t.Optional(
                  t.UnionEnum(['challenge', 'deny', 'log'], { default: undefined }),
                ),
                active: t.Union([t.Literal(false), t.Literal(true)]),
              }),
              owasp: t.Object({
                action: t.Optional(
                  t.UnionEnum(['challenge', 'deny', 'log'], { default: undefined }),
                ),
                active: t.Union([t.Literal(false), t.Literal(true)]),
              }),
              traffic_sources: t.Object({
                action: t.Optional(
                  t.UnionEnum(['challenge', 'deny', 'log'], { default: undefined }),
                ),
                active: t.Union([t.Literal(false), t.Literal(true)]),
              }),
              vercel_ruleset: t.Object({
                action: t.Optional(
                  t.UnionEnum(['challenge', 'deny', 'log'], { default: undefined }),
                ),
                active: t.Union([t.Literal(false), t.Literal(true)]),
              }),
            }),
            t.Null(),
          ]),
        ),
        pageIntegrityEnabled: t.Optional(
          t.Union([t.Literal(false), t.Literal(true)], {
            description:
              'Whether Page Integrity is enabled for this project. Used by the metadata service to gate DynamoDB lookups against the page-integrity-inventory table.',
          }),
        ),
        rulesets: t.Optional(
          t.Record(
            t.String(),
            t.Object({
              action: t.UnionEnum(
                ['allow', 'bypass', 'challenge', 'deny', 'log', 'rate_limit', 'redirect'],
                { default: undefined },
              ),
              actionDuration: t.Optional(t.Union([t.String(), t.Null()])),
              bypassSystem: t.Optional(
                t.Union([t.Union([t.Literal(false), t.Literal(true), t.Null()]), t.Null()]),
              ),
              logHeaders: t.Optional(t.Union([t.Array(t.String()), t.Literal('*')])),
              rateLimit: t.Optional(
                t.Union([
                  t.Object({
                    action: t.Optional(
                      t.Union([
                        t.Union([
                          t.Literal('challenge'),
                          t.Literal('deny'),
                          t.Literal('log'),
                          t.Literal('rate_limit'),
                          t.Null(),
                        ]),
                        t.Null(),
                      ]),
                    ),
                    algo: t.UnionEnum(['fixed_window', 'token_bucket'], { default: undefined }),
                    keys: t.Array(t.String()),
                    limit: t.Number(),
                    window: t.Number(),
                  }),
                  t.Null(),
                ]),
              ),
              redirect: t.Optional(
                t.Union([
                  t.Object({
                    location: t.String(),
                    permanent: t.Union([t.Literal(false), t.Literal(true)]),
                  }),
                  t.Null(),
                ]),
              ),
            }),
          ),
        ),
      }),
    ),
    serverlessFunctionZeroConfigFailover: t.Optional(t.Union([t.Literal(false), t.Literal(true)])),
    services: t.Optional(
      t.Array(
        t.Object({
          framework: t.Optional(
            t.UnionEnum(
              [
                'actix-web',
                'angular',
                'ash',
                'astro',
                'axum',
                'blitzjs',
                'brunch',
                'bun',
                'container',
                'create-react-app',
                'django',
                'docusaurus',
                'docusaurus-2',
                'dojo',
                'eleventy',
                'elysia',
                'ember',
                'eve',
                'express',
                'factory-eve',
                'fastapi',
                'fasthtml',
                'fastify',
                'flask',
                'gatsby',
                'go',
                'gridsome',
                'h3',
                'hexo',
                'hono',
                'hugo',
                'hydrogen',
                'ionic-angular',
                'ionic-react',
                'jekyll',
                'koa',
                'mastra',
                'middleman',
                'nestjs',
                'nextjs',
                'nitro',
                'node',
                'nuxtjs',
                'parcel',
                'polymer',
                'preact',
                'python',
                'react-router',
                'redwoodjs',
                'remix',
                'ruby',
                'rust',
                'saber',
                'sanity',
                'sanity-v2',
                'sapper',
                'scully',
                'services',
                'solidstart',
                'solidstart-1',
                'stencil',
                'storybook',
                'svelte',
                'sveltekit',
                'sveltekit-1',
                'tanstack-start',
                'tanstack-start-lovable',
                'umijs',
                'vite',
                'vitepress',
                'vue',
                'vuepress',
                'xmcp',
                'zola',
              ],
              {
                description: 'Framework slug, when the service has one (omitted otherwise).',
                default: undefined,
              },
            ),
          ),
          runtime: t.Optional(
            t.String({
              description:
                "Generic runtime, e.g. 'node' | 'python' | 'go' | 'ruby' | 'rust' (Service.runtime). Omitted for static builds.",
            }),
          ),
          serviceName: t.String({
            description: 'Service name from the deployment (Service.name).',
          }),
          serviceType: t.Optional(
            t.UnionEnum(['cron', 'job', 'web', 'worker'], {
              description:
                'Service kind (Service.type). Omitted for schemas that do not define one.',
              default: undefined,
            }),
          ),
        }),
      ),
    ),
    skewProtectionAllowedDomains: t.Optional(t.Array(t.String())),
    skewProtectionBoundaryAt: t.Optional(t.Number()),
    skewProtectionMaxAge: t.Optional(t.Number()),
    skipGitConnectDuringLink: t.Optional(t.Union([t.Literal(false), t.Literal(true)])),
    sourceFilesOutsideRootDirectory: t.Optional(t.Union([t.Literal(false), t.Literal(true)])),
    speedInsights: t.Optional(
      t.Object({
        canceledAt: t.Optional(t.Number()),
        dataReceivedAt: t.Optional(
          t.Number({
            description:
              'When the first free (not Speed Insights Plus) production data point was observed, in ms. Set once by subscriber-analytics-events; projects that already had data before this field shipped get it backfilled on their next batch, so it reads "first free data point observed", not necessarily "first ever".',
          }),
        ),
        disabledAt: t.Optional(t.Number()),
        enabledAt: t.Optional(t.Number()),
        hasData: t.Optional(t.Union([t.Literal(false), t.Literal(true)])),
        id: t.String(),
        paidAt: t.Optional(t.Number()),
      }),
    ),
    ssoProtection: t.Optional(
      t.Union([
        t.Object({
          april2026SecurityIncidentMigrationAppliedFrom: t.Optional(
            t.Union([
              t.Union([
                t.Literal('all'),
                t.Literal('all_except_custom_domains'),
                t.Literal('preview'),
                t.Literal('prod_deployment_urls_and_all_previews'),
                t.Null(),
              ]),
              t.Null(),
            ]),
          ),
          cve55182MigrationAppliedFrom: t.Optional(
            t.Union([
              t.Union([
                t.Literal('all'),
                t.Literal('all_except_custom_domains'),
                t.Literal('preview'),
                t.Literal('prod_deployment_urls_and_all_previews'),
                t.Null(),
              ]),
              t.Null(),
            ]),
          ),
          deploymentType: t.UnionEnum(
            [
              'all',
              'all_except_custom_domains',
              'preview',
              'prod_deployment_urls_and_all_previews',
            ],
            { default: undefined },
          ),
        }),
        t.Null(),
      ]),
    ),
    staticIps: t.Optional(
      t.Object({
        builds: t.Union([t.Literal(false), t.Literal(true)]),
        enabled: t.Union([t.Literal(false), t.Literal(true)]),
        regions: t.Array(t.String()),
      }),
    ),
    targets: t.Optional(
      t.Record(
        t.String(),
        t.Union([
          t.Object({
            alias: t.Optional(t.Array(t.String())),
            aliasAssigned: t.Optional(
              t.Union([
                t.Union([t.Number(), t.Union([t.Literal(false), t.Literal(true)])]),
                t.Null(),
              ]),
            ),
            aliasError: t.Optional(
              t.Union([t.Object({ code: t.String(), message: t.String() }), t.Null()]),
            ),
            aliasFinal: t.Optional(t.Union([t.String(), t.Null()])),
            automaticAliases: t.Optional(t.Array(t.String())),
            branchMatcher: t.Optional(
              t.Object({
                pattern: t.String({ description: 'The pattern to match against branch names' }),
                type: t.UnionEnum(['endsWith', 'equals', 'startsWith'], {
                  description: 'The type of matching to perform',
                  default: undefined,
                }),
              }),
            ),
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
              t.UnionEnum(['canceled', 'failed', 'skipped', 'succeeded'], { default: undefined }),
            ),
            checksState: t.Optional(
              t.UnionEnum(['completed', 'registered', 'running'], { default: undefined }),
            ),
            connectBuildsEnabled: t.Optional(t.Union([t.Literal(false), t.Literal(true)])),
            connectConfigurationId: t.Optional(t.String()),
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
            deletedAt: t.Optional(t.Number()),
            deploymentHostname: t.String(),
            forced: t.Optional(t.Union([t.Literal(false), t.Literal(true)])),
            id: t.String(),
            meta: t.Optional(t.Record(t.String(), t.String())),
            monorepoManager: t.Optional(t.Union([t.String(), t.Null()])),
            name: t.String(),
            oidcTokenClaims: t.Optional(
              t.Object({
                aud: t.String(),
                custom_environment_id: t.Optional(t.String()),
                deployment_id: t.Optional(t.String()),
                environment: t.String(),
                iss: t.String(),
                mfe_group_ids: t.Optional(t.Array(t.String())),
                owner: t.String(),
                owner_id: t.String(),
                plan: t.Optional(t.String()),
                project: t.String(),
                project_id: t.String(),
                scope: t.String(),
                sub: t.String(),
              }),
            ),
            plan: t.UnionEnum(['enterprise', 'hobby', 'pro'], { default: undefined }),
            previewCommentsEnabled: t.Optional(
              t.Union([t.Literal(false), t.Literal(true)], {
                example: false,
                description: 'Whether or not preview comments are enabled for the deployment',
              }),
            ),
            private: t.Union([t.Literal(false), t.Literal(true)]),
            readyAt: t.Optional(t.Number()),
            readyState: t.UnionEnum(
              ['BLOCKED', 'BUILDING', 'CANCELED', 'ERROR', 'INITIALIZING', 'QUEUED', 'READY'],
              { default: undefined },
            ),
            readySubstate: t.Optional(
              t.UnionEnum(['PROMOTED', 'ROLLING', 'STAGED'], { default: undefined }),
            ),
            requestedAt: t.Optional(t.Number()),
            target: t.Optional(t.Union([t.String(), t.Null()])),
            teamId: t.Optional(t.Union([t.String(), t.Null()])),
            type: t.Literal('LAMBDAS'),
            url: t.String(),
            userId: t.Optional(
              t.String({
                description:
                  'Present for user creators; omitted for app/integration/system creators.',
              }),
            ),
            withCache: t.Optional(t.Union([t.Literal(false), t.Literal(true)])),
          }),
          t.Null(),
        ]),
      ),
    ),
    tier: t.Optional(t.UnionEnum(['critical', 'priority'], { default: undefined })),
    tracing: t.Optional(
      t.Object({
        domains: t.Optional(t.String()),
        ignorePaths: t.Optional(t.Array(t.String())),
        samplingRules: t.Optional(
          t.Array(
            t.Object({
              destination: t.Optional(
                t.UnionEnum(['external', 'internal'], {
                  description:
                    "Which tracing destination this rule applies to. `internal` is the hidden Vercel production-tracing drain (internal delivery); `external` is any customer-configured drain. Derived from the owning drain's delivery type when project tracing is computed; absent on configs persisted before this field existed.",
                  default: undefined,
                }),
              ),
              env: t.Optional(t.UnionEnum(['preview', 'production'], { default: undefined })),
              rate: t.Number(),
              requestPath: t.Optional(t.String()),
            }),
          ),
        ),
      }),
    ),
    transferCompletedAt: t.Optional(t.Number()),
    transferredFromAccountId: t.Optional(t.String()),
    transferStartedAt: t.Optional(t.Number()),
    transferToAccountId: t.Optional(t.String()),
    trustedIps: t.Optional(
      t.Union([
        t.Union([
          t.Object({
            addresses: t.Array(t.Object({ note: t.Optional(t.String()), value: t.String() })),
            deploymentType: t.UnionEnum(
              [
                'all',
                'all_except_custom_domains',
                'preview',
                'prod_deployment_urls_and_all_previews',
                'production',
              ],
              { default: undefined },
            ),
            protectionMode: t.UnionEnum(['additional', 'exclusive'], { default: undefined }),
          }),
          t.Object({
            deploymentType: t.UnionEnum(
              [
                'all',
                'all_except_custom_domains',
                'preview',
                'prod_deployment_urls_and_all_previews',
                'production',
              ],
              { default: undefined },
            ),
          }),
        ]),
        t.Null(),
      ]),
    ),
    trustedSources: t.Optional(
      t.Union([
        t.Object({
          enableVercelCiSameRepository: t.Optional(
            t.Union([t.Literal(false), t.Literal(true)], {
              description:
                "Allow same-team Vercel CI access to preview and production deployments built from the CI run's repository, using the deployment source rather than the current project repository link. Defaults to enabled when not stored; omitted or null Trusted Sources updates preserve the stored value.",
            }),
          ),
          oidcProviders: t.Optional(
            t.Record(
              t.String(),
              t.Array(
                t.Object({
                  to: t.Union([
                    t.Object(
                      {
                        preset: t.Optional(t.Literal('all-custom')),
                        slugs: t.Array(t.String(), {
                          description:
                            'System environment slugs (`production`, `preview`) and/or custom environment slugs defined on the referenced project.',
                        }),
                      },
                      {
                        description: 'The target envs on the current project that may be accessed.',
                      },
                    ),
                    t.Object(
                      {
                        preset: t.Literal('all-custom'),
                        slugs: t.Optional(
                          t.Array(t.String(), {
                            description:
                              'System environment slugs (`production`, `preview`) and/or custom environment slugs defined on the referenced project.',
                          }),
                        ),
                      },
                      {
                        description: 'The target envs on the current project that may be accessed.',
                      },
                    ),
                  ]),
                  claims: t.Record(t.String(), t.Array(t.String())),
                  label: t.Optional(t.String()),
                }),
              ),
            ),
          ),
          projects: t.Optional(
            t.Record(
              t.String(),
              t.Object({
                customAllow: t.Optional(
                  t.Array(
                    t.Object(
                      {
                        from: t.Union([
                          t.Object(
                            {
                              preset: t.Optional(t.Literal('all-custom')),
                              slugs: t.Array(t.String(), {
                                description:
                                  'System environment slugs (`production`, `preview`) and/or custom environment slugs defined on the referenced project.',
                              }),
                            },
                            {
                              description:
                                'The source envs on the trusted project that are allowed to access `to`.',
                            },
                          ),
                          t.Object(
                            {
                              preset: t.Literal('all-custom'),
                              slugs: t.Optional(
                                t.Array(t.String(), {
                                  description:
                                    'System environment slugs (`production`, `preview`) and/or custom environment slugs defined on the referenced project.',
                                }),
                              ),
                            },
                            {
                              description:
                                'The source envs on the trusted project that are allowed to access `to`.',
                            },
                          ),
                        ]),
                        to: t.Union([
                          t.Object(
                            {
                              preset: t.Optional(t.Literal('all-custom')),
                              slugs: t.Array(t.String(), {
                                description:
                                  'System environment slugs (`production`, `preview`) and/or custom environment slugs defined on the referenced project.',
                              }),
                            },
                            {
                              description:
                                'The target envs on the current project that may be accessed.',
                            },
                          ),
                          t.Object(
                            {
                              preset: t.Literal('all-custom'),
                              slugs: t.Optional(
                                t.Array(t.String(), {
                                  description:
                                    'System environment slugs (`production`, `preview`) and/or custom environment slugs defined on the referenced project.',
                                }),
                              ),
                            },
                            {
                              description:
                                'The target envs on the current project that may be accessed.',
                            },
                          ),
                        ]),
                      },
                      {
                        description:
                          'Optional overrides for the default same-env-by-slug matching. Provide explicit rules to allow cross-env access or presets. An empty array denies all access and is only allowed for the current project.',
                      },
                    ),
                    {
                      description:
                        'Optional overrides for the default same-env-by-slug matching. Provide explicit rules to allow cross-env access or presets. An empty array denies all access and is only allowed for the current project.',
                    },
                  ),
                ),
                label: t.Optional(t.String()),
              }),
            ),
          ),
        }),
        t.Null(),
      ]),
    ),
    updatedAt: t.Optional(t.Number()),
    usageStatus: t.Optional(
      t.Object({
        bypassThrottleUntil: t.Optional(
          t.Number({
            description:
              'Timestamp until which throttling is bypassed (project pays list rates for overage).',
          }),
        ),
        exceededAllowanceUntil: t.Optional(
          t.Number({
            description: 'Timestamp until which the project has exceeded its CDN allowance.',
          }),
        ),
        kind: t.Literal('flat', {
          description: "Billing mode. Always 'flat' for flat-rate projects.",
        }),
        teamThrottled: t.Optional(
          t.Union([t.Literal(false), t.Literal(true)], {
            description:
              'Synced from `team.billing.usageStatus.throttled`. When `true`, the team has throttled all of its projects regardless of `throttled`. The effective throttle the CDN enforces is `throttled || teamThrottled`.',
          }),
        ),
        throttled: t.Optional(
          t.Union([t.Literal(false), t.Literal(true)], {
            description:
              'Per-project throttle, set explicitly for this project (e.g. via the per-project Flat Rate CDN endpoint).',
          }),
        ),
      }),
    ),
    v0: t.Optional(t.Union([t.Literal(false), t.Literal(true)])),
    v0Created: t.Optional(t.Union([t.Literal(false), t.Literal(true)])),
    vercelFlags: t.Optional(
      t.Object({
        enabledAt: t.Optional(
          t.Number({
            description:
              "When Flags were enabled for the project, taken from the Flags settings row's `createdAt`. Recorded by `@api/api-feature-flags` on flags sync.",
          }),
        ),
      }),
    ),
    webAnalytics: t.Optional(
      t.Object({
        canceledAt: t.Optional(t.Number()),
        disabledAt: t.Optional(t.Number()),
        enabledAt: t.Optional(t.Number()),
        hasData: t.Optional(t.Literal(true)),
        id: t.String(),
      }),
    ),
  }),
  deleteProjectParams: t.Object({
    idOrName: t.String({
      example: 'prj_12HKQaOmR5t5Uy6vdcQsNIiZgHGB',
      description: 'The unique project identifier or the project name',
    }),
  }),
  deleteProjectQuery: t.Object({
    teamId: t.Optional(t.String({ example: 'team_1a2b3c4d5e6f7g8h9i0j1k2l' })),
    slug: t.Optional(t.String({ example: 'my-team-url-slug' })),
  }),
  updateProjectParams: t.Object({
    idOrName: t.String({
      example: 'prj_12HKQaOmR5t5Uy6vdcQsNIiZgHGB',
      description: 'The unique project identifier or the project name',
    }),
  }),
  updateProjectQuery: t.Object({
    teamId: t.Optional(t.String({ example: 'team_1a2b3c4d5e6f7g8h9i0j1k2l' })),
    slug: t.Optional(t.String({ example: 'my-team-url-slug' })),
  }),
  updateProjectBody: t.Object(
    {
      autoExposeSystemEnvs: t.Optional(t.Boolean()),
      autoAssignCustomDomains: t.Optional(t.Boolean()),
      autoAssignCustomDomainsUpdatedBy: t.Optional(t.String()),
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
      customerSupportCodeVisibility: t.Optional(
        t.Boolean({
          description: 'Specifies whether customer support can see git source for a deployment',
        }),
      ),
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
      framework: t.Optional(
        t.Union([
          t.Union(
            [
              t.Null(),
              t.Literal('container'),
              t.Literal('blitzjs'),
              t.Literal('nextjs'),
              t.Literal('gatsby'),
              t.Literal('remix'),
              t.Literal('react-router'),
              t.Literal('astro'),
              t.Literal('hexo'),
              t.Literal('eleventy'),
              t.Literal('docusaurus-2'),
              t.Literal('docusaurus'),
              t.Literal('preact'),
              t.Literal('solidstart-1'),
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
              t.Literal('tanstack-start'),
              t.Literal('tanstack-start-lovable'),
              t.Literal('vitepress'),
              t.Literal('vuepress'),
              t.Literal('parcel'),
              t.Literal('fastapi'),
              t.Literal('flask'),
              t.Literal('fasthtml'),
              t.Literal('django'),
              t.Literal('ash'),
              t.Literal('factory-eve'),
              t.Literal('eve'),
              t.Literal('sanity'),
              t.Literal('sanity-v2'),
              t.Literal('storybook'),
              t.Literal('nitro'),
              t.Literal('hono'),
              t.Literal('express'),
              t.Literal('h3'),
              t.Literal('koa'),
              t.Literal('nestjs'),
              t.Literal('elysia'),
              t.Literal('fastify'),
              t.Literal('xmcp'),
              t.Literal('python'),
              t.Literal('ruby'),
              t.Literal('rust'),
              t.Literal('axum'),
              t.Literal('actix-web'),
              t.Literal('bun'),
              t.Literal('node'),
              t.Literal('go'),
              t.Literal('services'),
              t.Literal('mastra'),
            ],
            {
              description:
                'The framework for this project. If you do not send this field, the project keeps its current framework. If you send `null`, the project uses the \\"Other\\" preset and Vercel does not detect the framework.',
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
      gitLFS: t.Optional(
        t.Boolean({ description: 'Specifies whether Git LFS is enabled for this project.' }),
      ),
      protectedSourcemaps: t.Optional(
        t.Boolean({
          description:
            'Specifies whether sourcemaps are protected and require authentication to access.',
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
          maxLength: 100,
          example: 'a-project-name',
          description: 'The desired name for the project',
        }),
      ),
      nodeVersion: t.Optional(
        t.UnionEnum(['26.x', '24.x', '22.x', '20.x', '18.x', '16.x', '14.x', '12.x', '10.x'], {
          default: undefined,
        }),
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
      previewDeploymentsDisabled: t.Optional(
        t.Union([
          t.Boolean({
            description: 'Specifies whether preview deployments are disabled for this project.',
          }),
          t.Null(),
        ]),
      ),
      previewDeploymentSuffix: t.Optional(
        t.Union([
          t.String({
            maxLength: 253,
            description:
              'Custom domain suffix for preview deployments. Takes precedence over team-level suffix. Must be a domain owned by the team.',
          }),
          t.Null(),
        ]),
      ),
      resourceConfig: t.Optional(
        t.Object(
          {
            buildMachineType: t.Optional(
              t.Union([
                t.Null(),
                t.Literal('standard'),
                t.Literal('basic'),
                t.Literal('enhanced'),
                t.Literal('turbo'),
                t.Literal('elastic'),
              ]),
            ),
            buildMachineSelection: t.Optional(
              t.UnionEnum(['elastic', 'fixed'], { default: undefined }),
            ),
            buildQueue: t.Optional(
              t.Object({
                configuration: t.Optional(
                  t.UnionEnum(['SKIP_NAMESPACE_QUEUE', 'WAIT_FOR_NAMESPACE_QUEUE'], {
                    default: undefined,
                  }),
                ),
              }),
            ),
            fluid: t.Optional(t.Boolean()),
            functionDefaultRegions: t.Optional(
              t.Array(t.String({ maxLength: 4 }), {
                minItems: 1,
                uniqueItems: true,
                description: 'The regions to deploy Vercel Functions to for this project',
              }),
            ),
            functionDefaultTimeout: t.Optional(t.Number({ minimum: 1, maximum: 900 })),
            functionDefaultMemoryType: t.Optional(
              t.UnionEnum(['standard_legacy', 'standard', 'performance', 'performance_xl'], {
                default: undefined,
              }),
            ),
            functionZeroConfigFailover: t.Optional(t.Boolean()),
            elasticConcurrencyEnabled: t.Optional(t.Boolean()),
            buildMachineElasticLastUpdated: t.Optional(t.Number()),
            buildMachineElasticReason: t.Optional(
              t.UnionEnum(
                [
                  'oom-failure',
                  'enospc-failure',
                  'build-timeout-failure',
                  'basic-floor',
                  'high-peak-memory',
                  'sustained-high-cpu',
                  'high-peak-disk',
                  'long-build-duration',
                  'short-build-duration',
                  'enterprise-floor',
                ],
                { default: undefined },
              ),
            ),
            buildMachineElasticTransition: t.Optional(
              t.Object(
                {
                  at: t.Number(),
                  direction: t.UnionEnum(['upgrade', 'downgrade'], { default: undefined }),
                  algorithmVersion: t.String(),
                },
                { additionalProperties: false },
              ),
            ),
            isNSNBDisabled: t.Optional(t.Boolean()),
            enableFunctionsBeta: t.Optional(t.Boolean()),
          },
          {
            additionalProperties: false,
            description: 'Specifies resource override configuration for the project',
          },
        ),
      ),
      publicSource: t.Optional(
        t.Union([
          t.Boolean({
            description: 'Deprecated. Accepted for backwards compatibility but ignored.',
            deprecated: true,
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
      serverlessFunctionZeroConfigFailover: t.Optional(t.Boolean()),
      skewProtectionBoundaryAt: t.Optional(
        t.Integer({
          minimum: 0,
          maximum: 9007199254740991,
          description:
            'Deployments created before this absolute datetime have Skew Protection disabled. Value is in milliseconds since epoch to match \\"createdAt\\" fields.',
        }),
      ),
      skewProtectionMaxAge: t.Optional(
        t.Integer({
          minimum: 0,
          maximum: 9007199254740991,
          description:
            'Deployments created before this rolling window have Skew Protection disabled. Value is in seconds to match \\"revalidate\\" fields.',
        }),
      ),
      skewProtectionAllowedDomains: t.Optional(
        t.Array(t.String({ maxLength: 254 }), {
          maxItems: 12,
          description:
            'Cross-site domains allowed to fetch skew-protected assets (hostnames, optionally with leading wildcard like *.example.com).',
        }),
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
      enablePreviewFeedback: t.Optional(
        t.Union([
          t.Boolean({ description: 'Opt-in to preview toolbar on the project level' }),
          t.Null(),
        ]),
      ),
      enableProductionFeedback: t.Optional(
        t.Union([
          t.Boolean({ description: 'Opt-in to production toolbar on the project level' }),
          t.Null(),
        ]),
      ),
      enableAffectedProjectsDeployments: t.Optional(
        t.Boolean({
          description:
            'Opt-in to skip deployments when there are no changes to the root directory and its dependencies',
        }),
      ),
      enableExternalRewriteCaching: t.Optional(
        t.Boolean({
          description: 'Specifies whether external rewrite caching is enabled for this project.',
        }),
      ),
      staticIps: t.Optional(
        t.Object(
          { enabled: t.Boolean({ description: 'Opt-in to Static IPs for this project' }) },
          { additionalProperties: false, description: 'Manage Static IPs for this project' },
        ),
      ),
      tracing: t.Optional(
        t.Union([
          t.Object(
            {
              domains: t.Optional(
                t.String({ description: 'Comma-separated list of drain endpoint domains' }),
              ),
              ignorePaths: t.Optional(
                t.Array(t.String(), { description: 'Paths to ignore for tracing' }),
              ),
              samplingRules: t.Optional(
                t.Array(
                  t.Object(
                    {
                      rate: t.Number({
                        minimum: 0,
                        maximum: 1,
                        description: 'Sampling rate from 0 to 1',
                      }),
                      env: t.Optional(
                        t.UnionEnum(['production', 'preview'], {
                          description: 'Environment to apply sampling to',
                          default: undefined,
                        }),
                      ),
                      requestPath: t.Optional(
                        t.String({
                          description: 'Request path prefix to apply the sampling rule to',
                        }),
                      ),
                      destination: t.Optional(
                        t.UnionEnum(['internal', 'external'], {
                          description:
                            'Tracing destination this rule applies to. Derived server-side when project tracing is computed; accepted here so a computed config can round-trip through this endpoint.',
                          default: undefined,
                        }),
                      ),
                    },
                    { additionalProperties: false },
                  ),
                  { maxItems: 10, description: 'Sampling rules for trace collection' },
                ),
              ),
            },
            { additionalProperties: false, description: 'Tracing configuration for this project' },
          ),
          t.Null(),
        ]),
      ),
      gitComments: t.Optional(
        t.Union([
          t.Object(
            {
              onPullRequest: t.Boolean({
                description: 'Whether or not Vercel should comment on pull requests',
              }),
              onCommit: t.Boolean({
                description: 'Whether or not Vercel should comment on commits',
              }),
            },
            {
              additionalProperties: false,
              description:
                'Opt-in to Git pull request and commit comments on the project level. Replaces `github.silent`.',
            },
          ),
          t.Null(),
        ]),
      ),
      gitProviderOptions: t.Optional(
        t.Union([
          t.Object(
            {
              createDeployments: t.Optional(
                t.UnionEnum(['enabled', 'disabled'], {
                  description:
                    'Whether or not Vercel should automatically create GitHub deployments',
                  default: undefined,
                }),
              ),
              disableRepositoryDispatchEvents: t.Optional(
                t.Boolean({
                  description:
                    'Whether Vercel should not automatically create GitHub repository-dispatch events on deployment events.',
                }),
              ),
              requireVerifiedCommits: t.Optional(
                t.Union([
                  t.Boolean({
                    description:
                      'Whether the project requires commits to be signed & verified before deployments will be created. `true` enables, `false` disables (explicit override of the team setting), `null` clears the override to inherit from the team setting.',
                  }),
                  t.Null(),
                ]),
              ),
              gitCommitStatus: t.Optional(
                t.Boolean({
                  description: 'Whether Vercel should post git commit statuses for this project.',
                }),
              ),
            },
            {
              additionalProperties: false,
              description:
                'Miscellaneous options related to how this projects interacts with the linked git source.',
            },
          ),
          t.Null(),
        ]),
      ),
      oidcTokenConfig: t.Optional(
        t.Object(
          {
            enabled: t.Optional(
              t.Boolean({
                description: 'Whether or not to generate OpenID Connect JSON Web Tokens.',
                default: true,
                deprecated: true,
              }),
            ),
            issuerMode: t.Optional(
              t.UnionEnum(['team', 'global'], {
                description:
                  'team: `https://oidc.vercel.com/[team_slug]` global: `https://oidc.vercel.com`',
                default: 'team',
              }),
            ),
          },
          {
            additionalProperties: false,
            description: 'OpenID Connect JSON Web Token generation configuration.',
          },
        ),
      ),
      passwordProtection: t.Optional(
        t.Union([
          t.Object(
            {
              deploymentType: t.UnionEnum(
                [
                  'all',
                  'preview',
                  'prod_deployment_urls_and_all_previews',
                  'all_except_custom_domains',
                ],
                {
                  description:
                    'Specify if the password will apply to every Deployment Target or just Preview',
                  default: undefined,
                },
              ),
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
      passport: t.Optional(
        t.Union([
          t.Object(
            {
              connectorId: t.String(),
              deploymentType: t.Optional(
                t.UnionEnum(
                  [
                    'all',
                    'preview',
                    'prod_deployment_urls_and_all_previews',
                    'all_except_custom_domains',
                  ],
                  { default: 'all' },
                ),
              ),
            },
            { additionalProperties: false, description: 'Passport configuration for the project.' },
          ),
          t.Null(),
        ]),
      ),
      sandbox: t.Optional(
        t.Object(
          {
            region: t.Optional(
              t.UnionEnum(
                [
                  'iad1',
                  'sfo1',
                  'cle1',
                  'cdg1',
                  'fra1',
                  'arn1',
                  'sin1',
                  'pdx1',
                  'lhr1',
                  'icn1',
                  'bom1',
                  'cpt1',
                  'dub1',
                  'gru1',
                  'hkg1',
                  'syd1',
                  'yul1',
                  'hnd1',
                  'kix1',
                ],
                {
                  example: 'iad1',
                  description:
                    'The Vercel region sandboxes in this project are created in by default.',
                  default: undefined,
                },
              ),
            ),
            failoverRegions: t.Optional(
              t.Array(
                t.UnionEnum(
                  [
                    'iad1',
                    'sfo1',
                    'cle1',
                    'cdg1',
                    'fra1',
                    'arn1',
                    'sin1',
                    'pdx1',
                    'lhr1',
                    'icn1',
                    'bom1',
                    'cpt1',
                    'dub1',
                    'gru1',
                    'hkg1',
                    'syd1',
                    'yul1',
                    'hnd1',
                    'kix1',
                  ],
                  { default: undefined },
                ),
                {
                  maxItems: 19,
                  uniqueItems: true,
                  example: ['sfo1', 'cle1'],
                  description:
                    'The regions sandboxes in this project fall back to when they cannot be created in `region`.',
                },
              ),
            ),
          },
          {
            additionalProperties: false,
            description:
              'Specifies the default region and failover regions for sandboxes created in the project',
          },
        ),
      ),
      ssoProtection: t.Optional(
        t.Union([
          t.Object(
            {
              deploymentType: t.UnionEnum(
                [
                  'all',
                  'preview',
                  'prod_deployment_urls_and_all_previews',
                  'all_except_custom_domains',
                ],
                {
                  description:
                    'Specify if the Vercel Authentication (SSO Protection) will apply to every Deployment Target or just Preview',
                  default: 'preview',
                },
              ),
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
      trustedIps: t.Optional(
        t.Union([
          t.Object(
            {
              deploymentType: t.UnionEnum(
                [
                  'all',
                  'preview',
                  'production',
                  'prod_deployment_urls_and_all_previews',
                  'all_except_custom_domains',
                ],
                {
                  description:
                    'Specify if the Trusted IPs will apply to every Deployment Target or just Preview',
                  default: undefined,
                },
              ),
              addresses: t.Array(
                t.Object(
                  {
                    value: t.String({
                      description:
                        'The IP addresses that are allowlisted. Supports IPv4 addresses and CIDR notations. IPv6 is not supported',
                    }),
                    note: t.Optional(
                      t.String({
                        maxLength: 20,
                        description:
                          'An optional note explaining what the IP address or subnet is used for',
                      }),
                    ),
                  },
                  { additionalProperties: false },
                ),
                { minItems: 1 },
              ),
            },
            {
              additionalProperties: false,
              description:
                'Restricts access to deployments based on the incoming request IP address',
            },
          ),
          t.Null(),
        ]),
      ),
      trustedSources: t.Optional(
        t.Union([
          t.Object(
            {
              enableVercelCiSameRepository: t.Optional(
                t.Boolean({
                  description:
                    'Allow same-team Vercel CI access to preview and production deployments built from the same repository as the CI run. The deployment source repository, not the current project repository link, is authoritative. Defaults to enabled when not stored. Omitting this field preserves its stored value, including when trustedSources is cleared. Set true explicitly to re-enable.',
                }),
              ),
              projects: t.Optional(
                t.Record(
                  t.String(),
                  t.Object(
                    {
                      label: t.Optional(
                        t.String({
                          maxLength: 100,
                          description: 'The label or description of the trusted source',
                        }),
                      ),
                      customAllow: t.Optional(
                        t.Array(
                          t.Object(
                            {
                              to: t.Union([t.Unknown(), t.Unknown()], {
                                description:
                                  'A set of environments, expressed as explicit slugs, a named preset, or both. At least one of `slugs` or `preset` must be set.',
                              }),
                              from: t.Union([t.Unknown(), t.Unknown()], {
                                description:
                                  'A set of environments, expressed as explicit slugs, a named preset, or both. At least one of `slugs` or `preset` must be set.',
                              }),
                            },
                            { additionalProperties: false },
                          ),
                          {
                            minItems: 0,
                            maxItems: 20,
                            description:
                              'Optional overrides for the default same-env-by-slug matching. An empty array denies all access and is only allowed for the current project.',
                          },
                        ),
                      ),
                    },
                    { additionalProperties: false },
                  ),
                  { maxProperties: 100 },
                ),
              ),
              oidcProviders: t.Optional(
                t.Record(
                  t.String(),
                  t.Array(
                    t.Object(
                      {
                        label: t.Optional(
                          t.String({
                            maxLength: 100,
                            description: 'The label or description of the trusted source',
                          }),
                        ),
                        to: t.Union([t.Unknown(), t.Unknown()], {
                          description:
                            'A set of environments, expressed as explicit slugs, a named preset, or both. At least one of `slugs` or `preset` must be set.',
                        }),
                        claims: t.Record(
                          t.String(),
                          t.Array(t.String({ maxLength: 256 }), { minItems: 1, maxItems: 20 }),
                          { minProperties: 1, maxProperties: 20 },
                        ),
                      },
                      { additionalProperties: false },
                    ),
                    { minItems: 1, maxItems: 10 },
                  ),
                  { maxProperties: 50 },
                ),
              ),
            },
            { additionalProperties: false, description: 'Deployment Protection Trusted Sources' },
          ),
          t.Null(),
        ]),
      ),
      deploymentPolicy: t.Optional(
        t.Union([
          t.Object(
            {
              gitSources: t.Optional(
                t.Union([
                  t.Array(
                    t.Object(
                      {
                        enabled: t.Boolean(),
                        environments: t.Array(
                          t.Union([
                            t.Object(
                              {
                                type: t.Literal('system'),
                                target: t.UnionEnum(['production', 'preview'], {
                                  default: undefined,
                                }),
                              },
                              { additionalProperties: false },
                            ),
                            t.Object(
                              { type: t.Literal('custom'), environmentId: t.String() },
                              { additionalProperties: false },
                            ),
                          ]),
                        ),
                        sources: t.Array(
                          t.Union([
                            t.Object(
                              {
                                provider: t.UnionEnum(['github', 'bitbucket'], {
                                  default: undefined,
                                }),
                                org: t.String(),
                                repo: t.Optional(t.String()),
                              },
                              { additionalProperties: false },
                            ),
                            t.Object(
                              {
                                provider: t.Literal('gitlab'),
                                namespace: t.String(),
                                project: t.Optional(t.String()),
                              },
                              { additionalProperties: false },
                            ),
                          ]),
                        ),
                      },
                      { additionalProperties: false },
                    ),
                  ),
                  t.String(),
                ]),
              ),
              deploymentSources: t.Optional(
                t.Union([
                  t.Array(
                    t.Object(
                      {
                        enabled: t.Boolean(),
                        environments: t.Array(
                          t.Union([
                            t.Object(
                              {
                                type: t.Literal('system'),
                                target: t.UnionEnum(['production', 'preview'], {
                                  default: undefined,
                                }),
                              },
                              { additionalProperties: false },
                            ),
                            t.Object(
                              { type: t.Literal('custom'), environmentId: t.String() },
                              { additionalProperties: false },
                            ),
                          ]),
                        ),
                        sources: t.Array(
                          t.UnionEnum(
                            ['git', 'cli', 'rest-api', 'deploy-hook', 'integration', 'v0'],
                            { default: undefined },
                          ),
                        ),
                      },
                      { additionalProperties: false },
                    ),
                  ),
                  t.String(),
                ]),
              ),
            },
            {
              additionalProperties: false,
              description:
                'Composable deployment-time policy. Each rule type holds a list of rules, one per environment scope.',
            },
          ),
          t.String(),
        ]),
      ),
      optionsAllowlist: t.Optional(
        t.Union([
          t.Object(
            {
              paths: t.Array(
                t.Object(
                  {
                    value: t.String({
                      pattern: '^/.*',
                      description:
                        'The regex path that should not be protected by Deployment Protection',
                    }),
                  },
                  { additionalProperties: false },
                ),
                { minItems: 1, maxItems: 5 },
              ),
            },
            {
              additionalProperties: false,
              description:
                'Specify a list of paths that should not be protected by Deployment Protection to enable Cors preflight requests',
            },
          ),
          t.Null(),
        ]),
      ),
      connectConfigurations: t.Optional(
        t.Union([
          t.Array(t.Object({}), {
            minItems: 1,
            description:
              'The list of connections from project environments to dedicated Secure Compute networks. Shared networks must be managed through the shared-connect-links endpoint.',
          }),
          t.Null(),
        ]),
      ),
      dismissedToasts: t.Optional(
        t.Array(
          t.Object(
            {
              key: t.String({ description: 'unique identifier for the dismissed toast' }),
              dismissedAt: t.Number({
                description: 'unix timestamp representing the time the toast was dimissed',
              }),
              action: t.UnionEnum(['cancel', 'accept', 'delete'], {
                description:
                  'Whether the toast was dismissed, the action was accepted, or the dismissal with this key should be removed',
                default: undefined,
              }),
              value: t.Union([
                t.String(),
                t.String(),
                t.Boolean(),
                t.Number(),
                t.Object(
                  {
                    previousValue: t.Union([t.Number(), t.Boolean(), t.String()]),
                    currentValue: t.Union([t.Number(), t.Boolean(), t.String()]),
                  },
                  { additionalProperties: false },
                ),
              ]),
            },
            { additionalProperties: false },
          ),
          {
            minItems: 0,
            maxItems: 50,
            description:
              'An array of objects representing a Dismissed Toast in regards to a Project. Objects are either merged with existing toasts (on key match), or added to the `dimissedToasts` array.`',
          },
        ),
      ),
    },
    { additionalProperties: false },
  ),
  updateProjectResponse200: t.Object({
    accountId: t.String(),
    alias: t.Array(
      t.Object({
        configuredBy: t.Optional(
          t.Union([
            t.Union([
              t.Literal('A'),
              t.Literal('CNAME'),
              t.Literal('dns-01'),
              t.Literal('http'),
              t.Null(),
            ]),
            t.Null(),
          ]),
        ),
        configuredChangedAt: t.Optional(t.Union([t.Number(), t.Null()])),
        createdAt: t.Optional(t.Union([t.Number(), t.Null()])),
        deployment: t.Union([
          t.Object({
            alias: t.Optional(t.Array(t.String())),
            aliasAssigned: t.Optional(
              t.Union([
                t.Union([t.Number(), t.Union([t.Literal(false), t.Literal(true)])]),
                t.Null(),
              ]),
            ),
            aliasError: t.Optional(
              t.Union([t.Object({ code: t.String(), message: t.String() }), t.Null()]),
            ),
            aliasFinal: t.Optional(t.Union([t.String(), t.Null()])),
            automaticAliases: t.Optional(t.Array(t.String())),
            branchMatcher: t.Optional(
              t.Object({
                pattern: t.String({ description: 'The pattern to match against branch names' }),
                type: t.UnionEnum(['endsWith', 'equals', 'startsWith'], {
                  description: 'The type of matching to perform',
                  default: undefined,
                }),
              }),
            ),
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
              t.UnionEnum(['canceled', 'failed', 'skipped', 'succeeded'], { default: undefined }),
            ),
            checksState: t.Optional(
              t.UnionEnum(['completed', 'registered', 'running'], { default: undefined }),
            ),
            connectBuildsEnabled: t.Optional(t.Union([t.Literal(false), t.Literal(true)])),
            connectConfigurationId: t.Optional(t.String()),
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
            deletedAt: t.Optional(t.Number()),
            deploymentHostname: t.String(),
            forced: t.Optional(t.Union([t.Literal(false), t.Literal(true)])),
            id: t.String(),
            meta: t.Optional(t.Record(t.String(), t.String())),
            monorepoManager: t.Optional(t.Union([t.String(), t.Null()])),
            name: t.String(),
            oidcTokenClaims: t.Optional(
              t.Object({
                aud: t.String(),
                custom_environment_id: t.Optional(t.String()),
                deployment_id: t.Optional(t.String()),
                environment: t.String(),
                iss: t.String(),
                mfe_group_ids: t.Optional(t.Array(t.String())),
                owner: t.String(),
                owner_id: t.String(),
                plan: t.Optional(t.String()),
                project: t.String(),
                project_id: t.String(),
                scope: t.String(),
                sub: t.String(),
              }),
            ),
            plan: t.UnionEnum(['enterprise', 'hobby', 'pro'], { default: undefined }),
            previewCommentsEnabled: t.Optional(
              t.Union([t.Literal(false), t.Literal(true)], {
                example: false,
                description: 'Whether or not preview comments are enabled for the deployment',
              }),
            ),
            private: t.Union([t.Literal(false), t.Literal(true)]),
            readyAt: t.Optional(t.Number()),
            readyState: t.UnionEnum(
              ['BLOCKED', 'BUILDING', 'CANCELED', 'ERROR', 'INITIALIZING', 'QUEUED', 'READY'],
              { default: undefined },
            ),
            readySubstate: t.Optional(
              t.UnionEnum(['PROMOTED', 'ROLLING', 'STAGED'], { default: undefined }),
            ),
            requestedAt: t.Optional(t.Number()),
            target: t.Optional(t.Union([t.String(), t.Null()])),
            teamId: t.Optional(t.Union([t.String(), t.Null()])),
            type: t.Literal('LAMBDAS'),
            url: t.String(),
            userId: t.Optional(
              t.String({
                description:
                  'Present for user creators; omitted for app/integration/system creators.',
              }),
            ),
            withCache: t.Optional(t.Union([t.Literal(false), t.Literal(true)])),
          }),
          t.Null(),
        ]),
        domain: t.String(),
        environment: t.UnionEnum(['preview', 'production'], { default: undefined }),
        gitBranch: t.Optional(t.Union([t.String(), t.Null()])),
        redirect: t.Optional(t.Union([t.String(), t.Null()])),
        redirectStatusCode: t.Optional(
          t.Union([
            t.Union([t.Literal(301), t.Literal(302), t.Literal(307), t.Literal(308), t.Null()]),
            t.Null(),
          ]),
        ),
        target: t.UnionEnum(['PREVIEW', 'PRODUCTION', 'STAGING'], { default: undefined }),
      }),
    ),
    analytics: t.Optional(
      t.Object({
        canceledAt: t.Optional(t.Union([t.Number(), t.Null()])),
        disabledAt: t.Number(),
        enabledAt: t.Number(),
        id: t.String(),
        paidAt: t.Optional(t.Number()),
        sampleRatePercent: t.Optional(t.Union([t.Number(), t.Null()])),
        spendLimitInDollars: t.Optional(t.Union([t.Number(), t.Null()])),
      }),
    ),
    appliedCve55182Migration: t.Optional(t.Union([t.Literal(false), t.Literal(true)])),
    autoAssignCustomDomains: t.Optional(t.Union([t.Literal(false), t.Literal(true)])),
    autoAssignCustomDomainsUpdatedBy: t.Optional(t.String()),
    autoExposeSystemEnvs: t.Optional(t.Union([t.Literal(false), t.Literal(true)])),
    avatar: t.Optional(t.Union([t.String(), t.Null()])),
    avatarDarkMode: t.Optional(t.Union([t.String(), t.Null()])),
    blobs: t.Optional(
      t.Object({
        isDefaultApp: t.Optional(
          t.Union([t.Literal(false), t.Literal(true)], {
            description:
              'Marks the team-level, Vercel-managed default blob project (`vercel-blob-default-project`) that orphan blob stores are scoped to when connected without an explicit project. Set only by internal storage flows and immutable after creation — guards rely on it to protect the connected stores from being lost when the project is deleted or transferred.',
          }),
        ),
      }),
    ),
    buildCommand: t.Optional(t.Union([t.String(), t.Null()])),
    commandForIgnoringBuildStep: t.Optional(t.Union([t.String(), t.Null()])),
    concurrencyBucketName: t.Optional(t.String()),
    connectBuildsEnabled: t.Optional(t.Union([t.Literal(false), t.Literal(true)])),
    connectConfigurationId: t.Optional(t.Union([t.String(), t.Null()])),
    connectConfigurations: t.Optional(
      t.Union([
        t.Array(
          t.Object({
            aws: t.Optional(
              t.Object({ securityGroupId: t.Optional(t.String()), subnetIds: t.Array(t.String()) }),
            ),
            buildsEnabled: t.Union([t.Literal(false), t.Literal(true)]),
            connectConfigurationId: t.String(),
            createdAt: t.Number(),
            dc: t.Optional(t.String()),
            envId: t.Union([
              t.String(),
              t.UnionEnum(['preview', 'production'], { default: undefined }),
            ]),
            passive: t.Union([t.Literal(false), t.Literal(true)]),
            updatedAt: t.Number(),
          }),
        ),
        t.Null(),
      ]),
    ),
    createdAt: t.Optional(t.Number()),
    creator: t.Optional(
      t.Union([
        t.Object({
          type: t.Literal('user'),
          via: t.Union([
            t.Union([
              t.Object(
                {
                  app: t.Object({
                    clientId: t.Optional(
                      t.String({
                        description:
                          'The protocol-facing OAuth client ID. This may differ from {@link id} when Client ID Metadata Documents (CIMD) are used.',
                      }),
                    ),
                    id: t.String({
                      description: 'The internal ID of the Vercel App backing this principal.',
                    }),
                  }),
                  type: t.Literal('app'),
                },
                {
                  description:
                    'Set when a Vercel App or Integration acts on behalf of a {@link User}. Captures user-consented OAuth delegation that the ACL layer may inspect to evaluate scope restrictions. This is NOT for impersonation or token-exchange provenance — those live on `auth.token`, not on the principal.',
                },
              ),
              t.Object(
                {
                  integration: t.Object({ configurationId: t.String(), integrationId: t.String() }),
                  type: t.Literal('integration'),
                },
                {
                  description:
                    'Set when a Vercel App or Integration acts on behalf of a {@link User}. Captures user-consented OAuth delegation that the ACL layer may inspect to evaluate scope restrictions. This is NOT for impersonation or token-exchange provenance — those live on `auth.token`, not on the principal.',
                },
              ),
            ]),
            t.Null(),
          ]),
          user: t.Object({ id: t.String() }),
        }),
        t.Object({ project: t.Object({ id: t.String() }), type: t.Literal('project') }),
        t.Object({
          app: t.Object({
            clientId: t.Optional(
              t.String({
                description:
                  'The protocol-facing OAuth client ID. This may differ from {@link id} when Client ID Metadata Documents (CIMD) are used.',
              }),
            ),
            id: t.String({
              description: 'The internal ID of the Vercel App backing this principal.',
            }),
          }),
          type: t.Literal('app'),
        }),
        t.Object({
          integration: t.Object({ configurationId: t.String(), integrationId: t.String() }),
          type: t.Literal('integration'),
        }),
        t.Object({ type: t.Literal('system') }),
      ]),
    ),
    crons: t.Optional(
      t.Object({
        definitions: t.Array(
          t.Object({
            description: t.Optional(
              t.String({ description: 'A human-readable description of what this cron job does.' }),
            ),
            host: t.String({
              example: 'vercel.com',
              description: 'The hostname that should be used.',
            }),
            hostInferred: t.Optional(
              t.Union([t.Literal(false), t.Literal(true)], {
                description:
                  'Whether the host was inferred from the production deployment URL rather than explicitly provided.',
              }),
            ),
            path: t.String({
              example: '/api/crons/sync-something?hello=world',
              description: 'The path that should be called for the cronjob.',
            }),
            schedule: t.String({ example: '0 0 * * *', description: 'The cron expression.' }),
            source: t.Optional(
              t.Literal('api', {
                description:
                  "The origin of this definition. 'api' means created via the API. Undefined means it originated from a deployment (vercel.json).",
              }),
            ),
          }),
        ),
        deploymentId: t.Union([
          t.String({
            description: 'The ID of the Deployment from which the definitions originated.',
          }),
          t.Null(),
        ]),
        disabledAt: t.Union([
          t.Number({ description: 'The time the feature was disabled for this project.' }),
          t.Null(),
        ]),
        enabledAt: t.Number({
          description:
            'The time the feature was enabled for this project. Note: It enables automatically with the first Deployment that outputs cronjobs.',
        }),
        updatedAt: t.Number(),
      }),
    ),
    customEnvironments: t.Optional(
      t.Array(
        t.Object(
          {
            branchMatcher: t.Optional(
              t.Object(
                {
                  pattern: t.String({ description: 'The pattern to match against branch names' }),
                  type: t.UnionEnum(['endsWith', 'equals', 'startsWith'], {
                    description: 'The type of matching to perform',
                    default: undefined,
                  }),
                },
                { description: 'Configuration for matching git branches to this environment' },
              ),
            ),
            createdAt: t.Number({ description: 'Timestamp when the environment was created' }),
            currentDeploymentAliases: t.Optional(
              t.Array(t.String(), { description: 'List of aliases for the current deployment' }),
            ),
            description: t.Optional(
              t.String({ description: "Optional description of the environment's purpose" }),
            ),
            domains: t.Optional(
              t.Array(
                t.Object(
                  {
                    apexName: t.String(),
                    createdAt: t.Optional(t.Number()),
                    customEnvironmentId: t.Optional(t.Union([t.String(), t.Null()])),
                    gitBranch: t.Optional(t.Union([t.String(), t.Null()])),
                    name: t.String(),
                    projectId: t.String(),
                    redirect: t.Optional(t.Union([t.String(), t.Null()])),
                    redirectStatusCode: t.Optional(
                      t.Union([
                        t.Union([
                          t.Literal(301),
                          t.Literal(302),
                          t.Literal(307),
                          t.Literal(308),
                          t.Null(),
                        ]),
                        t.Null(),
                      ]),
                    ),
                    updatedAt: t.Optional(t.Number()),
                    verification: t.Optional(
                      t.Array(
                        t.Object(
                          {
                            domain: t.String(),
                            reason: t.String(),
                            type: t.String(),
                            value: t.String(),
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
                    verified: t.Union([t.Literal(false), t.Literal(true)], {
                      description:
                        '`true` if the domain is verified for use with the project. If `false` it will not be used as an alias on this project until the challenge in `verification` is completed.',
                    }),
                  },
                  { description: 'List of domains associated with this environment' },
                ),
                { description: 'List of domains associated with this environment' },
              ),
            ),
            id: t.String({
              description: 'Unique identifier for the custom environment (format: env_*)',
            }),
            slug: t.String({ description: 'URL-friendly name of the environment' }),
            type: t.UnionEnum(['development', 'preview', 'production'], {
              description: 'The type of environment (production, preview, or development)',
              default: undefined,
            }),
            updatedAt: t.Number({ description: 'Timestamp when the environment was last updated' }),
          },
          {
            description:
              'Internal representation of a custom environment with all required properties',
          },
        ),
      ),
    ),
    customerSupportCodeVisibility: t.Optional(t.Union([t.Literal(false), t.Literal(true)])),
    dataCache: t.Optional(
      t.Object({
        storageSizeBytes: t.Optional(t.Union([t.Number(), t.Null()])),
        unlimited: t.Optional(t.Union([t.Literal(false), t.Literal(true)])),
        userDisabled: t.Union([t.Literal(false), t.Literal(true)]),
      }),
    ),
    defaultResourceConfig: t.Object(
      {
        buildMachineElasticLastUpdated: t.Optional(t.Number()),
        buildMachineElasticReason: t.Optional(
          t.UnionEnum(
            [
              'basic-floor',
              'build-timeout-failure',
              'enospc-failure',
              'enterprise-floor',
              'high-peak-disk',
              'high-peak-memory',
              'long-build-duration',
              'oom-failure',
              'short-build-duration',
              'sustained-high-cpu',
            ],
            { default: undefined },
          ),
        ),
        buildMachineElasticTransition: t.Optional(
          t.Object({
            algorithmVersion: t.String(),
            at: t.Number(),
            direction: t.UnionEnum(['downgrade', 'upgrade'], { default: undefined }),
          }),
        ),
        buildMachineSelection: t.Optional(
          t.UnionEnum(['elastic', 'fixed'], { default: undefined }),
        ),
        buildQueue: t.Optional(
          t.Object({
            configuration: t.Optional(
              t.UnionEnum(['SKIP_NAMESPACE_QUEUE', 'WAIT_FOR_NAMESPACE_QUEUE'], {
                default: undefined,
              }),
            ),
          }),
        ),
        elasticBuildMachine: t.Optional(
          t.Union([
            t.Object(
              { cores: t.Literal(4), label: t.Literal('standard'), memory: t.Literal(8192) },
              {
                description:
                  'Server-owned Elastic assignment; responses may fall back to the legacy label. Not accepted as input. Memory is measured in MiB.',
              },
            ),
            t.Object(
              { cores: t.Literal(8), label: t.Literal('enhanced'), memory: t.Literal(16384) },
              {
                description:
                  'Server-owned Elastic assignment; responses may fall back to the legacy label. Not accepted as input. Memory is measured in MiB.',
              },
            ),
            t.Object(
              { cores: t.Literal(14), label: t.Literal('14cpu-28gb'), memory: t.Literal(28672) },
              {
                description:
                  'Server-owned Elastic assignment; responses may fall back to the legacy label. Not accepted as input. Memory is measured in MiB.',
              },
            ),
            t.Object(
              { cores: t.Literal(30), label: t.Literal('turbo'), memory: t.Literal(61440) },
              {
                description:
                  'Server-owned Elastic assignment; responses may fall back to the legacy label. Not accepted as input. Memory is measured in MiB.',
              },
            ),
          ]),
        ),
        elasticConcurrencyEnabled: t.Optional(t.Union([t.Literal(false), t.Literal(true)])),
        enableFunctionsBeta: t.Optional(t.Union([t.Literal(false), t.Literal(true)])),
        fluid: t.Optional(t.Union([t.Literal(false), t.Literal(true)])),
        functionDefaultMemoryType: t.Optional(
          t.UnionEnum(['performance', 'performance_xl', 'standard', 'standard_legacy'], {
            default: undefined,
          }),
        ),
        functionDefaultRegions: t.Array(t.String()),
        functionDefaultTimeout: t.Optional(t.Number()),
        functionZeroConfigFailover: t.Optional(t.Union([t.Literal(false), t.Literal(true)])),
        isNSNBDisabled: t.Optional(t.Union([t.Literal(false), t.Literal(true)])),
        buildMachineType: t.Optional(
          t.UnionEnum(['basic', 'elastic', 'enhanced', 'standard', 'turbo'], {
            default: undefined,
          }),
        ),
      },
      {
        description:
          'Project resource config returned by the API. `buildMachineType` is a fixed machine type or `elastic`; the active Elastic machine is reported through `elasticBuildMachine`.',
      },
    ),
    deploymentExpiration: t.Object(
      {
        deploymentsToKeep: t.Optional(
          t.Number({
            description:
              'Minimum number of production deployments to keep for this project, even if they are over the production expiration limit.',
          }),
        ),
        expirationDays: t.Optional(
          t.Number({
            description:
              'Number of days to keep non-production deployments (mostly preview deployments) before soft deletion.',
          }),
        ),
        expirationDaysCanceled: t.Optional(
          t.Number({
            description: 'Number of days to keep canceled deployments before soft deletion.',
          }),
        ),
        expirationDaysErrored: t.Optional(
          t.Number({
            description: 'Number of days to keep errored deployments before soft deletion.',
          }),
        ),
        expirationDaysProduction: t.Optional(
          t.Number({
            description: 'Number of days to keep production deployments before soft deletion.',
          }),
        ),
      },
      {
        description:
          'Retention policies for deployments. These are enforced at the project level, but we also maintain an instance of this at the team level as a default policy that gets applied to new projects.',
      },
    ),
    deploymentPolicy: t.Optional(
      t.Union([
        t.Object(
          {
            deploymentSources: t.Optional(
              t.Union([
                t.Array(
                  t.Object(
                    {
                      enabled: t.Union([t.Literal(false), t.Literal(true)]),
                      environments: t.Array(
                        t.Union([
                          t.Object({
                            target: t.UnionEnum(['preview', 'production'], { default: undefined }),
                            type: t.Literal('system'),
                          }),
                          t.Object({ environmentId: t.String(), type: t.Literal('custom') }),
                        ]),
                      ),
                      sources: t.Array(
                        t.UnionEnum(
                          ['cli', 'deploy-hook', 'git', 'integration', 'rest-api', 'v0'],
                          {
                            description:
                              "Customer-configurable deployment sources. Every deploy classifies to exactly one. JSON schema in `packages/deployment-policy/schemas/body.ts` enumerates exactly these values. - `'git'` — git provider webhook. - `'cli'` — Vercel CLI (legacy classic-token CLI and SIWV CLI both). - `'rest-api'` — direct user/team-token REST upload. Does NOT cover deploy hooks, Marketplace integrations, or first-party app tokens. - `'deploy-hook'` — project deploy-hook URL. The URL is the credential. - `'integration'` — third-party Marketplace actor: Marketplace integration token, user-delegated OAuth from a Marketplace app, or an unrecognized third-party Vercel App. First-party Vercel Apps are never `'integration'`. - `'v0'` — the v0 product surface (entitlement-gated). v0 deploys through the CLI under the hood, but classifies as its own source so a team can allow or deny v0 independently of `'cli'`. First-party Vercel apps (Toolbar, etc.) classify as `'first-party'` — see `ClassifiedSource` in `./checks`. They're not in this union because they aren't customer-configurable; they bypass `checkDeploymentSources` entirely. v0 is intentionally NOT among them: like the CLI, it's a real product surface and is policy-controllable.",
                            default: undefined,
                          },
                        ),
                      ),
                    },
                    { description: '`enabled: true` with empty `sources` is deny-all.' },
                  ),
                ),
                t.Null(),
              ]),
            ),
            gitSources: t.Optional(
              t.Union([
                t.Array(
                  t.Object(
                    {
                      enabled: t.Union([t.Literal(false), t.Literal(true)]),
                      environments: t.Array(
                        t.Union([
                          t.Object({
                            target: t.UnionEnum(['preview', 'production'], { default: undefined }),
                            type: t.Literal('system'),
                          }),
                          t.Object({ environmentId: t.String(), type: t.Literal('custom') }),
                        ]),
                      ),
                      sources: t.Array(
                        t.Union([
                          t.Object(
                            {
                              org: t.String(),
                              provider: t.UnionEnum(['bitbucket', 'github'], {
                                default: undefined,
                              }),
                              repo: t.Optional(t.String()),
                            },
                            {
                              description:
                                "Allowlist entry for GitHub and Bitbucket, whose repos are identified by a flat `org`/`repo` (Bitbucket's workspace/owner maps to `org`, its repo slug to `repo`). Omit `repo` to match any repo in the org. Org is matched case-insensitively.",
                            },
                          ),
                          t.Object(
                            {
                              namespace: t.String(),
                              project: t.Optional(t.String()),
                              provider: t.Literal('gitlab'),
                            },
                            {
                              description:
                                'Allowlist entry for GitLab, which uses nested groups rather than a flat org/repo. `namespace` is the full group path (e.g. `group` or `group/subgroup`); `project` is the leaf project name. Omit `project` to match any project under the namespace. Namespace is matched case-insensitively.',
                            },
                          ),
                        ]),
                      ),
                    },
                    { description: '`enabled: true` with empty `sources` is deny-all.' },
                  ),
                ),
                t.Null(),
              ]),
            ),
          },
          {
            description:
              "Project shape. `null` on a rule list clears the project's override for that rule type (fall back to team for every env); omitting is equivalent. Setting `deploymentPolicy` itself to `null` clears every override at once. Kept structurally distinct from {@link TeamDeploymentPolicy} so the two storage locations don't share a type by accident.",
          },
        ),
        t.Null(),
      ]),
    ),
    devCommand: t.Optional(t.Union([t.String(), t.Null()])),
    directoryListing: t.Union([t.Literal(false), t.Literal(true)]),
    dismissedToasts: t.Optional(
      t.Array(
        t.Object({
          action: t.UnionEnum(['accept', 'cancel', 'delete'], { default: undefined }),
          dismissedAt: t.Number(),
          key: t.String(),
          value: t.Union([
            t.Union([
              t.String(),
              t.Number(),
              t.Object({
                currentValue: t.Union([
                  t.String(),
                  t.Number(),
                  t.Union([t.Literal(false), t.Literal(true)]),
                ]),
                previousValue: t.Union([
                  t.String(),
                  t.Number(),
                  t.Union([t.Literal(false), t.Literal(true)]),
                ]),
              }),
              t.Union([t.Literal(false), t.Literal(true)]),
            ]),
            t.Null(),
          ]),
        }),
      ),
    ),
    enableAffectedProjectsDeployments: t.Optional(t.Union([t.Literal(false), t.Literal(true)])),
    enableExternalRewriteCaching: t.Optional(t.Union([t.Literal(false), t.Literal(true)])),
    enablePreviewFeedback: t.Optional(
      t.Union([t.Union([t.Literal(false), t.Literal(true), t.Null()]), t.Null()]),
    ),
    enableProductionFeedback: t.Optional(
      t.Union([t.Union([t.Literal(false), t.Literal(true), t.Null()]), t.Null()]),
    ),
    env: t.Optional(
      t.Array(
        t.Object({
          comment: t.Optional(t.String()),
          configurationId: t.Optional(t.Union([t.String(), t.Null()])),
          contentHint: t.Optional(
            t.Union([
              t.Union([
                t.Object({ storeId: t.String(), type: t.Literal('redis-url') }),
                t.Object({ storeId: t.String(), type: t.Literal('redis-rest-api-url') }),
                t.Object({ storeId: t.String(), type: t.Literal('redis-rest-api-token') }),
                t.Object({
                  storeId: t.String(),
                  type: t.Literal('redis-rest-api-read-only-token'),
                }),
                t.Object({ storeId: t.String(), type: t.Literal('blob-read-write-token') }),
                t.Object({ storeId: t.String(), type: t.Literal('blob-store-id') }),
                t.Object({ storeId: t.String(), type: t.Literal('blob-webhook-public-key') }),
                t.Object({ storeId: t.String(), type: t.Literal('postgres-url') }),
                t.Object({ storeId: t.String(), type: t.Literal('postgres-url-non-pooling') }),
                t.Object({ storeId: t.String(), type: t.Literal('postgres-prisma-url') }),
                t.Object({ storeId: t.String(), type: t.Literal('postgres-user') }),
                t.Object({ storeId: t.String(), type: t.Literal('postgres-host') }),
                t.Object({ storeId: t.String(), type: t.Literal('postgres-password') }),
                t.Object({ storeId: t.String(), type: t.Literal('postgres-database') }),
                t.Object({ storeId: t.String(), type: t.Literal('postgres-url-no-ssl') }),
                t.Object({
                  integrationConfigurationId: t.String(),
                  integrationId: t.String(),
                  integrationProductId: t.String(),
                  storeId: t.String(),
                  type: t.Literal('integration-store-secret'),
                }),
                t.Object({ projectId: t.String(), type: t.Literal('flags-connection-string') }),
              ]),
              t.Null(),
            ]),
          ),
          createdAt: t.Optional(t.Number()),
          createdBy: t.Optional(t.Union([t.String(), t.Null()])),
          customEnvironmentIds: t.Optional(t.Array(t.String())),
          decrypted: t.Optional(t.Union([t.Literal(false), t.Literal(true)])),
          edgeConfigId: t.Optional(t.Union([t.String(), t.Null()])),
          edgeConfigTokenId: t.Optional(t.Union([t.String(), t.Null()])),
          gitBranch: t.Optional(t.String()),
          id: t.Optional(t.String()),
          internalContentHint: t.Optional(
            t.Union([
              t.Object(
                {
                  encryptedValue: t.String({
                    description:
                      'Contains the `value` of the env variable, encrypted with a special key to make decryption possible in the subscriber Lambda.',
                  }),
                  type: t.Literal('flags-secret'),
                },
                {
                  description: 'Similar to `contentHints`, but should not be exposed to the user.',
                },
              ),
              t.Null(),
            ]),
          ),
          key: t.String(),
          legacyValue: t.Optional(
            t.String({
              description:
                'Legacy now-encryption ciphertext, present after migration swaps value/vsmValue',
            }),
          ),
          sunsetSecretId: t.Optional(
            t.String({
              description:
                'This is used to identify variables that have been migrated from type secret to sensitive.',
            }),
          ),
          target: t.Optional(
            t.Union([
              t.Array(t.String()),
              t.UnionEnum(['production', 'preview', 'development'], { default: undefined }),
            ]),
          ),
          type: t.UnionEnum(['encrypted', 'plain', 'secret', 'sensitive', 'system'], {
            default: undefined,
          }),
          updatedAt: t.Optional(t.Number()),
          updatedBy: t.Optional(t.Union([t.String(), t.Null()])),
          value: t.String(),
          visibility: t.Optional(
            t.UnionEnum(['config', 'secret'], {
              description:
                'User-facing config/secret model. When set, authoritative for new code paths. Legacy rows omit this field and callers fall back to existing `type` behavior.',
              default: undefined,
            }),
          ),
          vsmValue: t.Optional(t.String()),
        }),
      ),
    ),
    expiration: t.Optional(
      t.Union([
        t.Object({
          expiresAt: t.Number({
            description: 'Unix ms timestamp when the project is scheduled to expire.',
          }),
        }),
        t.Object({
          lockedAt: t.Number({ description: 'Unix ms timestamp when the project was locked.' }),
          lockedBy: t.String({
            description:
              'ID of the user, app, or integration that locked the project, or `system`.',
          }),
        }),
      ]),
    ),
    features: t.Optional(
      t.Object({ webAnalytics: t.Optional(t.Union([t.Literal(false), t.Literal(true)])) }),
    ),
    framework: t.Optional(
      t.Union([
        t.Union([
          t.Literal('actix-web'),
          t.Literal('angular'),
          t.Literal('ash'),
          t.Literal('astro'),
          t.Literal('axum'),
          t.Literal('blitzjs'),
          t.Literal('brunch'),
          t.Literal('bun'),
          t.Literal('container'),
          t.Literal('create-react-app'),
          t.Literal('django'),
          t.Literal('docusaurus'),
          t.Literal('docusaurus-2'),
          t.Literal('dojo'),
          t.Literal('eleventy'),
          t.Literal('elysia'),
          t.Literal('ember'),
          t.Literal('eve'),
          t.Literal('express'),
          t.Literal('factory-eve'),
          t.Literal('fastapi'),
          t.Literal('fasthtml'),
          t.Literal('fastify'),
          t.Literal('flask'),
          t.Literal('gatsby'),
          t.Literal('go'),
          t.Literal('gridsome'),
          t.Literal('h3'),
          t.Literal('hexo'),
          t.Literal('hono'),
          t.Literal('hugo'),
          t.Literal('hydrogen'),
          t.Literal('ionic-angular'),
          t.Literal('ionic-react'),
          t.Literal('jekyll'),
          t.Literal('koa'),
          t.Literal('mastra'),
          t.Literal('middleman'),
          t.Literal('nestjs'),
          t.Literal('nextjs'),
          t.Literal('nitro'),
          t.Literal('node'),
          t.Literal('nuxtjs'),
          t.Literal('parcel'),
          t.Literal('polymer'),
          t.Literal('preact'),
          t.Literal('python'),
          t.Literal('react-router'),
          t.Literal('redwoodjs'),
          t.Literal('remix'),
          t.Literal('ruby'),
          t.Literal('rust'),
          t.Literal('saber'),
          t.Literal('sanity'),
          t.Literal('sanity-v2'),
          t.Literal('sapper'),
          t.Literal('scully'),
          t.Literal('services'),
          t.Literal('solidstart'),
          t.Literal('solidstart-1'),
          t.Literal('stencil'),
          t.Literal('storybook'),
          t.Literal('svelte'),
          t.Literal('sveltekit'),
          t.Literal('sveltekit-1'),
          t.Literal('tanstack-start'),
          t.Literal('tanstack-start-lovable'),
          t.Literal('umijs'),
          t.Literal('vite'),
          t.Literal('vitepress'),
          t.Literal('vue'),
          t.Literal('vuepress'),
          t.Literal('xmcp'),
          t.Literal('zola'),
          t.Null(),
        ]),
        t.Null(),
      ]),
    ),
    gitComments: t.Optional(
      t.Object({
        onCommit: t.Union([t.Literal(false), t.Literal(true)], {
          description: 'Whether the Vercel bot should comment on commits',
        }),
        onPullRequest: t.Union([t.Literal(false), t.Literal(true)], {
          description: 'Whether the Vercel bot should comment on PRs',
        }),
      }),
    ),
    gitForkProtection: t.Optional(t.Union([t.Literal(false), t.Literal(true)])),
    gitLFS: t.Optional(t.Union([t.Literal(false), t.Literal(true)])),
    gitProviderOptions: t.Optional(
      t.Object({
        consolidatedGitCommitStatus: t.Optional(
          t.Object(
            {
              enabled: t.Union([t.Literal(false), t.Literal(true)], {
                description: 'Whether consolidated commit status is enabled.',
              }),
              propagateFailures: t.Union([t.Literal(false), t.Literal(true)], {
                description:
                  'Whether to propagate individual deployment failures to the consolidated status.',
              }),
            },
            {
              description:
                'Configuration for consolidated git commit status reporting. When enabled, Vercel will post a single consolidated commit status instead of individual statuses for each deployment.',
            },
          ),
        ),
        createDeployments: t.UnionEnum(['disabled', 'enabled'], {
          description:
            'Whether the Vercel bot should automatically create GitHub deployments https://docs.github.com/en/rest/deployments/deployments#about-deployments NOTE: repository-dispatch events should be used instead',
          default: undefined,
        }),
        disableRepositoryDispatchEvents: t.Optional(
          t.Union([t.Literal(false), t.Literal(true)], {
            description:
              'Whether the Vercel bot should not automatically create GitHub repository-dispatch events on deployment events. https://vercel.com/docs/git/vercel-for-github#repository-dispatch-events - `true`: disable repository-dispatch events for this project (explicit override of the team setting). - `false`: enable repository-dispatch events for this project (explicit override of the team setting). - absent: inherit from `team.disableRepositoryDispatchEvents`.',
          }),
        ),
        gitCommitStatus: t.Optional(
          t.Union([t.Literal(false), t.Literal(true)], {
            description:
              'Whether Vercel should post commit statuses for this project. When omitted, commit statuses remain enabled.',
          }),
        ),
        requireVerifiedCommits: t.Optional(
          t.Union([t.Literal(false), t.Literal(true)], {
            description:
              'Whether the project requires commits to be signed & verified before deployments will be created. - `true`: require verified commits for this project (explicit override of the team setting). - `false`: do not require verified commits (explicit override of the team setting). - absent: inherit from `team.requireVerifiedCommits`.',
          }),
        ),
      }),
    ),
    hasActiveBranches: t.Optional(t.Union([t.Literal(false), t.Literal(true)])),
    hasDeployments: t.Optional(t.Union([t.Literal(false), t.Literal(true)])),
    id: t.String(),
    installCommand: t.Optional(t.Union([t.String(), t.Null()])),
    internalRoutes: t.Optional(
      t.Array(
        t.Union([
          t.Object({ expiry: t.Optional(t.Number()), src: t.String(), status: t.Number() }),
          t.Object({
            has: t.Array(
              t.Union([
                t.Object({
                  key: t.Literal('x-vercel-ip-country'),
                  type: t.Literal('header'),
                  value: t.Object({ eq: t.String() }),
                }),
                t.Object({ type: t.Literal('host'), value: t.Object({ eq: t.String() }) }),
              ]),
            ),
            mitigate: t.Object({ action: t.Literal('block_legal_cwc') }),
            src: t.Optional(t.String()),
          }),
        ]),
      ),
    ),
    ipBuckets: t.Optional(
      t.Array(
        t.Object({
          bucket: t.String(),
          default: t.Optional(t.Union([t.Literal(false), t.Literal(true)])),
          supportUntil: t.Optional(t.Number()),
        }),
      ),
    ),
    jobs: t.Optional(
      t.Object({
        'flag-definitions-present': t.Optional(t.Object({ targets: t.Array(t.String()) })),
        'health-check': t.Optional(t.Object({ targets: t.Array(t.String()) })),
        lint: t.Optional(t.Object({ targets: t.Array(t.String()) })),
        'mfe-config-present': t.Optional(t.Object({ targets: t.Array(t.String()) })),
        typecheck: t.Optional(t.Object({ targets: t.Array(t.String()) })),
      }),
    ),
    lastAliasRequest: t.Optional(
      t.Union([
        t.Object(
          {
            fromDeploymentId: t.Union([t.String(), t.Null()]),
            fromRollingReleaseId: t.Optional(
              t.String({
                description:
                  'If rolling back from a rolling release, fromDeploymentId captures the "base" of that rolling release, and fromRollingReleaseId captures the "target" of that rolling release.',
              }),
            ),
            jobStatus: t.UnionEnum(['failed', 'in-progress', 'pending', 'skipped', 'succeeded'], {
              default: undefined,
            }),
            requestedAt: t.Number(),
            toDeploymentId: t.String(),
            type: t.UnionEnum(['promote', 'rollback'], { default: undefined }),
          },
          {
            description:
              'The last promote or rollback request for the project and its job status. Only populated by `GET /v9/projects/{idOrName}` when called with `rollbackInfo=true`; `null` in every other response, even if a request exists.',
          },
        ),
        t.Null(),
      ]),
    ),
    lastRollbackTarget: t.Optional(
      t.Union([
        t.Object(
          {},
          {
            description:
              'Legacy mirror of `lastAliasRequest` without `type`, kept for CLI compatibility. Only populated by `GET /v9/projects/{idOrName}` when called with `rollbackInfo=true`; `null` in every other response.',
          },
        ),
        t.Null(),
      ]),
    ),
    latestDeployments: t.Optional(
      t.Array(
        t.Object({
          alias: t.Optional(t.Array(t.String())),
          aliasAssigned: t.Optional(
            t.Union([
              t.Union([t.Number(), t.Union([t.Literal(false), t.Literal(true)])]),
              t.Null(),
            ]),
          ),
          aliasError: t.Optional(
            t.Union([t.Object({ code: t.String(), message: t.String() }), t.Null()]),
          ),
          aliasFinal: t.Optional(t.Union([t.String(), t.Null()])),
          automaticAliases: t.Optional(t.Array(t.String())),
          branchMatcher: t.Optional(
            t.Object({
              pattern: t.String({ description: 'The pattern to match against branch names' }),
              type: t.UnionEnum(['endsWith', 'equals', 'startsWith'], {
                description: 'The type of matching to perform',
                default: undefined,
              }),
            }),
          ),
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
            t.UnionEnum(['canceled', 'failed', 'skipped', 'succeeded'], { default: undefined }),
          ),
          checksState: t.Optional(
            t.UnionEnum(['completed', 'registered', 'running'], { default: undefined }),
          ),
          connectBuildsEnabled: t.Optional(t.Union([t.Literal(false), t.Literal(true)])),
          connectConfigurationId: t.Optional(t.String()),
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
          deletedAt: t.Optional(t.Number()),
          deploymentHostname: t.String(),
          forced: t.Optional(t.Union([t.Literal(false), t.Literal(true)])),
          id: t.String(),
          meta: t.Optional(t.Record(t.String(), t.String())),
          monorepoManager: t.Optional(t.Union([t.String(), t.Null()])),
          name: t.String(),
          oidcTokenClaims: t.Optional(
            t.Object({
              aud: t.String(),
              custom_environment_id: t.Optional(t.String()),
              deployment_id: t.Optional(t.String()),
              environment: t.String(),
              iss: t.String(),
              mfe_group_ids: t.Optional(t.Array(t.String())),
              owner: t.String(),
              owner_id: t.String(),
              plan: t.Optional(t.String()),
              project: t.String(),
              project_id: t.String(),
              scope: t.String(),
              sub: t.String(),
            }),
          ),
          plan: t.UnionEnum(['enterprise', 'hobby', 'pro'], { default: undefined }),
          previewCommentsEnabled: t.Optional(
            t.Union([t.Literal(false), t.Literal(true)], {
              example: false,
              description: 'Whether or not preview comments are enabled for the deployment',
            }),
          ),
          private: t.Union([t.Literal(false), t.Literal(true)]),
          readyAt: t.Optional(t.Number()),
          readyState: t.UnionEnum(
            ['BLOCKED', 'BUILDING', 'CANCELED', 'ERROR', 'INITIALIZING', 'QUEUED', 'READY'],
            { default: undefined },
          ),
          readySubstate: t.Optional(
            t.UnionEnum(['PROMOTED', 'ROLLING', 'STAGED'], { default: undefined }),
          ),
          requestedAt: t.Optional(t.Number()),
          target: t.Optional(t.Union([t.String(), t.Null()])),
          teamId: t.Optional(t.Union([t.String(), t.Null()])),
          type: t.Literal('LAMBDAS'),
          url: t.String(),
          userId: t.Optional(
            t.String({
              description:
                'Present for user creators; omitted for app/integration/system creators.',
            }),
          ),
          withCache: t.Optional(t.Union([t.Literal(false), t.Literal(true)])),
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
          gitCredentialId: t.String(),
          org: t.String(),
          productionBranch: t.String(),
          repo: t.Optional(t.String()),
          repoId: t.Optional(t.Number()),
          repoOwnerId: t.Optional(
            t.Number({
              description:
                'A new field, should be included in all new project links, is being added just in time when a deployment is created. This is needed for Protected Git scopes.',
            }),
          ),
          sourceless: t.Optional(t.Union([t.Literal(false), t.Literal(true)])),
          type: t.Literal('github'),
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
          gitCredentialId: t.String(),
          org: t.String(),
          productionBranch: t.String(),
          repo: t.Optional(t.String()),
          repoId: t.Optional(t.Number()),
          repoOwnerId: t.Optional(
            t.Number({
              description:
                'A new field, should be included in all new project links, is being added just in time when a deployment is created. This is needed for Protected Git scopes.',
            }),
          ),
          sourceless: t.Optional(t.Union([t.Literal(false), t.Literal(true)])),
          type: t.Literal('github-limited'),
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
          gitCredentialId: t.String(),
          host: t.String(),
          org: t.String(),
          productionBranch: t.String(),
          repo: t.Optional(t.String()),
          repoId: t.Optional(t.Number()),
          repoOwnerId: t.Optional(
            t.Number({
              description:
                'A new field, should be included in all new project links, is being added just in time when a deployment is created. This is needed for Protected Git scopes.',
            }),
          ),
          sourceless: t.Optional(t.Union([t.Literal(false), t.Literal(true)])),
          type: t.Literal('github-custom-host'),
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
          gitCredentialId: t.String(),
          productionBranch: t.String(),
          projectId: t.String(),
          projectName: t.String(),
          projectNamespace: t.String(),
          projectNameWithNamespace: t.String(),
          projectOwnerId: t.Optional(
            t.Number({
              description:
                'A new field, should be included in all new project links, is being added just in time when a deployment is created. This is needed for Protected Git scopes. This is the id of the top level group that a namespace belongs to. Gitlab supports group nesting (up to 20 levels).',
            }),
          ),
          projectUrl: t.String(),
          sourceless: t.Optional(t.Union([t.Literal(false), t.Literal(true)])),
          type: t.Literal('gitlab'),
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
          gitCredentialId: t.String(),
          name: t.String(),
          owner: t.String(),
          productionBranch: t.String(),
          slug: t.String(),
          sourceless: t.Optional(t.Union([t.Literal(false), t.Literal(true)])),
          type: t.Literal('bitbucket'),
          updatedAt: t.Optional(t.Number()),
          uuid: t.String(),
          workspaceUuid: t.String(),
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
          gitCredentialId: t.String(),
          org: t.String(),
          productionBranch: t.String(),
          repo: t.String(),
          repoId: t.String(),
          sourceless: t.Optional(t.Union([t.Literal(false), t.Literal(true)])),
          type: t.Literal('vercel'),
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
          gitCredentialId: t.String(),
          org: t.String(),
          productionBranch: t.String(),
          repo: t.String(),
          repoId: t.String(),
          sourceless: t.Optional(t.Union([t.Literal(false), t.Literal(true)])),
          type: t.Literal('v0'),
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
          gitCredentialId: t.String(),
          owner: t.String({ description: 'Owner (namespace) slug, e.g. `acme`.' }),
          ownerId: t.String({ description: 'Origin namespace id (`ns_…`) of the owner.' }),
          productionBranch: t.String(),
          repo: t.String(),
          repoId: t.String({ description: 'Origin repository id.' }),
          sourceless: t.Optional(t.Union([t.Literal(false), t.Literal(true)])),
          type: t.Literal('cursor-origin'),
          updatedAt: t.Optional(t.Number()),
        }),
      ]),
    ),
    live: t.Optional(t.Union([t.Literal(false), t.Literal(true)])),
    microfrontends: t.Optional(
      t.Union([
        t.Object({
          defaultRoute: t.Optional(
            t.String({
              description:
                'A path that is used to take screenshots and as the default path in preview links when a domain for this microfrontend is shown in the UI. Includes the leading slash, e.g. `/docs`',
            }),
          ),
          enabled: t.Literal(true, {
            description: 'Whether microfrontends are enabled for this project.',
          }),
          freeProjectForLegacyLimits: t.Optional(
            t.Union([t.Literal(false), t.Literal(true)], {
              description:
                'Whether the project was part of the legacy limits for hobby and pro-trial before billing was added. This field is only set when the team is upgraded to a paid plan and we are backfilling the subscription status. We cap the subscription to 2 projects and set this field for the 3rd project. When this field is set, the project is not charged for and we do not call any billing APIs for this project.',
            }),
          ),
          groupIds: t.Array(t.String(), {
            minItems: 1,
            description:
              'The group IDs of microfrontends that this project belongs to. Each microfrontend project must belong to a microfrontends group that is the set of microfrontends that are used together.',
          }),
          isDefaultApp: t.Literal(true),
          updatedAt: t.Number({
            description: 'Timestamp when the microfrontends settings were last updated.',
          }),
        }),
        t.Object({
          defaultRoute: t.Optional(
            t.String({
              description:
                'A path that is used to take screenshots and as the default path in preview links when a domain for this microfrontend is shown in the UI. Includes the leading slash, e.g. `/docs`',
            }),
          ),
          doNotInheritDefaultAppManagedRules: t.Optional(
            t.Union([t.Literal(false), t.Literal(true)], {
              description:
                "Whether requests routed to this microfrontend skip the default app's managed rulesets (OWASP Core Ruleset, Bot Protection, AI Bots), so only this project's own managed rulesets apply to its routes. The default app's custom firewall rules apply either way.",
            }),
          ),
          doNotRouteWithMicrofrontendsRouting: t.Optional(
            t.Union([t.Literal(false), t.Literal(true)], {
              description:
                'Whether to add microfrontends routing to aliases. This means domains in this project will route as a microfrontend.',
            }),
          ),
          enabled: t.Literal(true, {
            description: 'Whether microfrontends are enabled for this project.',
          }),
          freeProjectForLegacyLimits: t.Optional(
            t.Union([t.Literal(false), t.Literal(true)], {
              description:
                'Whether the project was part of the legacy limits for hobby and pro-trial before billing was added. This field is only set when the team is upgraded to a paid plan and we are backfilling the subscription status. We cap the subscription to 2 projects and set this field for the 3rd project. When this field is set, the project is not charged for and we do not call any billing APIs for this project.',
            }),
          ),
          groupIds: t.Array(t.String(), {
            minItems: 1,
            description:
              'The group IDs of microfrontends that this project belongs to. Each microfrontend project must belong to a microfrontends group that is the set of microfrontends that are used together.',
          }),
          isDefaultApp: t.Optional(t.Literal(false)),
          routeObservabilityToThisProject: t.Optional(
            t.Union([t.Literal(false), t.Literal(true)], {
              description:
                'Whether observability data should be routed to this microfrontend project or a root project.',
            }),
          ),
          updatedAt: t.Number({
            description: 'Timestamp when the microfrontends settings were last updated.',
          }),
        }),
        t.Object({
          enabled: t.Literal(false),
          freeProjectForLegacyLimits: t.Optional(t.Union([t.Literal(false), t.Literal(true)])),
          groupIds: t.Array(t.Unknown(), { minItems: 0, maxItems: 0 }),
          updatedAt: t.Number(),
        }),
      ]),
    ),
    name: t.String(),
    nodeVersion: t.UnionEnum(
      ['10.x', '12.x', '14.x', '16.x', '18.x', '20.x', '22.x', '24.x', '26.x', '8.10.x'],
      { default: undefined },
    ),
    oidcTokenConfig: t.Optional(
      t.Object({
        enabled: t.Optional(
          t.Union([t.Literal(false), t.Literal(true)], {
            description: 'Whether or not to generate OpenID Connect JSON Web Tokens.',
          }),
        ),
        issuerMode: t.Optional(
          t.UnionEnum(['global', 'team'], {
            description:
              '- team: `https://oidc.vercel.com/[team_slug]` - global: `https://oidc.vercel.com`',
            default: undefined,
          }),
        ),
      }),
    ),
    optionsAllowlist: t.Optional(
      t.Union([t.Object({ paths: t.Array(t.Object({ value: t.String() })) }), t.Null()]),
    ),
    outputDirectory: t.Optional(t.Union([t.String(), t.Null()])),
    passiveConnectConfigurationId: t.Optional(t.Union([t.String(), t.Null()])),
    passport: t.Optional(
      t.Union([
        t.Object({
          connectorId: t.String(),
          deploymentType: t.UnionEnum(
            [
              'all',
              'all_except_custom_domains',
              'preview',
              'prod_deployment_urls_and_all_previews',
            ],
            { default: undefined },
          ),
        }),
        t.Null(),
      ]),
    ),
    passwordProtection: t.Optional(
      t.Union([
        t.Object(
          {
            deploymentType: t.UnionEnum(
              [
                'all',
                'all_except_custom_domains',
                'preview',
                'prod_deployment_urls_and_all_previews',
              ],
              { default: undefined },
            ),
          },
          {
            description: 'Password protection settings returned without the secret password hash.',
          },
        ),
        t.Null(),
      ]),
    ),
    paused: t.Optional(t.Union([t.Literal(false), t.Literal(true)])),
    permissions: t.Optional(
      t.Object(
        {
          accessGroup: t.Optional(
            t.Array(ACLActionSchema, {
              description:
                'Requested and authorized operations when `checkPermissions` is used. Legacy `includePermissions` responses contain a broader, non-authoritative permission summary.',
            }),
          ),
          agent: t.Optional(
            t.Array(ACLActionSchema, {
              description:
                'Requested and authorized operations when `checkPermissions` is used. Legacy `includePermissions` responses contain a broader, non-authoritative permission summary.',
            }),
          ),
          aiGatewayApiKey: t.Optional(
            t.Array(ACLActionSchema, {
              description:
                'Requested and authorized operations when `checkPermissions` is used. Legacy `includePermissions` responses contain a broader, non-authoritative permission summary.',
            }),
          ),
          aiGatewayApiKeyBypassAll: t.Optional(
            t.Array(ACLActionSchema, {
              description:
                'Requested and authorized operations when `checkPermissions` is used. Legacy `includePermissions` responses contain a broader, non-authoritative permission summary.',
            }),
          ),
          aiGatewayApiKeyOwnedBySelf: t.Optional(
            t.Array(ACLActionSchema, {
              description:
                'Requested and authorized operations when `checkPermissions` is used. Legacy `includePermissions` responses contain a broader, non-authoritative permission summary.',
            }),
          ),
          aiGatewayApiKeySpendAttribution: t.Optional(
            t.Array(ACLActionSchema, {
              description:
                'Requested and authorized operations when `checkPermissions` is used. Legacy `includePermissions` responses contain a broader, non-authoritative permission summary.',
            }),
          ),
          aiGatewayApiKeyZdrExemption: t.Optional(
            t.Array(ACLActionSchema, {
              description:
                'Requested and authorized operations when `checkPermissions` is used. Legacy `includePermissions` responses contain a broader, non-authoritative permission summary.',
            }),
          ),
          aiGatewayBudget: t.Optional(
            t.Array(ACLActionSchema, {
              description:
                'Requested and authorized operations when `checkPermissions` is used. Legacy `includePermissions` responses contain a broader, non-authoritative permission summary.',
            }),
          ),
          aiGatewayBudgetOwnedBySelf: t.Optional(
            t.Array(ACLActionSchema, {
              description:
                'Requested and authorized operations when `checkPermissions` is used. Legacy `includePermissions` responses contain a broader, non-authoritative permission summary.',
            }),
          ),
          aiGatewayByokCredentials: t.Optional(
            t.Array(ACLActionSchema, {
              description:
                'Requested and authorized operations when `checkPermissions` is used. Legacy `includePermissions` responses contain a broader, non-authoritative permission summary.',
            }),
          ),
          aiGatewayCredits: t.Optional(
            t.Array(ACLActionSchema, {
              description:
                'Requested and authorized operations when `checkPermissions` is used. Legacy `includePermissions` responses contain a broader, non-authoritative permission summary.',
            }),
          ),
          aiGatewayGuardrails: t.Optional(
            t.Array(ACLActionSchema, {
              description:
                'Requested and authorized operations when `checkPermissions` is used. Legacy `includePermissions` responses contain a broader, non-authoritative permission summary.',
            }),
          ),
          aiGatewayPrivateModels: t.Optional(
            t.Array(ACLActionSchema, {
              description:
                'Requested and authorized operations when `checkPermissions` is used. Legacy `includePermissions` responses contain a broader, non-authoritative permission summary.',
            }),
          ),
          aiGatewayRules: t.Optional(
            t.Array(ACLActionSchema, {
              description:
                'Requested and authorized operations when `checkPermissions` is used. Legacy `includePermissions` responses contain a broader, non-authoritative permission summary.',
            }),
          ),
          aiGatewaySettings: t.Optional(
            t.Array(ACLActionSchema, {
              description:
                'Requested and authorized operations when `checkPermissions` is used. Legacy `includePermissions` responses contain a broader, non-authoritative permission summary.',
            }),
          ),
          aiGatewayTranscripts: t.Optional(
            t.Array(ACLActionSchema, {
              description:
                'Requested and authorized operations when `checkPermissions` is used. Legacy `includePermissions` responses contain a broader, non-authoritative permission summary.',
            }),
          ),
          aiGatewayTranscriptsSettings: t.Optional(
            t.Array(ACLActionSchema, {
              description:
                'Requested and authorized operations when `checkPermissions` is used. Legacy `includePermissions` responses contain a broader, non-authoritative permission summary.',
            }),
          ),
          aiGatewayUsage: t.Optional(
            t.Array(ACLActionSchema, {
              description:
                'Requested and authorized operations when `checkPermissions` is used. Legacy `includePermissions` responses contain a broader, non-authoritative permission summary.',
            }),
          ),
          aiGatewayVirtualModelConfigs: t.Optional(
            t.Array(ACLActionSchema, {
              description:
                'Requested and authorized operations when `checkPermissions` is used. Legacy `includePermissions` responses contain a broader, non-authoritative permission summary.',
            }),
          ),
          alertRules: t.Optional(
            t.Array(ACLActionSchema, {
              description:
                'Requested and authorized operations when `checkPermissions` is used. Legacy `includePermissions` responses contain a broader, non-authoritative permission summary.',
            }),
          ),
          alerts: t.Optional(
            t.Array(ACLActionSchema, {
              description:
                'Requested and authorized operations when `checkPermissions` is used. Legacy `includePermissions` responses contain a broader, non-authoritative permission summary.',
            }),
          ),
          aliasGlobal: t.Optional(
            t.Array(ACLActionSchema, {
              description:
                'Requested and authorized operations when `checkPermissions` is used. Legacy `includePermissions` responses contain a broader, non-authoritative permission summary.',
            }),
          ),
          aliasProject: t.Optional(
            t.Array(ACLActionSchema, {
              description:
                'Requested and authorized operations when `checkPermissions` is used. Legacy `includePermissions` responses contain a broader, non-authoritative permission summary.',
            }),
          ),
          aliasProtectionBypass: t.Optional(
            t.Array(ACLActionSchema, {
              description:
                'Requested and authorized operations when `checkPermissions` is used. Legacy `includePermissions` responses contain a broader, non-authoritative permission summary.',
            }),
          ),
          analytics: t.Optional(
            t.Array(ACLActionSchema, {
              description:
                'Requested and authorized operations when `checkPermissions` is used. Legacy `includePermissions` responses contain a broader, non-authoritative permission summary.',
            }),
          ),
          analyticsSampling: t.Optional(
            t.Array(ACLActionSchema, {
              description:
                'Requested and authorized operations when `checkPermissions` is used. Legacy `includePermissions` responses contain a broader, non-authoritative permission summary.',
            }),
          ),
          analyticsUsage: t.Optional(
            t.Array(ACLActionSchema, {
              description:
                'Requested and authorized operations when `checkPermissions` is used. Legacy `includePermissions` responses contain a broader, non-authoritative permission summary.',
            }),
          ),
          apiKey: t.Optional(
            t.Array(ACLActionSchema, {
              description:
                'Requested and authorized operations when `checkPermissions` is used. Legacy `includePermissions` responses contain a broader, non-authoritative permission summary.',
            }),
          ),
          apiKeyAiGateway: t.Optional(
            t.Array(ACLActionSchema, {
              description:
                'Requested and authorized operations when `checkPermissions` is used. Legacy `includePermissions` responses contain a broader, non-authoritative permission summary.',
            }),
          ),
          apiKeyOwnedBySelf: t.Optional(
            t.Array(ACLActionSchema, {
              description:
                'Requested and authorized operations when `checkPermissions` is used. Legacy `includePermissions` responses contain a broader, non-authoritative permission summary.',
            }),
          ),
          auditLog: t.Optional(
            t.Array(ACLActionSchema, {
              description:
                'Requested and authorized operations when `checkPermissions` is used. Legacy `includePermissions` responses contain a broader, non-authoritative permission summary.',
            }),
          ),
          automation: t.Optional(
            t.Array(ACLActionSchema, {
              description:
                'Requested and authorized operations when `checkPermissions` is used. Legacy `includePermissions` responses contain a broader, non-authoritative permission summary.',
            }),
          ),
          billingAddress: t.Optional(
            t.Array(ACLActionSchema, {
              description:
                'Requested and authorized operations when `checkPermissions` is used. Legacy `includePermissions` responses contain a broader, non-authoritative permission summary.',
            }),
          ),
          billingInformation: t.Optional(
            t.Array(ACLActionSchema, {
              description:
                'Requested and authorized operations when `checkPermissions` is used. Legacy `includePermissions` responses contain a broader, non-authoritative permission summary.',
            }),
          ),
          billingInvoice: t.Optional(
            t.Array(ACLActionSchema, {
              description:
                'Requested and authorized operations when `checkPermissions` is used. Legacy `includePermissions` responses contain a broader, non-authoritative permission summary.',
            }),
          ),
          billingInvoiceEmailRecipient: t.Optional(
            t.Array(ACLActionSchema, {
              description:
                'Requested and authorized operations when `checkPermissions` is used. Legacy `includePermissions` responses contain a broader, non-authoritative permission summary.',
            }),
          ),
          billingInvoiceLanguage: t.Optional(
            t.Array(ACLActionSchema, {
              description:
                'Requested and authorized operations when `checkPermissions` is used. Legacy `includePermissions` responses contain a broader, non-authoritative permission summary.',
            }),
          ),
          billingPlan: t.Optional(
            t.Array(ACLActionSchema, {
              description:
                'Requested and authorized operations when `checkPermissions` is used. Legacy `includePermissions` responses contain a broader, non-authoritative permission summary.',
            }),
          ),
          billingPurchaseOrder: t.Optional(
            t.Array(ACLActionSchema, {
              description:
                'Requested and authorized operations when `checkPermissions` is used. Legacy `includePermissions` responses contain a broader, non-authoritative permission summary.',
            }),
          ),
          billingRefund: t.Optional(
            t.Array(ACLActionSchema, {
              description:
                'Requested and authorized operations when `checkPermissions` is used. Legacy `includePermissions` responses contain a broader, non-authoritative permission summary.',
            }),
          ),
          billingTaxId: t.Optional(
            t.Array(ACLActionSchema, {
              description:
                'Requested and authorized operations when `checkPermissions` is used. Legacy `includePermissions` responses contain a broader, non-authoritative permission summary.',
            }),
          ),
          blob: t.Optional(
            t.Array(ACLActionSchema, {
              description:
                'Requested and authorized operations when `checkPermissions` is used. Legacy `includePermissions` responses contain a broader, non-authoritative permission summary.',
            }),
          ),
          blobStoreTokenSet: t.Optional(
            t.Array(ACLActionSchema, {
              description:
                'Requested and authorized operations when `checkPermissions` is used. Legacy `includePermissions` responses contain a broader, non-authoritative permission summary.',
            }),
          ),
          budget: t.Optional(
            t.Array(ACLActionSchema, {
              description:
                'Requested and authorized operations when `checkPermissions` is used. Legacy `includePermissions` responses contain a broader, non-authoritative permission summary.',
            }),
          ),
          buildMachine: t.Optional(
            t.Array(ACLActionSchema, {
              description:
                'Requested and authorized operations when `checkPermissions` is used. Legacy `includePermissions` responses contain a broader, non-authoritative permission summary.',
            }),
          ),
          buildMachineDefault: t.Optional(
            t.Array(ACLActionSchema, {
              description:
                'Requested and authorized operations when `checkPermissions` is used. Legacy `includePermissions` responses contain a broader, non-authoritative permission summary.',
            }),
          ),
          bulkRedirects: t.Optional(
            t.Array(ACLActionSchema, {
              description:
                'Requested and authorized operations when `checkPermissions` is used. Legacy `includePermissions` responses contain a broader, non-authoritative permission summary.',
            }),
          ),
          cacheArtifact: t.Optional(
            t.Array(ACLActionSchema, {
              description:
                'Requested and authorized operations when `checkPermissions` is used. Legacy `includePermissions` responses contain a broader, non-authoritative permission summary.',
            }),
          ),
          cacheArtifactUsageEvent: t.Optional(
            t.Array(ACLActionSchema, {
              description:
                'Requested and authorized operations when `checkPermissions` is used. Legacy `includePermissions` responses contain a broader, non-authoritative permission summary.',
            }),
          ),
          ciInvocations: t.Optional(
            t.Array(ACLActionSchema, {
              description:
                'Requested and authorized operations when `checkPermissions` is used. Legacy `includePermissions` responses contain a broader, non-authoritative permission summary.',
            }),
          ),
          ciLogs: t.Optional(
            t.Array(ACLActionSchema, {
              description:
                'Requested and authorized operations when `checkPermissions` is used. Legacy `includePermissions` responses contain a broader, non-authoritative permission summary.',
            }),
          ),
          ciRepository: t.Optional(
            t.Array(ACLActionSchema, {
              description:
                'Requested and authorized operations when `checkPermissions` is used. Legacy `includePermissions` responses contain a broader, non-authoritative permission summary.',
            }),
          ),
          codeChecks: t.Optional(
            t.Array(ACLActionSchema, {
              description:
                'Requested and authorized operations when `checkPermissions` is used. Legacy `includePermissions` responses contain a broader, non-authoritative permission summary.',
            }),
          ),
          codeOwners: t.Optional(
            t.Array(ACLActionSchema, {
              description:
                'Requested and authorized operations when `checkPermissions` is used. Legacy `includePermissions` responses contain a broader, non-authoritative permission summary.',
            }),
          ),
          concurrentBuilds: t.Optional(
            t.Array(ACLActionSchema, {
              description:
                'Requested and authorized operations when `checkPermissions` is used. Legacy `includePermissions` responses contain a broader, non-authoritative permission summary.',
            }),
          ),
          connect: t.Optional(
            t.Array(ACLActionSchema, {
              description:
                'Requested and authorized operations when `checkPermissions` is used. Legacy `includePermissions` responses contain a broader, non-authoritative permission summary.',
            }),
          ),
          connectConfiguration: t.Optional(
            t.Array(ACLActionSchema, {
              description:
                'Requested and authorized operations when `checkPermissions` is used. Legacy `includePermissions` responses contain a broader, non-authoritative permission summary.',
            }),
          ),
          connectConfigurationLink: t.Optional(
            t.Array(ACLActionSchema, {
              description:
                'Requested and authorized operations when `checkPermissions` is used. Legacy `includePermissions` responses contain a broader, non-authoritative permission summary.',
            }),
          ),
          connectLogs: t.Optional(
            t.Array(ACLActionSchema, {
              description:
                'Requested and authorized operations when `checkPermissions` is used. Legacy `includePermissions` responses contain a broader, non-authoritative permission summary.',
            }),
          ),
          connexClient: t.Optional(
            t.Array(ACLActionSchema, {
              description:
                'Requested and authorized operations when `checkPermissions` is used. Legacy `includePermissions` responses contain a broader, non-authoritative permission summary.',
            }),
          ),
          connexClientAccess: t.Optional(
            t.Array(ACLActionSchema, {
              description:
                'Requested and authorized operations when `checkPermissions` is used. Legacy `includePermissions` responses contain a broader, non-authoritative permission summary.',
            }),
          ),
          connexClientProject: t.Optional(
            t.Array(ACLActionSchema, {
              description:
                'Requested and authorized operations when `checkPermissions` is used. Legacy `includePermissions` responses contain a broader, non-authoritative permission summary.',
            }),
          ),
          connexContact: t.Optional(
            t.Array(ACLActionSchema, {
              description:
                'Requested and authorized operations when `checkPermissions` is used. Legacy `includePermissions` responses contain a broader, non-authoritative permission summary.',
            }),
          ),
          connexInstallation: t.Optional(
            t.Array(ACLActionSchema, {
              description:
                'Requested and authorized operations when `checkPermissions` is used. Legacy `includePermissions` responses contain a broader, non-authoritative permission summary.',
            }),
          ),
          connexToken: t.Optional(
            t.Array(ACLActionSchema, {
              description:
                'Requested and authorized operations when `checkPermissions` is used. Legacy `includePermissions` responses contain a broader, non-authoritative permission summary.',
            }),
          ),
          cursorOriginInstallation: t.Optional(
            t.Array(ACLActionSchema, {
              description:
                'Requested and authorized operations when `checkPermissions` is used. Legacy `includePermissions` responses contain a broader, non-authoritative permission summary.',
            }),
          ),
          dataCacheBillingSettings: t.Optional(
            t.Array(ACLActionSchema, {
              description:
                'Requested and authorized operations when `checkPermissions` is used. Legacy `includePermissions` responses contain a broader, non-authoritative permission summary.',
            }),
          ),
          dataCacheNamespace: t.Optional(
            t.Array(ACLActionSchema, {
              description:
                'Requested and authorized operations when `checkPermissions` is used. Legacy `includePermissions` responses contain a broader, non-authoritative permission summary.',
            }),
          ),
          defaultDeploymentProtection: t.Optional(
            t.Array(ACLActionSchema, {
              description:
                'Requested and authorized operations when `checkPermissions` is used. Legacy `includePermissions` responses contain a broader, non-authoritative permission summary.',
            }),
          ),
          deployment: t.Optional(
            t.Array(ACLActionSchema, {
              description:
                'Requested and authorized operations when `checkPermissions` is used. Legacy `includePermissions` responses contain a broader, non-authoritative permission summary.',
            }),
          ),
          deploymentBuildLogs: t.Optional(
            t.Array(ACLActionSchema, {
              description:
                'Requested and authorized operations when `checkPermissions` is used. Legacy `includePermissions` responses contain a broader, non-authoritative permission summary.',
            }),
          ),
          deploymentCheck: t.Optional(
            t.Array(ACLActionSchema, {
              description:
                'Requested and authorized operations when `checkPermissions` is used. Legacy `includePermissions` responses contain a broader, non-authoritative permission summary.',
            }),
          ),
          deploymentCheckPreview: t.Optional(
            t.Array(ACLActionSchema, {
              description:
                'Requested and authorized operations when `checkPermissions` is used. Legacy `includePermissions` responses contain a broader, non-authoritative permission summary.',
            }),
          ),
          deploymentCheckReRunFromProductionBranch: t.Optional(
            t.Array(ACLActionSchema, {
              description:
                'Requested and authorized operations when `checkPermissions` is used. Legacy `includePermissions` responses contain a broader, non-authoritative permission summary.',
            }),
          ),
          deploymentPolicy: t.Optional(
            t.Array(ACLActionSchema, {
              description:
                'Requested and authorized operations when `checkPermissions` is used. Legacy `includePermissions` responses contain a broader, non-authoritative permission summary.',
            }),
          ),
          deploymentPreview: t.Optional(
            t.Array(ACLActionSchema, {
              description:
                'Requested and authorized operations when `checkPermissions` is used. Legacy `includePermissions` responses contain a broader, non-authoritative permission summary.',
            }),
          ),
          deploymentPrivate: t.Optional(
            t.Array(ACLActionSchema, {
              description:
                'Requested and authorized operations when `checkPermissions` is used. Legacy `includePermissions` responses contain a broader, non-authoritative permission summary.',
            }),
          ),
          deploymentProductionGit: t.Optional(
            t.Array(ACLActionSchema, {
              description:
                'Requested and authorized operations when `checkPermissions` is used. Legacy `includePermissions` responses contain a broader, non-authoritative permission summary.',
            }),
          ),
          deploymentPromote: t.Optional(
            t.Array(ACLActionSchema, {
              description:
                'Requested and authorized operations when `checkPermissions` is used. Legacy `includePermissions` responses contain a broader, non-authoritative permission summary.',
            }),
          ),
          deploymentProtectionException: t.Optional(
            t.Array(ACLActionSchema, {
              description:
                'Requested and authorized operations when `checkPermissions` is used. Legacy `includePermissions` responses contain a broader, non-authoritative permission summary.',
            }),
          ),
          deploymentRollback: t.Optional(
            t.Array(ACLActionSchema, {
              description:
                'Requested and authorized operations when `checkPermissions` is used. Legacy `includePermissions` responses contain a broader, non-authoritative permission summary.',
            }),
          ),
          deploymentV0: t.Optional(
            t.Array(ACLActionSchema, {
              description:
                'Requested and authorized operations when `checkPermissions` is used. Legacy `includePermissions` responses contain a broader, non-authoritative permission summary.',
            }),
          ),
          desktopDevice: t.Optional(
            t.Array(ACLActionSchema, {
              description:
                'Requested and authorized operations when `checkPermissions` is used. Legacy `includePermissions` responses contain a broader, non-authoritative permission summary.',
            }),
          ),
          domain: t.Optional(
            t.Array(ACLActionSchema, {
              description:
                'Requested and authorized operations when `checkPermissions` is used. Legacy `includePermissions` responses contain a broader, non-authoritative permission summary.',
            }),
          ),
          domainAcceptDelegation: t.Optional(
            t.Array(ACLActionSchema, {
              description:
                'Requested and authorized operations when `checkPermissions` is used. Legacy `includePermissions` responses contain a broader, non-authoritative permission summary.',
            }),
          ),
          domainAuthCodes: t.Optional(
            t.Array(ACLActionSchema, {
              description:
                'Requested and authorized operations when `checkPermissions` is used. Legacy `includePermissions` responses contain a broader, non-authoritative permission summary.',
            }),
          ),
          domainCertificate: t.Optional(
            t.Array(ACLActionSchema, {
              description:
                'Requested and authorized operations when `checkPermissions` is used. Legacy `includePermissions` responses contain a broader, non-authoritative permission summary.',
            }),
          ),
          domainCheckConfig: t.Optional(
            t.Array(ACLActionSchema, {
              description:
                'Requested and authorized operations when `checkPermissions` is used. Legacy `includePermissions` responses contain a broader, non-authoritative permission summary.',
            }),
          ),
          domainMove: t.Optional(
            t.Array(ACLActionSchema, {
              description:
                'Requested and authorized operations when `checkPermissions` is used. Legacy `includePermissions` responses contain a broader, non-authoritative permission summary.',
            }),
          ),
          domainPurchase: t.Optional(
            t.Array(ACLActionSchema, {
              description:
                'Requested and authorized operations when `checkPermissions` is used. Legacy `includePermissions` responses contain a broader, non-authoritative permission summary.',
            }),
          ),
          domainRecord: t.Optional(
            t.Array(ACLActionSchema, {
              description:
                'Requested and authorized operations when `checkPermissions` is used. Legacy `includePermissions` responses contain a broader, non-authoritative permission summary.',
            }),
          ),
          domainTransferIn: t.Optional(
            t.Array(ACLActionSchema, {
              description:
                'Requested and authorized operations when `checkPermissions` is used. Legacy `includePermissions` responses contain a broader, non-authoritative permission summary.',
            }),
          ),
          drain: t.Optional(
            t.Array(ACLActionSchema, {
              description:
                'Requested and authorized operations when `checkPermissions` is used. Legacy `includePermissions` responses contain a broader, non-authoritative permission summary.',
            }),
          ),
          drive: t.Optional(
            t.Array(ACLActionSchema, {
              description:
                'Requested and authorized operations when `checkPermissions` is used. Legacy `includePermissions` responses contain a broader, non-authoritative permission summary.',
            }),
          ),
          edgeCacheNamespace: t.Optional(
            t.Array(ACLActionSchema, {
              description:
                'Requested and authorized operations when `checkPermissions` is used. Legacy `includePermissions` responses contain a broader, non-authoritative permission summary.',
            }),
          ),
          edgeConfig: t.Optional(
            t.Array(ACLActionSchema, {
              description:
                'Requested and authorized operations when `checkPermissions` is used. Legacy `includePermissions` responses contain a broader, non-authoritative permission summary.',
            }),
          ),
          edgeConfigItem: t.Optional(
            t.Array(ACLActionSchema, {
              description:
                'Requested and authorized operations when `checkPermissions` is used. Legacy `includePermissions` responses contain a broader, non-authoritative permission summary.',
            }),
          ),
          edgeConfigSchema: t.Optional(
            t.Array(ACLActionSchema, {
              description:
                'Requested and authorized operations when `checkPermissions` is used. Legacy `includePermissions` responses contain a broader, non-authoritative permission summary.',
            }),
          ),
          edgeConfigToken: t.Optional(
            t.Array(ACLActionSchema, {
              description:
                'Requested and authorized operations when `checkPermissions` is used. Legacy `includePermissions` responses contain a broader, non-authoritative permission summary.',
            }),
          ),
          emaSetup: t.Optional(
            t.Array(ACLActionSchema, {
              description:
                'Requested and authorized operations when `checkPermissions` is used. Legacy `includePermissions` responses contain a broader, non-authoritative permission summary.',
            }),
          ),
          endpointVerification: t.Optional(
            t.Array(ACLActionSchema, {
              description:
                'Requested and authorized operations when `checkPermissions` is used. Legacy `includePermissions` responses contain a broader, non-authoritative permission summary.',
            }),
          ),
          environments: t.Optional(
            t.Array(ACLActionSchema, {
              description:
                'Requested and authorized operations when `checkPermissions` is used. Legacy `includePermissions` responses contain a broader, non-authoritative permission summary.',
            }),
          ),
          event: t.Optional(
            t.Array(ACLActionSchema, {
              description:
                'Requested and authorized operations when `checkPermissions` is used. Legacy `includePermissions` responses contain a broader, non-authoritative permission summary.',
            }),
          ),
          fileUpload: t.Optional(
            t.Array(ACLActionSchema, {
              description:
                'Requested and authorized operations when `checkPermissions` is used. Legacy `includePermissions` responses contain a broader, non-authoritative permission summary.',
            }),
          ),
          flagsExplorerSubscription: t.Optional(
            t.Array(ACLActionSchema, {
              description:
                'Requested and authorized operations when `checkPermissions` is used. Legacy `includePermissions` responses contain a broader, non-authoritative permission summary.',
            }),
          ),
          gitCredentialGrant: t.Optional(
            t.Array(ACLActionSchema, {
              description:
                'Requested and authorized operations when `checkPermissions` is used. Legacy `includePermissions` responses contain a broader, non-authoritative permission summary.',
            }),
          ),
          githubUsage: t.Optional(
            t.Array(ACLActionSchema, {
              description:
                'Requested and authorized operations when `checkPermissions` is used. Legacy `includePermissions` responses contain a broader, non-authoritative permission summary.',
            }),
          ),
          gitRepository: t.Optional(
            t.Array(ACLActionSchema, {
              description:
                'Requested and authorized operations when `checkPermissions` is used. Legacy `includePermissions` responses contain a broader, non-authoritative permission summary.',
            }),
          ),
          imageOptimizationNewPrice: t.Optional(
            t.Array(ACLActionSchema, {
              description:
                'Requested and authorized operations when `checkPermissions` is used. Legacy `includePermissions` responses contain a broader, non-authoritative permission summary.',
            }),
          ),
          integration: t.Optional(
            t.Array(ACLActionSchema, {
              description:
                'Requested and authorized operations when `checkPermissions` is used. Legacy `includePermissions` responses contain a broader, non-authoritative permission summary.',
            }),
          ),
          integrationAccount: t.Optional(
            t.Array(ACLActionSchema, {
              description:
                'Requested and authorized operations when `checkPermissions` is used. Legacy `includePermissions` responses contain a broader, non-authoritative permission summary.',
            }),
          ),
          integrationConfiguration: t.Optional(
            t.Array(ACLActionSchema, {
              description:
                'Requested and authorized operations when `checkPermissions` is used. Legacy `includePermissions` responses contain a broader, non-authoritative permission summary.',
            }),
          ),
          integrationConfigurationProjects: t.Optional(
            t.Array(ACLActionSchema, {
              description:
                'Requested and authorized operations when `checkPermissions` is used. Legacy `includePermissions` responses contain a broader, non-authoritative permission summary.',
            }),
          ),
          integrationConfigurationRole: t.Optional(
            t.Array(ACLActionSchema, {
              description:
                'Requested and authorized operations when `checkPermissions` is used. Legacy `includePermissions` responses contain a broader, non-authoritative permission summary.',
            }),
          ),
          integrationConfigurationTransfer: t.Optional(
            t.Array(ACLActionSchema, {
              description:
                'Requested and authorized operations when `checkPermissions` is used. Legacy `includePermissions` responses contain a broader, non-authoritative permission summary.',
            }),
          ),
          integrationDeploymentAction: t.Optional(
            t.Array(ACLActionSchema, {
              description:
                'Requested and authorized operations when `checkPermissions` is used. Legacy `includePermissions` responses contain a broader, non-authoritative permission summary.',
            }),
          ),
          integrationEvent: t.Optional(
            t.Array(ACLActionSchema, {
              description:
                'Requested and authorized operations when `checkPermissions` is used. Legacy `includePermissions` responses contain a broader, non-authoritative permission summary.',
            }),
          ),
          integrationLog: t.Optional(
            t.Array(ACLActionSchema, {
              description:
                'Requested and authorized operations when `checkPermissions` is used. Legacy `includePermissions` responses contain a broader, non-authoritative permission summary.',
            }),
          ),
          integrationPullRequest: t.Optional(
            t.Array(ACLActionSchema, {
              description:
                'Requested and authorized operations when `checkPermissions` is used. Legacy `includePermissions` responses contain a broader, non-authoritative permission summary.',
            }),
          ),
          integrationResource: t.Optional(
            t.Array(ACLActionSchema, {
              description:
                'Requested and authorized operations when `checkPermissions` is used. Legacy `includePermissions` responses contain a broader, non-authoritative permission summary.',
            }),
          ),
          integrationResourceData: t.Optional(
            t.Array(ACLActionSchema, {
              description:
                'Requested and authorized operations when `checkPermissions` is used. Legacy `includePermissions` responses contain a broader, non-authoritative permission summary.',
            }),
          ),
          integrationResourceReplCommand: t.Optional(
            t.Array(ACLActionSchema, {
              description:
                'Requested and authorized operations when `checkPermissions` is used. Legacy `includePermissions` responses contain a broader, non-authoritative permission summary.',
            }),
          ),
          integrationResourceSecrets: t.Optional(
            t.Array(ACLActionSchema, {
              description:
                'Requested and authorized operations when `checkPermissions` is used. Legacy `includePermissions` responses contain a broader, non-authoritative permission summary.',
            }),
          ),
          integrationSSOSession: t.Optional(
            t.Array(ACLActionSchema, {
              description:
                'Requested and authorized operations when `checkPermissions` is used. Legacy `includePermissions` responses contain a broader, non-authoritative permission summary.',
            }),
          ),
          integrationStoreTokenSet: t.Optional(
            t.Array(ACLActionSchema, {
              description:
                'Requested and authorized operations when `checkPermissions` is used. Legacy `includePermissions` responses contain a broader, non-authoritative permission summary.',
            }),
          ),
          integrationStrict: t.Optional(
            t.Array(ACLActionSchema, {
              description:
                'Requested and authorized operations when `checkPermissions` is used. Legacy `includePermissions` responses contain a broader, non-authoritative permission summary.',
            }),
          ),
          integrationVercelConfigurationOverride: t.Optional(
            t.Array(ACLActionSchema, {
              description:
                'Requested and authorized operations when `checkPermissions` is used. Legacy `includePermissions` responses contain a broader, non-authoritative permission summary.',
            }),
          ),
          ipBlocking: t.Optional(
            t.Array(ACLActionSchema, {
              description:
                'Requested and authorized operations when `checkPermissions` is used. Legacy `includePermissions` responses contain a broader, non-authoritative permission summary.',
            }),
          ),
          job: t.Optional(
            t.Array(ACLActionSchema, {
              description:
                'Requested and authorized operations when `checkPermissions` is used. Legacy `includePermissions` responses contain a broader, non-authoritative permission summary.',
            }),
          ),
          jobGlobal: t.Optional(
            t.Array(ACLActionSchema, {
              description:
                'Requested and authorized operations when `checkPermissions` is used. Legacy `includePermissions` responses contain a broader, non-authoritative permission summary.',
            }),
          ),
          kmsIssuer: t.Optional(
            t.Array(ACLActionSchema, {
              description:
                'Requested and authorized operations when `checkPermissions` is used. Legacy `includePermissions` responses contain a broader, non-authoritative permission summary.',
            }),
          ),
          kmsProjectGrant: t.Optional(
            t.Array(ACLActionSchema, {
              description:
                'Requested and authorized operations when `checkPermissions` is used. Legacy `includePermissions` responses contain a broader, non-authoritative permission summary.',
            }),
          ),
          logDrain: t.Optional(
            t.Array(ACLActionSchema, {
              description:
                'Requested and authorized operations when `checkPermissions` is used. Legacy `includePermissions` responses contain a broader, non-authoritative permission summary.',
            }),
          ),
          logs: t.Optional(
            t.Array(ACLActionSchema, {
              description:
                'Requested and authorized operations when `checkPermissions` is used. Legacy `includePermissions` responses contain a broader, non-authoritative permission summary.',
            }),
          ),
          logsPreset: t.Optional(
            t.Array(ACLActionSchema, {
              description:
                'Requested and authorized operations when `checkPermissions` is used. Legacy `includePermissions` responses contain a broader, non-authoritative permission summary.',
            }),
          ),
          marketplaceBillingData: t.Optional(
            t.Array(ACLActionSchema, {
              description:
                'Requested and authorized operations when `checkPermissions` is used. Legacy `includePermissions` responses contain a broader, non-authoritative permission summary.',
            }),
          ),
          marketplaceExperimentationEdgeConfigData: t.Optional(
            t.Array(ACLActionSchema, {
              description:
                'Requested and authorized operations when `checkPermissions` is used. Legacy `includePermissions` responses contain a broader, non-authoritative permission summary.',
            }),
          ),
          marketplaceExperimentationItem: t.Optional(
            t.Array(ACLActionSchema, {
              description:
                'Requested and authorized operations when `checkPermissions` is used. Legacy `includePermissions` responses contain a broader, non-authoritative permission summary.',
            }),
          ),
          marketplaceFlexCommit: t.Optional(
            t.Array(ACLActionSchema, {
              description:
                'Requested and authorized operations when `checkPermissions` is used. Legacy `includePermissions` responses contain a broader, non-authoritative permission summary.',
            }),
          ),
          marketplaceInstallationMember: t.Optional(
            t.Array(ACLActionSchema, {
              description:
                'Requested and authorized operations when `checkPermissions` is used. Legacy `includePermissions` responses contain a broader, non-authoritative permission summary.',
            }),
          ),
          marketplaceInvoice: t.Optional(
            t.Array(ACLActionSchema, {
              description:
                'Requested and authorized operations when `checkPermissions` is used. Legacy `includePermissions` responses contain a broader, non-authoritative permission summary.',
            }),
          ),
          marketplaceSettings: t.Optional(
            t.Array(ACLActionSchema, {
              description:
                'Requested and authorized operations when `checkPermissions` is used. Legacy `includePermissions` responses contain a broader, non-authoritative permission summary.',
            }),
          ),
          messageboard: t.Optional(
            t.Array(ACLActionSchema, {
              description:
                'Requested and authorized operations when `checkPermissions` is used. Legacy `includePermissions` responses contain a broader, non-authoritative permission summary.',
            }),
          ),
          messageboardChannel: t.Optional(
            t.Array(ACLActionSchema, {
              description:
                'Requested and authorized operations when `checkPermissions` is used. Legacy `includePermissions` responses contain a broader, non-authoritative permission summary.',
            }),
          ),
          messageboardMessage: t.Optional(
            t.Array(ACLActionSchema, {
              description:
                'Requested and authorized operations when `checkPermissions` is used. Legacy `includePermissions` responses contain a broader, non-authoritative permission summary.',
            }),
          ),
          messageboardModeration: t.Optional(
            t.Array(ACLActionSchema, {
              description:
                'Requested and authorized operations when `checkPermissions` is used. Legacy `includePermissions` responses contain a broader, non-authoritative permission summary.',
            }),
          ),
          messageboardReaction: t.Optional(
            t.Array(ACLActionSchema, {
              description:
                'Requested and authorized operations when `checkPermissions` is used. Legacy `includePermissions` responses contain a broader, non-authoritative permission summary.',
            }),
          ),
          messageboardTask: t.Optional(
            t.Array(ACLActionSchema, {
              description:
                'Requested and authorized operations when `checkPermissions` is used. Legacy `includePermissions` responses contain a broader, non-authoritative permission summary.',
            }),
          ),
          Monitoring: t.Optional(
            t.Array(ACLActionSchema, {
              description:
                'Requested and authorized operations when `checkPermissions` is used. Legacy `includePermissions` responses contain a broader, non-authoritative permission summary.',
            }),
          ),
          monitoringAlert: t.Optional(
            t.Array(ACLActionSchema, {
              description:
                'Requested and authorized operations when `checkPermissions` is used. Legacy `includePermissions` responses contain a broader, non-authoritative permission summary.',
            }),
          ),
          monitoringChart: t.Optional(
            t.Array(ACLActionSchema, {
              description:
                'Requested and authorized operations when `checkPermissions` is used. Legacy `includePermissions` responses contain a broader, non-authoritative permission summary.',
            }),
          ),
          monitoringQuery: t.Optional(
            t.Array(ACLActionSchema, {
              description:
                'Requested and authorized operations when `checkPermissions` is used. Legacy `includePermissions` responses contain a broader, non-authoritative permission summary.',
            }),
          ),
          monitoringSettings: t.Optional(
            t.Array(ACLActionSchema, {
              description:
                'Requested and authorized operations when `checkPermissions` is used. Legacy `includePermissions` responses contain a broader, non-authoritative permission summary.',
            }),
          ),
          notificationCustomerBudget: t.Optional(
            t.Array(ACLActionSchema, {
              description:
                'Requested and authorized operations when `checkPermissions` is used. Legacy `includePermissions` responses contain a broader, non-authoritative permission summary.',
            }),
          ),
          notificationDeploymentFailed: t.Optional(
            t.Array(ACLActionSchema, {
              description:
                'Requested and authorized operations when `checkPermissions` is used. Legacy `includePermissions` responses contain a broader, non-authoritative permission summary.',
            }),
          ),
          notificationDomainConfiguration: t.Optional(
            t.Array(ACLActionSchema, {
              description:
                'Requested and authorized operations when `checkPermissions` is used. Legacy `includePermissions` responses contain a broader, non-authoritative permission summary.',
            }),
          ),
          notificationDomainExpire: t.Optional(
            t.Array(ACLActionSchema, {
              description:
                'Requested and authorized operations when `checkPermissions` is used. Legacy `includePermissions` responses contain a broader, non-authoritative permission summary.',
            }),
          ),
          notificationDomainMoved: t.Optional(
            t.Array(ACLActionSchema, {
              description:
                'Requested and authorized operations when `checkPermissions` is used. Legacy `includePermissions` responses contain a broader, non-authoritative permission summary.',
            }),
          ),
          notificationDomainPurchase: t.Optional(
            t.Array(ACLActionSchema, {
              description:
                'Requested and authorized operations when `checkPermissions` is used. Legacy `includePermissions` responses contain a broader, non-authoritative permission summary.',
            }),
          ),
          notificationDomainRenewal: t.Optional(
            t.Array(ACLActionSchema, {
              description:
                'Requested and authorized operations when `checkPermissions` is used. Legacy `includePermissions` responses contain a broader, non-authoritative permission summary.',
            }),
          ),
          notificationDomainTransfer: t.Optional(
            t.Array(ACLActionSchema, {
              description:
                'Requested and authorized operations when `checkPermissions` is used. Legacy `includePermissions` responses contain a broader, non-authoritative permission summary.',
            }),
          ),
          notificationDomainUnverified: t.Optional(
            t.Array(ACLActionSchema, {
              description:
                'Requested and authorized operations when `checkPermissions` is used. Legacy `includePermissions` responses contain a broader, non-authoritative permission summary.',
            }),
          ),
          NotificationMonitoringAlert: t.Optional(
            t.Array(ACLActionSchema, {
              description:
                'Requested and authorized operations when `checkPermissions` is used. Legacy `includePermissions` responses contain a broader, non-authoritative permission summary.',
            }),
          ),
          notificationPaymentFailed: t.Optional(
            t.Array(ACLActionSchema, {
              description:
                'Requested and authorized operations when `checkPermissions` is used. Legacy `includePermissions` responses contain a broader, non-authoritative permission summary.',
            }),
          ),
          notificationPreferences: t.Optional(
            t.Array(ACLActionSchema, {
              description:
                'Requested and authorized operations when `checkPermissions` is used. Legacy `includePermissions` responses contain a broader, non-authoritative permission summary.',
            }),
          ),
          notificationStatementOfReasons: t.Optional(
            t.Array(ACLActionSchema, {
              description:
                'Requested and authorized operations when `checkPermissions` is used. Legacy `includePermissions` responses contain a broader, non-authoritative permission summary.',
            }),
          ),
          notificationUsageAlert: t.Optional(
            t.Array(ACLActionSchema, {
              description:
                'Requested and authorized operations when `checkPermissions` is used. Legacy `includePermissions` responses contain a broader, non-authoritative permission summary.',
            }),
          ),
          oauth2Application: t.Optional(
            t.Array(ACLActionSchema, {
              description:
                'Requested and authorized operations when `checkPermissions` is used. Legacy `includePermissions` responses contain a broader, non-authoritative permission summary.',
            }),
          ),
          oauth2Connection: t.Optional(
            t.Array(ACLActionSchema, {
              description:
                'Requested and authorized operations when `checkPermissions` is used. Legacy `includePermissions` responses contain a broader, non-authoritative permission summary.',
            }),
          ),
          observabilityConfiguration: t.Optional(
            t.Array(ACLActionSchema, {
              description:
                'Requested and authorized operations when `checkPermissions` is used. Legacy `includePermissions` responses contain a broader, non-authoritative permission summary.',
            }),
          ),
          observabilityData: t.Optional(
            t.Array(ACLActionSchema, {
              description:
                'Requested and authorized operations when `checkPermissions` is used. Legacy `includePermissions` responses contain a broader, non-authoritative permission summary.',
            }),
          ),
          observabilityFunnel: t.Optional(
            t.Array(ACLActionSchema, {
              description:
                'Requested and authorized operations when `checkPermissions` is used. Legacy `includePermissions` responses contain a broader, non-authoritative permission summary.',
            }),
          ),
          observabilityNotebook: t.Optional(
            t.Array(ACLActionSchema, {
              description:
                'Requested and authorized operations when `checkPermissions` is used. Legacy `includePermissions` responses contain a broader, non-authoritative permission summary.',
            }),
          ),
          oidcFederationPolicy: t.Optional(
            t.Array(ACLActionSchema, {
              description:
                'Requested and authorized operations when `checkPermissions` is used. Legacy `includePermissions` responses contain a broader, non-authoritative permission summary.',
            }),
          ),
          onDemandBuild: t.Optional(
            t.Array(ACLActionSchema, {
              description:
                'Requested and authorized operations when `checkPermissions` is used. Legacy `includePermissions` responses contain a broader, non-authoritative permission summary.',
            }),
          ),
          onDemandConcurrency: t.Optional(
            t.Array(ACLActionSchema, {
              description:
                'Requested and authorized operations when `checkPermissions` is used. Legacy `includePermissions` responses contain a broader, non-authoritative permission summary.',
            }),
          ),
          openTelemetryEndpoint: t.Optional(
            t.Array(ACLActionSchema, {
              description:
                'Requested and authorized operations when `checkPermissions` is used. Legacy `includePermissions` responses contain a broader, non-authoritative permission summary.',
            }),
          ),
          optionsAllowlist: t.Optional(
            t.Array(ACLActionSchema, {
              description:
                'Requested and authorized operations when `checkPermissions` is used. Legacy `includePermissions` responses contain a broader, non-authoritative permission summary.',
            }),
          ),
          organization: t.Optional(
            t.Array(ACLActionSchema, {
              description:
                'Requested and authorized operations when `checkPermissions` is used. Legacy `includePermissions` responses contain a broader, non-authoritative permission summary.',
            }),
          ),
          organizationAdmin: t.Optional(
            t.Array(ACLActionSchema, {
              description:
                'Requested and authorized operations when `checkPermissions` is used. Legacy `includePermissions` responses contain a broader, non-authoritative permission summary.',
            }),
          ),
          organizationDomain: t.Optional(
            t.Array(ACLActionSchema, {
              description:
                'Requested and authorized operations when `checkPermissions` is used. Legacy `includePermissions` responses contain a broader, non-authoritative permission summary.',
            }),
          ),
          organizationMember: t.Optional(
            t.Array(ACLActionSchema, {
              description:
                'Requested and authorized operations when `checkPermissions` is used. Legacy `includePermissions` responses contain a broader, non-authoritative permission summary.',
            }),
          ),
          organizationTeam: t.Optional(
            t.Array(ACLActionSchema, {
              description:
                'Requested and authorized operations when `checkPermissions` is used. Legacy `includePermissions` responses contain a broader, non-authoritative permission summary.',
            }),
          ),
          ownEvent: t.Optional(
            t.Array(ACLActionSchema, {
              description:
                'Requested and authorized operations when `checkPermissions` is used. Legacy `includePermissions` responses contain a broader, non-authoritative permission summary.',
            }),
          ),
          pageIntegrity: t.Optional(
            t.Array(ACLActionSchema, {
              description:
                'Requested and authorized operations when `checkPermissions` is used. Legacy `includePermissions` responses contain a broader, non-authoritative permission summary.',
            }),
          ),
          passwordProtection: t.Optional(
            t.Array(ACLActionSchema, {
              description:
                'Requested and authorized operations when `checkPermissions` is used. Legacy `includePermissions` responses contain a broader, non-authoritative permission summary.',
            }),
          ),
          passwordProtectionInvoiceItem: t.Optional(
            t.Array(ACLActionSchema, {
              description:
                'Requested and authorized operations when `checkPermissions` is used. Legacy `includePermissions` responses contain a broader, non-authoritative permission summary.',
            }),
          ),
          paymentMethod: t.Optional(
            t.Array(ACLActionSchema, {
              description:
                'Requested and authorized operations when `checkPermissions` is used. Legacy `includePermissions` responses contain a broader, non-authoritative permission summary.',
            }),
          ),
          perimeter: t.Optional(
            t.Array(ACLActionSchema, {
              description:
                'Requested and authorized operations when `checkPermissions` is used. Legacy `includePermissions` responses contain a broader, non-authoritative permission summary.',
            }),
          ),
          perimeterLink: t.Optional(
            t.Array(ACLActionSchema, {
              description:
                'Requested and authorized operations when `checkPermissions` is used. Legacy `includePermissions` responses contain a broader, non-authoritative permission summary.',
            }),
          ),
          permissions: t.Optional(
            t.Array(ACLActionSchema, {
              description:
                'Requested and authorized operations when `checkPermissions` is used. Legacy `includePermissions` responses contain a broader, non-authoritative permission summary.',
            }),
          ),
          postgres: t.Optional(
            t.Array(ACLActionSchema, {
              description:
                'Requested and authorized operations when `checkPermissions` is used. Legacy `includePermissions` responses contain a broader, non-authoritative permission summary.',
            }),
          ),
          postgresStoreTokenSet: t.Optional(
            t.Array(ACLActionSchema, {
              description:
                'Requested and authorized operations when `checkPermissions` is used. Legacy `includePermissions` responses contain a broader, non-authoritative permission summary.',
            }),
          ),
          previewDeploymentSuffix: t.Optional(
            t.Array(ACLActionSchema, {
              description:
                'Requested and authorized operations when `checkPermissions` is used. Legacy `includePermissions` responses contain a broader, non-authoritative permission summary.',
            }),
          ),
          privateCloudAccount: t.Optional(
            t.Array(ACLActionSchema, {
              description:
                'Requested and authorized operations when `checkPermissions` is used. Legacy `includePermissions` responses contain a broader, non-authoritative permission summary.',
            }),
          ),
          privateLinkEndpoint: t.Optional(
            t.Array(ACLActionSchema, {
              description:
                'Requested and authorized operations when `checkPermissions` is used. Legacy `includePermissions` responses contain a broader, non-authoritative permission summary.',
            }),
          ),
          privateNpmUsage: t.Optional(
            t.Array(ACLActionSchema, {
              description:
                'Requested and authorized operations when `checkPermissions` is used. Legacy `includePermissions` responses contain a broader, non-authoritative permission summary.',
            }),
          ),
          productionAliasProtectionBypass: t.Optional(
            t.Array(ACLActionSchema, {
              description:
                'Requested and authorized operations when `checkPermissions` is used. Legacy `includePermissions` responses contain a broader, non-authoritative permission summary.',
            }),
          ),
          productionShareableLink: t.Optional(
            t.Array(ACLActionSchema, {
              description:
                'Requested and authorized operations when `checkPermissions` is used. Legacy `includePermissions` responses contain a broader, non-authoritative permission summary.',
            }),
          ),
          project: t.Optional(
            t.Array(ACLActionSchema, {
              description:
                'Requested and authorized operations when `checkPermissions` is used. Legacy `includePermissions` responses contain a broader, non-authoritative permission summary.',
            }),
          ),
          projectAccessGroup: t.Optional(
            t.Array(ACLActionSchema, {
              description:
                'Requested and authorized operations when `checkPermissions` is used. Legacy `includePermissions` responses contain a broader, non-authoritative permission summary.',
            }),
          ),
          projectAnalyticsSampling: t.Optional(
            t.Array(ACLActionSchema, {
              description:
                'Requested and authorized operations when `checkPermissions` is used. Legacy `includePermissions` responses contain a broader, non-authoritative permission summary.',
            }),
          ),
          projectAnalyticsUsage: t.Optional(
            t.Array(ACLActionSchema, {
              description:
                'Requested and authorized operations when `checkPermissions` is used. Legacy `includePermissions` responses contain a broader, non-authoritative permission summary.',
            }),
          ),
          projectCheck: t.Optional(
            t.Array(ACLActionSchema, {
              description:
                'Requested and authorized operations when `checkPermissions` is used. Legacy `includePermissions` responses contain a broader, non-authoritative permission summary.',
            }),
          ),
          projectCheckRun: t.Optional(
            t.Array(ACLActionSchema, {
              description:
                'Requested and authorized operations when `checkPermissions` is used. Legacy `includePermissions` responses contain a broader, non-authoritative permission summary.',
            }),
          ),
          projectDeploymentExpiration: t.Optional(
            t.Array(ACLActionSchema, {
              description:
                'Requested and authorized operations when `checkPermissions` is used. Legacy `includePermissions` responses contain a broader, non-authoritative permission summary.',
            }),
          ),
          projectDeploymentHook: t.Optional(
            t.Array(ACLActionSchema, {
              description:
                'Requested and authorized operations when `checkPermissions` is used. Legacy `includePermissions` responses contain a broader, non-authoritative permission summary.',
            }),
          ),
          projectDeploymentProtectionStrict: t.Optional(
            t.Array(ACLActionSchema, {
              description:
                'Requested and authorized operations when `checkPermissions` is used. Legacy `includePermissions` responses contain a broader, non-authoritative permission summary.',
            }),
          ),
          projectDomain: t.Optional(
            t.Array(ACLActionSchema, {
              description:
                'Requested and authorized operations when `checkPermissions` is used. Legacy `includePermissions` responses contain a broader, non-authoritative permission summary.',
            }),
          ),
          projectDomainCheckConfig: t.Optional(
            t.Array(ACLActionSchema, {
              description:
                'Requested and authorized operations when `checkPermissions` is used. Legacy `includePermissions` responses contain a broader, non-authoritative permission summary.',
            }),
          ),
          projectDomainMove: t.Optional(
            t.Array(ACLActionSchema, {
              description:
                'Requested and authorized operations when `checkPermissions` is used. Legacy `includePermissions` responses contain a broader, non-authoritative permission summary.',
            }),
          ),
          projectDomainVerify: t.Optional(
            t.Array(ACLActionSchema, {
              description:
                'Requested and authorized operations when `checkPermissions` is used. Legacy `includePermissions` responses contain a broader, non-authoritative permission summary.',
            }),
          ),
          projectEnvVars: t.Optional(
            t.Array(ACLActionSchema, {
              description:
                'Requested and authorized operations when `checkPermissions` is used. Legacy `includePermissions` responses contain a broader, non-authoritative permission summary.',
            }),
          ),
          projectEnvVarsProduction: t.Optional(
            t.Array(ACLActionSchema, {
              description:
                'Requested and authorized operations when `checkPermissions` is used. Legacy `includePermissions` responses contain a broader, non-authoritative permission summary.',
            }),
          ),
          projectEnvVarsUnownedByIntegration: t.Optional(
            t.Array(ACLActionSchema, {
              description:
                'Requested and authorized operations when `checkPermissions` is used. Legacy `includePermissions` responses contain a broader, non-authoritative permission summary.',
            }),
          ),
          projectEvent: t.Optional(
            t.Array(ACLActionSchema, {
              description:
                'Requested and authorized operations when `checkPermissions` is used. Legacy `includePermissions` responses contain a broader, non-authoritative permission summary.',
            }),
          ),
          projectFlags: t.Optional(
            t.Array(ACLActionSchema, {
              description:
                'Requested and authorized operations when `checkPermissions` is used. Legacy `includePermissions` responses contain a broader, non-authoritative permission summary.',
            }),
          ),
          projectFlagsOverride: t.Optional(
            t.Array(ACLActionSchema, {
              description:
                'Requested and authorized operations when `checkPermissions` is used. Legacy `includePermissions` responses contain a broader, non-authoritative permission summary.',
            }),
          ),
          projectFlagsOverrideProduction: t.Optional(
            t.Array(ACLActionSchema, {
              description:
                'Requested and authorized operations when `checkPermissions` is used. Legacy `includePermissions` responses contain a broader, non-authoritative permission summary.',
            }),
          ),
          projectFlagsProduction: t.Optional(
            t.Array(ACLActionSchema, {
              description:
                'Requested and authorized operations when `checkPermissions` is used. Legacy `includePermissions` responses contain a broader, non-authoritative permission summary.',
            }),
          ),
          projectFlagsSdkKey: t.Optional(
            t.Array(ACLActionSchema, {
              description:
                'Requested and authorized operations when `checkPermissions` is used. Legacy `includePermissions` responses contain a broader, non-authoritative permission summary.',
            }),
          ),
          projectFromV0: t.Optional(
            t.Array(ACLActionSchema, {
              description:
                'Requested and authorized operations when `checkPermissions` is used. Legacy `includePermissions` responses contain a broader, non-authoritative permission summary.',
            }),
          ),
          projectId: t.Optional(
            t.Array(ACLActionSchema, {
              description:
                'Requested and authorized operations when `checkPermissions` is used. Legacy `includePermissions` responses contain a broader, non-authoritative permission summary.',
            }),
          ),
          projectIntegrationConfiguration: t.Optional(
            t.Array(ACLActionSchema, {
              description:
                'Requested and authorized operations when `checkPermissions` is used. Legacy `includePermissions` responses contain a broader, non-authoritative permission summary.',
            }),
          ),
          projectLink: t.Optional(
            t.Array(ACLActionSchema, {
              description:
                'Requested and authorized operations when `checkPermissions` is used. Legacy `includePermissions` responses contain a broader, non-authoritative permission summary.',
            }),
          ),
          projectMember: t.Optional(
            t.Array(ACLActionSchema, {
              description:
                'Requested and authorized operations when `checkPermissions` is used. Legacy `includePermissions` responses contain a broader, non-authoritative permission summary.',
            }),
          ),
          projectMonitoring: t.Optional(
            t.Array(ACLActionSchema, {
              description:
                'Requested and authorized operations when `checkPermissions` is used. Legacy `includePermissions` responses contain a broader, non-authoritative permission summary.',
            }),
          ),
          projectOIDCToken: t.Optional(
            t.Array(ACLActionSchema, {
              description:
                'Requested and authorized operations when `checkPermissions` is used. Legacy `includePermissions` responses contain a broader, non-authoritative permission summary.',
            }),
          ),
          projectPermissions: t.Optional(
            t.Array(ACLActionSchema, {
              description:
                'Requested and authorized operations when `checkPermissions` is used. Legacy `includePermissions` responses contain a broader, non-authoritative permission summary.',
            }),
          ),
          projectProductionBranch: t.Optional(
            t.Array(ACLActionSchema, {
              description:
                'Requested and authorized operations when `checkPermissions` is used. Legacy `includePermissions` responses contain a broader, non-authoritative permission summary.',
            }),
          ),
          projectProtectionBypass: t.Optional(
            t.Array(ACLActionSchema, {
              description:
                'Requested and authorized operations when `checkPermissions` is used. Legacy `includePermissions` responses contain a broader, non-authoritative permission summary.',
            }),
          ),
          projectRollingRelease: t.Optional(
            t.Array(ACLActionSchema, {
              description:
                'Requested and authorized operations when `checkPermissions` is used. Legacy `includePermissions` responses contain a broader, non-authoritative permission summary.',
            }),
          ),
          projectRoutes: t.Optional(
            t.Array(ACLActionSchema, {
              description:
                'Requested and authorized operations when `checkPermissions` is used. Legacy `includePermissions` responses contain a broader, non-authoritative permission summary.',
            }),
          ),
          projectSetting: t.Optional(
            t.Array(ACLActionSchema, {
              description:
                'Requested and authorized operations when `checkPermissions` is used. Legacy `includePermissions` responses contain a broader, non-authoritative permission summary.',
            }),
          ),
          projectSupportCase: t.Optional(
            t.Array(ACLActionSchema, {
              description:
                'Requested and authorized operations when `checkPermissions` is used. Legacy `includePermissions` responses contain a broader, non-authoritative permission summary.',
            }),
          ),
          projectSupportCaseComment: t.Optional(
            t.Array(ACLActionSchema, {
              description:
                'Requested and authorized operations when `checkPermissions` is used. Legacy `includePermissions` responses contain a broader, non-authoritative permission summary.',
            }),
          ),
          projectTier: t.Optional(
            t.Array(ACLActionSchema, {
              description:
                'Requested and authorized operations when `checkPermissions` is used. Legacy `includePermissions` responses contain a broader, non-authoritative permission summary.',
            }),
          ),
          projectTransfer: t.Optional(
            t.Array(ACLActionSchema, {
              description:
                'Requested and authorized operations when `checkPermissions` is used. Legacy `includePermissions` responses contain a broader, non-authoritative permission summary.',
            }),
          ),
          projectTransferIn: t.Optional(
            t.Array(ACLActionSchema, {
              description:
                'Requested and authorized operations when `checkPermissions` is used. Legacy `includePermissions` responses contain a broader, non-authoritative permission summary.',
            }),
          ),
          projectTransferOut: t.Optional(
            t.Array(ACLActionSchema, {
              description:
                'Requested and authorized operations when `checkPermissions` is used. Legacy `includePermissions` responses contain a broader, non-authoritative permission summary.',
            }),
          ),
          projectTransferRequest: t.Optional(
            t.Array(ACLActionSchema, {
              description:
                'Requested and authorized operations when `checkPermissions` is used. Legacy `includePermissions` responses contain a broader, non-authoritative permission summary.',
            }),
          ),
          projectUsage: t.Optional(
            t.Array(ACLActionSchema, {
              description:
                'Requested and authorized operations when `checkPermissions` is used. Legacy `includePermissions` responses contain a broader, non-authoritative permission summary.',
            }),
          ),
          proTrialOnboarding: t.Optional(
            t.Array(ACLActionSchema, {
              description:
                'Requested and authorized operations when `checkPermissions` is used. Legacy `includePermissions` responses contain a broader, non-authoritative permission summary.',
            }),
          ),
          rateLimit: t.Optional(
            t.Array(ACLActionSchema, {
              description:
                'Requested and authorized operations when `checkPermissions` is used. Legacy `includePermissions` responses contain a broader, non-authoritative permission summary.',
            }),
          ),
          redis: t.Optional(
            t.Array(ACLActionSchema, {
              description:
                'Requested and authorized operations when `checkPermissions` is used. Legacy `includePermissions` responses contain a broader, non-authoritative permission summary.',
            }),
          ),
          redisStoreTokenSet: t.Optional(
            t.Array(ACLActionSchema, {
              description:
                'Requested and authorized operations when `checkPermissions` is used. Legacy `includePermissions` responses contain a broader, non-authoritative permission summary.',
            }),
          ),
          remoteCaching: t.Optional(
            t.Array(ACLActionSchema, {
              description:
                'Requested and authorized operations when `checkPermissions` is used. Legacy `includePermissions` responses contain a broader, non-authoritative permission summary.',
            }),
          ),
          repository: t.Optional(
            t.Array(ACLActionSchema, {
              description:
                'Requested and authorized operations when `checkPermissions` is used. Legacy `includePermissions` responses contain a broader, non-authoritative permission summary.',
            }),
          ),
          samlConfig: t.Optional(
            t.Array(ACLActionSchema, {
              description:
                'Requested and authorized operations when `checkPermissions` is used. Legacy `includePermissions` responses contain a broader, non-authoritative permission summary.',
            }),
          ),
          schedule: t.Optional(
            t.Array(ACLActionSchema, {
              description:
                'Requested and authorized operations when `checkPermissions` is used. Legacy `includePermissions` responses contain a broader, non-authoritative permission summary.',
            }),
          ),
          schedulePreview: t.Optional(
            t.Array(ACLActionSchema, {
              description:
                'Requested and authorized operations when `checkPermissions` is used. Legacy `includePermissions` responses contain a broader, non-authoritative permission summary.',
            }),
          ),
          seawallConfig: t.Optional(
            t.Array(ACLActionSchema, {
              description:
                'Requested and authorized operations when `checkPermissions` is used. Legacy `includePermissions` responses contain a broader, non-authoritative permission summary.',
            }),
          ),
          secret: t.Optional(
            t.Array(ACLActionSchema, {
              description:
                'Requested and authorized operations when `checkPermissions` is used. Legacy `includePermissions` responses contain a broader, non-authoritative permission summary.',
            }),
          ),
          securityConfig: t.Optional(
            t.Array(ACLActionSchema, {
              description:
                'Requested and authorized operations when `checkPermissions` is used. Legacy `includePermissions` responses contain a broader, non-authoritative permission summary.',
            }),
          ),
          securityPlusConfiguration: t.Optional(
            t.Array(ACLActionSchema, {
              description:
                'Requested and authorized operations when `checkPermissions` is used. Legacy `includePermissions` responses contain a broader, non-authoritative permission summary.',
            }),
          ),
          sensitiveEnvironmentVariablePolicy: t.Optional(
            t.Array(ACLActionSchema, {
              description:
                'Requested and authorized operations when `checkPermissions` is used. Legacy `includePermissions` responses contain a broader, non-authoritative permission summary.',
            }),
          ),
          setting: t.Optional(
            t.Array(ACLActionSchema, {
              description:
                'Requested and authorized operations when `checkPermissions` is used. Legacy `includePermissions` responses contain a broader, non-authoritative permission summary.',
            }),
          ),
          shareableLink: t.Optional(
            t.Array(ACLActionSchema, {
              description:
                'Requested and authorized operations when `checkPermissions` is used. Legacy `includePermissions` responses contain a broader, non-authoritative permission summary.',
            }),
          ),
          shareableLinkStrict: t.Optional(
            t.Array(ACLActionSchema, {
              description:
                'Requested and authorized operations when `checkPermissions` is used. Legacy `includePermissions` responses contain a broader, non-authoritative permission summary.',
            }),
          ),
          sharedEnvVarConnection: t.Optional(
            t.Array(ACLActionSchema, {
              description:
                'Requested and authorized operations when `checkPermissions` is used. Legacy `includePermissions` responses contain a broader, non-authoritative permission summary.',
            }),
          ),
          sharedEnvVars: t.Optional(
            t.Array(ACLActionSchema, {
              description:
                'Requested and authorized operations when `checkPermissions` is used. Legacy `includePermissions` responses contain a broader, non-authoritative permission summary.',
            }),
          ),
          sharedEnvVarsProduction: t.Optional(
            t.Array(ACLActionSchema, {
              description:
                'Requested and authorized operations when `checkPermissions` is used. Legacy `includePermissions` responses contain a broader, non-authoritative permission summary.',
            }),
          ),
          skewProtection: t.Optional(
            t.Array(ACLActionSchema, {
              description:
                'Requested and authorized operations when `checkPermissions` is used. Legacy `includePermissions` responses contain a broader, non-authoritative permission summary.',
            }),
          ),
          space: t.Optional(
            t.Array(ACLActionSchema, {
              description:
                'Requested and authorized operations when `checkPermissions` is used. Legacy `includePermissions` responses contain a broader, non-authoritative permission summary.',
            }),
          ),
          spaceRun: t.Optional(
            t.Array(ACLActionSchema, {
              description:
                'Requested and authorized operations when `checkPermissions` is used. Legacy `includePermissions` responses contain a broader, non-authoritative permission summary.',
            }),
          ),
          storeIsLocked: t.Optional(
            t.Array(ACLActionSchema, {
              description:
                'Requested and authorized operations when `checkPermissions` is used. Legacy `includePermissions` responses contain a broader, non-authoritative permission summary.',
            }),
          ),
          storeTokenSetSensitive: t.Optional(
            t.Array(ACLActionSchema, {
              description:
                'Requested and authorized operations when `checkPermissions` is used. Legacy `includePermissions` responses contain a broader, non-authoritative permission summary.',
            }),
          ),
          storeTransfer: t.Optional(
            t.Array(ACLActionSchema, {
              description:
                'Requested and authorized operations when `checkPermissions` is used. Legacy `includePermissions` responses contain a broader, non-authoritative permission summary.',
            }),
          ),
          supportCase: t.Optional(
            t.Array(ACLActionSchema, {
              description:
                'Requested and authorized operations when `checkPermissions` is used. Legacy `includePermissions` responses contain a broader, non-authoritative permission summary.',
            }),
          ),
          supportCaseComment: t.Optional(
            t.Array(ACLActionSchema, {
              description:
                'Requested and authorized operations when `checkPermissions` is used. Legacy `includePermissions` responses contain a broader, non-authoritative permission summary.',
            }),
          ),
          team: t.Optional(
            t.Array(ACLActionSchema, {
              description:
                'Requested and authorized operations when `checkPermissions` is used. Legacy `includePermissions` responses contain a broader, non-authoritative permission summary.',
            }),
          ),
          teamAccessRequest: t.Optional(
            t.Array(ACLActionSchema, {
              description:
                'Requested and authorized operations when `checkPermissions` is used. Legacy `includePermissions` responses contain a broader, non-authoritative permission summary.',
            }),
          ),
          teamFellowMembership: t.Optional(
            t.Array(ACLActionSchema, {
              description:
                'Requested and authorized operations when `checkPermissions` is used. Legacy `includePermissions` responses contain a broader, non-authoritative permission summary.',
            }),
          ),
          teamGitExclusivity: t.Optional(
            t.Array(ACLActionSchema, {
              description:
                'Requested and authorized operations when `checkPermissions` is used. Legacy `includePermissions` responses contain a broader, non-authoritative permission summary.',
            }),
          ),
          teamInvite: t.Optional(
            t.Array(ACLActionSchema, {
              description:
                'Requested and authorized operations when `checkPermissions` is used. Legacy `includePermissions` responses contain a broader, non-authoritative permission summary.',
            }),
          ),
          teamInviteCode: t.Optional(
            t.Array(ACLActionSchema, {
              description:
                'Requested and authorized operations when `checkPermissions` is used. Legacy `includePermissions` responses contain a broader, non-authoritative permission summary.',
            }),
          ),
          teamInviteLink: t.Optional(
            t.Array(ACLActionSchema, {
              description:
                'Requested and authorized operations when `checkPermissions` is used. Legacy `includePermissions` responses contain a broader, non-authoritative permission summary.',
            }),
          ),
          teamJoin: t.Optional(
            t.Array(ACLActionSchema, {
              description:
                'Requested and authorized operations when `checkPermissions` is used. Legacy `includePermissions` responses contain a broader, non-authoritative permission summary.',
            }),
          ),
          teamMemberMfaStatus: t.Optional(
            t.Array(ACLActionSchema, {
              description:
                'Requested and authorized operations when `checkPermissions` is used. Legacy `includePermissions` responses contain a broader, non-authoritative permission summary.',
            }),
          ),
          teamMicrofrontends: t.Optional(
            t.Array(ACLActionSchema, {
              description:
                'Requested and authorized operations when `checkPermissions` is used. Legacy `includePermissions` responses contain a broader, non-authoritative permission summary.',
            }),
          ),
          teamOwnMembership: t.Optional(
            t.Array(ACLActionSchema, {
              description:
                'Requested and authorized operations when `checkPermissions` is used. Legacy `includePermissions` responses contain a broader, non-authoritative permission summary.',
            }),
          ),
          teamOwnMembershipDisconnectSAML: t.Optional(
            t.Array(ACLActionSchema, {
              description:
                'Requested and authorized operations when `checkPermissions` is used. Legacy `includePermissions` responses contain a broader, non-authoritative permission summary.',
            }),
          ),
          teamSudo: t.Optional(
            t.Array(ACLActionSchema, {
              description:
                'Requested and authorized operations when `checkPermissions` is used. Legacy `includePermissions` responses contain a broader, non-authoritative permission summary.',
            }),
          ),
          teamTokenInvalidation: t.Optional(
            t.Array(ACLActionSchema, {
              description:
                'Requested and authorized operations when `checkPermissions` is used. Legacy `includePermissions` responses contain a broader, non-authoritative permission summary.',
            }),
          ),
          token: t.Optional(
            t.Array(ACLActionSchema, {
              description:
                'Requested and authorized operations when `checkPermissions` is used. Legacy `includePermissions` responses contain a broader, non-authoritative permission summary.',
            }),
          ),
          toolbarComment: t.Optional(
            t.Array(ACLActionSchema, {
              description:
                'Requested and authorized operations when `checkPermissions` is used. Legacy `includePermissions` responses contain a broader, non-authoritative permission summary.',
            }),
          ),
          trustedIps: t.Optional(
            t.Array(ACLActionSchema, {
              description:
                'Requested and authorized operations when `checkPermissions` is used. Legacy `includePermissions` responses contain a broader, non-authoritative permission summary.',
            }),
          ),
          trustedSources: t.Optional(
            t.Array(ACLActionSchema, {
              description:
                'Requested and authorized operations when `checkPermissions` is used. Legacy `includePermissions` responses contain a broader, non-authoritative permission summary.',
            }),
          ),
          usage: t.Optional(
            t.Array(ACLActionSchema, {
              description:
                'Requested and authorized operations when `checkPermissions` is used. Legacy `includePermissions` responses contain a broader, non-authoritative permission summary.',
            }),
          ),
          usageCycle: t.Optional(
            t.Array(ACLActionSchema, {
              description:
                'Requested and authorized operations when `checkPermissions` is used. Legacy `includePermissions` responses contain a broader, non-authoritative permission summary.',
            }),
          ),
          user: t.Optional(
            t.Array(ACLActionSchema, {
              description:
                'Requested and authorized operations when `checkPermissions` is used. Legacy `includePermissions` responses contain a broader, non-authoritative permission summary.',
            }),
          ),
          userConnection: t.Optional(
            t.Array(ACLActionSchema, {
              description:
                'Requested and authorized operations when `checkPermissions` is used. Legacy `includePermissions` responses contain a broader, non-authoritative permission summary.',
            }),
          ),
          userMfaConfiguration: t.Optional(
            t.Array(ACLActionSchema, {
              description:
                'Requested and authorized operations when `checkPermissions` is used. Legacy `includePermissions` responses contain a broader, non-authoritative permission summary.',
            }),
          ),
          userPreference: t.Optional(
            t.Array(ACLActionSchema, {
              description:
                'Requested and authorized operations when `checkPermissions` is used. Legacy `includePermissions` responses contain a broader, non-authoritative permission summary.',
            }),
          ),
          userSudo: t.Optional(
            t.Array(ACLActionSchema, {
              description:
                'Requested and authorized operations when `checkPermissions` is used. Legacy `includePermissions` responses contain a broader, non-authoritative permission summary.',
            }),
          ),
          v0Chat: t.Optional(
            t.Array(ACLActionSchema, {
              description:
                'Requested and authorized operations when `checkPermissions` is used. Legacy `includePermissions` responses contain a broader, non-authoritative permission summary.',
            }),
          ),
          vcrRepository: t.Optional(
            t.Array(ACLActionSchema, {
              description:
                'Requested and authorized operations when `checkPermissions` is used. Legacy `includePermissions` responses contain a broader, non-authoritative permission summary.',
            }),
          ),
          vercelAppInstallation: t.Optional(
            t.Array(ACLActionSchema, {
              description:
                'Requested and authorized operations when `checkPermissions` is used. Legacy `includePermissions` responses contain a broader, non-authoritative permission summary.',
            }),
          ),
          vercelAppInstallationRequest: t.Optional(
            t.Array(ACLActionSchema, {
              description:
                'Requested and authorized operations when `checkPermissions` is used. Legacy `includePermissions` responses contain a broader, non-authoritative permission summary.',
            }),
          ),
          vercelAuth: t.Optional(
            t.Array(ACLActionSchema, {
              description:
                'Requested and authorized operations when `checkPermissions` is used. Legacy `includePermissions` responses contain a broader, non-authoritative permission summary.',
            }),
          ),
          vercelRun: t.Optional(
            t.Array(ACLActionSchema, {
              description:
                'Requested and authorized operations when `checkPermissions` is used. Legacy `includePermissions` responses contain a broader, non-authoritative permission summary.',
            }),
          ),
          vpcPeeringConnection: t.Optional(
            t.Array(ACLActionSchema, {
              description:
                'Requested and authorized operations when `checkPermissions` is used. Legacy `includePermissions` responses contain a broader, non-authoritative permission summary.',
            }),
          ),
          webAnalytics: t.Optional(
            t.Array(ACLActionSchema, {
              description:
                'Requested and authorized operations when `checkPermissions` is used. Legacy `includePermissions` responses contain a broader, non-authoritative permission summary.',
            }),
          ),
          webAnalyticsPlan: t.Optional(
            t.Array(ACLActionSchema, {
              description:
                'Requested and authorized operations when `checkPermissions` is used. Legacy `includePermissions` responses contain a broader, non-authoritative permission summary.',
            }),
          ),
          webAuthn: t.Optional(
            t.Array(ACLActionSchema, {
              description:
                'Requested and authorized operations when `checkPermissions` is used. Legacy `includePermissions` responses contain a broader, non-authoritative permission summary.',
            }),
          ),
          webhook: t.Optional(
            t.Array(ACLActionSchema, {
              description:
                'Requested and authorized operations when `checkPermissions` is used. Legacy `includePermissions` responses contain a broader, non-authoritative permission summary.',
            }),
          ),
          'webhook-event': t.Optional(
            t.Array(ACLActionSchema, {
              description:
                'Requested and authorized operations when `checkPermissions` is used. Legacy `includePermissions` responses contain a broader, non-authoritative permission summary.',
            }),
          ),
          workflowRunData: t.Optional(
            t.Array(ACLActionSchema, {
              description:
                'Requested and authorized operations when `checkPermissions` is used. Legacy `includePermissions` responses contain a broader, non-authoritative permission summary.',
            }),
          ),
        },
        {
          description:
            'Requested and authorized operations when `checkPermissions` is used. Legacy `includePermissions` responses contain a broader, non-authoritative permission summary.',
        },
      ),
    ),
    productionDeploymentsFastLane: t.Optional(t.Union([t.Literal(false), t.Literal(true)])),
    protectedSourcemaps: t.Optional(t.Union([t.Literal(false), t.Literal(true)])),
    protectionBypass: t.Optional(
      t.Record(
        t.String(),
        t.Union([
          t.Object({
            configurationId: t.String(),
            createdAt: t.Number(),
            createdBy: t.String(),
            integrationId: t.String(),
            scope: t.Literal('integration-automation-bypass'),
          }),
          t.Object({
            createdAt: t.Number(),
            createdBy: t.String(),
            isEnvVar: t.Optional(
              t.Union([t.Literal(false), t.Literal(true)], {
                description:
                  'When there was only one bypass, it was automatically set as an env var on deployments. With multiple bypasses, there is always one bypass that is selected as the default, and gets set as an env var on deployments. As this is a new field, undefined means that the bypass is the env var. If there are any automation bypasses, exactly one must be the env var.',
              }),
            ),
            note: t.Optional(
              t.String({ description: 'Optional note about the bypass to be displayed in the UI' }),
            ),
            scope: t.Literal('automation-bypass'),
          }),
        ]),
      ),
    ),
    protectionConfig: t.Optional(
      t.Object({
        sandboxUrls: t.Optional(
          t.Object({
            inheritDeploymentProtection: t.Optional(t.Union([t.Literal(false), t.Literal(true)])),
          }),
        ),
      }),
    ),
    resourceConfig: t.Object(
      {
        buildMachineElasticLastUpdated: t.Optional(t.Number()),
        buildMachineElasticReason: t.Optional(
          t.UnionEnum(
            [
              'basic-floor',
              'build-timeout-failure',
              'enospc-failure',
              'enterprise-floor',
              'high-peak-disk',
              'high-peak-memory',
              'long-build-duration',
              'oom-failure',
              'short-build-duration',
              'sustained-high-cpu',
            ],
            { default: undefined },
          ),
        ),
        buildMachineElasticTransition: t.Optional(
          t.Object({
            algorithmVersion: t.String(),
            at: t.Number(),
            direction: t.UnionEnum(['downgrade', 'upgrade'], { default: undefined }),
          }),
        ),
        buildMachineSelection: t.Optional(
          t.UnionEnum(['elastic', 'fixed'], { default: undefined }),
        ),
        buildQueue: t.Optional(
          t.Object({
            configuration: t.Optional(
              t.UnionEnum(['SKIP_NAMESPACE_QUEUE', 'WAIT_FOR_NAMESPACE_QUEUE'], {
                default: undefined,
              }),
            ),
          }),
        ),
        elasticBuildMachine: t.Optional(
          t.Union([
            t.Object(
              { cores: t.Literal(4), label: t.Literal('standard'), memory: t.Literal(8192) },
              {
                description:
                  'Server-owned Elastic assignment; responses may fall back to the legacy label. Not accepted as input. Memory is measured in MiB.',
              },
            ),
            t.Object(
              { cores: t.Literal(8), label: t.Literal('enhanced'), memory: t.Literal(16384) },
              {
                description:
                  'Server-owned Elastic assignment; responses may fall back to the legacy label. Not accepted as input. Memory is measured in MiB.',
              },
            ),
            t.Object(
              { cores: t.Literal(14), label: t.Literal('14cpu-28gb'), memory: t.Literal(28672) },
              {
                description:
                  'Server-owned Elastic assignment; responses may fall back to the legacy label. Not accepted as input. Memory is measured in MiB.',
              },
            ),
            t.Object(
              { cores: t.Literal(30), label: t.Literal('turbo'), memory: t.Literal(61440) },
              {
                description:
                  'Server-owned Elastic assignment; responses may fall back to the legacy label. Not accepted as input. Memory is measured in MiB.',
              },
            ),
          ]),
        ),
        elasticConcurrencyEnabled: t.Optional(t.Union([t.Literal(false), t.Literal(true)])),
        enableFunctionsBeta: t.Optional(t.Union([t.Literal(false), t.Literal(true)])),
        fluid: t.Optional(t.Union([t.Literal(false), t.Literal(true)])),
        functionDefaultMemoryType: t.Optional(
          t.UnionEnum(['performance', 'performance_xl', 'standard', 'standard_legacy'], {
            default: undefined,
          }),
        ),
        functionDefaultRegions: t.Array(t.String()),
        functionDefaultTimeout: t.Optional(t.Number()),
        functionZeroConfigFailover: t.Optional(t.Union([t.Literal(false), t.Literal(true)])),
        isNSNBDisabled: t.Optional(t.Union([t.Literal(false), t.Literal(true)])),
        buildMachineType: t.Optional(
          t.UnionEnum(['basic', 'elastic', 'enhanced', 'standard', 'turbo'], {
            default: undefined,
          }),
        ),
      },
      {
        description:
          'Project resource config returned by the API. `buildMachineType` is a fixed machine type or `elastic`; the active Elastic machine is reported through `elasticBuildMachine`.',
      },
    ),
    rollbackDescription: t.Optional(
      t.Object(
        {
          createdAt: t.Number({ description: 'Timestamp of when the rollback was requested.' }),
          description: t.String({
            description:
              'User-supplied explanation of why they rolled back the project. Limited to 250 characters.',
          }),
          principal: t.Optional(
            t.Union([
              t.Object(
                {
                  type: t.Literal('user'),
                  via: t.Union([
                    t.Union([
                      t.Object(
                        {
                          app: t.Object({
                            clientId: t.Optional(
                              t.String({
                                description:
                                  'The protocol-facing OAuth client ID. This may differ from {@link id} when Client ID Metadata Documents (CIMD) are used.',
                              }),
                            ),
                            id: t.String({
                              description:
                                'The internal ID of the Vercel App backing this principal.',
                            }),
                          }),
                          type: t.Literal('app'),
                        },
                        {
                          description:
                            'Set when a Vercel App or Integration acts on behalf of a {@link User}. Captures user-consented OAuth delegation that the ACL layer may inspect to evaluate scope restrictions. This is NOT for impersonation or token-exchange provenance — those live on `auth.token`, not on the principal.',
                        },
                      ),
                      t.Object(
                        {
                          integration: t.Object({
                            configurationId: t.String(),
                            integrationId: t.String(),
                          }),
                          type: t.Literal('integration'),
                        },
                        {
                          description:
                            'Set when a Vercel App or Integration acts on behalf of a {@link User}. Captures user-consented OAuth delegation that the ACL layer may inspect to evaluate scope restrictions. This is NOT for impersonation or token-exchange provenance — those live on `auth.token`, not on the principal.',
                        },
                      ),
                    ]),
                    t.Null(),
                  ]),
                  user: t.Object({ id: t.String() }),
                },
                {
                  description:
                    'The principal who rolled back the project. Absent on historical rollbacks where the principal was a user (in this case, see `userId`).',
                },
              ),
              t.Object(
                { project: t.Object({ id: t.String() }), type: t.Literal('project') },
                {
                  description:
                    'The principal who rolled back the project. Absent on historical rollbacks where the principal was a user (in this case, see `userId`).',
                },
              ),
              t.Object(
                {
                  app: t.Object({
                    clientId: t.Optional(
                      t.String({
                        description:
                          'The protocol-facing OAuth client ID. This may differ from {@link id} when Client ID Metadata Documents (CIMD) are used.',
                      }),
                    ),
                    id: t.String({
                      description: 'The internal ID of the Vercel App backing this principal.',
                    }),
                  }),
                  type: t.Literal('app'),
                },
                {
                  description:
                    'The principal who rolled back the project. Absent on historical rollbacks where the principal was a user (in this case, see `userId`).',
                },
              ),
              t.Object(
                {
                  integration: t.Object({ configurationId: t.String(), integrationId: t.String() }),
                  type: t.Literal('integration'),
                },
                {
                  description:
                    'The principal who rolled back the project. Absent on historical rollbacks where the principal was a user (in this case, see `userId`).',
                },
              ),
              t.Object(
                { type: t.Literal('system') },
                {
                  description:
                    'The principal who rolled back the project. Absent on historical rollbacks where the principal was a user (in this case, see `userId`).',
                },
              ),
            ]),
          ),
          userId: t.Optional(
            t.String({
              description:
                'The ID of the user who rolled back the project, when the principal was a user.',
            }),
          ),
          username: t.Optional(
            t.String({
              description:
                'The username of the user who rolled back the project, when the principal was a user.',
            }),
          ),
        },
        {
          description:
            'Description of why a project was rolled back, and by whom. Note that lastAliasRequest contains the from/to details of the rollback.',
        },
      ),
    ),
    rollingRelease: t.Optional(
      t.Union([
        t.Object(
          {
            canaryResponseHeader: t.Optional(
              t.Union([t.Literal(false), t.Literal(true)], {
                example: false,
                description:
                  'Whether the request served by a canary deployment should return a header indicating a canary was served. Defaults to `false` when omitted.',
              }),
            ),
            stages: t.Optional(
              t.Union([
                t.Array(
                  t.Object(
                    {
                      duration: t.Optional(
                        t.Number({
                          example: 600,
                          description:
                            'Duration in minutes for automatic advancement to the next stage',
                        }),
                      ),
                      linearShift: t.Optional(
                        t.Union([t.Literal(false), t.Literal(true)], {
                          example: false,
                          description:
                            'Whether to linearly shift traffic over the duration of this stage',
                        }),
                      ),
                      requireApproval: t.Optional(
                        t.Union([t.Literal(false), t.Literal(true)], {
                          example: false,
                          description:
                            'Whether or not this stage requires manual approval to proceed',
                        }),
                      ),
                      targetPercentage: t.Number({
                        example: 25,
                        description:
                          'The percentage of traffic to serve to the canary deployment (0-100)',
                      }),
                    },
                    {
                      description:
                        'An array of all the stages required during a deployment release. Each stage defines a target percentage and advancement rules. The final stage must always have targetPercentage: 100.',
                    },
                  ),
                  {
                    description:
                      'An array of all the stages required during a deployment release. Each stage defines a target percentage and advancement rules. The final stage must always have targetPercentage: 100.',
                  },
                ),
                t.Null(),
              ]),
            ),
            target: t.String({
              example: 'production',
              description:
                'The environment that the release targets, currently only supports production. Adding in case we want to configure with alias groups or custom environments.',
            }),
          },
          {
            description:
              'Project-level rolling release configuration that defines how deployments should be gradually rolled out',
          },
        ),
        t.Null(),
      ]),
    ),
    rootDirectory: t.Optional(t.Union([t.String(), t.Null()])),
    sandbox: t.Optional(
      t.Object({
        failoverRegions: t.Optional(
          t.Array(
            t.UnionEnum(
              [
                'arn1',
                'bom1',
                'cdg1',
                'cle1',
                'cpt1',
                'dub1',
                'fra1',
                'gru1',
                'hkg1',
                'hnd1',
                'iad1',
                'icn1',
                'kix1',
                'lhr1',
                'pdx1',
                'sfo1',
                'sin1',
                'syd1',
                'yul1',
              ],
              { default: undefined },
            ),
          ),
        ),
        region: t.Optional(
          t.UnionEnum(
            [
              'arn1',
              'bom1',
              'cdg1',
              'cle1',
              'cpt1',
              'dub1',
              'fra1',
              'gru1',
              'hkg1',
              'hnd1',
              'iad1',
              'icn1',
              'kix1',
              'lhr1',
              'pdx1',
              'sfo1',
              'sin1',
              'syd1',
              'yul1',
            ],
            { default: undefined },
          ),
        ),
      }),
    ),
    security: t.Optional(
      t.Object({
        attackModeActiveUntil: t.Optional(t.Union([t.Number(), t.Null()])),
        attackModeEnabled: t.Optional(t.Union([t.Literal(false), t.Literal(true)])),
        attackModeUpdatedAt: t.Optional(t.Number()),
        botIdEnabled: t.Optional(t.Union([t.Literal(false), t.Literal(true)])),
        firewallBypassIps: t.Optional(t.Array(t.String())),
        firewallConfigVersion: t.Optional(t.Number()),
        firewallEnabled: t.Optional(t.Union([t.Literal(false), t.Literal(true)])),
        firewallSeawallEnabled: t.Optional(t.Union([t.Literal(false), t.Literal(true)])),
        firewallUpdatedAt: t.Optional(t.Number()),
        ja3Enabled: t.Optional(t.Union([t.Literal(false), t.Literal(true)])),
        ja4Enabled: t.Optional(t.Union([t.Literal(false), t.Literal(true)])),
        log_headers: t.Optional(t.Union([t.Array(t.String()), t.Literal('*')])),
        managedRules: t.Optional(
          t.Union([
            t.Object({
              ai_bots: t.Object({
                action: t.Optional(
                  t.UnionEnum(['challenge', 'deny', 'log'], { default: undefined }),
                ),
                active: t.Union([t.Literal(false), t.Literal(true)]),
              }),
              bot_filter: t.Object({
                action: t.Optional(
                  t.UnionEnum(['challenge', 'deny', 'log'], { default: undefined }),
                ),
                active: t.Union([t.Literal(false), t.Literal(true)]),
              }),
              owasp: t.Object({
                action: t.Optional(
                  t.UnionEnum(['challenge', 'deny', 'log'], { default: undefined }),
                ),
                active: t.Union([t.Literal(false), t.Literal(true)]),
              }),
              traffic_sources: t.Object({
                action: t.Optional(
                  t.UnionEnum(['challenge', 'deny', 'log'], { default: undefined }),
                ),
                active: t.Union([t.Literal(false), t.Literal(true)]),
              }),
              vercel_ruleset: t.Object({
                action: t.Optional(
                  t.UnionEnum(['challenge', 'deny', 'log'], { default: undefined }),
                ),
                active: t.Union([t.Literal(false), t.Literal(true)]),
              }),
            }),
            t.Null(),
          ]),
        ),
        pageIntegrityEnabled: t.Optional(
          t.Union([t.Literal(false), t.Literal(true)], {
            description:
              'Whether Page Integrity is enabled for this project. Used by the metadata service to gate DynamoDB lookups against the page-integrity-inventory table.',
          }),
        ),
        rulesets: t.Optional(
          t.Record(
            t.String(),
            t.Object({
              action: t.UnionEnum(
                ['allow', 'bypass', 'challenge', 'deny', 'log', 'rate_limit', 'redirect'],
                { default: undefined },
              ),
              actionDuration: t.Optional(t.Union([t.String(), t.Null()])),
              bypassSystem: t.Optional(
                t.Union([t.Union([t.Literal(false), t.Literal(true), t.Null()]), t.Null()]),
              ),
              logHeaders: t.Optional(t.Union([t.Array(t.String()), t.Literal('*')])),
              rateLimit: t.Optional(
                t.Union([
                  t.Object({
                    action: t.Optional(
                      t.Union([
                        t.Union([
                          t.Literal('challenge'),
                          t.Literal('deny'),
                          t.Literal('log'),
                          t.Literal('rate_limit'),
                          t.Null(),
                        ]),
                        t.Null(),
                      ]),
                    ),
                    algo: t.UnionEnum(['fixed_window', 'token_bucket'], { default: undefined }),
                    keys: t.Array(t.String()),
                    limit: t.Number(),
                    window: t.Number(),
                  }),
                  t.Null(),
                ]),
              ),
              redirect: t.Optional(
                t.Union([
                  t.Object({
                    location: t.String(),
                    permanent: t.Union([t.Literal(false), t.Literal(true)]),
                  }),
                  t.Null(),
                ]),
              ),
            }),
          ),
        ),
      }),
    ),
    serverlessFunctionZeroConfigFailover: t.Optional(t.Union([t.Literal(false), t.Literal(true)])),
    services: t.Optional(
      t.Array(
        t.Object({
          framework: t.Optional(
            t.UnionEnum(
              [
                'actix-web',
                'angular',
                'ash',
                'astro',
                'axum',
                'blitzjs',
                'brunch',
                'bun',
                'container',
                'create-react-app',
                'django',
                'docusaurus',
                'docusaurus-2',
                'dojo',
                'eleventy',
                'elysia',
                'ember',
                'eve',
                'express',
                'factory-eve',
                'fastapi',
                'fasthtml',
                'fastify',
                'flask',
                'gatsby',
                'go',
                'gridsome',
                'h3',
                'hexo',
                'hono',
                'hugo',
                'hydrogen',
                'ionic-angular',
                'ionic-react',
                'jekyll',
                'koa',
                'mastra',
                'middleman',
                'nestjs',
                'nextjs',
                'nitro',
                'node',
                'nuxtjs',
                'parcel',
                'polymer',
                'preact',
                'python',
                'react-router',
                'redwoodjs',
                'remix',
                'ruby',
                'rust',
                'saber',
                'sanity',
                'sanity-v2',
                'sapper',
                'scully',
                'services',
                'solidstart',
                'solidstart-1',
                'stencil',
                'storybook',
                'svelte',
                'sveltekit',
                'sveltekit-1',
                'tanstack-start',
                'tanstack-start-lovable',
                'umijs',
                'vite',
                'vitepress',
                'vue',
                'vuepress',
                'xmcp',
                'zola',
              ],
              {
                description: 'Framework slug, when the service has one (omitted otherwise).',
                default: undefined,
              },
            ),
          ),
          runtime: t.Optional(
            t.String({
              description:
                "Generic runtime, e.g. 'node' | 'python' | 'go' | 'ruby' | 'rust' (Service.runtime). Omitted for static builds.",
            }),
          ),
          serviceName: t.String({
            description: 'Service name from the deployment (Service.name).',
          }),
          serviceType: t.Optional(
            t.UnionEnum(['cron', 'job', 'web', 'worker'], {
              description:
                'Service kind (Service.type). Omitted for schemas that do not define one.',
              default: undefined,
            }),
          ),
        }),
      ),
    ),
    skewProtectionAllowedDomains: t.Optional(t.Array(t.String())),
    skewProtectionBoundaryAt: t.Optional(t.Number()),
    skewProtectionMaxAge: t.Optional(t.Number()),
    skipGitConnectDuringLink: t.Optional(t.Union([t.Literal(false), t.Literal(true)])),
    sourceFilesOutsideRootDirectory: t.Optional(t.Union([t.Literal(false), t.Literal(true)])),
    speedInsights: t.Optional(
      t.Object({
        canceledAt: t.Optional(t.Number()),
        dataReceivedAt: t.Optional(
          t.Number({
            description:
              'When the first free (not Speed Insights Plus) production data point was observed, in ms. Set once by subscriber-analytics-events; projects that already had data before this field shipped get it backfilled on their next batch, so it reads "first free data point observed", not necessarily "first ever".',
          }),
        ),
        disabledAt: t.Optional(t.Number()),
        enabledAt: t.Optional(t.Number()),
        hasData: t.Optional(t.Union([t.Literal(false), t.Literal(true)])),
        id: t.String(),
        paidAt: t.Optional(t.Number()),
      }),
    ),
    ssoProtection: t.Optional(
      t.Union([
        t.Object({
          april2026SecurityIncidentMigrationAppliedFrom: t.Optional(
            t.Union([
              t.Union([
                t.Literal('all'),
                t.Literal('all_except_custom_domains'),
                t.Literal('preview'),
                t.Literal('prod_deployment_urls_and_all_previews'),
                t.Null(),
              ]),
              t.Null(),
            ]),
          ),
          cve55182MigrationAppliedFrom: t.Optional(
            t.Union([
              t.Union([
                t.Literal('all'),
                t.Literal('all_except_custom_domains'),
                t.Literal('preview'),
                t.Literal('prod_deployment_urls_and_all_previews'),
                t.Null(),
              ]),
              t.Null(),
            ]),
          ),
          deploymentType: t.UnionEnum(
            [
              'all',
              'all_except_custom_domains',
              'preview',
              'prod_deployment_urls_and_all_previews',
            ],
            { default: undefined },
          ),
        }),
        t.Null(),
      ]),
    ),
    staticIps: t.Optional(
      t.Object({
        builds: t.Union([t.Literal(false), t.Literal(true)]),
        enabled: t.Union([t.Literal(false), t.Literal(true)]),
        regions: t.Array(t.String()),
      }),
    ),
    targets: t.Optional(
      t.Record(
        t.String(),
        t.Union([
          t.Object({
            alias: t.Optional(t.Array(t.String())),
            aliasAssigned: t.Optional(
              t.Union([
                t.Union([t.Number(), t.Union([t.Literal(false), t.Literal(true)])]),
                t.Null(),
              ]),
            ),
            aliasError: t.Optional(
              t.Union([t.Object({ code: t.String(), message: t.String() }), t.Null()]),
            ),
            aliasFinal: t.Optional(t.Union([t.String(), t.Null()])),
            automaticAliases: t.Optional(t.Array(t.String())),
            branchMatcher: t.Optional(
              t.Object({
                pattern: t.String({ description: 'The pattern to match against branch names' }),
                type: t.UnionEnum(['endsWith', 'equals', 'startsWith'], {
                  description: 'The type of matching to perform',
                  default: undefined,
                }),
              }),
            ),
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
              t.UnionEnum(['canceled', 'failed', 'skipped', 'succeeded'], { default: undefined }),
            ),
            checksState: t.Optional(
              t.UnionEnum(['completed', 'registered', 'running'], { default: undefined }),
            ),
            connectBuildsEnabled: t.Optional(t.Union([t.Literal(false), t.Literal(true)])),
            connectConfigurationId: t.Optional(t.String()),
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
            deletedAt: t.Optional(t.Number()),
            deploymentHostname: t.String(),
            forced: t.Optional(t.Union([t.Literal(false), t.Literal(true)])),
            id: t.String(),
            meta: t.Optional(t.Record(t.String(), t.String())),
            monorepoManager: t.Optional(t.Union([t.String(), t.Null()])),
            name: t.String(),
            oidcTokenClaims: t.Optional(
              t.Object({
                aud: t.String(),
                custom_environment_id: t.Optional(t.String()),
                deployment_id: t.Optional(t.String()),
                environment: t.String(),
                iss: t.String(),
                mfe_group_ids: t.Optional(t.Array(t.String())),
                owner: t.String(),
                owner_id: t.String(),
                plan: t.Optional(t.String()),
                project: t.String(),
                project_id: t.String(),
                scope: t.String(),
                sub: t.String(),
              }),
            ),
            plan: t.UnionEnum(['enterprise', 'hobby', 'pro'], { default: undefined }),
            previewCommentsEnabled: t.Optional(
              t.Union([t.Literal(false), t.Literal(true)], {
                example: false,
                description: 'Whether or not preview comments are enabled for the deployment',
              }),
            ),
            private: t.Union([t.Literal(false), t.Literal(true)]),
            readyAt: t.Optional(t.Number()),
            readyState: t.UnionEnum(
              ['BLOCKED', 'BUILDING', 'CANCELED', 'ERROR', 'INITIALIZING', 'QUEUED', 'READY'],
              { default: undefined },
            ),
            readySubstate: t.Optional(
              t.UnionEnum(['PROMOTED', 'ROLLING', 'STAGED'], { default: undefined }),
            ),
            requestedAt: t.Optional(t.Number()),
            target: t.Optional(t.Union([t.String(), t.Null()])),
            teamId: t.Optional(t.Union([t.String(), t.Null()])),
            type: t.Literal('LAMBDAS'),
            url: t.String(),
            userId: t.Optional(
              t.String({
                description:
                  'Present for user creators; omitted for app/integration/system creators.',
              }),
            ),
            withCache: t.Optional(t.Union([t.Literal(false), t.Literal(true)])),
          }),
          t.Null(),
        ]),
      ),
    ),
    tier: t.Optional(t.UnionEnum(['critical', 'priority'], { default: undefined })),
    tracing: t.Optional(
      t.Object({
        domains: t.Optional(t.String()),
        ignorePaths: t.Optional(t.Array(t.String())),
        samplingRules: t.Optional(
          t.Array(
            t.Object({
              destination: t.Optional(
                t.UnionEnum(['external', 'internal'], {
                  description:
                    "Which tracing destination this rule applies to. `internal` is the hidden Vercel production-tracing drain (internal delivery); `external` is any customer-configured drain. Derived from the owning drain's delivery type when project tracing is computed; absent on configs persisted before this field existed.",
                  default: undefined,
                }),
              ),
              env: t.Optional(t.UnionEnum(['preview', 'production'], { default: undefined })),
              rate: t.Number(),
              requestPath: t.Optional(t.String()),
            }),
          ),
        ),
      }),
    ),
    transferCompletedAt: t.Optional(t.Number()),
    transferredFromAccountId: t.Optional(t.String()),
    transferStartedAt: t.Optional(t.Number()),
    transferToAccountId: t.Optional(t.String()),
    trustedIps: t.Optional(
      t.Union([
        t.Union([
          t.Object({
            addresses: t.Array(t.Object({ note: t.Optional(t.String()), value: t.String() })),
            deploymentType: t.UnionEnum(
              [
                'all',
                'all_except_custom_domains',
                'preview',
                'prod_deployment_urls_and_all_previews',
                'production',
              ],
              { default: undefined },
            ),
            protectionMode: t.UnionEnum(['additional', 'exclusive'], { default: undefined }),
          }),
          t.Object({
            deploymentType: t.UnionEnum(
              [
                'all',
                'all_except_custom_domains',
                'preview',
                'prod_deployment_urls_and_all_previews',
                'production',
              ],
              { default: undefined },
            ),
          }),
        ]),
        t.Null(),
      ]),
    ),
    trustedSources: t.Optional(
      t.Union([
        t.Object({
          enableVercelCiSameRepository: t.Optional(
            t.Union([t.Literal(false), t.Literal(true)], {
              description:
                "Allow same-team Vercel CI access to preview and production deployments built from the CI run's repository, using the deployment source rather than the current project repository link. Defaults to enabled when not stored; omitted or null Trusted Sources updates preserve the stored value.",
            }),
          ),
          oidcProviders: t.Optional(
            t.Record(
              t.String(),
              t.Array(
                t.Object({
                  to: t.Union([
                    t.Object(
                      {
                        preset: t.Optional(t.Literal('all-custom')),
                        slugs: t.Array(t.String(), {
                          description:
                            'System environment slugs (`production`, `preview`) and/or custom environment slugs defined on the referenced project.',
                        }),
                      },
                      {
                        description: 'The target envs on the current project that may be accessed.',
                      },
                    ),
                    t.Object(
                      {
                        preset: t.Literal('all-custom'),
                        slugs: t.Optional(
                          t.Array(t.String(), {
                            description:
                              'System environment slugs (`production`, `preview`) and/or custom environment slugs defined on the referenced project.',
                          }),
                        ),
                      },
                      {
                        description: 'The target envs on the current project that may be accessed.',
                      },
                    ),
                  ]),
                  claims: t.Record(t.String(), t.Array(t.String())),
                  label: t.Optional(t.String()),
                }),
              ),
            ),
          ),
          projects: t.Optional(
            t.Record(
              t.String(),
              t.Object({
                customAllow: t.Optional(
                  t.Array(
                    t.Object(
                      {
                        from: t.Union([
                          t.Object(
                            {
                              preset: t.Optional(t.Literal('all-custom')),
                              slugs: t.Array(t.String(), {
                                description:
                                  'System environment slugs (`production`, `preview`) and/or custom environment slugs defined on the referenced project.',
                              }),
                            },
                            {
                              description:
                                'The source envs on the trusted project that are allowed to access `to`.',
                            },
                          ),
                          t.Object(
                            {
                              preset: t.Literal('all-custom'),
                              slugs: t.Optional(
                                t.Array(t.String(), {
                                  description:
                                    'System environment slugs (`production`, `preview`) and/or custom environment slugs defined on the referenced project.',
                                }),
                              ),
                            },
                            {
                              description:
                                'The source envs on the trusted project that are allowed to access `to`.',
                            },
                          ),
                        ]),
                        to: t.Union([
                          t.Object(
                            {
                              preset: t.Optional(t.Literal('all-custom')),
                              slugs: t.Array(t.String(), {
                                description:
                                  'System environment slugs (`production`, `preview`) and/or custom environment slugs defined on the referenced project.',
                              }),
                            },
                            {
                              description:
                                'The target envs on the current project that may be accessed.',
                            },
                          ),
                          t.Object(
                            {
                              preset: t.Literal('all-custom'),
                              slugs: t.Optional(
                                t.Array(t.String(), {
                                  description:
                                    'System environment slugs (`production`, `preview`) and/or custom environment slugs defined on the referenced project.',
                                }),
                              ),
                            },
                            {
                              description:
                                'The target envs on the current project that may be accessed.',
                            },
                          ),
                        ]),
                      },
                      {
                        description:
                          'Optional overrides for the default same-env-by-slug matching. Provide explicit rules to allow cross-env access or presets. An empty array denies all access and is only allowed for the current project.',
                      },
                    ),
                    {
                      description:
                        'Optional overrides for the default same-env-by-slug matching. Provide explicit rules to allow cross-env access or presets. An empty array denies all access and is only allowed for the current project.',
                    },
                  ),
                ),
                label: t.Optional(t.String()),
              }),
            ),
          ),
        }),
        t.Null(),
      ]),
    ),
    updatedAt: t.Optional(t.Number()),
    usageStatus: t.Optional(
      t.Object({
        bypassThrottleUntil: t.Optional(
          t.Number({
            description:
              'Timestamp until which throttling is bypassed (project pays list rates for overage).',
          }),
        ),
        exceededAllowanceUntil: t.Optional(
          t.Number({
            description: 'Timestamp until which the project has exceeded its CDN allowance.',
          }),
        ),
        kind: t.Literal('flat', {
          description: "Billing mode. Always 'flat' for flat-rate projects.",
        }),
        teamThrottled: t.Optional(
          t.Union([t.Literal(false), t.Literal(true)], {
            description:
              'Synced from `team.billing.usageStatus.throttled`. When `true`, the team has throttled all of its projects regardless of `throttled`. The effective throttle the CDN enforces is `throttled || teamThrottled`.',
          }),
        ),
        throttled: t.Optional(
          t.Union([t.Literal(false), t.Literal(true)], {
            description:
              'Per-project throttle, set explicitly for this project (e.g. via the per-project Flat Rate CDN endpoint).',
          }),
        ),
      }),
    ),
    v0: t.Optional(t.Union([t.Literal(false), t.Literal(true)])),
    v0Created: t.Optional(t.Union([t.Literal(false), t.Literal(true)])),
    vercelFlags: t.Optional(
      t.Object({
        enabledAt: t.Optional(
          t.Number({
            description:
              "When Flags were enabled for the project, taken from the Flags settings row's `createdAt`. Recorded by `@api/api-feature-flags` on flags sync.",
          }),
        ),
      }),
    ),
    webAnalytics: t.Optional(
      t.Object({
        canceledAt: t.Optional(t.Number()),
        disabledAt: t.Optional(t.Number()),
        enabledAt: t.Optional(t.Number()),
        hasData: t.Optional(t.Literal(true)),
        id: t.String(),
      }),
    ),
  }),
  getProjectsByIdOrNameCustomEnvironmentsParams: t.Object({
    idOrName: t.String({ description: 'The unique project identifier or the project name' }),
  }),
  getProjectsByIdOrNameCustomEnvironmentsQuery: t.Object({
    gitBranch: t.Optional(
      t.String({ description: 'Fetch custom environments for a specific git branch' }),
    ),
    teamId: t.Optional(t.String({ example: 'team_1a2b3c4d5e6f7g8h9i0j1k2l' })),
    slug: t.Optional(t.String({ example: 'my-team-url-slug' })),
  }),
  getProjectsByIdOrNameCustomEnvironmentsResponse200: t.Object({
    accountLimit: t.Object(
      { total: t.Number() },
      {
        description:
          "The maximum number of custom environments allowed either by the team's plan type or a custom override.",
      },
    ),
    environments: t.Array(
      t.Object({
        branchMatcher: t.Optional(
          t.Object(
            {
              pattern: t.String({ description: 'The pattern to match against branch names' }),
              type: t.UnionEnum(['endsWith', 'equals', 'startsWith'], {
                description: 'The type of matching to perform',
                default: undefined,
              }),
            },
            { description: 'Configuration for matching git branches to this environment' },
          ),
        ),
        createdAt: t.Number({ description: 'Timestamp when the environment was created' }),
        currentDeploymentAliases: t.Optional(
          t.Array(t.String(), { description: 'List of aliases for the current deployment' }),
        ),
        description: t.Optional(
          t.String({ description: "Optional description of the environment's purpose" }),
        ),
        domains: t.Optional(
          t.Array(
            t.Object(
              {
                apexName: t.String(),
                createdAt: t.Optional(t.Number()),
                customEnvironmentId: t.Optional(t.Union([t.String(), t.Null()])),
                gitBranch: t.Optional(t.Union([t.String(), t.Null()])),
                name: t.String(),
                projectId: t.String(),
                redirect: t.Optional(t.Union([t.String(), t.Null()])),
                redirectStatusCode: t.Optional(
                  t.Union([
                    t.Union([
                      t.Literal(301),
                      t.Literal(302),
                      t.Literal(307),
                      t.Literal(308),
                      t.Null(),
                    ]),
                    t.Null(),
                  ]),
                ),
                updatedAt: t.Optional(t.Number()),
                verification: t.Optional(
                  t.Array(
                    t.Object(
                      {
                        domain: t.String(),
                        reason: t.String(),
                        type: t.String(),
                        value: t.String(),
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
                verified: t.Union([t.Literal(false), t.Literal(true)], {
                  description:
                    '`true` if the domain is verified for use with the project. If `false` it will not be used as an alias on this project until the challenge in `verification` is completed.',
                }),
              },
              { description: 'List of domains associated with this environment' },
            ),
            { description: 'List of domains associated with this environment' },
          ),
        ),
        id: t.String({
          description: 'Unique identifier for the custom environment (format: env_*)',
        }),
        slug: t.String({ description: 'URL-friendly name of the environment' }),
        type: t.UnionEnum(['development', 'preview', 'production'], {
          description: 'The type of environment (production, preview, or development)',
          default: undefined,
        }),
        updatedAt: t.Number({ description: 'Timestamp when the environment was last updated' }),
      }),
    ),
  }),
  createCustomEnvironmentParams: t.Object({
    idOrName: t.String({ description: 'The unique project identifier or the project name' }),
  }),
  createCustomEnvironmentQuery: t.Object({
    teamId: t.Optional(t.String({ example: 'team_1a2b3c4d5e6f7g8h9i0j1k2l' })),
    slug: t.Optional(t.String({ example: 'my-team-url-slug' })),
  }),
  createCustomEnvironmentBody: t.Object({
    slug: t.Optional(
      t.String({ maxLength: 32, description: 'The slug of the custom environment to create.' }),
    ),
    description: t.Optional(
      t.String({
        maxLength: 256,
        description: 'Description of the custom environment. This is optional.',
      }),
    ),
    branchMatcher: t.Optional(
      t.Object(
        {
          type: t.UnionEnum(['equals', 'startsWith', 'endsWith'], {
            description: 'Type of matcher. One of "equals", "startsWith", or "endsWith".',
            default: undefined,
          }),
          pattern: t.String({ maxLength: 100, description: 'Git branch name or portion thereof.' }),
        },
        { description: 'How we want to determine a matching branch. This is optional.' },
      ),
    ),
    copyEnvVarsFrom: t.Optional(
      t.String({ description: 'Where to copy environment variables from. This is optional.' }),
    ),
  }),
  createCustomEnvironmentResponse201: t.Object(
    {
      branchMatcher: t.Optional(
        t.Object(
          {
            pattern: t.String({ description: 'The pattern to match against branch names' }),
            type: t.UnionEnum(['endsWith', 'equals', 'startsWith'], {
              description: 'The type of matching to perform',
              default: undefined,
            }),
          },
          { description: 'Configuration for matching git branches to this environment' },
        ),
      ),
      createdAt: t.Number({ description: 'Timestamp when the environment was created' }),
      currentDeploymentAliases: t.Optional(
        t.Array(t.String(), { description: 'List of aliases for the current deployment' }),
      ),
      description: t.Optional(
        t.String({ description: "Optional description of the environment's purpose" }),
      ),
      domains: t.Optional(
        t.Array(
          t.Object(
            {
              apexName: t.String(),
              createdAt: t.Optional(t.Number()),
              customEnvironmentId: t.Optional(t.Union([t.String(), t.Null()])),
              gitBranch: t.Optional(t.Union([t.String(), t.Null()])),
              name: t.String(),
              projectId: t.String(),
              redirect: t.Optional(t.Union([t.String(), t.Null()])),
              redirectStatusCode: t.Optional(
                t.Union([
                  t.Union([
                    t.Literal(301),
                    t.Literal(302),
                    t.Literal(307),
                    t.Literal(308),
                    t.Null(),
                  ]),
                  t.Null(),
                ]),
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
              verified: t.Union([t.Literal(false), t.Literal(true)], {
                description:
                  '`true` if the domain is verified for use with the project. If `false` it will not be used as an alias on this project until the challenge in `verification` is completed.',
              }),
            },
            { description: 'List of domains associated with this environment' },
          ),
          { description: 'List of domains associated with this environment' },
        ),
      ),
      id: t.String({ description: 'Unique identifier for the custom environment (format: env_*)' }),
      slug: t.String({ description: 'URL-friendly name of the environment' }),
      type: t.UnionEnum(['development', 'preview', 'production'], {
        description: 'The type of environment (production, preview, or development)',
        default: undefined,
      }),
      updatedAt: t.Number({ description: 'Timestamp when the environment was last updated' }),
    },
    { description: 'Internal representation of a custom environment with all required properties' },
  ),
  getCustomEnvironmentParams: t.Object({
    idOrName: t.String({ description: 'The unique project identifier or the project name' }),
    environmentSlugOrId: t.String({
      description: 'The unique custom environment identifier within the project',
    }),
  }),
  getCustomEnvironmentQuery: t.Object({
    teamId: t.Optional(t.String({ example: 'team_1a2b3c4d5e6f7g8h9i0j1k2l' })),
    slug: t.Optional(t.String({ example: 'my-team-url-slug' })),
  }),
  getCustomEnvironmentResponse200: t.Object(
    {
      branchMatcher: t.Optional(
        t.Object(
          {
            pattern: t.String({ description: 'The pattern to match against branch names' }),
            type: t.UnionEnum(['endsWith', 'equals', 'startsWith'], {
              description: 'The type of matching to perform',
              default: undefined,
            }),
          },
          { description: 'Configuration for matching git branches to this environment' },
        ),
      ),
      createdAt: t.Number({ description: 'Timestamp when the environment was created' }),
      currentDeploymentAliases: t.Optional(
        t.Array(t.String(), { description: 'List of aliases for the current deployment' }),
      ),
      description: t.Optional(
        t.String({ description: "Optional description of the environment's purpose" }),
      ),
      domains: t.Optional(
        t.Array(
          t.Object(
            {
              apexName: t.String(),
              createdAt: t.Optional(t.Number()),
              customEnvironmentId: t.Optional(t.Union([t.String(), t.Null()])),
              gitBranch: t.Optional(t.Union([t.String(), t.Null()])),
              name: t.String(),
              projectId: t.String(),
              redirect: t.Optional(t.Union([t.String(), t.Null()])),
              redirectStatusCode: t.Optional(
                t.Union([
                  t.Union([
                    t.Literal(301),
                    t.Literal(302),
                    t.Literal(307),
                    t.Literal(308),
                    t.Null(),
                  ]),
                  t.Null(),
                ]),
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
              verified: t.Union([t.Literal(false), t.Literal(true)], {
                description:
                  '`true` if the domain is verified for use with the project. If `false` it will not be used as an alias on this project until the challenge in `verification` is completed.',
              }),
            },
            { description: 'List of domains associated with this environment' },
          ),
          { description: 'List of domains associated with this environment' },
        ),
      ),
      id: t.String({ description: 'Unique identifier for the custom environment (format: env_*)' }),
      slug: t.String({ description: 'URL-friendly name of the environment' }),
      type: t.UnionEnum(['development', 'preview', 'production'], {
        description: 'The type of environment (production, preview, or development)',
        default: undefined,
      }),
      updatedAt: t.Number({ description: 'Timestamp when the environment was last updated' }),
    },
    { description: 'Internal representation of a custom environment with all required properties' },
  ),
  removeCustomEnvironmentParams: t.Object({
    idOrName: t.String({ description: 'The unique project identifier or the project name' }),
    environmentSlugOrId: t.String({
      description: 'The unique custom environment identifier within the project',
    }),
  }),
  removeCustomEnvironmentQuery: t.Object({
    teamId: t.Optional(t.String({ example: 'team_1a2b3c4d5e6f7g8h9i0j1k2l' })),
    slug: t.Optional(t.String({ example: 'my-team-url-slug' })),
  }),
  removeCustomEnvironmentBody: t.Object({
    deleteUnassignedEnvironmentVariables: t.Optional(
      t.Boolean({
        description: 'Delete Environment Variables that are not assigned to any environments.',
      }),
    ),
  }),
  removeCustomEnvironmentResponse200: t.Object(
    {
      branchMatcher: t.Optional(
        t.Object(
          {
            pattern: t.String({ description: 'The pattern to match against branch names' }),
            type: t.UnionEnum(['endsWith', 'equals', 'startsWith'], {
              description: 'The type of matching to perform',
              default: undefined,
            }),
          },
          { description: 'Configuration for matching git branches to this environment' },
        ),
      ),
      createdAt: t.Number({ description: 'Timestamp when the environment was created' }),
      currentDeploymentAliases: t.Optional(
        t.Array(t.String(), { description: 'List of aliases for the current deployment' }),
      ),
      description: t.Optional(
        t.String({ description: "Optional description of the environment's purpose" }),
      ),
      domains: t.Optional(
        t.Array(
          t.Object(
            {
              apexName: t.String(),
              createdAt: t.Optional(t.Number()),
              customEnvironmentId: t.Optional(t.Union([t.String(), t.Null()])),
              gitBranch: t.Optional(t.Union([t.String(), t.Null()])),
              name: t.String(),
              projectId: t.String(),
              redirect: t.Optional(t.Union([t.String(), t.Null()])),
              redirectStatusCode: t.Optional(
                t.Union([
                  t.Union([
                    t.Literal(301),
                    t.Literal(302),
                    t.Literal(307),
                    t.Literal(308),
                    t.Null(),
                  ]),
                  t.Null(),
                ]),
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
              verified: t.Union([t.Literal(false), t.Literal(true)], {
                description:
                  '`true` if the domain is verified for use with the project. If `false` it will not be used as an alias on this project until the challenge in `verification` is completed.',
              }),
            },
            { description: 'List of domains associated with this environment' },
          ),
          { description: 'List of domains associated with this environment' },
        ),
      ),
      id: t.String({ description: 'Unique identifier for the custom environment (format: env_*)' }),
      slug: t.String({ description: 'URL-friendly name of the environment' }),
      type: t.UnionEnum(['development', 'preview', 'production'], {
        description: 'The type of environment (production, preview, or development)',
        default: undefined,
      }),
      updatedAt: t.Number({ description: 'Timestamp when the environment was last updated' }),
    },
    { description: 'Internal representation of a custom environment with all required properties' },
  ),
  updateCustomEnvironmentParams: t.Object({
    idOrName: t.String({ description: 'The unique project identifier or the project name' }),
    environmentSlugOrId: t.String({
      description: 'The unique custom environment identifier within the project',
    }),
  }),
  updateCustomEnvironmentQuery: t.Object({
    teamId: t.Optional(t.String({ example: 'team_1a2b3c4d5e6f7g8h9i0j1k2l' })),
    slug: t.Optional(t.String({ example: 'my-team-url-slug' })),
  }),
  updateCustomEnvironmentBody: t.Object({
    slug: t.Optional(
      t.String({ maxLength: 32, description: 'The slug of the custom environment.' }),
    ),
    description: t.Optional(
      t.String({
        maxLength: 256,
        description: 'Description of the custom environment. This is optional.',
      }),
    ),
    branchMatcher: t.Optional(
      t.Union([
        t.Object(
          {
            type: t.UnionEnum(['equals', 'startsWith', 'endsWith'], {
              description: 'Type of matcher. One of "equals", "startsWith", or "endsWith".',
              default: undefined,
            }),
            pattern: t.String({
              maxLength: 100,
              description: 'Git branch name or portion thereof.',
            }),
          },
          { description: 'How we want to determine a matching branch. This is optional.' },
        ),
        t.Null(),
      ]),
    ),
  }),
  updateCustomEnvironmentResponse200: t.Object(
    {
      branchMatcher: t.Optional(
        t.Object(
          {
            pattern: t.String({ description: 'The pattern to match against branch names' }),
            type: t.UnionEnum(['endsWith', 'equals', 'startsWith'], {
              description: 'The type of matching to perform',
              default: undefined,
            }),
          },
          { description: 'Configuration for matching git branches to this environment' },
        ),
      ),
      createdAt: t.Number({ description: 'Timestamp when the environment was created' }),
      currentDeploymentAliases: t.Optional(
        t.Array(t.String(), { description: 'List of aliases for the current deployment' }),
      ),
      description: t.Optional(
        t.String({ description: "Optional description of the environment's purpose" }),
      ),
      domains: t.Optional(
        t.Array(
          t.Object(
            {
              apexName: t.String(),
              createdAt: t.Optional(t.Number()),
              customEnvironmentId: t.Optional(t.Union([t.String(), t.Null()])),
              gitBranch: t.Optional(t.Union([t.String(), t.Null()])),
              name: t.String(),
              projectId: t.String(),
              redirect: t.Optional(t.Union([t.String(), t.Null()])),
              redirectStatusCode: t.Optional(
                t.Union([
                  t.Union([
                    t.Literal(301),
                    t.Literal(302),
                    t.Literal(307),
                    t.Literal(308),
                    t.Null(),
                  ]),
                  t.Null(),
                ]),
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
              verified: t.Union([t.Literal(false), t.Literal(true)], {
                description:
                  '`true` if the domain is verified for use with the project. If `false` it will not be used as an alias on this project until the challenge in `verification` is completed.',
              }),
            },
            { description: 'List of domains associated with this environment' },
          ),
          { description: 'List of domains associated with this environment' },
        ),
      ),
      id: t.String({ description: 'Unique identifier for the custom environment (format: env_*)' }),
      slug: t.String({ description: 'URL-friendly name of the environment' }),
      type: t.UnionEnum(['development', 'preview', 'production'], {
        description: 'The type of environment (production, preview, or development)',
        default: undefined,
      }),
      updatedAt: t.Number({ description: 'Timestamp when the environment was last updated' }),
    },
    { description: 'Internal representation of a custom environment with all required properties' },
  ),
  getProjectDomainsParams: t.Object({ idOrName: t.String() }),
  getProjectDomainsQuery: t.Object({
    production: t.Optional(
      t.UnionEnum(['true', 'false'], {
        description: 'Filters only production domains when set to `true`.',
        default: 'false',
      }),
    ),
    target: t.Optional(
      t.UnionEnum(['production', 'preview'], {
        description: 'Filters on the target of the domain. Can be either "production", "preview"',
        default: undefined,
      }),
    ),
    customEnvironmentId: t.Optional(
      t.String({
        example: 'env_123abc4567',
        description: 'The unique custom environment identifier within the project',
      }),
    ),
    gitBranch: t.Optional(t.String({ description: 'Filters domains based on specific branch.' })),
    redirects: t.Optional(
      t.UnionEnum(['true', 'false'], {
        description:
          'Excludes redirect project domains when "false". Includes redirect project domains when "true" (default).',
        default: 'true',
      }),
    ),
    redirect: t.Optional(
      t.String({
        example: 'example.com',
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
        example: 20,
        description: 'Maximum number of domains to list from a request (max 100).',
      }),
    ),
    since: t.Optional(
      t.Number({
        example: 1609499532000,
        description: 'Get domains created after this JavaScript timestamp.',
      }),
    ),
    until: t.Optional(
      t.Number({
        example: 1612264332000,
        description: 'Get domains created before this JavaScript timestamp.',
      }),
    ),
    order: t.Optional(
      t.UnionEnum(['ASC', 'DESC'], {
        description: 'Domains sort order by createdAt',
        default: 'DESC',
      }),
    ),
    teamId: t.Optional(t.String({ example: 'team_1a2b3c4d5e6f7g8h9i0j1k2l' })),
    slug: t.Optional(t.String({ example: 'my-team-url-slug' })),
  }),
  getProjectDomainsResponse200: t.Union([
    t.Object({
      domains: t.Array(
        t.Object({
          apexName: t.String(),
          createdAt: t.Optional(t.Number()),
          customEnvironmentId: t.Optional(t.Union([t.String(), t.Null()])),
          gitBranch: t.Optional(t.Union([t.String(), t.Null()])),
          name: t.String(),
          projectId: t.String(),
          redirect: t.Optional(t.Union([t.String(), t.Null()])),
          redirectStatusCode: t.Optional(
            t.Union([
              t.Union([t.Literal(301), t.Literal(302), t.Literal(307), t.Literal(308), t.Null()]),
              t.Null(),
            ]),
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
          verified: t.Union([t.Literal(false), t.Literal(true)], {
            description:
              '`true` if the domain is verified for use with the project. If `false` it will not be used as an alias on this project until the challenge in `verification` is completed.',
          }),
        }),
      ),
      pagination: t.Object({
        count: t.Number(),
        next: t.Union([t.Number(), t.Null()]),
        prev: t.Union([t.Number(), t.Null()]),
      }),
    }),
    t.Object({
      domains: t.Array(
        t.Object({
          apexName: t.String(),
          createdAt: t.Optional(t.Number()),
          customEnvironmentId: t.Optional(t.Union([t.String(), t.Null()])),
          gitBranch: t.Optional(t.Union([t.String(), t.Null()])),
          name: t.String(),
          projectId: t.String(),
          redirect: t.Optional(t.Union([t.String(), t.Null()])),
          redirectStatusCode: t.Optional(
            t.Union([
              t.Union([t.Literal(301), t.Literal(302), t.Literal(307), t.Literal(308), t.Null()]),
              t.Null(),
            ]),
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
          verified: t.Union([t.Literal(false), t.Literal(true)], {
            description:
              '`true` if the domain is verified for use with the project. If `false` it will not be used as an alias on this project until the challenge in `verification` is completed.',
          }),
        }),
      ),
      pagination: PaginationSchema,
    }),
  ]),
  getProjectDomainParams: t.Object({
    idOrName: t.String({ description: 'The unique project identifier or the project name' }),
    domain: t.String({ example: 'www.example.com', description: 'The project domain name' }),
  }),
  getProjectDomainQuery: t.Object({
    teamId: t.Optional(t.String({ example: 'team_1a2b3c4d5e6f7g8h9i0j1k2l' })),
    slug: t.Optional(t.String({ example: 'my-team-url-slug' })),
  }),
  getProjectDomainResponse200: t.Object({
    apexName: t.String(),
    createdAt: t.Optional(t.Number()),
    customEnvironmentId: t.Optional(t.Union([t.String(), t.Null()])),
    gitBranch: t.Optional(t.Union([t.String(), t.Null()])),
    name: t.String(),
    projectId: t.String(),
    redirect: t.Optional(t.Union([t.String(), t.Null()])),
    redirectStatusCode: t.Optional(
      t.Union([
        t.Union([t.Literal(301), t.Literal(302), t.Literal(307), t.Literal(308), t.Null()]),
        t.Null(),
      ]),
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
    verified: t.Union([t.Literal(false), t.Literal(true)], {
      description:
        '`true` if the domain is verified for use with the project. If `false` it will not be used as an alias on this project until the challenge in `verification` is completed.',
    }),
  }),
  removeProjectDomainParams: t.Object({
    idOrName: t.String({ description: 'The unique project identifier or the project name' }),
    domain: t.String({ example: 'www.example.com', description: 'The project domain name' }),
  }),
  removeProjectDomainQuery: t.Object({
    teamId: t.Optional(t.String({ example: 'team_1a2b3c4d5e6f7g8h9i0j1k2l' })),
    slug: t.Optional(t.String({ example: 'my-team-url-slug' })),
  }),
  removeProjectDomainBody: t.Object({
    removeRedirects: t.Optional(
      t.Boolean({
        description:
          'Whether to remove all domains from this project that redirect to the domain being removed.',
      }),
    ),
  }),
  removeProjectDomainResponse200: t.Object({}),
  updateProjectDomainParams: t.Object({
    idOrName: t.String({ description: 'The unique project identifier or the project name' }),
    domain: t.String({ example: 'www.example.com', description: 'The project domain name' }),
  }),
  updateProjectDomainQuery: t.Object({
    teamId: t.Optional(t.String({ example: 'team_1a2b3c4d5e6f7g8h9i0j1k2l' })),
    slug: t.Optional(t.String({ example: 'my-team-url-slug' })),
  }),
  updateProjectDomainBody: t.Object({
    gitBranch: t.Optional(
      t.Union([
        t.String({
          maxLength: 250,
          example: null,
          description: 'Git branch to link the project domain',
        }),
        t.Null(),
      ]),
    ),
    redirect: t.Optional(
      t.Union([
        t.String({ example: 'foobar.com', description: 'Target destination domain for redirect' }),
        t.Null(),
      ]),
    ),
    redirectStatusCode: t.Optional(
      t.Union([
        t.Union([t.Null(), t.Literal(301), t.Literal(302), t.Literal(307), t.Literal(308)], {
          example: 307,
          description: 'Status code for domain redirect',
        }),
        t.Null(),
      ]),
    ),
  }),
  updateProjectDomainResponse200: t.Object({
    apexName: t.String(),
    createdAt: t.Optional(t.Number()),
    customEnvironmentId: t.Optional(t.Union([t.String(), t.Null()])),
    gitBranch: t.Optional(t.Union([t.String(), t.Null()])),
    name: t.String(),
    projectId: t.String(),
    redirect: t.Optional(t.Union([t.String(), t.Null()])),
    redirectStatusCode: t.Optional(
      t.Union([
        t.Union([t.Literal(301), t.Literal(302), t.Literal(307), t.Literal(308), t.Null()]),
        t.Null(),
      ]),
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
    verified: t.Union([t.Literal(false), t.Literal(true)], {
      description:
        '`true` if the domain is verified for use with the project. If `false` it will not be used as an alias on this project until the challenge in `verification` is completed.',
    }),
  }),
  verifyProjectDomainParams: t.Object({
    idOrName: t.String({
      example: 'prj_12HKQaOmR5t5Uy6vdcQsNIiZgHGB',
      description: 'The unique project identifier or the project name',
    }),
    domain: t.String({ example: 'example.com', description: 'The domain name you want to verify' }),
  }),
  verifyProjectDomainQuery: t.Object({
    teamId: t.Optional(t.String({ example: 'team_1a2b3c4d5e6f7g8h9i0j1k2l' })),
    slug: t.Optional(t.String({ example: 'my-team-url-slug' })),
  }),
  verifyProjectDomainResponse200: t.Object({
    apexName: t.String(),
    createdAt: t.Optional(t.Number()),
    customEnvironmentId: t.Optional(t.Union([t.String(), t.Null()])),
    gitBranch: t.Optional(t.Union([t.String(), t.Null()])),
    name: t.String(),
    projectId: t.String(),
    redirect: t.Optional(t.Union([t.String(), t.Null()])),
    redirectStatusCode: t.Optional(
      t.Union([
        t.Union([t.Literal(301), t.Literal(302), t.Literal(307), t.Literal(308), t.Null()]),
        t.Null(),
      ]),
    ),
    updatedAt: t.Optional(t.Number()),
    verified: t.Union([t.Literal(false), t.Literal(true)], {
      description:
        '`true` if the domain is verified for use with the project. If `false` it will not be used as an alias on this project until the challenge in `verification` is completed.',
    }),
  }),
  removeProjectEnvParams: t.Object({
    idOrName: t.String({
      example: 'prj_XLKmu1DyR1eY7zq8UgeRKbA7yVLA',
      description: 'The unique project identifier or the project name',
    }),
    id: t.String({
      example: 'XMbOEya1gUUO1ir4',
      description: 'The unique environment variable identifier',
    }),
  }),
  removeProjectEnvQuery: t.Object({
    customEnvironmentId: t.Optional(
      t.String({
        example: 'env_123abc4567',
        description: 'The unique custom environment identifier within the project',
      }),
    ),
    teamId: t.Optional(t.String({ example: 'team_1a2b3c4d5e6f7g8h9i0j1k2l' })),
    slug: t.Optional(t.String({ example: 'my-team-url-slug' })),
  }),
  removeProjectEnvResponse200: t.Union([
    t.Array(
      t.Union([
        t.Object({
          comment: t.Optional(t.String()),
          configurationId: t.Optional(t.Union([t.String(), t.Null()])),
          contentHint: t.Optional(
            t.Union([
              t.Union([
                t.Object({ storeId: t.String(), type: t.Literal('redis-url') }),
                t.Object({ storeId: t.String(), type: t.Literal('redis-rest-api-url') }),
                t.Object({ storeId: t.String(), type: t.Literal('redis-rest-api-token') }),
                t.Object({
                  storeId: t.String(),
                  type: t.Literal('redis-rest-api-read-only-token'),
                }),
                t.Object({ storeId: t.String(), type: t.Literal('blob-read-write-token') }),
                t.Object({ storeId: t.String(), type: t.Literal('blob-store-id') }),
                t.Object({ storeId: t.String(), type: t.Literal('blob-webhook-public-key') }),
                t.Object({ storeId: t.String(), type: t.Literal('postgres-url') }),
                t.Object({ storeId: t.String(), type: t.Literal('postgres-url-non-pooling') }),
                t.Object({ storeId: t.String(), type: t.Literal('postgres-prisma-url') }),
                t.Object({ storeId: t.String(), type: t.Literal('postgres-user') }),
                t.Object({ storeId: t.String(), type: t.Literal('postgres-host') }),
                t.Object({ storeId: t.String(), type: t.Literal('postgres-password') }),
                t.Object({ storeId: t.String(), type: t.Literal('postgres-database') }),
                t.Object({ storeId: t.String(), type: t.Literal('postgres-url-no-ssl') }),
                t.Object({
                  integrationConfigurationId: t.String(),
                  integrationId: t.String(),
                  integrationProductId: t.String(),
                  storeId: t.String(),
                  type: t.Literal('integration-store-secret'),
                }),
                t.Object({ projectId: t.String(), type: t.Literal('flags-connection-string') }),
              ]),
              t.Null(),
            ]),
          ),
          createdAt: t.Optional(t.Number()),
          createdBy: t.Optional(t.Union([t.String(), t.Null()])),
          customEnvironmentIds: t.Optional(t.Array(t.String())),
          decrypted: t.Optional(t.Union([t.Literal(false), t.Literal(true)])),
          edgeConfigId: t.Optional(t.Union([t.String(), t.Null()])),
          edgeConfigTokenId: t.Optional(t.Union([t.String(), t.Null()])),
          gitBranch: t.Optional(t.String()),
          id: t.Optional(t.String()),
          internalContentHint: t.Optional(
            t.Union([
              t.Object(
                {
                  encryptedValue: t.String({
                    description:
                      'Contains the `value` of the env variable, encrypted with a special key to make decryption possible in the subscriber Lambda.',
                  }),
                  type: t.Literal('flags-secret'),
                },
                {
                  description: 'Similar to `contentHints`, but should not be exposed to the user.',
                },
              ),
              t.Null(),
            ]),
          ),
          key: t.String(),
          legacyValue: t.Optional(
            t.String({
              description:
                'Legacy now-encryption ciphertext, present after migration swaps value/vsmValue',
            }),
          ),
          sunsetSecretId: t.Optional(
            t.String({
              description:
                'This is used to identify variables that have been migrated from type secret to sensitive.',
            }),
          ),
          target: t.Optional(
            t.Union([
              t.Array(
                t.UnionEnum(['development', 'development', 'preview', 'preview', 'production'], {
                  default: undefined,
                }),
              ),
              t.UnionEnum(['production', 'preview', 'development'], { default: undefined }),
            ]),
          ),
          type: t.UnionEnum(['encrypted', 'plain', 'secret', 'sensitive', 'system'], {
            default: undefined,
          }),
          updatedAt: t.Optional(t.Number()),
          updatedBy: t.Optional(t.Union([t.String(), t.Null()])),
          value: t.String(),
          visibility: t.Optional(
            t.UnionEnum(['config', 'secret'], {
              description:
                'User-facing config/secret model. When set, authoritative for new code paths. Legacy rows omit this field and callers fall back to existing `type` behavior.',
              default: undefined,
            }),
          ),
        }),
        t.Null(),
      ]),
    ),
    t.Object({
      comment: t.Optional(t.String()),
      configurationId: t.Optional(t.Union([t.String(), t.Null()])),
      contentHint: t.Optional(
        t.Union([
          t.Union([
            t.Object({ storeId: t.String(), type: t.Literal('redis-url') }),
            t.Object({ storeId: t.String(), type: t.Literal('redis-rest-api-url') }),
            t.Object({ storeId: t.String(), type: t.Literal('redis-rest-api-token') }),
            t.Object({ storeId: t.String(), type: t.Literal('redis-rest-api-read-only-token') }),
            t.Object({ storeId: t.String(), type: t.Literal('blob-read-write-token') }),
            t.Object({ storeId: t.String(), type: t.Literal('blob-store-id') }),
            t.Object({ storeId: t.String(), type: t.Literal('blob-webhook-public-key') }),
            t.Object({ storeId: t.String(), type: t.Literal('postgres-url') }),
            t.Object({ storeId: t.String(), type: t.Literal('postgres-url-non-pooling') }),
            t.Object({ storeId: t.String(), type: t.Literal('postgres-prisma-url') }),
            t.Object({ storeId: t.String(), type: t.Literal('postgres-user') }),
            t.Object({ storeId: t.String(), type: t.Literal('postgres-host') }),
            t.Object({ storeId: t.String(), type: t.Literal('postgres-password') }),
            t.Object({ storeId: t.String(), type: t.Literal('postgres-database') }),
            t.Object({ storeId: t.String(), type: t.Literal('postgres-url-no-ssl') }),
            t.Object({
              integrationConfigurationId: t.String(),
              integrationId: t.String(),
              integrationProductId: t.String(),
              storeId: t.String(),
              type: t.Literal('integration-store-secret'),
            }),
            t.Object({ projectId: t.String(), type: t.Literal('flags-connection-string') }),
          ]),
          t.Null(),
        ]),
      ),
      createdAt: t.Optional(t.Number()),
      createdBy: t.Optional(t.Union([t.String(), t.Null()])),
      customEnvironmentIds: t.Optional(t.Array(t.String())),
      decrypted: t.Optional(t.Union([t.Literal(false), t.Literal(true)])),
      edgeConfigId: t.Optional(t.Union([t.String(), t.Null()])),
      edgeConfigTokenId: t.Optional(t.Union([t.String(), t.Null()])),
      gitBranch: t.Optional(t.String()),
      id: t.Optional(t.String()),
      internalContentHint: t.Optional(
        t.Union([
          t.Object(
            {
              encryptedValue: t.String({
                description:
                  'Contains the `value` of the env variable, encrypted with a special key to make decryption possible in the subscriber Lambda.',
              }),
              type: t.Literal('flags-secret'),
            },
            { description: 'Similar to `contentHints`, but should not be exposed to the user.' },
          ),
          t.Null(),
        ]),
      ),
      key: t.String(),
      legacyValue: t.Optional(
        t.String({
          description:
            'Legacy now-encryption ciphertext, present after migration swaps value/vsmValue',
        }),
      ),
      sunsetSecretId: t.Optional(
        t.String({
          description:
            'This is used to identify variables that have been migrated from type secret to sensitive.',
        }),
      ),
      system: t.Optional(t.Union([t.Literal(false), t.Literal(true)])),
      target: t.Optional(
        t.Union([
          t.Array(
            t.UnionEnum(['development', 'development', 'preview', 'preview', 'production'], {
              default: undefined,
            }),
          ),
          t.UnionEnum(['production', 'preview', 'development'], { default: undefined }),
        ]),
      ),
      type: t.UnionEnum(['encrypted', 'plain', 'secret', 'sensitive', 'system'], {
        default: undefined,
      }),
      updatedAt: t.Optional(t.Number()),
      updatedBy: t.Optional(t.Union([t.String(), t.Null()])),
      value: t.String(),
      visibility: t.Optional(
        t.UnionEnum(['config', 'secret'], {
          description:
            'User-facing config/secret model. When set, authoritative for new code paths. Legacy rows omit this field and callers fall back to existing `type` behavior.',
          default: undefined,
        }),
      ),
    }),
    t.Union([
      t.Object({
        comment: t.Optional(t.String()),
        configurationId: t.Optional(t.Union([t.String(), t.Null()])),
        contentHint: t.Optional(
          t.Union([
            t.Union([
              t.Object({ storeId: t.String(), type: t.Literal('redis-url') }),
              t.Object({ storeId: t.String(), type: t.Literal('redis-rest-api-url') }),
              t.Object({ storeId: t.String(), type: t.Literal('redis-rest-api-token') }),
              t.Object({ storeId: t.String(), type: t.Literal('redis-rest-api-read-only-token') }),
              t.Object({ storeId: t.String(), type: t.Literal('blob-read-write-token') }),
              t.Object({ storeId: t.String(), type: t.Literal('blob-store-id') }),
              t.Object({ storeId: t.String(), type: t.Literal('blob-webhook-public-key') }),
              t.Object({ storeId: t.String(), type: t.Literal('postgres-url') }),
              t.Object({ storeId: t.String(), type: t.Literal('postgres-url-non-pooling') }),
              t.Object({ storeId: t.String(), type: t.Literal('postgres-prisma-url') }),
              t.Object({ storeId: t.String(), type: t.Literal('postgres-user') }),
              t.Object({ storeId: t.String(), type: t.Literal('postgres-host') }),
              t.Object({ storeId: t.String(), type: t.Literal('postgres-password') }),
              t.Object({ storeId: t.String(), type: t.Literal('postgres-database') }),
              t.Object({ storeId: t.String(), type: t.Literal('postgres-url-no-ssl') }),
              t.Object({
                integrationConfigurationId: t.String(),
                integrationId: t.String(),
                integrationProductId: t.String(),
                storeId: t.String(),
                type: t.Literal('integration-store-secret'),
              }),
              t.Object({ projectId: t.String(), type: t.Literal('flags-connection-string') }),
            ]),
            t.Null(),
          ]),
        ),
        createdAt: t.Optional(t.Number()),
        createdBy: t.Optional(t.Union([t.String(), t.Null()])),
        customEnvironmentIds: t.Optional(t.Array(t.String())),
        decrypted: t.Optional(t.Union([t.Literal(false), t.Literal(true)])),
        edgeConfigId: t.Optional(t.Union([t.String(), t.Null()])),
        edgeConfigTokenId: t.Optional(t.Union([t.String(), t.Null()])),
        gitBranch: t.Optional(t.String()),
        id: t.Optional(t.String()),
        internalContentHint: t.Optional(
          t.Union([
            t.Object(
              {
                encryptedValue: t.String({
                  description:
                    'Contains the `value` of the env variable, encrypted with a special key to make decryption possible in the subscriber Lambda.',
                }),
                type: t.Literal('flags-secret'),
              },
              { description: 'Similar to `contentHints`, but should not be exposed to the user.' },
            ),
            t.Null(),
          ]),
        ),
        key: t.String(),
        legacyValue: t.Optional(
          t.String({
            description:
              'Legacy now-encryption ciphertext, present after migration swaps value/vsmValue',
          }),
        ),
        sunsetSecretId: t.Optional(
          t.String({
            description:
              'This is used to identify variables that have been migrated from type secret to sensitive.',
          }),
        ),
        target: t.Optional(
          t.Union([
            t.Array(
              t.UnionEnum(['development', 'development', 'preview', 'preview', 'production'], {
                default: undefined,
              }),
            ),
            t.UnionEnum(['production', 'preview', 'development'], { default: undefined }),
          ]),
        ),
        type: t.UnionEnum(['encrypted', 'plain', 'secret', 'sensitive', 'system'], {
          default: undefined,
        }),
        updatedAt: t.Optional(t.Number()),
        updatedBy: t.Optional(t.Union([t.String(), t.Null()])),
        value: t.String(),
        visibility: t.Optional(
          t.UnionEnum(['config', 'secret'], {
            description:
              'User-facing config/secret model. When set, authoritative for new code paths. Legacy rows omit this field and callers fall back to existing `type` behavior.',
            default: undefined,
          }),
        ),
      }),
      t.Null(),
    ]),
  ]),
  editProjectEnvParams: t.Object({
    idOrName: t.String({
      example: 'prj_XLKmu1DyR1eY7zq8UgeRKbA7yVLA',
      description: 'The unique project identifier or the project name',
    }),
    id: t.String({
      example: 'XMbOEya1gUUO1ir4',
      description: 'The unique environment variable identifier',
    }),
  }),
  editProjectEnvQuery: t.Object({
    teamId: t.Optional(t.String({ example: 'team_1a2b3c4d5e6f7g8h9i0j1k2l' })),
    slug: t.Optional(t.String({ example: 'my-team-url-slug' })),
  }),
  editProjectEnvBody: t.Object(
    {
      key: t.Optional(
        t.String({ example: 'GITHUB_APP_ID', description: 'The name of the environment variable' }),
      ),
      target: t.Optional(
        t.Array(t.UnionEnum(['production', 'preview', 'development'], { default: undefined }), {
          example: ['preview'],
          description: 'The target environment of the environment variable',
        }),
      ),
      gitBranch: t.Optional(
        t.Union([
          t.String({
            maxLength: 250,
            example: 'feature-1',
            description:
              'If defined, the git branch of the environment variable (must have target=preview)',
          }),
          t.Null(),
        ]),
      ),
      type: t.Optional(
        t.UnionEnum(['system', 'encrypted', 'plain', 'sensitive'], {
          example: 'plain',
          description: 'The type of environment variable',
          default: undefined,
        }),
      ),
      value: t.Optional(
        t.String({
          example: 'bkWIjbnxcvo78',
          description: 'The value of the environment variable',
        }),
      ),
      customEnvironmentIds: t.Optional(
        t.Array(t.String({ example: 'env_1234567890' }), {
          description: 'The custom environments that the environment variable should be synced to',
        }),
      ),
      comment: t.Optional(
        t.String({
          maxLength: 500,
          example: 'database connection string for production',
          description: 'A comment to add context on what this env var is for',
        }),
      ),
    },
    { additionalProperties: false },
  ),
  editProjectEnvResponse200: t.Union([
    t.Object({
      comment: t.Optional(t.String()),
      configurationId: t.Optional(t.Union([t.String(), t.Null()])),
      contentHint: t.Optional(
        t.Union([
          t.Union([
            t.Object({ storeId: t.String(), type: t.Literal('redis-url') }),
            t.Object({ storeId: t.String(), type: t.Literal('redis-rest-api-url') }),
            t.Object({ storeId: t.String(), type: t.Literal('redis-rest-api-token') }),
            t.Object({ storeId: t.String(), type: t.Literal('redis-rest-api-read-only-token') }),
            t.Object({ storeId: t.String(), type: t.Literal('blob-read-write-token') }),
            t.Object({ storeId: t.String(), type: t.Literal('blob-store-id') }),
            t.Object({ storeId: t.String(), type: t.Literal('blob-webhook-public-key') }),
            t.Object({ storeId: t.String(), type: t.Literal('postgres-url') }),
            t.Object({ storeId: t.String(), type: t.Literal('postgres-url-non-pooling') }),
            t.Object({ storeId: t.String(), type: t.Literal('postgres-prisma-url') }),
            t.Object({ storeId: t.String(), type: t.Literal('postgres-user') }),
            t.Object({ storeId: t.String(), type: t.Literal('postgres-host') }),
            t.Object({ storeId: t.String(), type: t.Literal('postgres-password') }),
            t.Object({ storeId: t.String(), type: t.Literal('postgres-database') }),
            t.Object({ storeId: t.String(), type: t.Literal('postgres-url-no-ssl') }),
            t.Object({
              integrationConfigurationId: t.String(),
              integrationId: t.String(),
              integrationProductId: t.String(),
              storeId: t.String(),
              type: t.Literal('integration-store-secret'),
            }),
            t.Object({ projectId: t.String(), type: t.Literal('flags-connection-string') }),
          ]),
          t.Null(),
        ]),
      ),
      createdAt: t.Optional(t.Number()),
      createdBy: t.Optional(t.Union([t.String(), t.Null()])),
      customEnvironmentIds: t.Optional(t.Array(t.String())),
      decrypted: t.Optional(t.Union([t.Literal(false), t.Literal(true)])),
      edgeConfigId: t.Optional(t.Union([t.String(), t.Null()])),
      edgeConfigTokenId: t.Optional(t.Union([t.String(), t.Null()])),
      gitBranch: t.Optional(t.String()),
      id: t.Optional(t.String()),
      internalContentHint: t.Optional(
        t.Union([
          t.Object(
            {
              encryptedValue: t.String({
                description:
                  'Contains the `value` of the env variable, encrypted with a special key to make decryption possible in the subscriber Lambda.',
              }),
              type: t.Literal('flags-secret'),
            },
            { description: 'Similar to `contentHints`, but should not be exposed to the user.' },
          ),
          t.Null(),
        ]),
      ),
      key: t.String(),
      legacyValue: t.Optional(
        t.String({
          description:
            'Legacy now-encryption ciphertext, present after migration swaps value/vsmValue',
        }),
      ),
      sunsetSecretId: t.Optional(
        t.String({
          description:
            'This is used to identify variables that have been migrated from type secret to sensitive.',
        }),
      ),
      target: t.Optional(
        t.Union([
          t.Array(
            t.UnionEnum(['development', 'development', 'preview', 'preview', 'production'], {
              default: undefined,
            }),
          ),
          t.UnionEnum(['development', 'development', 'preview', 'preview', 'production'], {
            default: undefined,
          }),
        ]),
      ),
      type: t.UnionEnum(['encrypted', 'plain', 'secret', 'sensitive', 'system'], {
        default: undefined,
      }),
      updatedAt: t.Optional(t.Number()),
      updatedBy: t.Optional(t.Union([t.String(), t.Null()])),
      value: t.String(),
      visibility: t.Optional(
        t.UnionEnum(['config', 'secret'], {
          description:
            'User-facing config/secret model. When set, authoritative for new code paths. Legacy rows omit this field and callers fall back to existing `type` behavior.',
          default: undefined,
        }),
      ),
    }),
    t.Null(),
  ]),
} as const

export type V9Model = { [k in keyof typeof V9Model]: UnwrapSchema<(typeof V9Model)[k]> }
