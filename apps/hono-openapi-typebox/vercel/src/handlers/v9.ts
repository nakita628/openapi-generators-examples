import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Type, Codec, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
import { Compile } from 'typebox/compile'
import { PaginationSchema, ACLActionSchema } from '../components'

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
    '/v9/domains/:domain/verification',
    describeRoute({
      description:
        'Get the TXT verification record needed to claim ownership of a domain for the authenticated team. The caller must add this TXT record to `_vercel.{domain}` in their DNS configuration, then call POST /domains/:domain/claim to complete the ownership transfer. Records expire at the returned expiresAt (at most 24 hours) or when ownership changes.',
      operationId: 'getDomainVerificationRecord',
      security: [{ bearerToken: [] }],
      summary: 'Get Domain Verification Record',
      tags: ['domains'],
      responses: {
        '200': {
          description: 'Returns the TXT record needed to verify domain ownership.',
          content: {
            'application/json': {
              schema: resolver(
                toStandardSchemaV1(
                  Type.Object({
                    expiresAt: Type.Number(),
                    txtRecord: Type.String(),
                    verificationDomain: Type.String(),
                  }),
                ),
              ),
            },
          },
        },
        '400': { description: 'One of the provided values in the request query is invalid.' },
        '401': { description: 'The request is not authorized.' },
        '403': { description: 'You do not have permission to access this resource.' },
        '404': { description: '' },
        '409': { description: '' },
        '410': { description: '' },
      },
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          domain: Type.String({
            description: 'The domain name to get the verification record for',
            examples: ['example.com'],
          }),
        }),
      ),
    ),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          teamId: Type.Optional(Type.String({ examples: ['team_1a2b3c4d5e6f7g8h9i0j1k2l'] })),
          slug: Type.Optional(Type.String({ examples: ['my-team-url-slug'] })),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v9/domains/:domain/claim',
    describeRoute({
      description:
        "Claim ownership of a domain for the authenticated team by verifying a TXT record. The caller must first add a TXT record to `_vercel.{domain}` (obtained from GET /domains/:domain/verification), then call this endpoint to complete the ownership transfer. Proof must be unexpired and issued for the domain's current ownership. If the TXT record is verified, the domain ownership will be transferred to the caller's team, even if the domain is currently owned by another user or team.",
      operationId: 'claimDomainOwnership',
      security: [{ bearerToken: [] }],
      summary: 'Claim Domain Ownership',
      tags: ['domains'],
      responses: {
        '200': {
          description: 'Domain ownership successfully claimed.',
          content: {
            'application/json': {
              schema: resolver(
                toStandardSchemaV1(
                  Type.Object({
                    domain: Type.Object({
                      boughtAt: Type.Union([
                        Type.Number({
                          description:
                            'If it was purchased through Vercel, the timestamp in milliseconds when it was purchased.',
                          examples: [1613602938882],
                        }),
                        Type.Null(),
                      ]),
                      createdAt: Type.Number({
                        description:
                          'Timestamp in milliseconds when the domain was created in the registry.',
                        examples: [1613602938882],
                      }),
                      creator: Type.Object(
                        {
                          customerId: Type.Optional(Type.Union([Type.String(), Type.Null()])),
                          email: Type.String(),
                          id: Type.String(),
                          isDomainReseller: Type.Optional(
                            Type.Union([Type.Literal(false), Type.Literal(true)]),
                          ),
                          username: Type.String(),
                        },
                        {
                          description:
                            "An object containing information of the domain creator, including the user's id, username, and email.",
                          examples: [
                            {
                              id: 'ZspSRT4ljIEEmMHgoDwKWDei',
                              username: 'vercel_user',
                              email: 'demo@example.com',
                            },
                          ],
                        },
                      ),
                      customNameservers: Type.Optional(
                        Type.Array(Type.String(), {
                          description:
                            'A list of custom nameservers for the domain to point to. Only applies to domains purchased with Vercel.',
                          examples: [['ns1.nameserver.net', 'ns2.nameserver.net']],
                        }),
                      ),
                      echMode: Type.Union(
                        [Type.Literal('auto'), Type.Literal('disabled'), Type.Literal('enabled')],
                        {
                          description:
                            'Whether the domain is enrolled in Encrypted Client Hello. `auto` leaves the decision to Vercel, `enabled` always enrolls, and `disabled` never enrolls and opts out of automatic enrollment.',
                          examples: ['auto'],
                        },
                      ),
                      expiresAt: Type.Union([
                        Type.Number({
                          description:
                            'Timestamp in milliseconds at which the domain is set to expire. null if not bought with Vercel.',
                        }),
                        Type.Null(),
                      ]),
                      id: Type.String({
                        description: 'The unique identifier of the domain.',
                        examples: ['EmTbe5CEJyTk2yVAHBUWy4A3sRusca3GCwRjTC1bpeVnt1'],
                      }),
                      intendedNameservers: Type.Array(Type.String(), {
                        description:
                          'A list of the intended nameservers for the domain to point to Vercel DNS.',
                        examples: [['ns1.vercel-dns.com', 'ns2.vercel-dns.com']],
                      }),
                      name: Type.String({
                        description: 'The domain name.',
                        examples: ['example.com'],
                      }),
                      nameservers: Type.Array(Type.String(), {
                        description: 'A list of the current nameservers of the domain.',
                        examples: [['ns1.nameserver.net', 'ns2.nameserver.net']],
                      }),
                      renew: Type.Optional(
                        Type.Union([Type.Literal(false), Type.Literal(true)], {
                          description:
                            'Indicates whether the domain is set to automatically renew.',
                          examples: [true],
                        }),
                      ),
                      serviceType: Type.Union(
                        [Type.Literal('external'), Type.Literal('na'), Type.Literal('zeit.world')],
                        {
                          description:
                            'The type of service the domain is handled by. `external` if the DNS is externally handled, `zeit.world` if handled with Vercel, or `na` if the service is not available.',
                          examples: ['zeit.world'],
                        },
                      ),
                      teamId: Type.Union([Type.String(), Type.Null()]),
                      transferredAt: Type.Optional(
                        Type.Union([
                          Type.Number({
                            description:
                              'Timestamp in milliseconds at which the domain was successfully transferred into Vercel. `null` if the transfer is still processing or was never transferred in.',
                            examples: [1613602938882],
                          }),
                          Type.Null(),
                        ]),
                      ),
                      transferStartedAt: Type.Optional(
                        Type.Number({
                          description:
                            'If transferred into Vercel, timestamp in milliseconds when the domain transfer was initiated.',
                          examples: [1613602938882],
                        }),
                      ),
                      userId: Type.String(),
                      verified: Type.Union([Type.Literal(false), Type.Literal(true)], {
                        description: 'If the domain has the ownership verified.',
                        examples: [true],
                      }),
                    }),
                  }),
                ),
              ),
            },
          },
        },
        '400': { description: 'One of the provided values in the request query is invalid.' },
        '401': { description: 'The request is not authorized.' },
        '403': { description: 'You do not have permission to access this resource.' },
        '404': { description: '' },
        '409': { description: '' },
        '410': { description: '' },
      },
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          domain: Type.String({
            description: 'The domain name to claim ownership of',
            examples: ['example.com'],
          }),
        }),
      ),
    ),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          teamId: Type.Optional(Type.String({ examples: ['team_1a2b3c4d5e6f7g8h9i0j1k2l'] })),
          slug: Type.Optional(Type.String({ examples: ['my-team-url-slug'] })),
        }),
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
      security: [{ bearerToken: [] }],
      summary: 'Find a project by id or name',
      tags: ['projects'],
      responses: {
        '200': {
          description: 'The project information',
          content: {
            'application/json': {
              schema: resolver(
                toStandardSchemaV1(
                  Type.Object({
                    accountId: Type.String(),
                    alias: Type.Array(
                      Type.Object({
                        configuredBy: Type.Optional(
                          Type.Union([
                            Type.Union([
                              Type.Literal('A'),
                              Type.Literal('CNAME'),
                              Type.Literal('dns-01'),
                              Type.Literal('http'),
                            ]),
                            Type.Null(),
                          ]),
                        ),
                        configuredChangedAt: Type.Optional(
                          Type.Union([Type.Number(), Type.Null()]),
                        ),
                        createdAt: Type.Optional(Type.Union([Type.Number(), Type.Null()])),
                        deployment: Type.Union([
                          Type.Object({
                            alias: Type.Optional(Type.Array(Type.String())),
                            aliasAssigned: Type.Optional(
                              Type.Union([
                                Type.Union([
                                  Type.Number(),
                                  Type.Union([Type.Literal(false), Type.Literal(true)]),
                                ]),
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
                            branchMatcher: Type.Optional(
                              Type.Object({
                                pattern: Type.String({
                                  description: 'The pattern to match against branch names',
                                }),
                                type: Type.Union(
                                  [
                                    Type.Literal('endsWith'),
                                    Type.Literal('equals'),
                                    Type.Literal('startsWith'),
                                  ],
                                  { description: 'The type of matching to perform' },
                                ),
                              }),
                            ),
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
                                Type.Literal('canceled'),
                                Type.Literal('failed'),
                                Type.Literal('skipped'),
                                Type.Literal('succeeded'),
                              ]),
                            ),
                            checksState: Type.Optional(
                              Type.Union([
                                Type.Literal('completed'),
                                Type.Literal('registered'),
                                Type.Literal('running'),
                              ]),
                            ),
                            connectBuildsEnabled: Type.Optional(
                              Type.Union([Type.Literal(false), Type.Literal(true)]),
                            ),
                            connectConfigurationId: Type.Optional(Type.String()),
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
                            deletedAt: Type.Optional(Type.Number()),
                            deploymentHostname: Type.String(),
                            forced: Type.Optional(
                              Type.Union([Type.Literal(false), Type.Literal(true)]),
                            ),
                            id: Type.String(),
                            meta: Type.Optional(Type.Record(Type.String(), Type.String())),
                            monorepoManager: Type.Optional(
                              Type.Union([Type.String(), Type.Null()]),
                            ),
                            name: Type.String(),
                            oidcTokenClaims: Type.Optional(
                              Type.Object({
                                aud: Type.String(),
                                custom_environment_id: Type.Optional(Type.String()),
                                deployment_id: Type.Optional(Type.String()),
                                environment: Type.String(),
                                iss: Type.String(),
                                mfe_group_ids: Type.Optional(Type.Array(Type.String())),
                                owner: Type.String(),
                                owner_id: Type.String(),
                                plan: Type.Optional(Type.String()),
                                project: Type.String(),
                                project_id: Type.String(),
                                scope: Type.String(),
                                sub: Type.String(),
                              }),
                            ),
                            plan: Type.Union([
                              Type.Literal('enterprise'),
                              Type.Literal('hobby'),
                              Type.Literal('pro'),
                            ]),
                            previewCommentsEnabled: Type.Optional(
                              Type.Union([Type.Literal(false), Type.Literal(true)], {
                                description:
                                  'Whether or not preview comments are enabled for the deployment',
                                examples: [false],
                              }),
                            ),
                            private: Type.Union([Type.Literal(false), Type.Literal(true)]),
                            readyAt: Type.Optional(Type.Number()),
                            readyState: Type.Union([
                              Type.Literal('BLOCKED'),
                              Type.Literal('BUILDING'),
                              Type.Literal('CANCELED'),
                              Type.Literal('ERROR'),
                              Type.Literal('INITIALIZING'),
                              Type.Literal('QUEUED'),
                              Type.Literal('READY'),
                            ]),
                            readySubstate: Type.Optional(
                              Type.Union([
                                Type.Literal('PROMOTED'),
                                Type.Literal('ROLLING'),
                                Type.Literal('STAGED'),
                              ]),
                            ),
                            requestedAt: Type.Optional(Type.Number()),
                            target: Type.Optional(Type.Union([Type.String(), Type.Null()])),
                            teamId: Type.Optional(Type.Union([Type.String(), Type.Null()])),
                            type: Type.Literal('LAMBDAS'),
                            url: Type.String(),
                            userId: Type.Optional(
                              Type.String({
                                description:
                                  'Present for user creators; omitted for app/integration/system creators.',
                              }),
                            ),
                            withCache: Type.Optional(
                              Type.Union([Type.Literal(false), Type.Literal(true)]),
                            ),
                          }),
                          Type.Null(),
                        ]),
                        domain: Type.String(),
                        environment: Type.Union([
                          Type.Literal('preview'),
                          Type.Literal('production'),
                        ]),
                        gitBranch: Type.Optional(Type.Union([Type.String(), Type.Null()])),
                        redirect: Type.Optional(Type.Union([Type.String(), Type.Null()])),
                        redirectStatusCode: Type.Optional(
                          Type.Union([
                            Type.Union([
                              Type.Literal(301),
                              Type.Literal(302),
                              Type.Literal(307),
                              Type.Literal(308),
                            ]),
                            Type.Null(),
                          ]),
                        ),
                        target: Type.Union([
                          Type.Literal('PREVIEW'),
                          Type.Literal('PRODUCTION'),
                          Type.Literal('STAGING'),
                        ]),
                      }),
                    ),
                    analytics: Type.Optional(
                      Type.Object({
                        canceledAt: Type.Optional(Type.Union([Type.Number(), Type.Null()])),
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
                    appliedCve55182Migration: Type.Optional(
                      Type.Union([Type.Literal(false), Type.Literal(true)]),
                    ),
                    autoAssignCustomDomains: Type.Optional(
                      Type.Union([Type.Literal(false), Type.Literal(true)]),
                    ),
                    autoAssignCustomDomainsUpdatedBy: Type.Optional(Type.String()),
                    autoExposeSystemEnvs: Type.Optional(
                      Type.Union([Type.Literal(false), Type.Literal(true)]),
                    ),
                    avatar: Type.Optional(Type.Union([Type.String(), Type.Null()])),
                    avatarDarkMode: Type.Optional(Type.Union([Type.String(), Type.Null()])),
                    blobs: Type.Optional(
                      Type.Object({
                        isDefaultApp: Type.Optional(
                          Type.Union([Type.Literal(false), Type.Literal(true)], {
                            description:
                              'Marks the team-level, Vercel-managed default blob project (`vercel-blob-default-project`) that orphan blob stores are scoped to when connected without an explicit project. Set only by internal storage flows and immutable after creation — guards rely on it to protect the connected stores from being lost when the project is deleted or transferred.',
                          }),
                        ),
                      }),
                    ),
                    buildCommand: Type.Optional(Type.Union([Type.String(), Type.Null()])),
                    commandForIgnoringBuildStep: Type.Optional(
                      Type.Union([Type.String(), Type.Null()]),
                    ),
                    concurrencyBucketName: Type.Optional(Type.String()),
                    connectBuildsEnabled: Type.Optional(
                      Type.Union([Type.Literal(false), Type.Literal(true)]),
                    ),
                    connectConfigurationId: Type.Optional(Type.Union([Type.String(), Type.Null()])),
                    connectConfigurations: Type.Optional(
                      Type.Union([
                        Type.Array(
                          Type.Object({
                            aws: Type.Optional(
                              Type.Object({
                                securityGroupId: Type.Optional(Type.String()),
                                subnetIds: Type.Array(Type.String()),
                              }),
                            ),
                            buildsEnabled: Type.Union([Type.Literal(false), Type.Literal(true)]),
                            connectConfigurationId: Type.String(),
                            createdAt: Type.Number(),
                            dc: Type.Optional(Type.String()),
                            envId: Type.Union([
                              Type.String(),
                              Type.Union([Type.Literal('preview'), Type.Literal('production')]),
                            ]),
                            passive: Type.Union([Type.Literal(false), Type.Literal(true)]),
                            updatedAt: Type.Number(),
                          }),
                        ),
                        Type.Null(),
                      ]),
                    ),
                    createdAt: Type.Optional(Type.Number()),
                    creator: Type.Optional(
                      Type.Union([
                        Type.Object({
                          type: Type.Literal('user'),
                          via: Type.Union([
                            Type.Union([
                              Type.Object(
                                {
                                  app: Type.Object({
                                    clientId: Type.Optional(
                                      Type.String({
                                        description:
                                          'The protocol-facing OAuth client ID. This may differ from {@link id} when Client ID Metadata Documents (CIMD) are used.',
                                      }),
                                    ),
                                    id: Type.String({
                                      description:
                                        'The internal ID of the Vercel App backing this principal.',
                                    }),
                                  }),
                                  type: Type.Literal('app'),
                                },
                                {
                                  description:
                                    'Set when a Vercel App or Integration acts on behalf of a {@link User}. Captures user-consented OAuth delegation that the ACL layer may inspect to evaluate scope restrictions. This is NOT for impersonation or token-exchange provenance — those live on `auth.token`, not on the principal.',
                                },
                              ),
                              Type.Object(
                                {
                                  integration: Type.Object({
                                    configurationId: Type.String(),
                                    integrationId: Type.String(),
                                  }),
                                  type: Type.Literal('integration'),
                                },
                                {
                                  description:
                                    'Set when a Vercel App or Integration acts on behalf of a {@link User}. Captures user-consented OAuth delegation that the ACL layer may inspect to evaluate scope restrictions. This is NOT for impersonation or token-exchange provenance — those live on `auth.token`, not on the principal.',
                                },
                              ),
                            ]),
                            Type.Null(),
                          ]),
                          user: Type.Object({ id: Type.String() }),
                        }),
                        Type.Object({
                          project: Type.Object({ id: Type.String() }),
                          type: Type.Literal('project'),
                        }),
                        Type.Object({
                          app: Type.Object({
                            clientId: Type.Optional(
                              Type.String({
                                description:
                                  'The protocol-facing OAuth client ID. This may differ from {@link id} when Client ID Metadata Documents (CIMD) are used.',
                              }),
                            ),
                            id: Type.String({
                              description:
                                'The internal ID of the Vercel App backing this principal.',
                            }),
                          }),
                          type: Type.Literal('app'),
                        }),
                        Type.Object({
                          integration: Type.Object({
                            configurationId: Type.String(),
                            integrationId: Type.String(),
                          }),
                          type: Type.Literal('integration'),
                        }),
                        Type.Object({ type: Type.Literal('system') }),
                      ]),
                    ),
                    crons: Type.Optional(
                      Type.Object({
                        definitions: Type.Array(
                          Type.Object({
                            description: Type.Optional(
                              Type.String({
                                description:
                                  'A human-readable description of what this cron job does.',
                              }),
                            ),
                            host: Type.String({
                              description: 'The hostname that should be used.',
                              examples: ['vercel.com'],
                            }),
                            hostInferred: Type.Optional(
                              Type.Union([Type.Literal(false), Type.Literal(true)], {
                                description:
                                  'Whether the host was inferred from the production deployment URL rather than explicitly provided.',
                              }),
                            ),
                            path: Type.String({
                              description: 'The path that should be called for the cronjob.',
                              examples: ['/api/crons/sync-something?hello=world'],
                            }),
                            schedule: Type.String({
                              description: 'The cron expression.',
                              examples: ['0 0 * * *'],
                            }),
                            source: Type.Optional(
                              Type.Literal('api', {
                                description:
                                  "The origin of this definition. 'api' means created via the API. Undefined means it originated from a deployment (vercel.json).",
                              }),
                            ),
                          }),
                        ),
                        deploymentId: Type.Union([
                          Type.String({
                            description:
                              'The ID of the Deployment from which the definitions originated.',
                          }),
                          Type.Null(),
                        ]),
                        disabledAt: Type.Union([
                          Type.Number({
                            description: 'The time the feature was disabled for this project.',
                          }),
                          Type.Null(),
                        ]),
                        enabledAt: Type.Number({
                          description:
                            'The time the feature was enabled for this project. Note: It enables automatically with the first Deployment that outputs cronjobs.',
                        }),
                        updatedAt: Type.Number(),
                      }),
                    ),
                    customEnvironments: Type.Optional(
                      Type.Array(
                        Type.Object(
                          {
                            branchMatcher: Type.Optional(
                              Type.Object(
                                {
                                  pattern: Type.String({
                                    description: 'The pattern to match against branch names',
                                  }),
                                  type: Type.Union(
                                    [
                                      Type.Literal('endsWith'),
                                      Type.Literal('equals'),
                                      Type.Literal('startsWith'),
                                    ],
                                    { description: 'The type of matching to perform' },
                                  ),
                                },
                                {
                                  description:
                                    'Configuration for matching git branches to this environment',
                                },
                              ),
                            ),
                            createdAt: Type.Number({
                              description: 'Timestamp when the environment was created',
                            }),
                            currentDeploymentAliases: Type.Optional(
                              Type.Array(Type.String(), {
                                description: 'List of aliases for the current deployment',
                              }),
                            ),
                            description: Type.Optional(
                              Type.String({
                                description: "Optional description of the environment's purpose",
                              }),
                            ),
                            domains: Type.Optional(
                              Type.Array(
                                Type.Object(
                                  {
                                    apexName: Type.String(),
                                    createdAt: Type.Optional(Type.Number()),
                                    customEnvironmentId: Type.Optional(
                                      Type.Union([Type.String(), Type.Null()]),
                                    ),
                                    gitBranch: Type.Optional(
                                      Type.Union([Type.String(), Type.Null()]),
                                    ),
                                    name: Type.String(),
                                    projectId: Type.String(),
                                    redirect: Type.Optional(
                                      Type.Union([Type.String(), Type.Null()]),
                                    ),
                                    redirectStatusCode: Type.Optional(
                                      Type.Union([
                                        Type.Union([
                                          Type.Literal(301),
                                          Type.Literal(302),
                                          Type.Literal(307),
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
                                    verified: Type.Union(
                                      [Type.Literal(false), Type.Literal(true)],
                                      {
                                        description:
                                          '`true` if the domain is verified for use with the project. If `false` it will not be used as an alias on this project until the challenge in `verification` is completed.',
                                      },
                                    ),
                                  },
                                  {
                                    description: 'List of domains associated with this environment',
                                  },
                                ),
                                { description: 'List of domains associated with this environment' },
                              ),
                            ),
                            id: Type.String({
                              description:
                                'Unique identifier for the custom environment (format: env_*)',
                            }),
                            slug: Type.String({
                              description: 'URL-friendly name of the environment',
                            }),
                            type: Type.Union(
                              [
                                Type.Literal('development'),
                                Type.Literal('preview'),
                                Type.Literal('production'),
                              ],
                              {
                                description:
                                  'The type of environment (production, preview, or development)',
                              },
                            ),
                            updatedAt: Type.Number({
                              description: 'Timestamp when the environment was last updated',
                            }),
                          },
                          {
                            description:
                              'Internal representation of a custom environment with all required properties',
                          },
                        ),
                      ),
                    ),
                    customerSupportCodeVisibility: Type.Optional(
                      Type.Union([Type.Literal(false), Type.Literal(true)]),
                    ),
                    dataCache: Type.Optional(
                      Type.Object({
                        storageSizeBytes: Type.Optional(Type.Union([Type.Number(), Type.Null()])),
                        unlimited: Type.Optional(
                          Type.Union([Type.Literal(false), Type.Literal(true)]),
                        ),
                        userDisabled: Type.Union([Type.Literal(false), Type.Literal(true)]),
                      }),
                    ),
                    defaultResourceConfig: Type.Object(
                      {
                        buildMachineElasticLastUpdated: Type.Optional(Type.Number()),
                        buildMachineElasticReason: Type.Optional(
                          Type.Union([
                            Type.Literal('basic-floor'),
                            Type.Literal('build-timeout-failure'),
                            Type.Literal('enospc-failure'),
                            Type.Literal('enterprise-floor'),
                            Type.Literal('high-peak-disk'),
                            Type.Literal('high-peak-memory'),
                            Type.Literal('long-build-duration'),
                            Type.Literal('oom-failure'),
                            Type.Literal('short-build-duration'),
                            Type.Literal('sustained-high-cpu'),
                          ]),
                        ),
                        buildMachineElasticTransition: Type.Optional(
                          Type.Object({
                            algorithmVersion: Type.String(),
                            at: Type.Number(),
                            direction: Type.Union([
                              Type.Literal('downgrade'),
                              Type.Literal('upgrade'),
                            ]),
                          }),
                        ),
                        buildMachineSelection: Type.Optional(
                          Type.Union([Type.Literal('elastic'), Type.Literal('fixed')]),
                        ),
                        buildQueue: Type.Optional(
                          Type.Object({
                            configuration: Type.Optional(
                              Type.Union([
                                Type.Literal('SKIP_NAMESPACE_QUEUE'),
                                Type.Literal('WAIT_FOR_NAMESPACE_QUEUE'),
                              ]),
                            ),
                          }),
                        ),
                        elasticBuildMachine: Type.Optional(
                          Type.Union([
                            Type.Object(
                              {
                                cores: Type.Literal(4),
                                label: Type.Literal('standard'),
                                memory: Type.Literal(8192),
                              },
                              {
                                description:
                                  'Server-owned Elastic assignment; responses may fall back to the legacy label. Not accepted as input. Memory is measured in MiB.',
                              },
                            ),
                            Type.Object(
                              {
                                cores: Type.Literal(8),
                                label: Type.Literal('enhanced'),
                                memory: Type.Literal(16384),
                              },
                              {
                                description:
                                  'Server-owned Elastic assignment; responses may fall back to the legacy label. Not accepted as input. Memory is measured in MiB.',
                              },
                            ),
                            Type.Object(
                              {
                                cores: Type.Literal(14),
                                label: Type.Literal('14cpu-28gb'),
                                memory: Type.Literal(28672),
                              },
                              {
                                description:
                                  'Server-owned Elastic assignment; responses may fall back to the legacy label. Not accepted as input. Memory is measured in MiB.',
                              },
                            ),
                            Type.Object(
                              {
                                cores: Type.Literal(30),
                                label: Type.Literal('turbo'),
                                memory: Type.Literal(61440),
                              },
                              {
                                description:
                                  'Server-owned Elastic assignment; responses may fall back to the legacy label. Not accepted as input. Memory is measured in MiB.',
                              },
                            ),
                          ]),
                        ),
                        elasticConcurrencyEnabled: Type.Optional(
                          Type.Union([Type.Literal(false), Type.Literal(true)]),
                        ),
                        enableFunctionsBeta: Type.Optional(
                          Type.Union([Type.Literal(false), Type.Literal(true)]),
                        ),
                        fluid: Type.Optional(Type.Union([Type.Literal(false), Type.Literal(true)])),
                        functionDefaultMemoryType: Type.Optional(
                          Type.Union([
                            Type.Literal('performance'),
                            Type.Literal('performance_xl'),
                            Type.Literal('standard'),
                            Type.Literal('standard_legacy'),
                          ]),
                        ),
                        functionDefaultRegions: Type.Array(Type.String()),
                        functionDefaultTimeout: Type.Optional(Type.Number()),
                        functionZeroConfigFailover: Type.Optional(
                          Type.Union([Type.Literal(false), Type.Literal(true)]),
                        ),
                        isNSNBDisabled: Type.Optional(
                          Type.Union([Type.Literal(false), Type.Literal(true)]),
                        ),
                        buildMachineType: Type.Optional(
                          Type.Union([
                            Type.Literal('basic'),
                            Type.Literal('elastic'),
                            Type.Literal('enhanced'),
                            Type.Literal('standard'),
                            Type.Literal('turbo'),
                          ]),
                        ),
                      },
                      {
                        description:
                          'Project resource config returned by the API. `buildMachineType` is a fixed machine type or `elastic`; the active Elastic machine is reported through `elasticBuildMachine`.',
                      },
                    ),
                    deploymentExpiration: Type.Object(
                      {
                        deploymentsToKeep: Type.Optional(
                          Type.Number({
                            description:
                              'Minimum number of production deployments to keep for this project, even if they are over the production expiration limit.',
                          }),
                        ),
                        expirationDays: Type.Optional(
                          Type.Number({
                            description:
                              'Number of days to keep non-production deployments (mostly preview deployments) before soft deletion.',
                          }),
                        ),
                        expirationDaysCanceled: Type.Optional(
                          Type.Number({
                            description:
                              'Number of days to keep canceled deployments before soft deletion.',
                          }),
                        ),
                        expirationDaysErrored: Type.Optional(
                          Type.Number({
                            description:
                              'Number of days to keep errored deployments before soft deletion.',
                          }),
                        ),
                        expirationDaysProduction: Type.Optional(
                          Type.Number({
                            description:
                              'Number of days to keep production deployments before soft deletion.',
                          }),
                        ),
                      },
                      {
                        description:
                          'Retention policies for deployments. These are enforced at the project level, but we also maintain an instance of this at the team level as a default policy that gets applied to new projects.',
                      },
                    ),
                    deploymentPolicy: Type.Optional(
                      Type.Union([
                        Type.Object(
                          {
                            deploymentSources: Type.Optional(
                              Type.Union([
                                Type.Array(
                                  Type.Object(
                                    {
                                      enabled: Type.Union([
                                        Type.Literal(false),
                                        Type.Literal(true),
                                      ]),
                                      environments: Type.Array(
                                        Type.Union([
                                          Type.Object({
                                            target: Type.Union([
                                              Type.Literal('preview'),
                                              Type.Literal('production'),
                                            ]),
                                            type: Type.Literal('system'),
                                          }),
                                          Type.Object({
                                            environmentId: Type.String(),
                                            type: Type.Literal('custom'),
                                          }),
                                        ]),
                                      ),
                                      sources: Type.Array(
                                        Type.Union(
                                          [
                                            Type.Literal('cli'),
                                            Type.Literal('deploy-hook'),
                                            Type.Literal('git'),
                                            Type.Literal('integration'),
                                            Type.Literal('rest-api'),
                                            Type.Literal('v0'),
                                          ],
                                          {
                                            description:
                                              "Customer-configurable deployment sources. Every deploy classifies to exactly one. JSON schema in `packages/deployment-policy/schemas/body.ts` enumerates exactly these values. - `'git'` — git provider webhook. - `'cli'` — Vercel CLI (legacy classic-token CLI and SIWV CLI both). - `'rest-api'` — direct user/team-token REST upload. Does NOT cover deploy hooks, Marketplace integrations, or first-party app tokens. - `'deploy-hook'` — project deploy-hook URL. The URL is the credential. - `'integration'` — third-party Marketplace actor: Marketplace integration token, user-delegated OAuth from a Marketplace app, or an unrecognized third-party Vercel App. First-party Vercel Apps are never `'integration'`. - `'v0'` — the v0 product surface (entitlement-gated). v0 deploys through the CLI under the hood, but classifies as its own source so a team can allow or deny v0 independently of `'cli'`. First-party Vercel apps (Toolbar, etc.) classify as `'first-party'` — see `ClassifiedSource` in `./checks`. They're not in this union because they aren't customer-configurable; they bypass `checkDeploymentSources` entirely. v0 is intentionally NOT among them: like the CLI, it's a real product surface and is policy-controllable.",
                                          },
                                        ),
                                      ),
                                    },
                                    {
                                      description:
                                        '`enabled: true` with empty `sources` is deny-all.',
                                    },
                                  ),
                                ),
                                Type.Null(),
                              ]),
                            ),
                            gitSources: Type.Optional(
                              Type.Union([
                                Type.Array(
                                  Type.Object(
                                    {
                                      enabled: Type.Union([
                                        Type.Literal(false),
                                        Type.Literal(true),
                                      ]),
                                      environments: Type.Array(
                                        Type.Union([
                                          Type.Object({
                                            target: Type.Union([
                                              Type.Literal('preview'),
                                              Type.Literal('production'),
                                            ]),
                                            type: Type.Literal('system'),
                                          }),
                                          Type.Object({
                                            environmentId: Type.String(),
                                            type: Type.Literal('custom'),
                                          }),
                                        ]),
                                      ),
                                      sources: Type.Array(
                                        Type.Union([
                                          Type.Object(
                                            {
                                              org: Type.String(),
                                              provider: Type.Union([
                                                Type.Literal('bitbucket'),
                                                Type.Literal('github'),
                                              ]),
                                              repo: Type.Optional(Type.String()),
                                            },
                                            {
                                              description:
                                                "Allowlist entry for GitHub and Bitbucket, whose repos are identified by a flat `org`/`repo` (Bitbucket's workspace/owner maps to `org`, its repo slug to `repo`). Omit `repo` to match any repo in the org. Org is matched case-insensitively.",
                                            },
                                          ),
                                          Type.Object(
                                            {
                                              namespace: Type.String(),
                                              project: Type.Optional(Type.String()),
                                              provider: Type.Literal('gitlab'),
                                            },
                                            {
                                              description:
                                                'Allowlist entry for GitLab, which uses nested groups rather than a flat org/repo. `namespace` is the full group path (e.g. `group` or `group/subgroup`); `project` is the leaf project name. Omit `project` to match any project under the namespace. Namespace is matched case-insensitively.',
                                            },
                                          ),
                                        ]),
                                      ),
                                    },
                                    {
                                      description:
                                        '`enabled: true` with empty `sources` is deny-all.',
                                    },
                                  ),
                                ),
                                Type.Null(),
                              ]),
                            ),
                          },
                          {
                            description:
                              "Project shape. `null` on a rule list clears the project's override for that rule type (fall back to team for every env); omitting is equivalent. Setting `deploymentPolicy` itself to `null` clears every override at once. Kept structurally distinct from {@link TeamDeploymentPolicy} so the two storage locations don't share a type by accident.",
                          },
                        ),
                        Type.Null(),
                      ]),
                    ),
                    devCommand: Type.Optional(Type.Union([Type.String(), Type.Null()])),
                    directoryListing: Type.Union([Type.Literal(false), Type.Literal(true)]),
                    dismissedToasts: Type.Optional(
                      Type.Array(
                        Type.Object({
                          action: Type.Union([
                            Type.Literal('accept'),
                            Type.Literal('cancel'),
                            Type.Literal('delete'),
                          ]),
                          dismissedAt: Type.Number(),
                          key: Type.String(),
                          value: Type.Union([
                            Type.Union([
                              Type.String(),
                              Type.Number(),
                              Type.Object({
                                currentValue: Type.Union([
                                  Type.String(),
                                  Type.Number(),
                                  Type.Union([Type.Literal(false), Type.Literal(true)]),
                                ]),
                                previousValue: Type.Union([
                                  Type.String(),
                                  Type.Number(),
                                  Type.Union([Type.Literal(false), Type.Literal(true)]),
                                ]),
                              }),
                              Type.Union([Type.Literal(false), Type.Literal(true)]),
                            ]),
                            Type.Null(),
                          ]),
                        }),
                      ),
                    ),
                    enableAffectedProjectsDeployments: Type.Optional(
                      Type.Union([Type.Literal(false), Type.Literal(true)]),
                    ),
                    enableExternalRewriteCaching: Type.Optional(
                      Type.Union([Type.Literal(false), Type.Literal(true)]),
                    ),
                    enablePreviewFeedback: Type.Optional(
                      Type.Union([
                        Type.Union([Type.Literal(false), Type.Literal(true)]),
                        Type.Null(),
                      ]),
                    ),
                    enableProductionFeedback: Type.Optional(
                      Type.Union([
                        Type.Union([Type.Literal(false), Type.Literal(true)]),
                        Type.Null(),
                      ]),
                    ),
                    env: Type.Optional(
                      Type.Array(
                        Type.Object({
                          comment: Type.Optional(Type.String()),
                          configurationId: Type.Optional(Type.Union([Type.String(), Type.Null()])),
                          contentHint: Type.Optional(
                            Type.Union([
                              Type.Union([
                                Type.Object({
                                  storeId: Type.String(),
                                  type: Type.Literal('redis-url'),
                                }),
                                Type.Object({
                                  storeId: Type.String(),
                                  type: Type.Literal('redis-rest-api-url'),
                                }),
                                Type.Object({
                                  storeId: Type.String(),
                                  type: Type.Literal('redis-rest-api-token'),
                                }),
                                Type.Object({
                                  storeId: Type.String(),
                                  type: Type.Literal('redis-rest-api-read-only-token'),
                                }),
                                Type.Object({
                                  storeId: Type.String(),
                                  type: Type.Literal('blob-read-write-token'),
                                }),
                                Type.Object({
                                  storeId: Type.String(),
                                  type: Type.Literal('blob-store-id'),
                                }),
                                Type.Object({
                                  storeId: Type.String(),
                                  type: Type.Literal('blob-webhook-public-key'),
                                }),
                                Type.Object({
                                  storeId: Type.String(),
                                  type: Type.Literal('postgres-url'),
                                }),
                                Type.Object({
                                  storeId: Type.String(),
                                  type: Type.Literal('postgres-url-non-pooling'),
                                }),
                                Type.Object({
                                  storeId: Type.String(),
                                  type: Type.Literal('postgres-prisma-url'),
                                }),
                                Type.Object({
                                  storeId: Type.String(),
                                  type: Type.Literal('postgres-user'),
                                }),
                                Type.Object({
                                  storeId: Type.String(),
                                  type: Type.Literal('postgres-host'),
                                }),
                                Type.Object({
                                  storeId: Type.String(),
                                  type: Type.Literal('postgres-password'),
                                }),
                                Type.Object({
                                  storeId: Type.String(),
                                  type: Type.Literal('postgres-database'),
                                }),
                                Type.Object({
                                  storeId: Type.String(),
                                  type: Type.Literal('postgres-url-no-ssl'),
                                }),
                                Type.Object({
                                  integrationConfigurationId: Type.String(),
                                  integrationId: Type.String(),
                                  integrationProductId: Type.String(),
                                  storeId: Type.String(),
                                  type: Type.Literal('integration-store-secret'),
                                }),
                                Type.Object({
                                  projectId: Type.String(),
                                  type: Type.Literal('flags-connection-string'),
                                }),
                              ]),
                              Type.Null(),
                            ]),
                          ),
                          createdAt: Type.Optional(Type.Number()),
                          createdBy: Type.Optional(Type.Union([Type.String(), Type.Null()])),
                          customEnvironmentIds: Type.Optional(Type.Array(Type.String())),
                          decrypted: Type.Optional(
                            Type.Union([Type.Literal(false), Type.Literal(true)]),
                          ),
                          edgeConfigId: Type.Optional(Type.Union([Type.String(), Type.Null()])),
                          edgeConfigTokenId: Type.Optional(
                            Type.Union([Type.String(), Type.Null()]),
                          ),
                          gitBranch: Type.Optional(Type.String()),
                          id: Type.Optional(Type.String()),
                          internalContentHint: Type.Optional(
                            Type.Union([
                              Type.Object(
                                {
                                  encryptedValue: Type.String({
                                    description:
                                      'Contains the `value` of the env variable, encrypted with a special key to make decryption possible in the subscriber Lambda.',
                                  }),
                                  type: Type.Literal('flags-secret'),
                                },
                                {
                                  description:
                                    'Similar to `contentHints`, but should not be exposed to the user.',
                                },
                              ),
                              Type.Null(),
                            ]),
                          ),
                          key: Type.String(),
                          legacyValue: Type.Optional(
                            Type.String({
                              description:
                                'Legacy now-encryption ciphertext, present after migration swaps value/vsmValue',
                            }),
                          ),
                          sunsetSecretId: Type.Optional(
                            Type.String({
                              description:
                                'This is used to identify variables that have been migrated from type secret to sensitive.',
                            }),
                          ),
                          target: Type.Optional(
                            Type.Union([
                              Type.Array(
                                Type.Union([
                                  Type.Literal('development'),
                                  Type.Literal('development'),
                                  Type.Literal('preview'),
                                  Type.Literal('preview'),
                                  Type.Literal('production'),
                                ]),
                              ),
                              Type.Union([
                                Type.Literal('production'),
                                Type.Literal('preview'),
                                Type.Literal('development'),
                              ]),
                            ]),
                          ),
                          type: Type.Union([
                            Type.Literal('encrypted'),
                            Type.Literal('plain'),
                            Type.Literal('secret'),
                            Type.Literal('sensitive'),
                            Type.Literal('system'),
                          ]),
                          updatedAt: Type.Optional(Type.Number()),
                          updatedBy: Type.Optional(Type.Union([Type.String(), Type.Null()])),
                          value: Type.String(),
                          visibility: Type.Optional(
                            Type.Union([Type.Literal('config'), Type.Literal('secret')], {
                              description:
                                'User-facing config/secret model. When set, authoritative for new code paths. Legacy rows omit this field and callers fall back to existing `type` behavior.',
                            }),
                          ),
                          vsmValue: Type.Optional(Type.String()),
                        }),
                      ),
                    ),
                    expiration: Type.Optional(
                      Type.Union([
                        Type.Object({
                          expiresAt: Type.Number({
                            description:
                              'Unix ms timestamp when the project is scheduled to expire.',
                          }),
                        }),
                        Type.Object({
                          lockedAt: Type.Number({
                            description: 'Unix ms timestamp when the project was locked.',
                          }),
                          lockedBy: Type.String({
                            description:
                              'ID of the user, app, or integration that locked the project, or `system`.',
                          }),
                        }),
                      ]),
                    ),
                    features: Type.Optional(
                      Type.Object({
                        webAnalytics: Type.Optional(
                          Type.Union([Type.Literal(false), Type.Literal(true)]),
                        ),
                      }),
                    ),
                    framework: Type.Optional(
                      Type.Union([
                        Type.Union([
                          Type.Literal('actix-web'),
                          Type.Literal('angular'),
                          Type.Literal('ash'),
                          Type.Literal('astro'),
                          Type.Literal('axum'),
                          Type.Literal('blitzjs'),
                          Type.Literal('brunch'),
                          Type.Literal('bun'),
                          Type.Literal('container'),
                          Type.Literal('create-react-app'),
                          Type.Literal('django'),
                          Type.Literal('docusaurus'),
                          Type.Literal('docusaurus-2'),
                          Type.Literal('dojo'),
                          Type.Literal('eleventy'),
                          Type.Literal('elysia'),
                          Type.Literal('ember'),
                          Type.Literal('eve'),
                          Type.Literal('express'),
                          Type.Literal('factory-eve'),
                          Type.Literal('fastapi'),
                          Type.Literal('fasthtml'),
                          Type.Literal('fastify'),
                          Type.Literal('flask'),
                          Type.Literal('gatsby'),
                          Type.Literal('go'),
                          Type.Literal('gridsome'),
                          Type.Literal('h3'),
                          Type.Literal('hexo'),
                          Type.Literal('hono'),
                          Type.Literal('hugo'),
                          Type.Literal('hydrogen'),
                          Type.Literal('ionic-angular'),
                          Type.Literal('ionic-react'),
                          Type.Literal('jekyll'),
                          Type.Literal('koa'),
                          Type.Literal('mastra'),
                          Type.Literal('middleman'),
                          Type.Literal('nestjs'),
                          Type.Literal('nextjs'),
                          Type.Literal('nitro'),
                          Type.Literal('node'),
                          Type.Literal('nuxtjs'),
                          Type.Literal('parcel'),
                          Type.Literal('polymer'),
                          Type.Literal('preact'),
                          Type.Literal('python'),
                          Type.Literal('react-router'),
                          Type.Literal('redwoodjs'),
                          Type.Literal('remix'),
                          Type.Literal('ruby'),
                          Type.Literal('rust'),
                          Type.Literal('saber'),
                          Type.Literal('sanity'),
                          Type.Literal('sanity-v2'),
                          Type.Literal('sapper'),
                          Type.Literal('scully'),
                          Type.Literal('services'),
                          Type.Literal('solidstart'),
                          Type.Literal('solidstart-1'),
                          Type.Literal('stencil'),
                          Type.Literal('storybook'),
                          Type.Literal('svelte'),
                          Type.Literal('sveltekit'),
                          Type.Literal('sveltekit-1'),
                          Type.Literal('tanstack-start'),
                          Type.Literal('tanstack-start-lovable'),
                          Type.Literal('umijs'),
                          Type.Literal('vite'),
                          Type.Literal('vitepress'),
                          Type.Literal('vue'),
                          Type.Literal('vuepress'),
                          Type.Literal('xmcp'),
                          Type.Literal('zola'),
                        ]),
                        Type.Null(),
                      ]),
                    ),
                    gitComments: Type.Optional(
                      Type.Object({
                        onCommit: Type.Union([Type.Literal(false), Type.Literal(true)], {
                          description: 'Whether the Vercel bot should comment on commits',
                        }),
                        onPullRequest: Type.Union([Type.Literal(false), Type.Literal(true)], {
                          description: 'Whether the Vercel bot should comment on PRs',
                        }),
                      }),
                    ),
                    gitForkProtection: Type.Optional(
                      Type.Union([Type.Literal(false), Type.Literal(true)]),
                    ),
                    gitLFS: Type.Optional(Type.Union([Type.Literal(false), Type.Literal(true)])),
                    gitProviderOptions: Type.Optional(
                      Type.Object({
                        consolidatedGitCommitStatus: Type.Optional(
                          Type.Object(
                            {
                              enabled: Type.Union([Type.Literal(false), Type.Literal(true)], {
                                description: 'Whether consolidated commit status is enabled.',
                              }),
                              propagateFailures: Type.Union(
                                [Type.Literal(false), Type.Literal(true)],
                                {
                                  description:
                                    'Whether to propagate individual deployment failures to the consolidated status.',
                                },
                              ),
                            },
                            {
                              description:
                                'Configuration for consolidated git commit status reporting. When enabled, Vercel will post a single consolidated commit status instead of individual statuses for each deployment.',
                            },
                          ),
                        ),
                        createDeployments: Type.Union(
                          [Type.Literal('disabled'), Type.Literal('enabled')],
                          {
                            description:
                              'Whether the Vercel bot should automatically create GitHub deployments https://docs.github.com/en/rest/deployments/deployments#about-deployments NOTE: repository-dispatch events should be used instead',
                          },
                        ),
                        disableRepositoryDispatchEvents: Type.Optional(
                          Type.Union([Type.Literal(false), Type.Literal(true)], {
                            description:
                              'Whether the Vercel bot should not automatically create GitHub repository-dispatch events on deployment events. https://vercel.com/docs/git/vercel-for-github#repository-dispatch-events - `true`: disable repository-dispatch events for this project (explicit override of the team setting). - `false`: enable repository-dispatch events for this project (explicit override of the team setting). - absent: inherit from `team.disableRepositoryDispatchEvents`.',
                          }),
                        ),
                        gitCommitStatus: Type.Optional(
                          Type.Union([Type.Literal(false), Type.Literal(true)], {
                            description:
                              'Whether Vercel should post commit statuses for this project. When omitted, commit statuses remain enabled.',
                          }),
                        ),
                        requireVerifiedCommits: Type.Optional(
                          Type.Union([Type.Literal(false), Type.Literal(true)], {
                            description:
                              'Whether the project requires commits to be signed & verified before deployments will be created. - `true`: require verified commits for this project (explicit override of the team setting). - `false`: do not require verified commits (explicit override of the team setting). - absent: inherit from `team.requireVerifiedCommits`.',
                          }),
                        ),
                      }),
                    ),
                    hasActiveBranches: Type.Optional(
                      Type.Union([Type.Literal(false), Type.Literal(true)]),
                    ),
                    hasDeployments: Type.Optional(
                      Type.Union([Type.Literal(false), Type.Literal(true)]),
                    ),
                    id: Type.String(),
                    installCommand: Type.Optional(Type.Union([Type.String(), Type.Null()])),
                    integrations: Type.Optional(
                      Type.Array(
                        Type.Object(
                          {
                            installationId: Type.String({
                              description: 'The integration installation ID.',
                              examples: ['icfg_3bwCLgxL8qt5kjRLcv2Dit7F'],
                            }),
                            resources: Type.Optional(
                              Type.Array(
                                Type.Object(
                                  { externalResourceId: Type.String() },
                                  {
                                    description:
                                      'The list of the installation resources connected to the project.',
                                  },
                                ),
                                {
                                  description:
                                    'The list of the installation resources connected to the project.',
                                },
                              ),
                            ),
                          },
                          { description: 'Integration installation enabled on the project.' },
                        ),
                      ),
                    ),
                    internalRoutes: Type.Optional(
                      Type.Array(
                        Type.Union([
                          Type.Object({
                            expiry: Type.Optional(Type.Number()),
                            src: Type.String(),
                            status: Type.Number(),
                          }),
                          Type.Object({
                            has: Type.Array(
                              Type.Union([
                                Type.Object({
                                  key: Type.Literal('x-vercel-ip-country'),
                                  type: Type.Literal('header'),
                                  value: Type.Object({ eq: Type.String() }),
                                }),
                                Type.Object({
                                  type: Type.Literal('host'),
                                  value: Type.Object({ eq: Type.String() }),
                                }),
                              ]),
                            ),
                            mitigate: Type.Object({ action: Type.Literal('block_legal_cwc') }),
                            src: Type.Optional(Type.String()),
                          }),
                        ]),
                      ),
                    ),
                    ipBuckets: Type.Optional(
                      Type.Array(
                        Type.Object({
                          bucket: Type.String(),
                          default: Type.Optional(
                            Type.Union([Type.Literal(false), Type.Literal(true)]),
                          ),
                          supportUntil: Type.Optional(Type.Number()),
                        }),
                      ),
                    ),
                    jobs: Type.Optional(
                      Type.Object({
                        'flag-definitions-present': Type.Optional(
                          Type.Object({ targets: Type.Array(Type.String()) }),
                        ),
                        'health-check': Type.Optional(
                          Type.Object({ targets: Type.Array(Type.String()) }),
                        ),
                        lint: Type.Optional(Type.Object({ targets: Type.Array(Type.String()) })),
                        'mfe-config-present': Type.Optional(
                          Type.Object({ targets: Type.Array(Type.String()) }),
                        ),
                        typecheck: Type.Optional(
                          Type.Object({ targets: Type.Array(Type.String()) }),
                        ),
                      }),
                    ),
                    lastAliasRequest: Type.Optional(
                      Type.Union([
                        Type.Object(
                          {
                            fromDeploymentId: Type.Union([Type.String(), Type.Null()]),
                            fromRollingReleaseId: Type.Optional(
                              Type.String({
                                description:
                                  'If rolling back from a rolling release, fromDeploymentId captures the "base" of that rolling release, and fromRollingReleaseId captures the "target" of that rolling release.',
                              }),
                            ),
                            jobStatus: Type.Union([
                              Type.Literal('failed'),
                              Type.Literal('in-progress'),
                              Type.Literal('pending'),
                              Type.Literal('skipped'),
                              Type.Literal('succeeded'),
                            ]),
                            requestedAt: Type.Number(),
                            toDeploymentId: Type.String(),
                            type: Type.Union([Type.Literal('promote'), Type.Literal('rollback')]),
                          },
                          {
                            description:
                              'The last promote or rollback request for the project and its job status. Only populated by `GET /v9/projects/{idOrName}` when called with `rollbackInfo=true`; `null` in every other response, even if a request exists.',
                          },
                        ),
                        Type.Null(),
                      ]),
                    ),
                    lastRollbackTarget: Type.Optional(
                      Type.Union([
                        Type.Object(
                          {},
                          {
                            description:
                              'Legacy mirror of `lastAliasRequest` without `type`, kept for CLI compatibility. Only populated by `GET /v9/projects/{idOrName}` when called with `rollbackInfo=true`; `null` in every other response.',
                          },
                        ),
                        Type.Null(),
                      ]),
                    ),
                    latestDeployments: Type.Optional(
                      Type.Array(
                        Type.Object({
                          alias: Type.Optional(Type.Array(Type.String())),
                          aliasAssigned: Type.Optional(
                            Type.Union([
                              Type.Union([
                                Type.Number(),
                                Type.Union([Type.Literal(false), Type.Literal(true)]),
                              ]),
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
                          branchMatcher: Type.Optional(
                            Type.Object({
                              pattern: Type.String({
                                description: 'The pattern to match against branch names',
                              }),
                              type: Type.Union(
                                [
                                  Type.Literal('endsWith'),
                                  Type.Literal('equals'),
                                  Type.Literal('startsWith'),
                                ],
                                { description: 'The type of matching to perform' },
                              ),
                            }),
                          ),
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
                              Type.Literal('canceled'),
                              Type.Literal('failed'),
                              Type.Literal('skipped'),
                              Type.Literal('succeeded'),
                            ]),
                          ),
                          checksState: Type.Optional(
                            Type.Union([
                              Type.Literal('completed'),
                              Type.Literal('registered'),
                              Type.Literal('running'),
                            ]),
                          ),
                          connectBuildsEnabled: Type.Optional(
                            Type.Union([Type.Literal(false), Type.Literal(true)]),
                          ),
                          connectConfigurationId: Type.Optional(Type.String()),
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
                          deletedAt: Type.Optional(Type.Number()),
                          deploymentHostname: Type.String(),
                          forced: Type.Optional(
                            Type.Union([Type.Literal(false), Type.Literal(true)]),
                          ),
                          id: Type.String(),
                          meta: Type.Optional(Type.Record(Type.String(), Type.String())),
                          monorepoManager: Type.Optional(Type.Union([Type.String(), Type.Null()])),
                          name: Type.String(),
                          oidcTokenClaims: Type.Optional(
                            Type.Object({
                              aud: Type.String(),
                              custom_environment_id: Type.Optional(Type.String()),
                              deployment_id: Type.Optional(Type.String()),
                              environment: Type.String(),
                              iss: Type.String(),
                              mfe_group_ids: Type.Optional(Type.Array(Type.String())),
                              owner: Type.String(),
                              owner_id: Type.String(),
                              plan: Type.Optional(Type.String()),
                              project: Type.String(),
                              project_id: Type.String(),
                              scope: Type.String(),
                              sub: Type.String(),
                            }),
                          ),
                          plan: Type.Union([
                            Type.Literal('enterprise'),
                            Type.Literal('hobby'),
                            Type.Literal('pro'),
                          ]),
                          previewCommentsEnabled: Type.Optional(
                            Type.Union([Type.Literal(false), Type.Literal(true)], {
                              description:
                                'Whether or not preview comments are enabled for the deployment',
                              examples: [false],
                            }),
                          ),
                          private: Type.Union([Type.Literal(false), Type.Literal(true)]),
                          readyAt: Type.Optional(Type.Number()),
                          readyState: Type.Union([
                            Type.Literal('BLOCKED'),
                            Type.Literal('BUILDING'),
                            Type.Literal('CANCELED'),
                            Type.Literal('ERROR'),
                            Type.Literal('INITIALIZING'),
                            Type.Literal('QUEUED'),
                            Type.Literal('READY'),
                          ]),
                          readySubstate: Type.Optional(
                            Type.Union([
                              Type.Literal('PROMOTED'),
                              Type.Literal('ROLLING'),
                              Type.Literal('STAGED'),
                            ]),
                          ),
                          requestedAt: Type.Optional(Type.Number()),
                          target: Type.Optional(Type.Union([Type.String(), Type.Null()])),
                          teamId: Type.Optional(Type.Union([Type.String(), Type.Null()])),
                          type: Type.Literal('LAMBDAS'),
                          url: Type.String(),
                          userId: Type.Optional(
                            Type.String({
                              description:
                                'Present for user creators; omitted for app/integration/system creators.',
                            }),
                          ),
                          withCache: Type.Optional(
                            Type.Union([Type.Literal(false), Type.Literal(true)]),
                          ),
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
                          gitCredentialId: Type.String(),
                          org: Type.String(),
                          productionBranch: Type.String(),
                          repo: Type.Optional(Type.String()),
                          repoId: Type.Optional(Type.Number()),
                          repoOwnerId: Type.Optional(
                            Type.Number({
                              description:
                                'A new field, should be included in all new project links, is being added just in time when a deployment is created. This is needed for Protected Git scopes.',
                            }),
                          ),
                          sourceless: Type.Optional(
                            Type.Union([Type.Literal(false), Type.Literal(true)]),
                          ),
                          type: Type.Literal('github'),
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
                          gitCredentialId: Type.String(),
                          org: Type.String(),
                          productionBranch: Type.String(),
                          repo: Type.Optional(Type.String()),
                          repoId: Type.Optional(Type.Number()),
                          repoOwnerId: Type.Optional(
                            Type.Number({
                              description:
                                'A new field, should be included in all new project links, is being added just in time when a deployment is created. This is needed for Protected Git scopes.',
                            }),
                          ),
                          sourceless: Type.Optional(
                            Type.Union([Type.Literal(false), Type.Literal(true)]),
                          ),
                          type: Type.Literal('github-limited'),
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
                          gitCredentialId: Type.String(),
                          host: Type.String(),
                          org: Type.String(),
                          productionBranch: Type.String(),
                          repo: Type.Optional(Type.String()),
                          repoId: Type.Optional(Type.Number()),
                          repoOwnerId: Type.Optional(
                            Type.Number({
                              description:
                                'A new field, should be included in all new project links, is being added just in time when a deployment is created. This is needed for Protected Git scopes.',
                            }),
                          ),
                          sourceless: Type.Optional(
                            Type.Union([Type.Literal(false), Type.Literal(true)]),
                          ),
                          type: Type.Literal('github-custom-host'),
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
                          gitCredentialId: Type.String(),
                          productionBranch: Type.String(),
                          projectId: Type.String(),
                          projectName: Type.String(),
                          projectNamespace: Type.String(),
                          projectNameWithNamespace: Type.String(),
                          projectOwnerId: Type.Optional(
                            Type.Number({
                              description:
                                'A new field, should be included in all new project links, is being added just in time when a deployment is created. This is needed for Protected Git scopes. This is the id of the top level group that a namespace belongs to. Gitlab supports group nesting (up to 20 levels).',
                            }),
                          ),
                          projectUrl: Type.String(),
                          sourceless: Type.Optional(
                            Type.Union([Type.Literal(false), Type.Literal(true)]),
                          ),
                          type: Type.Literal('gitlab'),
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
                          gitCredentialId: Type.String(),
                          name: Type.String(),
                          owner: Type.String(),
                          productionBranch: Type.String(),
                          slug: Type.String(),
                          sourceless: Type.Optional(
                            Type.Union([Type.Literal(false), Type.Literal(true)]),
                          ),
                          type: Type.Literal('bitbucket'),
                          updatedAt: Type.Optional(Type.Number()),
                          uuid: Type.String(),
                          workspaceUuid: Type.String(),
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
                          gitCredentialId: Type.String(),
                          org: Type.String(),
                          productionBranch: Type.String(),
                          repo: Type.String(),
                          repoId: Type.String(),
                          sourceless: Type.Optional(
                            Type.Union([Type.Literal(false), Type.Literal(true)]),
                          ),
                          type: Type.Literal('vercel'),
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
                          gitCredentialId: Type.String(),
                          org: Type.String(),
                          productionBranch: Type.String(),
                          repo: Type.String(),
                          repoId: Type.String(),
                          sourceless: Type.Optional(
                            Type.Union([Type.Literal(false), Type.Literal(true)]),
                          ),
                          type: Type.Literal('v0'),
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
                          gitCredentialId: Type.String(),
                          owner: Type.String({
                            description: 'Owner (namespace) slug, e.g. `acme`.',
                          }),
                          ownerId: Type.String({
                            description: 'Origin namespace id (`ns_…`) of the owner.',
                          }),
                          productionBranch: Type.String(),
                          repo: Type.String(),
                          repoId: Type.String({ description: 'Origin repository id.' }),
                          sourceless: Type.Optional(
                            Type.Union([Type.Literal(false), Type.Literal(true)]),
                          ),
                          type: Type.Literal('cursor-origin'),
                          updatedAt: Type.Optional(Type.Number()),
                        }),
                      ]),
                    ),
                    live: Type.Optional(Type.Union([Type.Literal(false), Type.Literal(true)])),
                    microfrontends: Type.Optional(
                      Type.Union([
                        Type.Object({
                          defaultRoute: Type.Optional(
                            Type.String({
                              description:
                                'A path that is used to take screenshots and as the default path in preview links when a domain for this microfrontend is shown in the UI. Includes the leading slash, e.g. `/docs`',
                            }),
                          ),
                          enabled: Type.Literal(true, {
                            description: 'Whether microfrontends are enabled for this project.',
                          }),
                          freeProjectForLegacyLimits: Type.Optional(
                            Type.Union([Type.Literal(false), Type.Literal(true)], {
                              description:
                                'Whether the project was part of the legacy limits for hobby and pro-trial before billing was added. This field is only set when the team is upgraded to a paid plan and we are backfilling the subscription status. We cap the subscription to 2 projects and set this field for the 3rd project. When this field is set, the project is not charged for and we do not call any billing APIs for this project.',
                            }),
                          ),
                          groupIds: Type.Array(Type.String(), {
                            minItems: 1,
                            description:
                              'The group IDs of microfrontends that this project belongs to. Each microfrontend project must belong to a microfrontends group that is the set of microfrontends that are used together.',
                          }),
                          isDefaultApp: Type.Literal(true),
                          updatedAt: Type.Number({
                            description:
                              'Timestamp when the microfrontends settings were last updated.',
                          }),
                        }),
                        Type.Object({
                          defaultRoute: Type.Optional(
                            Type.String({
                              description:
                                'A path that is used to take screenshots and as the default path in preview links when a domain for this microfrontend is shown in the UI. Includes the leading slash, e.g. `/docs`',
                            }),
                          ),
                          doNotInheritDefaultAppManagedRules: Type.Optional(
                            Type.Union([Type.Literal(false), Type.Literal(true)], {
                              description:
                                "Whether requests routed to this microfrontend skip the default app's managed rulesets (OWASP Core Ruleset, Bot Protection, AI Bots), so only this project's own managed rulesets apply to its routes. The default app's custom firewall rules apply either way.",
                            }),
                          ),
                          doNotRouteWithMicrofrontendsRouting: Type.Optional(
                            Type.Union([Type.Literal(false), Type.Literal(true)], {
                              description:
                                'Whether to add microfrontends routing to aliases. This means domains in this project will route as a microfrontend.',
                            }),
                          ),
                          enabled: Type.Literal(true, {
                            description: 'Whether microfrontends are enabled for this project.',
                          }),
                          freeProjectForLegacyLimits: Type.Optional(
                            Type.Union([Type.Literal(false), Type.Literal(true)], {
                              description:
                                'Whether the project was part of the legacy limits for hobby and pro-trial before billing was added. This field is only set when the team is upgraded to a paid plan and we are backfilling the subscription status. We cap the subscription to 2 projects and set this field for the 3rd project. When this field is set, the project is not charged for and we do not call any billing APIs for this project.',
                            }),
                          ),
                          groupIds: Type.Array(Type.String(), {
                            minItems: 1,
                            description:
                              'The group IDs of microfrontends that this project belongs to. Each microfrontend project must belong to a microfrontends group that is the set of microfrontends that are used together.',
                          }),
                          isDefaultApp: Type.Optional(Type.Literal(false)),
                          routeObservabilityToThisProject: Type.Optional(
                            Type.Union([Type.Literal(false), Type.Literal(true)], {
                              description:
                                'Whether observability data should be routed to this microfrontend project or a root project.',
                            }),
                          ),
                          updatedAt: Type.Number({
                            description:
                              'Timestamp when the microfrontends settings were last updated.',
                          }),
                        }),
                        Type.Object({
                          enabled: Type.Literal(false),
                          freeProjectForLegacyLimits: Type.Optional(
                            Type.Union([Type.Literal(false), Type.Literal(true)]),
                          ),
                          groupIds: Type.Array(Type.Any(), { minItems: 0, maxItems: 0 }),
                          updatedAt: Type.Number(),
                        }),
                      ]),
                    ),
                    name: Type.String(),
                    nodeVersion: Type.Union([
                      Type.Literal('10.x'),
                      Type.Literal('12.x'),
                      Type.Literal('14.x'),
                      Type.Literal('16.x'),
                      Type.Literal('18.x'),
                      Type.Literal('20.x'),
                      Type.Literal('22.x'),
                      Type.Literal('24.x'),
                      Type.Literal('26.x'),
                      Type.Literal('8.10.x'),
                    ]),
                    oidcTokenConfig: Type.Optional(
                      Type.Object({
                        enabled: Type.Optional(
                          Type.Union([Type.Literal(false), Type.Literal(true)], {
                            description:
                              'Whether or not to generate OpenID Connect JSON Web Tokens.',
                          }),
                        ),
                        issuerMode: Type.Optional(
                          Type.Union([Type.Literal('global'), Type.Literal('team')], {
                            description:
                              '- team: `https://oidc.vercel.com/[team_slug]` - global: `https://oidc.vercel.com`',
                          }),
                        ),
                      }),
                    ),
                    optionsAllowlist: Type.Optional(
                      Type.Union([
                        Type.Object({ paths: Type.Array(Type.Object({ value: Type.String() })) }),
                        Type.Null(),
                      ]),
                    ),
                    outputDirectory: Type.Optional(Type.Union([Type.String(), Type.Null()])),
                    passiveConnectConfigurationId: Type.Optional(
                      Type.Union([Type.String(), Type.Null()]),
                    ),
                    passport: Type.Optional(
                      Type.Union([
                        Type.Object({
                          connectorId: Type.String(),
                          deploymentType: Type.Union([
                            Type.Literal('all'),
                            Type.Literal('all_except_custom_domains'),
                            Type.Literal('preview'),
                            Type.Literal('prod_deployment_urls_and_all_previews'),
                          ]),
                        }),
                        Type.Null(),
                      ]),
                    ),
                    passwordProtection: Type.Optional(
                      Type.Union([
                        Type.Object(
                          {
                            deploymentType: Type.Union([
                              Type.Literal('all'),
                              Type.Literal('all_except_custom_domains'),
                              Type.Literal('preview'),
                              Type.Literal('prod_deployment_urls_and_all_previews'),
                            ]),
                          },
                          {
                            description:
                              'Password protection settings returned without the secret password hash.',
                          },
                        ),
                        Type.Null(),
                      ]),
                    ),
                    paused: Type.Optional(Type.Union([Type.Literal(false), Type.Literal(true)])),
                    permissions: Type.Optional(
                      Type.Object(
                        {
                          accessGroup: Type.Optional(
                            Type.Array(ACLActionSchema, {
                              description:
                                'Requested and authorized operations when `checkPermissions` is used. Legacy `includePermissions` responses contain a broader, non-authoritative permission summary.',
                            }),
                          ),
                          agent: Type.Optional(
                            Type.Array(ACLActionSchema, {
                              description:
                                'Requested and authorized operations when `checkPermissions` is used. Legacy `includePermissions` responses contain a broader, non-authoritative permission summary.',
                            }),
                          ),
                          aiGatewayApiKey: Type.Optional(
                            Type.Array(ACLActionSchema, {
                              description:
                                'Requested and authorized operations when `checkPermissions` is used. Legacy `includePermissions` responses contain a broader, non-authoritative permission summary.',
                            }),
                          ),
                          aiGatewayApiKeyBypassAll: Type.Optional(
                            Type.Array(ACLActionSchema, {
                              description:
                                'Requested and authorized operations when `checkPermissions` is used. Legacy `includePermissions` responses contain a broader, non-authoritative permission summary.',
                            }),
                          ),
                          aiGatewayApiKeyOwnedBySelf: Type.Optional(
                            Type.Array(ACLActionSchema, {
                              description:
                                'Requested and authorized operations when `checkPermissions` is used. Legacy `includePermissions` responses contain a broader, non-authoritative permission summary.',
                            }),
                          ),
                          aiGatewayApiKeySpendAttribution: Type.Optional(
                            Type.Array(ACLActionSchema, {
                              description:
                                'Requested and authorized operations when `checkPermissions` is used. Legacy `includePermissions` responses contain a broader, non-authoritative permission summary.',
                            }),
                          ),
                          aiGatewayApiKeyZdrExemption: Type.Optional(
                            Type.Array(ACLActionSchema, {
                              description:
                                'Requested and authorized operations when `checkPermissions` is used. Legacy `includePermissions` responses contain a broader, non-authoritative permission summary.',
                            }),
                          ),
                          aiGatewayBudget: Type.Optional(
                            Type.Array(ACLActionSchema, {
                              description:
                                'Requested and authorized operations when `checkPermissions` is used. Legacy `includePermissions` responses contain a broader, non-authoritative permission summary.',
                            }),
                          ),
                          aiGatewayBudgetOwnedBySelf: Type.Optional(
                            Type.Array(ACLActionSchema, {
                              description:
                                'Requested and authorized operations when `checkPermissions` is used. Legacy `includePermissions` responses contain a broader, non-authoritative permission summary.',
                            }),
                          ),
                          aiGatewayByokCredentials: Type.Optional(
                            Type.Array(ACLActionSchema, {
                              description:
                                'Requested and authorized operations when `checkPermissions` is used. Legacy `includePermissions` responses contain a broader, non-authoritative permission summary.',
                            }),
                          ),
                          aiGatewayCredits: Type.Optional(
                            Type.Array(ACLActionSchema, {
                              description:
                                'Requested and authorized operations when `checkPermissions` is used. Legacy `includePermissions` responses contain a broader, non-authoritative permission summary.',
                            }),
                          ),
                          aiGatewayGuardrails: Type.Optional(
                            Type.Array(ACLActionSchema, {
                              description:
                                'Requested and authorized operations when `checkPermissions` is used. Legacy `includePermissions` responses contain a broader, non-authoritative permission summary.',
                            }),
                          ),
                          aiGatewayPrivateModels: Type.Optional(
                            Type.Array(ACLActionSchema, {
                              description:
                                'Requested and authorized operations when `checkPermissions` is used. Legacy `includePermissions` responses contain a broader, non-authoritative permission summary.',
                            }),
                          ),
                          aiGatewayRules: Type.Optional(
                            Type.Array(ACLActionSchema, {
                              description:
                                'Requested and authorized operations when `checkPermissions` is used. Legacy `includePermissions` responses contain a broader, non-authoritative permission summary.',
                            }),
                          ),
                          aiGatewaySettings: Type.Optional(
                            Type.Array(ACLActionSchema, {
                              description:
                                'Requested and authorized operations when `checkPermissions` is used. Legacy `includePermissions` responses contain a broader, non-authoritative permission summary.',
                            }),
                          ),
                          aiGatewayTranscripts: Type.Optional(
                            Type.Array(ACLActionSchema, {
                              description:
                                'Requested and authorized operations when `checkPermissions` is used. Legacy `includePermissions` responses contain a broader, non-authoritative permission summary.',
                            }),
                          ),
                          aiGatewayTranscriptsSettings: Type.Optional(
                            Type.Array(ACLActionSchema, {
                              description:
                                'Requested and authorized operations when `checkPermissions` is used. Legacy `includePermissions` responses contain a broader, non-authoritative permission summary.',
                            }),
                          ),
                          aiGatewayUsage: Type.Optional(
                            Type.Array(ACLActionSchema, {
                              description:
                                'Requested and authorized operations when `checkPermissions` is used. Legacy `includePermissions` responses contain a broader, non-authoritative permission summary.',
                            }),
                          ),
                          aiGatewayVirtualModelConfigs: Type.Optional(
                            Type.Array(ACLActionSchema, {
                              description:
                                'Requested and authorized operations when `checkPermissions` is used. Legacy `includePermissions` responses contain a broader, non-authoritative permission summary.',
                            }),
                          ),
                          alertRules: Type.Optional(
                            Type.Array(ACLActionSchema, {
                              description:
                                'Requested and authorized operations when `checkPermissions` is used. Legacy `includePermissions` responses contain a broader, non-authoritative permission summary.',
                            }),
                          ),
                          alerts: Type.Optional(
                            Type.Array(ACLActionSchema, {
                              description:
                                'Requested and authorized operations when `checkPermissions` is used. Legacy `includePermissions` responses contain a broader, non-authoritative permission summary.',
                            }),
                          ),
                          aliasGlobal: Type.Optional(
                            Type.Array(ACLActionSchema, {
                              description:
                                'Requested and authorized operations when `checkPermissions` is used. Legacy `includePermissions` responses contain a broader, non-authoritative permission summary.',
                            }),
                          ),
                          aliasProject: Type.Optional(
                            Type.Array(ACLActionSchema, {
                              description:
                                'Requested and authorized operations when `checkPermissions` is used. Legacy `includePermissions` responses contain a broader, non-authoritative permission summary.',
                            }),
                          ),
                          aliasProtectionBypass: Type.Optional(
                            Type.Array(ACLActionSchema, {
                              description:
                                'Requested and authorized operations when `checkPermissions` is used. Legacy `includePermissions` responses contain a broader, non-authoritative permission summary.',
                            }),
                          ),
                          analytics: Type.Optional(
                            Type.Array(ACLActionSchema, {
                              description:
                                'Requested and authorized operations when `checkPermissions` is used. Legacy `includePermissions` responses contain a broader, non-authoritative permission summary.',
                            }),
                          ),
                          analyticsSampling: Type.Optional(
                            Type.Array(ACLActionSchema, {
                              description:
                                'Requested and authorized operations when `checkPermissions` is used. Legacy `includePermissions` responses contain a broader, non-authoritative permission summary.',
                            }),
                          ),
                          analyticsUsage: Type.Optional(
                            Type.Array(ACLActionSchema, {
                              description:
                                'Requested and authorized operations when `checkPermissions` is used. Legacy `includePermissions` responses contain a broader, non-authoritative permission summary.',
                            }),
                          ),
                          apiKey: Type.Optional(
                            Type.Array(ACLActionSchema, {
                              description:
                                'Requested and authorized operations when `checkPermissions` is used. Legacy `includePermissions` responses contain a broader, non-authoritative permission summary.',
                            }),
                          ),
                          apiKeyAiGateway: Type.Optional(
                            Type.Array(ACLActionSchema, {
                              description:
                                'Requested and authorized operations when `checkPermissions` is used. Legacy `includePermissions` responses contain a broader, non-authoritative permission summary.',
                            }),
                          ),
                          apiKeyOwnedBySelf: Type.Optional(
                            Type.Array(ACLActionSchema, {
                              description:
                                'Requested and authorized operations when `checkPermissions` is used. Legacy `includePermissions` responses contain a broader, non-authoritative permission summary.',
                            }),
                          ),
                          auditLog: Type.Optional(
                            Type.Array(ACLActionSchema, {
                              description:
                                'Requested and authorized operations when `checkPermissions` is used. Legacy `includePermissions` responses contain a broader, non-authoritative permission summary.',
                            }),
                          ),
                          automation: Type.Optional(
                            Type.Array(ACLActionSchema, {
                              description:
                                'Requested and authorized operations when `checkPermissions` is used. Legacy `includePermissions` responses contain a broader, non-authoritative permission summary.',
                            }),
                          ),
                          billingAddress: Type.Optional(
                            Type.Array(ACLActionSchema, {
                              description:
                                'Requested and authorized operations when `checkPermissions` is used. Legacy `includePermissions` responses contain a broader, non-authoritative permission summary.',
                            }),
                          ),
                          billingInformation: Type.Optional(
                            Type.Array(ACLActionSchema, {
                              description:
                                'Requested and authorized operations when `checkPermissions` is used. Legacy `includePermissions` responses contain a broader, non-authoritative permission summary.',
                            }),
                          ),
                          billingInvoice: Type.Optional(
                            Type.Array(ACLActionSchema, {
                              description:
                                'Requested and authorized operations when `checkPermissions` is used. Legacy `includePermissions` responses contain a broader, non-authoritative permission summary.',
                            }),
                          ),
                          billingInvoiceEmailRecipient: Type.Optional(
                            Type.Array(ACLActionSchema, {
                              description:
                                'Requested and authorized operations when `checkPermissions` is used. Legacy `includePermissions` responses contain a broader, non-authoritative permission summary.',
                            }),
                          ),
                          billingInvoiceLanguage: Type.Optional(
                            Type.Array(ACLActionSchema, {
                              description:
                                'Requested and authorized operations when `checkPermissions` is used. Legacy `includePermissions` responses contain a broader, non-authoritative permission summary.',
                            }),
                          ),
                          billingPlan: Type.Optional(
                            Type.Array(ACLActionSchema, {
                              description:
                                'Requested and authorized operations when `checkPermissions` is used. Legacy `includePermissions` responses contain a broader, non-authoritative permission summary.',
                            }),
                          ),
                          billingPurchaseOrder: Type.Optional(
                            Type.Array(ACLActionSchema, {
                              description:
                                'Requested and authorized operations when `checkPermissions` is used. Legacy `includePermissions` responses contain a broader, non-authoritative permission summary.',
                            }),
                          ),
                          billingRefund: Type.Optional(
                            Type.Array(ACLActionSchema, {
                              description:
                                'Requested and authorized operations when `checkPermissions` is used. Legacy `includePermissions` responses contain a broader, non-authoritative permission summary.',
                            }),
                          ),
                          billingTaxId: Type.Optional(
                            Type.Array(ACLActionSchema, {
                              description:
                                'Requested and authorized operations when `checkPermissions` is used. Legacy `includePermissions` responses contain a broader, non-authoritative permission summary.',
                            }),
                          ),
                          blob: Type.Optional(
                            Type.Array(ACLActionSchema, {
                              description:
                                'Requested and authorized operations when `checkPermissions` is used. Legacy `includePermissions` responses contain a broader, non-authoritative permission summary.',
                            }),
                          ),
                          blobStoreTokenSet: Type.Optional(
                            Type.Array(ACLActionSchema, {
                              description:
                                'Requested and authorized operations when `checkPermissions` is used. Legacy `includePermissions` responses contain a broader, non-authoritative permission summary.',
                            }),
                          ),
                          budget: Type.Optional(
                            Type.Array(ACLActionSchema, {
                              description:
                                'Requested and authorized operations when `checkPermissions` is used. Legacy `includePermissions` responses contain a broader, non-authoritative permission summary.',
                            }),
                          ),
                          buildMachine: Type.Optional(
                            Type.Array(ACLActionSchema, {
                              description:
                                'Requested and authorized operations when `checkPermissions` is used. Legacy `includePermissions` responses contain a broader, non-authoritative permission summary.',
                            }),
                          ),
                          buildMachineDefault: Type.Optional(
                            Type.Array(ACLActionSchema, {
                              description:
                                'Requested and authorized operations when `checkPermissions` is used. Legacy `includePermissions` responses contain a broader, non-authoritative permission summary.',
                            }),
                          ),
                          bulkRedirects: Type.Optional(
                            Type.Array(ACLActionSchema, {
                              description:
                                'Requested and authorized operations when `checkPermissions` is used. Legacy `includePermissions` responses contain a broader, non-authoritative permission summary.',
                            }),
                          ),
                          cacheArtifact: Type.Optional(
                            Type.Array(ACLActionSchema, {
                              description:
                                'Requested and authorized operations when `checkPermissions` is used. Legacy `includePermissions` responses contain a broader, non-authoritative permission summary.',
                            }),
                          ),
                          cacheArtifactUsageEvent: Type.Optional(
                            Type.Array(ACLActionSchema, {
                              description:
                                'Requested and authorized operations when `checkPermissions` is used. Legacy `includePermissions` responses contain a broader, non-authoritative permission summary.',
                            }),
                          ),
                          ciInvocations: Type.Optional(
                            Type.Array(ACLActionSchema, {
                              description:
                                'Requested and authorized operations when `checkPermissions` is used. Legacy `includePermissions` responses contain a broader, non-authoritative permission summary.',
                            }),
                          ),
                          ciLogs: Type.Optional(
                            Type.Array(ACLActionSchema, {
                              description:
                                'Requested and authorized operations when `checkPermissions` is used. Legacy `includePermissions` responses contain a broader, non-authoritative permission summary.',
                            }),
                          ),
                          ciRepository: Type.Optional(
                            Type.Array(ACLActionSchema, {
                              description:
                                'Requested and authorized operations when `checkPermissions` is used. Legacy `includePermissions` responses contain a broader, non-authoritative permission summary.',
                            }),
                          ),
                          codeChecks: Type.Optional(
                            Type.Array(ACLActionSchema, {
                              description:
                                'Requested and authorized operations when `checkPermissions` is used. Legacy `includePermissions` responses contain a broader, non-authoritative permission summary.',
                            }),
                          ),
                          codeOwners: Type.Optional(
                            Type.Array(ACLActionSchema, {
                              description:
                                'Requested and authorized operations when `checkPermissions` is used. Legacy `includePermissions` responses contain a broader, non-authoritative permission summary.',
                            }),
                          ),
                          concurrentBuilds: Type.Optional(
                            Type.Array(ACLActionSchema, {
                              description:
                                'Requested and authorized operations when `checkPermissions` is used. Legacy `includePermissions` responses contain a broader, non-authoritative permission summary.',
                            }),
                          ),
                          connect: Type.Optional(
                            Type.Array(ACLActionSchema, {
                              description:
                                'Requested and authorized operations when `checkPermissions` is used. Legacy `includePermissions` responses contain a broader, non-authoritative permission summary.',
                            }),
                          ),
                          connectConfiguration: Type.Optional(
                            Type.Array(ACLActionSchema, {
                              description:
                                'Requested and authorized operations when `checkPermissions` is used. Legacy `includePermissions` responses contain a broader, non-authoritative permission summary.',
                            }),
                          ),
                          connectConfigurationLink: Type.Optional(
                            Type.Array(ACLActionSchema, {
                              description:
                                'Requested and authorized operations when `checkPermissions` is used. Legacy `includePermissions` responses contain a broader, non-authoritative permission summary.',
                            }),
                          ),
                          connectLogs: Type.Optional(
                            Type.Array(ACLActionSchema, {
                              description:
                                'Requested and authorized operations when `checkPermissions` is used. Legacy `includePermissions` responses contain a broader, non-authoritative permission summary.',
                            }),
                          ),
                          connexClient: Type.Optional(
                            Type.Array(ACLActionSchema, {
                              description:
                                'Requested and authorized operations when `checkPermissions` is used. Legacy `includePermissions` responses contain a broader, non-authoritative permission summary.',
                            }),
                          ),
                          connexClientAccess: Type.Optional(
                            Type.Array(ACLActionSchema, {
                              description:
                                'Requested and authorized operations when `checkPermissions` is used. Legacy `includePermissions` responses contain a broader, non-authoritative permission summary.',
                            }),
                          ),
                          connexClientProject: Type.Optional(
                            Type.Array(ACLActionSchema, {
                              description:
                                'Requested and authorized operations when `checkPermissions` is used. Legacy `includePermissions` responses contain a broader, non-authoritative permission summary.',
                            }),
                          ),
                          connexContact: Type.Optional(
                            Type.Array(ACLActionSchema, {
                              description:
                                'Requested and authorized operations when `checkPermissions` is used. Legacy `includePermissions` responses contain a broader, non-authoritative permission summary.',
                            }),
                          ),
                          connexInstallation: Type.Optional(
                            Type.Array(ACLActionSchema, {
                              description:
                                'Requested and authorized operations when `checkPermissions` is used. Legacy `includePermissions` responses contain a broader, non-authoritative permission summary.',
                            }),
                          ),
                          connexToken: Type.Optional(
                            Type.Array(ACLActionSchema, {
                              description:
                                'Requested and authorized operations when `checkPermissions` is used. Legacy `includePermissions` responses contain a broader, non-authoritative permission summary.',
                            }),
                          ),
                          cursorOriginInstallation: Type.Optional(
                            Type.Array(ACLActionSchema, {
                              description:
                                'Requested and authorized operations when `checkPermissions` is used. Legacy `includePermissions` responses contain a broader, non-authoritative permission summary.',
                            }),
                          ),
                          dataCacheBillingSettings: Type.Optional(
                            Type.Array(ACLActionSchema, {
                              description:
                                'Requested and authorized operations when `checkPermissions` is used. Legacy `includePermissions` responses contain a broader, non-authoritative permission summary.',
                            }),
                          ),
                          dataCacheNamespace: Type.Optional(
                            Type.Array(ACLActionSchema, {
                              description:
                                'Requested and authorized operations when `checkPermissions` is used. Legacy `includePermissions` responses contain a broader, non-authoritative permission summary.',
                            }),
                          ),
                          defaultDeploymentProtection: Type.Optional(
                            Type.Array(ACLActionSchema, {
                              description:
                                'Requested and authorized operations when `checkPermissions` is used. Legacy `includePermissions` responses contain a broader, non-authoritative permission summary.',
                            }),
                          ),
                          deployment: Type.Optional(
                            Type.Array(ACLActionSchema, {
                              description:
                                'Requested and authorized operations when `checkPermissions` is used. Legacy `includePermissions` responses contain a broader, non-authoritative permission summary.',
                            }),
                          ),
                          deploymentBuildLogs: Type.Optional(
                            Type.Array(ACLActionSchema, {
                              description:
                                'Requested and authorized operations when `checkPermissions` is used. Legacy `includePermissions` responses contain a broader, non-authoritative permission summary.',
                            }),
                          ),
                          deploymentCheck: Type.Optional(
                            Type.Array(ACLActionSchema, {
                              description:
                                'Requested and authorized operations when `checkPermissions` is used. Legacy `includePermissions` responses contain a broader, non-authoritative permission summary.',
                            }),
                          ),
                          deploymentCheckPreview: Type.Optional(
                            Type.Array(ACLActionSchema, {
                              description:
                                'Requested and authorized operations when `checkPermissions` is used. Legacy `includePermissions` responses contain a broader, non-authoritative permission summary.',
                            }),
                          ),
                          deploymentCheckReRunFromProductionBranch: Type.Optional(
                            Type.Array(ACLActionSchema, {
                              description:
                                'Requested and authorized operations when `checkPermissions` is used. Legacy `includePermissions` responses contain a broader, non-authoritative permission summary.',
                            }),
                          ),
                          deploymentPolicy: Type.Optional(
                            Type.Array(ACLActionSchema, {
                              description:
                                'Requested and authorized operations when `checkPermissions` is used. Legacy `includePermissions` responses contain a broader, non-authoritative permission summary.',
                            }),
                          ),
                          deploymentPreview: Type.Optional(
                            Type.Array(ACLActionSchema, {
                              description:
                                'Requested and authorized operations when `checkPermissions` is used. Legacy `includePermissions` responses contain a broader, non-authoritative permission summary.',
                            }),
                          ),
                          deploymentPrivate: Type.Optional(
                            Type.Array(ACLActionSchema, {
                              description:
                                'Requested and authorized operations when `checkPermissions` is used. Legacy `includePermissions` responses contain a broader, non-authoritative permission summary.',
                            }),
                          ),
                          deploymentProductionGit: Type.Optional(
                            Type.Array(ACLActionSchema, {
                              description:
                                'Requested and authorized operations when `checkPermissions` is used. Legacy `includePermissions` responses contain a broader, non-authoritative permission summary.',
                            }),
                          ),
                          deploymentPromote: Type.Optional(
                            Type.Array(ACLActionSchema, {
                              description:
                                'Requested and authorized operations when `checkPermissions` is used. Legacy `includePermissions` responses contain a broader, non-authoritative permission summary.',
                            }),
                          ),
                          deploymentProtectionException: Type.Optional(
                            Type.Array(ACLActionSchema, {
                              description:
                                'Requested and authorized operations when `checkPermissions` is used. Legacy `includePermissions` responses contain a broader, non-authoritative permission summary.',
                            }),
                          ),
                          deploymentRollback: Type.Optional(
                            Type.Array(ACLActionSchema, {
                              description:
                                'Requested and authorized operations when `checkPermissions` is used. Legacy `includePermissions` responses contain a broader, non-authoritative permission summary.',
                            }),
                          ),
                          deploymentV0: Type.Optional(
                            Type.Array(ACLActionSchema, {
                              description:
                                'Requested and authorized operations when `checkPermissions` is used. Legacy `includePermissions` responses contain a broader, non-authoritative permission summary.',
                            }),
                          ),
                          desktopDevice: Type.Optional(
                            Type.Array(ACLActionSchema, {
                              description:
                                'Requested and authorized operations when `checkPermissions` is used. Legacy `includePermissions` responses contain a broader, non-authoritative permission summary.',
                            }),
                          ),
                          domain: Type.Optional(
                            Type.Array(ACLActionSchema, {
                              description:
                                'Requested and authorized operations when `checkPermissions` is used. Legacy `includePermissions` responses contain a broader, non-authoritative permission summary.',
                            }),
                          ),
                          domainAcceptDelegation: Type.Optional(
                            Type.Array(ACLActionSchema, {
                              description:
                                'Requested and authorized operations when `checkPermissions` is used. Legacy `includePermissions` responses contain a broader, non-authoritative permission summary.',
                            }),
                          ),
                          domainAuthCodes: Type.Optional(
                            Type.Array(ACLActionSchema, {
                              description:
                                'Requested and authorized operations when `checkPermissions` is used. Legacy `includePermissions` responses contain a broader, non-authoritative permission summary.',
                            }),
                          ),
                          domainCertificate: Type.Optional(
                            Type.Array(ACLActionSchema, {
                              description:
                                'Requested and authorized operations when `checkPermissions` is used. Legacy `includePermissions` responses contain a broader, non-authoritative permission summary.',
                            }),
                          ),
                          domainCheckConfig: Type.Optional(
                            Type.Array(ACLActionSchema, {
                              description:
                                'Requested and authorized operations when `checkPermissions` is used. Legacy `includePermissions` responses contain a broader, non-authoritative permission summary.',
                            }),
                          ),
                          domainMove: Type.Optional(
                            Type.Array(ACLActionSchema, {
                              description:
                                'Requested and authorized operations when `checkPermissions` is used. Legacy `includePermissions` responses contain a broader, non-authoritative permission summary.',
                            }),
                          ),
                          domainPurchase: Type.Optional(
                            Type.Array(ACLActionSchema, {
                              description:
                                'Requested and authorized operations when `checkPermissions` is used. Legacy `includePermissions` responses contain a broader, non-authoritative permission summary.',
                            }),
                          ),
                          domainRecord: Type.Optional(
                            Type.Array(ACLActionSchema, {
                              description:
                                'Requested and authorized operations when `checkPermissions` is used. Legacy `includePermissions` responses contain a broader, non-authoritative permission summary.',
                            }),
                          ),
                          domainTransferIn: Type.Optional(
                            Type.Array(ACLActionSchema, {
                              description:
                                'Requested and authorized operations when `checkPermissions` is used. Legacy `includePermissions` responses contain a broader, non-authoritative permission summary.',
                            }),
                          ),
                          drain: Type.Optional(
                            Type.Array(ACLActionSchema, {
                              description:
                                'Requested and authorized operations when `checkPermissions` is used. Legacy `includePermissions` responses contain a broader, non-authoritative permission summary.',
                            }),
                          ),
                          drive: Type.Optional(
                            Type.Array(ACLActionSchema, {
                              description:
                                'Requested and authorized operations when `checkPermissions` is used. Legacy `includePermissions` responses contain a broader, non-authoritative permission summary.',
                            }),
                          ),
                          edgeCacheNamespace: Type.Optional(
                            Type.Array(ACLActionSchema, {
                              description:
                                'Requested and authorized operations when `checkPermissions` is used. Legacy `includePermissions` responses contain a broader, non-authoritative permission summary.',
                            }),
                          ),
                          edgeConfig: Type.Optional(
                            Type.Array(ACLActionSchema, {
                              description:
                                'Requested and authorized operations when `checkPermissions` is used. Legacy `includePermissions` responses contain a broader, non-authoritative permission summary.',
                            }),
                          ),
                          edgeConfigItem: Type.Optional(
                            Type.Array(ACLActionSchema, {
                              description:
                                'Requested and authorized operations when `checkPermissions` is used. Legacy `includePermissions` responses contain a broader, non-authoritative permission summary.',
                            }),
                          ),
                          edgeConfigSchema: Type.Optional(
                            Type.Array(ACLActionSchema, {
                              description:
                                'Requested and authorized operations when `checkPermissions` is used. Legacy `includePermissions` responses contain a broader, non-authoritative permission summary.',
                            }),
                          ),
                          edgeConfigToken: Type.Optional(
                            Type.Array(ACLActionSchema, {
                              description:
                                'Requested and authorized operations when `checkPermissions` is used. Legacy `includePermissions` responses contain a broader, non-authoritative permission summary.',
                            }),
                          ),
                          emaSetup: Type.Optional(
                            Type.Array(ACLActionSchema, {
                              description:
                                'Requested and authorized operations when `checkPermissions` is used. Legacy `includePermissions` responses contain a broader, non-authoritative permission summary.',
                            }),
                          ),
                          endpointVerification: Type.Optional(
                            Type.Array(ACLActionSchema, {
                              description:
                                'Requested and authorized operations when `checkPermissions` is used. Legacy `includePermissions` responses contain a broader, non-authoritative permission summary.',
                            }),
                          ),
                          environments: Type.Optional(
                            Type.Array(ACLActionSchema, {
                              description:
                                'Requested and authorized operations when `checkPermissions` is used. Legacy `includePermissions` responses contain a broader, non-authoritative permission summary.',
                            }),
                          ),
                          event: Type.Optional(
                            Type.Array(ACLActionSchema, {
                              description:
                                'Requested and authorized operations when `checkPermissions` is used. Legacy `includePermissions` responses contain a broader, non-authoritative permission summary.',
                            }),
                          ),
                          fileUpload: Type.Optional(
                            Type.Array(ACLActionSchema, {
                              description:
                                'Requested and authorized operations when `checkPermissions` is used. Legacy `includePermissions` responses contain a broader, non-authoritative permission summary.',
                            }),
                          ),
                          flagsExplorerSubscription: Type.Optional(
                            Type.Array(ACLActionSchema, {
                              description:
                                'Requested and authorized operations when `checkPermissions` is used. Legacy `includePermissions` responses contain a broader, non-authoritative permission summary.',
                            }),
                          ),
                          gitCredentialGrant: Type.Optional(
                            Type.Array(ACLActionSchema, {
                              description:
                                'Requested and authorized operations when `checkPermissions` is used. Legacy `includePermissions` responses contain a broader, non-authoritative permission summary.',
                            }),
                          ),
                          githubUsage: Type.Optional(
                            Type.Array(ACLActionSchema, {
                              description:
                                'Requested and authorized operations when `checkPermissions` is used. Legacy `includePermissions` responses contain a broader, non-authoritative permission summary.',
                            }),
                          ),
                          gitRepository: Type.Optional(
                            Type.Array(ACLActionSchema, {
                              description:
                                'Requested and authorized operations when `checkPermissions` is used. Legacy `includePermissions` responses contain a broader, non-authoritative permission summary.',
                            }),
                          ),
                          imageOptimizationNewPrice: Type.Optional(
                            Type.Array(ACLActionSchema, {
                              description:
                                'Requested and authorized operations when `checkPermissions` is used. Legacy `includePermissions` responses contain a broader, non-authoritative permission summary.',
                            }),
                          ),
                          integration: Type.Optional(
                            Type.Array(ACLActionSchema, {
                              description:
                                'Requested and authorized operations when `checkPermissions` is used. Legacy `includePermissions` responses contain a broader, non-authoritative permission summary.',
                            }),
                          ),
                          integrationAccount: Type.Optional(
                            Type.Array(ACLActionSchema, {
                              description:
                                'Requested and authorized operations when `checkPermissions` is used. Legacy `includePermissions` responses contain a broader, non-authoritative permission summary.',
                            }),
                          ),
                          integrationConfiguration: Type.Optional(
                            Type.Array(ACLActionSchema, {
                              description:
                                'Requested and authorized operations when `checkPermissions` is used. Legacy `includePermissions` responses contain a broader, non-authoritative permission summary.',
                            }),
                          ),
                          integrationConfigurationProjects: Type.Optional(
                            Type.Array(ACLActionSchema, {
                              description:
                                'Requested and authorized operations when `checkPermissions` is used. Legacy `includePermissions` responses contain a broader, non-authoritative permission summary.',
                            }),
                          ),
                          integrationConfigurationRole: Type.Optional(
                            Type.Array(ACLActionSchema, {
                              description:
                                'Requested and authorized operations when `checkPermissions` is used. Legacy `includePermissions` responses contain a broader, non-authoritative permission summary.',
                            }),
                          ),
                          integrationConfigurationTransfer: Type.Optional(
                            Type.Array(ACLActionSchema, {
                              description:
                                'Requested and authorized operations when `checkPermissions` is used. Legacy `includePermissions` responses contain a broader, non-authoritative permission summary.',
                            }),
                          ),
                          integrationDeploymentAction: Type.Optional(
                            Type.Array(ACLActionSchema, {
                              description:
                                'Requested and authorized operations when `checkPermissions` is used. Legacy `includePermissions` responses contain a broader, non-authoritative permission summary.',
                            }),
                          ),
                          integrationEvent: Type.Optional(
                            Type.Array(ACLActionSchema, {
                              description:
                                'Requested and authorized operations when `checkPermissions` is used. Legacy `includePermissions` responses contain a broader, non-authoritative permission summary.',
                            }),
                          ),
                          integrationLog: Type.Optional(
                            Type.Array(ACLActionSchema, {
                              description:
                                'Requested and authorized operations when `checkPermissions` is used. Legacy `includePermissions` responses contain a broader, non-authoritative permission summary.',
                            }),
                          ),
                          integrationPullRequest: Type.Optional(
                            Type.Array(ACLActionSchema, {
                              description:
                                'Requested and authorized operations when `checkPermissions` is used. Legacy `includePermissions` responses contain a broader, non-authoritative permission summary.',
                            }),
                          ),
                          integrationResource: Type.Optional(
                            Type.Array(ACLActionSchema, {
                              description:
                                'Requested and authorized operations when `checkPermissions` is used. Legacy `includePermissions` responses contain a broader, non-authoritative permission summary.',
                            }),
                          ),
                          integrationResourceData: Type.Optional(
                            Type.Array(ACLActionSchema, {
                              description:
                                'Requested and authorized operations when `checkPermissions` is used. Legacy `includePermissions` responses contain a broader, non-authoritative permission summary.',
                            }),
                          ),
                          integrationResourceReplCommand: Type.Optional(
                            Type.Array(ACLActionSchema, {
                              description:
                                'Requested and authorized operations when `checkPermissions` is used. Legacy `includePermissions` responses contain a broader, non-authoritative permission summary.',
                            }),
                          ),
                          integrationResourceSecrets: Type.Optional(
                            Type.Array(ACLActionSchema, {
                              description:
                                'Requested and authorized operations when `checkPermissions` is used. Legacy `includePermissions` responses contain a broader, non-authoritative permission summary.',
                            }),
                          ),
                          integrationSSOSession: Type.Optional(
                            Type.Array(ACLActionSchema, {
                              description:
                                'Requested and authorized operations when `checkPermissions` is used. Legacy `includePermissions` responses contain a broader, non-authoritative permission summary.',
                            }),
                          ),
                          integrationStoreTokenSet: Type.Optional(
                            Type.Array(ACLActionSchema, {
                              description:
                                'Requested and authorized operations when `checkPermissions` is used. Legacy `includePermissions` responses contain a broader, non-authoritative permission summary.',
                            }),
                          ),
                          integrationStrict: Type.Optional(
                            Type.Array(ACLActionSchema, {
                              description:
                                'Requested and authorized operations when `checkPermissions` is used. Legacy `includePermissions` responses contain a broader, non-authoritative permission summary.',
                            }),
                          ),
                          integrationVercelConfigurationOverride: Type.Optional(
                            Type.Array(ACLActionSchema, {
                              description:
                                'Requested and authorized operations when `checkPermissions` is used. Legacy `includePermissions` responses contain a broader, non-authoritative permission summary.',
                            }),
                          ),
                          ipBlocking: Type.Optional(
                            Type.Array(ACLActionSchema, {
                              description:
                                'Requested and authorized operations when `checkPermissions` is used. Legacy `includePermissions` responses contain a broader, non-authoritative permission summary.',
                            }),
                          ),
                          job: Type.Optional(
                            Type.Array(ACLActionSchema, {
                              description:
                                'Requested and authorized operations when `checkPermissions` is used. Legacy `includePermissions` responses contain a broader, non-authoritative permission summary.',
                            }),
                          ),
                          jobGlobal: Type.Optional(
                            Type.Array(ACLActionSchema, {
                              description:
                                'Requested and authorized operations when `checkPermissions` is used. Legacy `includePermissions` responses contain a broader, non-authoritative permission summary.',
                            }),
                          ),
                          kmsIssuer: Type.Optional(
                            Type.Array(ACLActionSchema, {
                              description:
                                'Requested and authorized operations when `checkPermissions` is used. Legacy `includePermissions` responses contain a broader, non-authoritative permission summary.',
                            }),
                          ),
                          kmsProjectGrant: Type.Optional(
                            Type.Array(ACLActionSchema, {
                              description:
                                'Requested and authorized operations when `checkPermissions` is used. Legacy `includePermissions` responses contain a broader, non-authoritative permission summary.',
                            }),
                          ),
                          logDrain: Type.Optional(
                            Type.Array(ACLActionSchema, {
                              description:
                                'Requested and authorized operations when `checkPermissions` is used. Legacy `includePermissions` responses contain a broader, non-authoritative permission summary.',
                            }),
                          ),
                          logs: Type.Optional(
                            Type.Array(ACLActionSchema, {
                              description:
                                'Requested and authorized operations when `checkPermissions` is used. Legacy `includePermissions` responses contain a broader, non-authoritative permission summary.',
                            }),
                          ),
                          logsPreset: Type.Optional(
                            Type.Array(ACLActionSchema, {
                              description:
                                'Requested and authorized operations when `checkPermissions` is used. Legacy `includePermissions` responses contain a broader, non-authoritative permission summary.',
                            }),
                          ),
                          marketplaceBillingData: Type.Optional(
                            Type.Array(ACLActionSchema, {
                              description:
                                'Requested and authorized operations when `checkPermissions` is used. Legacy `includePermissions` responses contain a broader, non-authoritative permission summary.',
                            }),
                          ),
                          marketplaceExperimentationEdgeConfigData: Type.Optional(
                            Type.Array(ACLActionSchema, {
                              description:
                                'Requested and authorized operations when `checkPermissions` is used. Legacy `includePermissions` responses contain a broader, non-authoritative permission summary.',
                            }),
                          ),
                          marketplaceExperimentationItem: Type.Optional(
                            Type.Array(ACLActionSchema, {
                              description:
                                'Requested and authorized operations when `checkPermissions` is used. Legacy `includePermissions` responses contain a broader, non-authoritative permission summary.',
                            }),
                          ),
                          marketplaceFlexCommit: Type.Optional(
                            Type.Array(ACLActionSchema, {
                              description:
                                'Requested and authorized operations when `checkPermissions` is used. Legacy `includePermissions` responses contain a broader, non-authoritative permission summary.',
                            }),
                          ),
                          marketplaceInstallationMember: Type.Optional(
                            Type.Array(ACLActionSchema, {
                              description:
                                'Requested and authorized operations when `checkPermissions` is used. Legacy `includePermissions` responses contain a broader, non-authoritative permission summary.',
                            }),
                          ),
                          marketplaceInvoice: Type.Optional(
                            Type.Array(ACLActionSchema, {
                              description:
                                'Requested and authorized operations when `checkPermissions` is used. Legacy `includePermissions` responses contain a broader, non-authoritative permission summary.',
                            }),
                          ),
                          marketplaceSettings: Type.Optional(
                            Type.Array(ACLActionSchema, {
                              description:
                                'Requested and authorized operations when `checkPermissions` is used. Legacy `includePermissions` responses contain a broader, non-authoritative permission summary.',
                            }),
                          ),
                          messageboard: Type.Optional(
                            Type.Array(ACLActionSchema, {
                              description:
                                'Requested and authorized operations when `checkPermissions` is used. Legacy `includePermissions` responses contain a broader, non-authoritative permission summary.',
                            }),
                          ),
                          messageboardChannel: Type.Optional(
                            Type.Array(ACLActionSchema, {
                              description:
                                'Requested and authorized operations when `checkPermissions` is used. Legacy `includePermissions` responses contain a broader, non-authoritative permission summary.',
                            }),
                          ),
                          messageboardMessage: Type.Optional(
                            Type.Array(ACLActionSchema, {
                              description:
                                'Requested and authorized operations when `checkPermissions` is used. Legacy `includePermissions` responses contain a broader, non-authoritative permission summary.',
                            }),
                          ),
                          messageboardModeration: Type.Optional(
                            Type.Array(ACLActionSchema, {
                              description:
                                'Requested and authorized operations when `checkPermissions` is used. Legacy `includePermissions` responses contain a broader, non-authoritative permission summary.',
                            }),
                          ),
                          messageboardReaction: Type.Optional(
                            Type.Array(ACLActionSchema, {
                              description:
                                'Requested and authorized operations when `checkPermissions` is used. Legacy `includePermissions` responses contain a broader, non-authoritative permission summary.',
                            }),
                          ),
                          messageboardTask: Type.Optional(
                            Type.Array(ACLActionSchema, {
                              description:
                                'Requested and authorized operations when `checkPermissions` is used. Legacy `includePermissions` responses contain a broader, non-authoritative permission summary.',
                            }),
                          ),
                          Monitoring: Type.Optional(
                            Type.Array(ACLActionSchema, {
                              description:
                                'Requested and authorized operations when `checkPermissions` is used. Legacy `includePermissions` responses contain a broader, non-authoritative permission summary.',
                            }),
                          ),
                          monitoringAlert: Type.Optional(
                            Type.Array(ACLActionSchema, {
                              description:
                                'Requested and authorized operations when `checkPermissions` is used. Legacy `includePermissions` responses contain a broader, non-authoritative permission summary.',
                            }),
                          ),
                          monitoringChart: Type.Optional(
                            Type.Array(ACLActionSchema, {
                              description:
                                'Requested and authorized operations when `checkPermissions` is used. Legacy `includePermissions` responses contain a broader, non-authoritative permission summary.',
                            }),
                          ),
                          monitoringQuery: Type.Optional(
                            Type.Array(ACLActionSchema, {
                              description:
                                'Requested and authorized operations when `checkPermissions` is used. Legacy `includePermissions` responses contain a broader, non-authoritative permission summary.',
                            }),
                          ),
                          monitoringSettings: Type.Optional(
                            Type.Array(ACLActionSchema, {
                              description:
                                'Requested and authorized operations when `checkPermissions` is used. Legacy `includePermissions` responses contain a broader, non-authoritative permission summary.',
                            }),
                          ),
                          notificationCustomerBudget: Type.Optional(
                            Type.Array(ACLActionSchema, {
                              description:
                                'Requested and authorized operations when `checkPermissions` is used. Legacy `includePermissions` responses contain a broader, non-authoritative permission summary.',
                            }),
                          ),
                          notificationDeploymentFailed: Type.Optional(
                            Type.Array(ACLActionSchema, {
                              description:
                                'Requested and authorized operations when `checkPermissions` is used. Legacy `includePermissions` responses contain a broader, non-authoritative permission summary.',
                            }),
                          ),
                          notificationDomainConfiguration: Type.Optional(
                            Type.Array(ACLActionSchema, {
                              description:
                                'Requested and authorized operations when `checkPermissions` is used. Legacy `includePermissions` responses contain a broader, non-authoritative permission summary.',
                            }),
                          ),
                          notificationDomainExpire: Type.Optional(
                            Type.Array(ACLActionSchema, {
                              description:
                                'Requested and authorized operations when `checkPermissions` is used. Legacy `includePermissions` responses contain a broader, non-authoritative permission summary.',
                            }),
                          ),
                          notificationDomainMoved: Type.Optional(
                            Type.Array(ACLActionSchema, {
                              description:
                                'Requested and authorized operations when `checkPermissions` is used. Legacy `includePermissions` responses contain a broader, non-authoritative permission summary.',
                            }),
                          ),
                          notificationDomainPurchase: Type.Optional(
                            Type.Array(ACLActionSchema, {
                              description:
                                'Requested and authorized operations when `checkPermissions` is used. Legacy `includePermissions` responses contain a broader, non-authoritative permission summary.',
                            }),
                          ),
                          notificationDomainRenewal: Type.Optional(
                            Type.Array(ACLActionSchema, {
                              description:
                                'Requested and authorized operations when `checkPermissions` is used. Legacy `includePermissions` responses contain a broader, non-authoritative permission summary.',
                            }),
                          ),
                          notificationDomainTransfer: Type.Optional(
                            Type.Array(ACLActionSchema, {
                              description:
                                'Requested and authorized operations when `checkPermissions` is used. Legacy `includePermissions` responses contain a broader, non-authoritative permission summary.',
                            }),
                          ),
                          notificationDomainUnverified: Type.Optional(
                            Type.Array(ACLActionSchema, {
                              description:
                                'Requested and authorized operations when `checkPermissions` is used. Legacy `includePermissions` responses contain a broader, non-authoritative permission summary.',
                            }),
                          ),
                          NotificationMonitoringAlert: Type.Optional(
                            Type.Array(ACLActionSchema, {
                              description:
                                'Requested and authorized operations when `checkPermissions` is used. Legacy `includePermissions` responses contain a broader, non-authoritative permission summary.',
                            }),
                          ),
                          notificationPaymentFailed: Type.Optional(
                            Type.Array(ACLActionSchema, {
                              description:
                                'Requested and authorized operations when `checkPermissions` is used. Legacy `includePermissions` responses contain a broader, non-authoritative permission summary.',
                            }),
                          ),
                          notificationPreferences: Type.Optional(
                            Type.Array(ACLActionSchema, {
                              description:
                                'Requested and authorized operations when `checkPermissions` is used. Legacy `includePermissions` responses contain a broader, non-authoritative permission summary.',
                            }),
                          ),
                          notificationStatementOfReasons: Type.Optional(
                            Type.Array(ACLActionSchema, {
                              description:
                                'Requested and authorized operations when `checkPermissions` is used. Legacy `includePermissions` responses contain a broader, non-authoritative permission summary.',
                            }),
                          ),
                          notificationUsageAlert: Type.Optional(
                            Type.Array(ACLActionSchema, {
                              description:
                                'Requested and authorized operations when `checkPermissions` is used. Legacy `includePermissions` responses contain a broader, non-authoritative permission summary.',
                            }),
                          ),
                          oauth2Application: Type.Optional(
                            Type.Array(ACLActionSchema, {
                              description:
                                'Requested and authorized operations when `checkPermissions` is used. Legacy `includePermissions` responses contain a broader, non-authoritative permission summary.',
                            }),
                          ),
                          oauth2Connection: Type.Optional(
                            Type.Array(ACLActionSchema, {
                              description:
                                'Requested and authorized operations when `checkPermissions` is used. Legacy `includePermissions` responses contain a broader, non-authoritative permission summary.',
                            }),
                          ),
                          observabilityConfiguration: Type.Optional(
                            Type.Array(ACLActionSchema, {
                              description:
                                'Requested and authorized operations when `checkPermissions` is used. Legacy `includePermissions` responses contain a broader, non-authoritative permission summary.',
                            }),
                          ),
                          observabilityData: Type.Optional(
                            Type.Array(ACLActionSchema, {
                              description:
                                'Requested and authorized operations when `checkPermissions` is used. Legacy `includePermissions` responses contain a broader, non-authoritative permission summary.',
                            }),
                          ),
                          observabilityFunnel: Type.Optional(
                            Type.Array(ACLActionSchema, {
                              description:
                                'Requested and authorized operations when `checkPermissions` is used. Legacy `includePermissions` responses contain a broader, non-authoritative permission summary.',
                            }),
                          ),
                          observabilityNotebook: Type.Optional(
                            Type.Array(ACLActionSchema, {
                              description:
                                'Requested and authorized operations when `checkPermissions` is used. Legacy `includePermissions` responses contain a broader, non-authoritative permission summary.',
                            }),
                          ),
                          oidcFederationPolicy: Type.Optional(
                            Type.Array(ACLActionSchema, {
                              description:
                                'Requested and authorized operations when `checkPermissions` is used. Legacy `includePermissions` responses contain a broader, non-authoritative permission summary.',
                            }),
                          ),
                          onDemandBuild: Type.Optional(
                            Type.Array(ACLActionSchema, {
                              description:
                                'Requested and authorized operations when `checkPermissions` is used. Legacy `includePermissions` responses contain a broader, non-authoritative permission summary.',
                            }),
                          ),
                          onDemandConcurrency: Type.Optional(
                            Type.Array(ACLActionSchema, {
                              description:
                                'Requested and authorized operations when `checkPermissions` is used. Legacy `includePermissions` responses contain a broader, non-authoritative permission summary.',
                            }),
                          ),
                          openTelemetryEndpoint: Type.Optional(
                            Type.Array(ACLActionSchema, {
                              description:
                                'Requested and authorized operations when `checkPermissions` is used. Legacy `includePermissions` responses contain a broader, non-authoritative permission summary.',
                            }),
                          ),
                          optionsAllowlist: Type.Optional(
                            Type.Array(ACLActionSchema, {
                              description:
                                'Requested and authorized operations when `checkPermissions` is used. Legacy `includePermissions` responses contain a broader, non-authoritative permission summary.',
                            }),
                          ),
                          organization: Type.Optional(
                            Type.Array(ACLActionSchema, {
                              description:
                                'Requested and authorized operations when `checkPermissions` is used. Legacy `includePermissions` responses contain a broader, non-authoritative permission summary.',
                            }),
                          ),
                          organizationAdmin: Type.Optional(
                            Type.Array(ACLActionSchema, {
                              description:
                                'Requested and authorized operations when `checkPermissions` is used. Legacy `includePermissions` responses contain a broader, non-authoritative permission summary.',
                            }),
                          ),
                          organizationDomain: Type.Optional(
                            Type.Array(ACLActionSchema, {
                              description:
                                'Requested and authorized operations when `checkPermissions` is used. Legacy `includePermissions` responses contain a broader, non-authoritative permission summary.',
                            }),
                          ),
                          organizationMember: Type.Optional(
                            Type.Array(ACLActionSchema, {
                              description:
                                'Requested and authorized operations when `checkPermissions` is used. Legacy `includePermissions` responses contain a broader, non-authoritative permission summary.',
                            }),
                          ),
                          organizationTeam: Type.Optional(
                            Type.Array(ACLActionSchema, {
                              description:
                                'Requested and authorized operations when `checkPermissions` is used. Legacy `includePermissions` responses contain a broader, non-authoritative permission summary.',
                            }),
                          ),
                          ownEvent: Type.Optional(
                            Type.Array(ACLActionSchema, {
                              description:
                                'Requested and authorized operations when `checkPermissions` is used. Legacy `includePermissions` responses contain a broader, non-authoritative permission summary.',
                            }),
                          ),
                          pageIntegrity: Type.Optional(
                            Type.Array(ACLActionSchema, {
                              description:
                                'Requested and authorized operations when `checkPermissions` is used. Legacy `includePermissions` responses contain a broader, non-authoritative permission summary.',
                            }),
                          ),
                          passwordProtection: Type.Optional(
                            Type.Array(ACLActionSchema, {
                              description:
                                'Requested and authorized operations when `checkPermissions` is used. Legacy `includePermissions` responses contain a broader, non-authoritative permission summary.',
                            }),
                          ),
                          passwordProtectionInvoiceItem: Type.Optional(
                            Type.Array(ACLActionSchema, {
                              description:
                                'Requested and authorized operations when `checkPermissions` is used. Legacy `includePermissions` responses contain a broader, non-authoritative permission summary.',
                            }),
                          ),
                          paymentMethod: Type.Optional(
                            Type.Array(ACLActionSchema, {
                              description:
                                'Requested and authorized operations when `checkPermissions` is used. Legacy `includePermissions` responses contain a broader, non-authoritative permission summary.',
                            }),
                          ),
                          perimeter: Type.Optional(
                            Type.Array(ACLActionSchema, {
                              description:
                                'Requested and authorized operations when `checkPermissions` is used. Legacy `includePermissions` responses contain a broader, non-authoritative permission summary.',
                            }),
                          ),
                          perimeterLink: Type.Optional(
                            Type.Array(ACLActionSchema, {
                              description:
                                'Requested and authorized operations when `checkPermissions` is used. Legacy `includePermissions` responses contain a broader, non-authoritative permission summary.',
                            }),
                          ),
                          permissions: Type.Optional(
                            Type.Array(ACLActionSchema, {
                              description:
                                'Requested and authorized operations when `checkPermissions` is used. Legacy `includePermissions` responses contain a broader, non-authoritative permission summary.',
                            }),
                          ),
                          postgres: Type.Optional(
                            Type.Array(ACLActionSchema, {
                              description:
                                'Requested and authorized operations when `checkPermissions` is used. Legacy `includePermissions` responses contain a broader, non-authoritative permission summary.',
                            }),
                          ),
                          postgresStoreTokenSet: Type.Optional(
                            Type.Array(ACLActionSchema, {
                              description:
                                'Requested and authorized operations when `checkPermissions` is used. Legacy `includePermissions` responses contain a broader, non-authoritative permission summary.',
                            }),
                          ),
                          previewDeploymentSuffix: Type.Optional(
                            Type.Array(ACLActionSchema, {
                              description:
                                'Requested and authorized operations when `checkPermissions` is used. Legacy `includePermissions` responses contain a broader, non-authoritative permission summary.',
                            }),
                          ),
                          privateCloudAccount: Type.Optional(
                            Type.Array(ACLActionSchema, {
                              description:
                                'Requested and authorized operations when `checkPermissions` is used. Legacy `includePermissions` responses contain a broader, non-authoritative permission summary.',
                            }),
                          ),
                          privateLinkEndpoint: Type.Optional(
                            Type.Array(ACLActionSchema, {
                              description:
                                'Requested and authorized operations when `checkPermissions` is used. Legacy `includePermissions` responses contain a broader, non-authoritative permission summary.',
                            }),
                          ),
                          privateNpmUsage: Type.Optional(
                            Type.Array(ACLActionSchema, {
                              description:
                                'Requested and authorized operations when `checkPermissions` is used. Legacy `includePermissions` responses contain a broader, non-authoritative permission summary.',
                            }),
                          ),
                          productionAliasProtectionBypass: Type.Optional(
                            Type.Array(ACLActionSchema, {
                              description:
                                'Requested and authorized operations when `checkPermissions` is used. Legacy `includePermissions` responses contain a broader, non-authoritative permission summary.',
                            }),
                          ),
                          productionShareableLink: Type.Optional(
                            Type.Array(ACLActionSchema, {
                              description:
                                'Requested and authorized operations when `checkPermissions` is used. Legacy `includePermissions` responses contain a broader, non-authoritative permission summary.',
                            }),
                          ),
                          project: Type.Optional(
                            Type.Array(ACLActionSchema, {
                              description:
                                'Requested and authorized operations when `checkPermissions` is used. Legacy `includePermissions` responses contain a broader, non-authoritative permission summary.',
                            }),
                          ),
                          projectAccessGroup: Type.Optional(
                            Type.Array(ACLActionSchema, {
                              description:
                                'Requested and authorized operations when `checkPermissions` is used. Legacy `includePermissions` responses contain a broader, non-authoritative permission summary.',
                            }),
                          ),
                          projectAnalyticsSampling: Type.Optional(
                            Type.Array(ACLActionSchema, {
                              description:
                                'Requested and authorized operations when `checkPermissions` is used. Legacy `includePermissions` responses contain a broader, non-authoritative permission summary.',
                            }),
                          ),
                          projectAnalyticsUsage: Type.Optional(
                            Type.Array(ACLActionSchema, {
                              description:
                                'Requested and authorized operations when `checkPermissions` is used. Legacy `includePermissions` responses contain a broader, non-authoritative permission summary.',
                            }),
                          ),
                          projectCheck: Type.Optional(
                            Type.Array(ACLActionSchema, {
                              description:
                                'Requested and authorized operations when `checkPermissions` is used. Legacy `includePermissions` responses contain a broader, non-authoritative permission summary.',
                            }),
                          ),
                          projectCheckRun: Type.Optional(
                            Type.Array(ACLActionSchema, {
                              description:
                                'Requested and authorized operations when `checkPermissions` is used. Legacy `includePermissions` responses contain a broader, non-authoritative permission summary.',
                            }),
                          ),
                          projectDeploymentExpiration: Type.Optional(
                            Type.Array(ACLActionSchema, {
                              description:
                                'Requested and authorized operations when `checkPermissions` is used. Legacy `includePermissions` responses contain a broader, non-authoritative permission summary.',
                            }),
                          ),
                          projectDeploymentHook: Type.Optional(
                            Type.Array(ACLActionSchema, {
                              description:
                                'Requested and authorized operations when `checkPermissions` is used. Legacy `includePermissions` responses contain a broader, non-authoritative permission summary.',
                            }),
                          ),
                          projectDeploymentProtectionStrict: Type.Optional(
                            Type.Array(ACLActionSchema, {
                              description:
                                'Requested and authorized operations when `checkPermissions` is used. Legacy `includePermissions` responses contain a broader, non-authoritative permission summary.',
                            }),
                          ),
                          projectDomain: Type.Optional(
                            Type.Array(ACLActionSchema, {
                              description:
                                'Requested and authorized operations when `checkPermissions` is used. Legacy `includePermissions` responses contain a broader, non-authoritative permission summary.',
                            }),
                          ),
                          projectDomainCheckConfig: Type.Optional(
                            Type.Array(ACLActionSchema, {
                              description:
                                'Requested and authorized operations when `checkPermissions` is used. Legacy `includePermissions` responses contain a broader, non-authoritative permission summary.',
                            }),
                          ),
                          projectDomainMove: Type.Optional(
                            Type.Array(ACLActionSchema, {
                              description:
                                'Requested and authorized operations when `checkPermissions` is used. Legacy `includePermissions` responses contain a broader, non-authoritative permission summary.',
                            }),
                          ),
                          projectDomainVerify: Type.Optional(
                            Type.Array(ACLActionSchema, {
                              description:
                                'Requested and authorized operations when `checkPermissions` is used. Legacy `includePermissions` responses contain a broader, non-authoritative permission summary.',
                            }),
                          ),
                          projectEnvVars: Type.Optional(
                            Type.Array(ACLActionSchema, {
                              description:
                                'Requested and authorized operations when `checkPermissions` is used. Legacy `includePermissions` responses contain a broader, non-authoritative permission summary.',
                            }),
                          ),
                          projectEnvVarsProduction: Type.Optional(
                            Type.Array(ACLActionSchema, {
                              description:
                                'Requested and authorized operations when `checkPermissions` is used. Legacy `includePermissions` responses contain a broader, non-authoritative permission summary.',
                            }),
                          ),
                          projectEnvVarsUnownedByIntegration: Type.Optional(
                            Type.Array(ACLActionSchema, {
                              description:
                                'Requested and authorized operations when `checkPermissions` is used. Legacy `includePermissions` responses contain a broader, non-authoritative permission summary.',
                            }),
                          ),
                          projectEvent: Type.Optional(
                            Type.Array(ACLActionSchema, {
                              description:
                                'Requested and authorized operations when `checkPermissions` is used. Legacy `includePermissions` responses contain a broader, non-authoritative permission summary.',
                            }),
                          ),
                          projectFlags: Type.Optional(
                            Type.Array(ACLActionSchema, {
                              description:
                                'Requested and authorized operations when `checkPermissions` is used. Legacy `includePermissions` responses contain a broader, non-authoritative permission summary.',
                            }),
                          ),
                          projectFlagsOverride: Type.Optional(
                            Type.Array(ACLActionSchema, {
                              description:
                                'Requested and authorized operations when `checkPermissions` is used. Legacy `includePermissions` responses contain a broader, non-authoritative permission summary.',
                            }),
                          ),
                          projectFlagsOverrideProduction: Type.Optional(
                            Type.Array(ACLActionSchema, {
                              description:
                                'Requested and authorized operations when `checkPermissions` is used. Legacy `includePermissions` responses contain a broader, non-authoritative permission summary.',
                            }),
                          ),
                          projectFlagsProduction: Type.Optional(
                            Type.Array(ACLActionSchema, {
                              description:
                                'Requested and authorized operations when `checkPermissions` is used. Legacy `includePermissions` responses contain a broader, non-authoritative permission summary.',
                            }),
                          ),
                          projectFlagsSdkKey: Type.Optional(
                            Type.Array(ACLActionSchema, {
                              description:
                                'Requested and authorized operations when `checkPermissions` is used. Legacy `includePermissions` responses contain a broader, non-authoritative permission summary.',
                            }),
                          ),
                          projectFromV0: Type.Optional(
                            Type.Array(ACLActionSchema, {
                              description:
                                'Requested and authorized operations when `checkPermissions` is used. Legacy `includePermissions` responses contain a broader, non-authoritative permission summary.',
                            }),
                          ),
                          projectId: Type.Optional(
                            Type.Array(ACLActionSchema, {
                              description:
                                'Requested and authorized operations when `checkPermissions` is used. Legacy `includePermissions` responses contain a broader, non-authoritative permission summary.',
                            }),
                          ),
                          projectIntegrationConfiguration: Type.Optional(
                            Type.Array(ACLActionSchema, {
                              description:
                                'Requested and authorized operations when `checkPermissions` is used. Legacy `includePermissions` responses contain a broader, non-authoritative permission summary.',
                            }),
                          ),
                          projectLink: Type.Optional(
                            Type.Array(ACLActionSchema, {
                              description:
                                'Requested and authorized operations when `checkPermissions` is used. Legacy `includePermissions` responses contain a broader, non-authoritative permission summary.',
                            }),
                          ),
                          projectMember: Type.Optional(
                            Type.Array(ACLActionSchema, {
                              description:
                                'Requested and authorized operations when `checkPermissions` is used. Legacy `includePermissions` responses contain a broader, non-authoritative permission summary.',
                            }),
                          ),
                          projectMonitoring: Type.Optional(
                            Type.Array(ACLActionSchema, {
                              description:
                                'Requested and authorized operations when `checkPermissions` is used. Legacy `includePermissions` responses contain a broader, non-authoritative permission summary.',
                            }),
                          ),
                          projectOIDCToken: Type.Optional(
                            Type.Array(ACLActionSchema, {
                              description:
                                'Requested and authorized operations when `checkPermissions` is used. Legacy `includePermissions` responses contain a broader, non-authoritative permission summary.',
                            }),
                          ),
                          projectPermissions: Type.Optional(
                            Type.Array(ACLActionSchema, {
                              description:
                                'Requested and authorized operations when `checkPermissions` is used. Legacy `includePermissions` responses contain a broader, non-authoritative permission summary.',
                            }),
                          ),
                          projectProductionBranch: Type.Optional(
                            Type.Array(ACLActionSchema, {
                              description:
                                'Requested and authorized operations when `checkPermissions` is used. Legacy `includePermissions` responses contain a broader, non-authoritative permission summary.',
                            }),
                          ),
                          projectProtectionBypass: Type.Optional(
                            Type.Array(ACLActionSchema, {
                              description:
                                'Requested and authorized operations when `checkPermissions` is used. Legacy `includePermissions` responses contain a broader, non-authoritative permission summary.',
                            }),
                          ),
                          projectRollingRelease: Type.Optional(
                            Type.Array(ACLActionSchema, {
                              description:
                                'Requested and authorized operations when `checkPermissions` is used. Legacy `includePermissions` responses contain a broader, non-authoritative permission summary.',
                            }),
                          ),
                          projectRoutes: Type.Optional(
                            Type.Array(ACLActionSchema, {
                              description:
                                'Requested and authorized operations when `checkPermissions` is used. Legacy `includePermissions` responses contain a broader, non-authoritative permission summary.',
                            }),
                          ),
                          projectSetting: Type.Optional(
                            Type.Array(ACLActionSchema, {
                              description:
                                'Requested and authorized operations when `checkPermissions` is used. Legacy `includePermissions` responses contain a broader, non-authoritative permission summary.',
                            }),
                          ),
                          projectSupportCase: Type.Optional(
                            Type.Array(ACLActionSchema, {
                              description:
                                'Requested and authorized operations when `checkPermissions` is used. Legacy `includePermissions` responses contain a broader, non-authoritative permission summary.',
                            }),
                          ),
                          projectSupportCaseComment: Type.Optional(
                            Type.Array(ACLActionSchema, {
                              description:
                                'Requested and authorized operations when `checkPermissions` is used. Legacy `includePermissions` responses contain a broader, non-authoritative permission summary.',
                            }),
                          ),
                          projectTier: Type.Optional(
                            Type.Array(ACLActionSchema, {
                              description:
                                'Requested and authorized operations when `checkPermissions` is used. Legacy `includePermissions` responses contain a broader, non-authoritative permission summary.',
                            }),
                          ),
                          projectTransfer: Type.Optional(
                            Type.Array(ACLActionSchema, {
                              description:
                                'Requested and authorized operations when `checkPermissions` is used. Legacy `includePermissions` responses contain a broader, non-authoritative permission summary.',
                            }),
                          ),
                          projectTransferIn: Type.Optional(
                            Type.Array(ACLActionSchema, {
                              description:
                                'Requested and authorized operations when `checkPermissions` is used. Legacy `includePermissions` responses contain a broader, non-authoritative permission summary.',
                            }),
                          ),
                          projectTransferOut: Type.Optional(
                            Type.Array(ACLActionSchema, {
                              description:
                                'Requested and authorized operations when `checkPermissions` is used. Legacy `includePermissions` responses contain a broader, non-authoritative permission summary.',
                            }),
                          ),
                          projectTransferRequest: Type.Optional(
                            Type.Array(ACLActionSchema, {
                              description:
                                'Requested and authorized operations when `checkPermissions` is used. Legacy `includePermissions` responses contain a broader, non-authoritative permission summary.',
                            }),
                          ),
                          projectUsage: Type.Optional(
                            Type.Array(ACLActionSchema, {
                              description:
                                'Requested and authorized operations when `checkPermissions` is used. Legacy `includePermissions` responses contain a broader, non-authoritative permission summary.',
                            }),
                          ),
                          proTrialOnboarding: Type.Optional(
                            Type.Array(ACLActionSchema, {
                              description:
                                'Requested and authorized operations when `checkPermissions` is used. Legacy `includePermissions` responses contain a broader, non-authoritative permission summary.',
                            }),
                          ),
                          rateLimit: Type.Optional(
                            Type.Array(ACLActionSchema, {
                              description:
                                'Requested and authorized operations when `checkPermissions` is used. Legacy `includePermissions` responses contain a broader, non-authoritative permission summary.',
                            }),
                          ),
                          redis: Type.Optional(
                            Type.Array(ACLActionSchema, {
                              description:
                                'Requested and authorized operations when `checkPermissions` is used. Legacy `includePermissions` responses contain a broader, non-authoritative permission summary.',
                            }),
                          ),
                          redisStoreTokenSet: Type.Optional(
                            Type.Array(ACLActionSchema, {
                              description:
                                'Requested and authorized operations when `checkPermissions` is used. Legacy `includePermissions` responses contain a broader, non-authoritative permission summary.',
                            }),
                          ),
                          remoteCaching: Type.Optional(
                            Type.Array(ACLActionSchema, {
                              description:
                                'Requested and authorized operations when `checkPermissions` is used. Legacy `includePermissions` responses contain a broader, non-authoritative permission summary.',
                            }),
                          ),
                          repository: Type.Optional(
                            Type.Array(ACLActionSchema, {
                              description:
                                'Requested and authorized operations when `checkPermissions` is used. Legacy `includePermissions` responses contain a broader, non-authoritative permission summary.',
                            }),
                          ),
                          samlConfig: Type.Optional(
                            Type.Array(ACLActionSchema, {
                              description:
                                'Requested and authorized operations when `checkPermissions` is used. Legacy `includePermissions` responses contain a broader, non-authoritative permission summary.',
                            }),
                          ),
                          schedule: Type.Optional(
                            Type.Array(ACLActionSchema, {
                              description:
                                'Requested and authorized operations when `checkPermissions` is used. Legacy `includePermissions` responses contain a broader, non-authoritative permission summary.',
                            }),
                          ),
                          schedulePreview: Type.Optional(
                            Type.Array(ACLActionSchema, {
                              description:
                                'Requested and authorized operations when `checkPermissions` is used. Legacy `includePermissions` responses contain a broader, non-authoritative permission summary.',
                            }),
                          ),
                          seawallConfig: Type.Optional(
                            Type.Array(ACLActionSchema, {
                              description:
                                'Requested and authorized operations when `checkPermissions` is used. Legacy `includePermissions` responses contain a broader, non-authoritative permission summary.',
                            }),
                          ),
                          secret: Type.Optional(
                            Type.Array(ACLActionSchema, {
                              description:
                                'Requested and authorized operations when `checkPermissions` is used. Legacy `includePermissions` responses contain a broader, non-authoritative permission summary.',
                            }),
                          ),
                          securityConfig: Type.Optional(
                            Type.Array(ACLActionSchema, {
                              description:
                                'Requested and authorized operations when `checkPermissions` is used. Legacy `includePermissions` responses contain a broader, non-authoritative permission summary.',
                            }),
                          ),
                          securityPlusConfiguration: Type.Optional(
                            Type.Array(ACLActionSchema, {
                              description:
                                'Requested and authorized operations when `checkPermissions` is used. Legacy `includePermissions` responses contain a broader, non-authoritative permission summary.',
                            }),
                          ),
                          sensitiveEnvironmentVariablePolicy: Type.Optional(
                            Type.Array(ACLActionSchema, {
                              description:
                                'Requested and authorized operations when `checkPermissions` is used. Legacy `includePermissions` responses contain a broader, non-authoritative permission summary.',
                            }),
                          ),
                          setting: Type.Optional(
                            Type.Array(ACLActionSchema, {
                              description:
                                'Requested and authorized operations when `checkPermissions` is used. Legacy `includePermissions` responses contain a broader, non-authoritative permission summary.',
                            }),
                          ),
                          shareableLink: Type.Optional(
                            Type.Array(ACLActionSchema, {
                              description:
                                'Requested and authorized operations when `checkPermissions` is used. Legacy `includePermissions` responses contain a broader, non-authoritative permission summary.',
                            }),
                          ),
                          shareableLinkStrict: Type.Optional(
                            Type.Array(ACLActionSchema, {
                              description:
                                'Requested and authorized operations when `checkPermissions` is used. Legacy `includePermissions` responses contain a broader, non-authoritative permission summary.',
                            }),
                          ),
                          sharedEnvVarConnection: Type.Optional(
                            Type.Array(ACLActionSchema, {
                              description:
                                'Requested and authorized operations when `checkPermissions` is used. Legacy `includePermissions` responses contain a broader, non-authoritative permission summary.',
                            }),
                          ),
                          sharedEnvVars: Type.Optional(
                            Type.Array(ACLActionSchema, {
                              description:
                                'Requested and authorized operations when `checkPermissions` is used. Legacy `includePermissions` responses contain a broader, non-authoritative permission summary.',
                            }),
                          ),
                          sharedEnvVarsProduction: Type.Optional(
                            Type.Array(ACLActionSchema, {
                              description:
                                'Requested and authorized operations when `checkPermissions` is used. Legacy `includePermissions` responses contain a broader, non-authoritative permission summary.',
                            }),
                          ),
                          skewProtection: Type.Optional(
                            Type.Array(ACLActionSchema, {
                              description:
                                'Requested and authorized operations when `checkPermissions` is used. Legacy `includePermissions` responses contain a broader, non-authoritative permission summary.',
                            }),
                          ),
                          space: Type.Optional(
                            Type.Array(ACLActionSchema, {
                              description:
                                'Requested and authorized operations when `checkPermissions` is used. Legacy `includePermissions` responses contain a broader, non-authoritative permission summary.',
                            }),
                          ),
                          spaceRun: Type.Optional(
                            Type.Array(ACLActionSchema, {
                              description:
                                'Requested and authorized operations when `checkPermissions` is used. Legacy `includePermissions` responses contain a broader, non-authoritative permission summary.',
                            }),
                          ),
                          storeIsLocked: Type.Optional(
                            Type.Array(ACLActionSchema, {
                              description:
                                'Requested and authorized operations when `checkPermissions` is used. Legacy `includePermissions` responses contain a broader, non-authoritative permission summary.',
                            }),
                          ),
                          storeTokenSetSensitive: Type.Optional(
                            Type.Array(ACLActionSchema, {
                              description:
                                'Requested and authorized operations when `checkPermissions` is used. Legacy `includePermissions` responses contain a broader, non-authoritative permission summary.',
                            }),
                          ),
                          storeTransfer: Type.Optional(
                            Type.Array(ACLActionSchema, {
                              description:
                                'Requested and authorized operations when `checkPermissions` is used. Legacy `includePermissions` responses contain a broader, non-authoritative permission summary.',
                            }),
                          ),
                          supportCase: Type.Optional(
                            Type.Array(ACLActionSchema, {
                              description:
                                'Requested and authorized operations when `checkPermissions` is used. Legacy `includePermissions` responses contain a broader, non-authoritative permission summary.',
                            }),
                          ),
                          supportCaseComment: Type.Optional(
                            Type.Array(ACLActionSchema, {
                              description:
                                'Requested and authorized operations when `checkPermissions` is used. Legacy `includePermissions` responses contain a broader, non-authoritative permission summary.',
                            }),
                          ),
                          team: Type.Optional(
                            Type.Array(ACLActionSchema, {
                              description:
                                'Requested and authorized operations when `checkPermissions` is used. Legacy `includePermissions` responses contain a broader, non-authoritative permission summary.',
                            }),
                          ),
                          teamAccessRequest: Type.Optional(
                            Type.Array(ACLActionSchema, {
                              description:
                                'Requested and authorized operations when `checkPermissions` is used. Legacy `includePermissions` responses contain a broader, non-authoritative permission summary.',
                            }),
                          ),
                          teamFellowMembership: Type.Optional(
                            Type.Array(ACLActionSchema, {
                              description:
                                'Requested and authorized operations when `checkPermissions` is used. Legacy `includePermissions` responses contain a broader, non-authoritative permission summary.',
                            }),
                          ),
                          teamGitExclusivity: Type.Optional(
                            Type.Array(ACLActionSchema, {
                              description:
                                'Requested and authorized operations when `checkPermissions` is used. Legacy `includePermissions` responses contain a broader, non-authoritative permission summary.',
                            }),
                          ),
                          teamInvite: Type.Optional(
                            Type.Array(ACLActionSchema, {
                              description:
                                'Requested and authorized operations when `checkPermissions` is used. Legacy `includePermissions` responses contain a broader, non-authoritative permission summary.',
                            }),
                          ),
                          teamInviteCode: Type.Optional(
                            Type.Array(ACLActionSchema, {
                              description:
                                'Requested and authorized operations when `checkPermissions` is used. Legacy `includePermissions` responses contain a broader, non-authoritative permission summary.',
                            }),
                          ),
                          teamInviteLink: Type.Optional(
                            Type.Array(ACLActionSchema, {
                              description:
                                'Requested and authorized operations when `checkPermissions` is used. Legacy `includePermissions` responses contain a broader, non-authoritative permission summary.',
                            }),
                          ),
                          teamJoin: Type.Optional(
                            Type.Array(ACLActionSchema, {
                              description:
                                'Requested and authorized operations when `checkPermissions` is used. Legacy `includePermissions` responses contain a broader, non-authoritative permission summary.',
                            }),
                          ),
                          teamMemberMfaStatus: Type.Optional(
                            Type.Array(ACLActionSchema, {
                              description:
                                'Requested and authorized operations when `checkPermissions` is used. Legacy `includePermissions` responses contain a broader, non-authoritative permission summary.',
                            }),
                          ),
                          teamMicrofrontends: Type.Optional(
                            Type.Array(ACLActionSchema, {
                              description:
                                'Requested and authorized operations when `checkPermissions` is used. Legacy `includePermissions` responses contain a broader, non-authoritative permission summary.',
                            }),
                          ),
                          teamOwnMembership: Type.Optional(
                            Type.Array(ACLActionSchema, {
                              description:
                                'Requested and authorized operations when `checkPermissions` is used. Legacy `includePermissions` responses contain a broader, non-authoritative permission summary.',
                            }),
                          ),
                          teamOwnMembershipDisconnectSAML: Type.Optional(
                            Type.Array(ACLActionSchema, {
                              description:
                                'Requested and authorized operations when `checkPermissions` is used. Legacy `includePermissions` responses contain a broader, non-authoritative permission summary.',
                            }),
                          ),
                          teamSudo: Type.Optional(
                            Type.Array(ACLActionSchema, {
                              description:
                                'Requested and authorized operations when `checkPermissions` is used. Legacy `includePermissions` responses contain a broader, non-authoritative permission summary.',
                            }),
                          ),
                          teamTokenInvalidation: Type.Optional(
                            Type.Array(ACLActionSchema, {
                              description:
                                'Requested and authorized operations when `checkPermissions` is used. Legacy `includePermissions` responses contain a broader, non-authoritative permission summary.',
                            }),
                          ),
                          token: Type.Optional(
                            Type.Array(ACLActionSchema, {
                              description:
                                'Requested and authorized operations when `checkPermissions` is used. Legacy `includePermissions` responses contain a broader, non-authoritative permission summary.',
                            }),
                          ),
                          toolbarComment: Type.Optional(
                            Type.Array(ACLActionSchema, {
                              description:
                                'Requested and authorized operations when `checkPermissions` is used. Legacy `includePermissions` responses contain a broader, non-authoritative permission summary.',
                            }),
                          ),
                          trustedIps: Type.Optional(
                            Type.Array(ACLActionSchema, {
                              description:
                                'Requested and authorized operations when `checkPermissions` is used. Legacy `includePermissions` responses contain a broader, non-authoritative permission summary.',
                            }),
                          ),
                          trustedSources: Type.Optional(
                            Type.Array(ACLActionSchema, {
                              description:
                                'Requested and authorized operations when `checkPermissions` is used. Legacy `includePermissions` responses contain a broader, non-authoritative permission summary.',
                            }),
                          ),
                          usage: Type.Optional(
                            Type.Array(ACLActionSchema, {
                              description:
                                'Requested and authorized operations when `checkPermissions` is used. Legacy `includePermissions` responses contain a broader, non-authoritative permission summary.',
                            }),
                          ),
                          usageCycle: Type.Optional(
                            Type.Array(ACLActionSchema, {
                              description:
                                'Requested and authorized operations when `checkPermissions` is used. Legacy `includePermissions` responses contain a broader, non-authoritative permission summary.',
                            }),
                          ),
                          user: Type.Optional(
                            Type.Array(ACLActionSchema, {
                              description:
                                'Requested and authorized operations when `checkPermissions` is used. Legacy `includePermissions` responses contain a broader, non-authoritative permission summary.',
                            }),
                          ),
                          userConnection: Type.Optional(
                            Type.Array(ACLActionSchema, {
                              description:
                                'Requested and authorized operations when `checkPermissions` is used. Legacy `includePermissions` responses contain a broader, non-authoritative permission summary.',
                            }),
                          ),
                          userMfaConfiguration: Type.Optional(
                            Type.Array(ACLActionSchema, {
                              description:
                                'Requested and authorized operations when `checkPermissions` is used. Legacy `includePermissions` responses contain a broader, non-authoritative permission summary.',
                            }),
                          ),
                          userPreference: Type.Optional(
                            Type.Array(ACLActionSchema, {
                              description:
                                'Requested and authorized operations when `checkPermissions` is used. Legacy `includePermissions` responses contain a broader, non-authoritative permission summary.',
                            }),
                          ),
                          userSudo: Type.Optional(
                            Type.Array(ACLActionSchema, {
                              description:
                                'Requested and authorized operations when `checkPermissions` is used. Legacy `includePermissions` responses contain a broader, non-authoritative permission summary.',
                            }),
                          ),
                          v0Chat: Type.Optional(
                            Type.Array(ACLActionSchema, {
                              description:
                                'Requested and authorized operations when `checkPermissions` is used. Legacy `includePermissions` responses contain a broader, non-authoritative permission summary.',
                            }),
                          ),
                          vcrRepository: Type.Optional(
                            Type.Array(ACLActionSchema, {
                              description:
                                'Requested and authorized operations when `checkPermissions` is used. Legacy `includePermissions` responses contain a broader, non-authoritative permission summary.',
                            }),
                          ),
                          vercelAppInstallation: Type.Optional(
                            Type.Array(ACLActionSchema, {
                              description:
                                'Requested and authorized operations when `checkPermissions` is used. Legacy `includePermissions` responses contain a broader, non-authoritative permission summary.',
                            }),
                          ),
                          vercelAppInstallationRequest: Type.Optional(
                            Type.Array(ACLActionSchema, {
                              description:
                                'Requested and authorized operations when `checkPermissions` is used. Legacy `includePermissions` responses contain a broader, non-authoritative permission summary.',
                            }),
                          ),
                          vercelAuth: Type.Optional(
                            Type.Array(ACLActionSchema, {
                              description:
                                'Requested and authorized operations when `checkPermissions` is used. Legacy `includePermissions` responses contain a broader, non-authoritative permission summary.',
                            }),
                          ),
                          vercelRun: Type.Optional(
                            Type.Array(ACLActionSchema, {
                              description:
                                'Requested and authorized operations when `checkPermissions` is used. Legacy `includePermissions` responses contain a broader, non-authoritative permission summary.',
                            }),
                          ),
                          vpcPeeringConnection: Type.Optional(
                            Type.Array(ACLActionSchema, {
                              description:
                                'Requested and authorized operations when `checkPermissions` is used. Legacy `includePermissions` responses contain a broader, non-authoritative permission summary.',
                            }),
                          ),
                          webAnalytics: Type.Optional(
                            Type.Array(ACLActionSchema, {
                              description:
                                'Requested and authorized operations when `checkPermissions` is used. Legacy `includePermissions` responses contain a broader, non-authoritative permission summary.',
                            }),
                          ),
                          webAnalyticsPlan: Type.Optional(
                            Type.Array(ACLActionSchema, {
                              description:
                                'Requested and authorized operations when `checkPermissions` is used. Legacy `includePermissions` responses contain a broader, non-authoritative permission summary.',
                            }),
                          ),
                          webAuthn: Type.Optional(
                            Type.Array(ACLActionSchema, {
                              description:
                                'Requested and authorized operations when `checkPermissions` is used. Legacy `includePermissions` responses contain a broader, non-authoritative permission summary.',
                            }),
                          ),
                          webhook: Type.Optional(
                            Type.Array(ACLActionSchema, {
                              description:
                                'Requested and authorized operations when `checkPermissions` is used. Legacy `includePermissions` responses contain a broader, non-authoritative permission summary.',
                            }),
                          ),
                          'webhook-event': Type.Optional(
                            Type.Array(ACLActionSchema, {
                              description:
                                'Requested and authorized operations when `checkPermissions` is used. Legacy `includePermissions` responses contain a broader, non-authoritative permission summary.',
                            }),
                          ),
                          workflowRunData: Type.Optional(
                            Type.Array(ACLActionSchema, {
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
                    productionDeploymentsFastLane: Type.Optional(
                      Type.Union([Type.Literal(false), Type.Literal(true)]),
                    ),
                    protectedSourcemaps: Type.Optional(
                      Type.Union([Type.Literal(false), Type.Literal(true)]),
                    ),
                    protectionBypass: Type.Optional(
                      Type.Record(
                        Type.String(),
                        Type.Union([
                          Type.Object({
                            configurationId: Type.String(),
                            createdAt: Type.Number(),
                            createdBy: Type.String(),
                            integrationId: Type.String(),
                            scope: Type.Literal('integration-automation-bypass'),
                          }),
                          Type.Object({
                            createdAt: Type.Number(),
                            createdBy: Type.String(),
                            isEnvVar: Type.Optional(
                              Type.Union([Type.Literal(false), Type.Literal(true)], {
                                description:
                                  'When there was only one bypass, it was automatically set as an env var on deployments. With multiple bypasses, there is always one bypass that is selected as the default, and gets set as an env var on deployments. As this is a new field, undefined means that the bypass is the env var. If there are any automation bypasses, exactly one must be the env var.',
                              }),
                            ),
                            note: Type.Optional(
                              Type.String({
                                description:
                                  'Optional note about the bypass to be displayed in the UI',
                              }),
                            ),
                            scope: Type.Literal('automation-bypass'),
                          }),
                        ]),
                      ),
                    ),
                    protectionConfig: Type.Optional(
                      Type.Object({
                        sandboxUrls: Type.Optional(
                          Type.Object({
                            inheritDeploymentProtection: Type.Optional(
                              Type.Union([Type.Literal(false), Type.Literal(true)]),
                            ),
                          }),
                        ),
                      }),
                    ),
                    resourceConfig: Type.Object(
                      {
                        buildMachineElasticLastUpdated: Type.Optional(Type.Number()),
                        buildMachineElasticReason: Type.Optional(
                          Type.Union([
                            Type.Literal('basic-floor'),
                            Type.Literal('build-timeout-failure'),
                            Type.Literal('enospc-failure'),
                            Type.Literal('enterprise-floor'),
                            Type.Literal('high-peak-disk'),
                            Type.Literal('high-peak-memory'),
                            Type.Literal('long-build-duration'),
                            Type.Literal('oom-failure'),
                            Type.Literal('short-build-duration'),
                            Type.Literal('sustained-high-cpu'),
                          ]),
                        ),
                        buildMachineElasticTransition: Type.Optional(
                          Type.Object({
                            algorithmVersion: Type.String(),
                            at: Type.Number(),
                            direction: Type.Union([
                              Type.Literal('downgrade'),
                              Type.Literal('upgrade'),
                            ]),
                          }),
                        ),
                        buildMachineSelection: Type.Optional(
                          Type.Union([Type.Literal('elastic'), Type.Literal('fixed')]),
                        ),
                        buildQueue: Type.Optional(
                          Type.Object({
                            configuration: Type.Optional(
                              Type.Union([
                                Type.Literal('SKIP_NAMESPACE_QUEUE'),
                                Type.Literal('WAIT_FOR_NAMESPACE_QUEUE'),
                              ]),
                            ),
                          }),
                        ),
                        elasticBuildMachine: Type.Optional(
                          Type.Union([
                            Type.Object(
                              {
                                cores: Type.Literal(4),
                                label: Type.Literal('standard'),
                                memory: Type.Literal(8192),
                              },
                              {
                                description:
                                  'Server-owned Elastic assignment; responses may fall back to the legacy label. Not accepted as input. Memory is measured in MiB.',
                              },
                            ),
                            Type.Object(
                              {
                                cores: Type.Literal(8),
                                label: Type.Literal('enhanced'),
                                memory: Type.Literal(16384),
                              },
                              {
                                description:
                                  'Server-owned Elastic assignment; responses may fall back to the legacy label. Not accepted as input. Memory is measured in MiB.',
                              },
                            ),
                            Type.Object(
                              {
                                cores: Type.Literal(14),
                                label: Type.Literal('14cpu-28gb'),
                                memory: Type.Literal(28672),
                              },
                              {
                                description:
                                  'Server-owned Elastic assignment; responses may fall back to the legacy label. Not accepted as input. Memory is measured in MiB.',
                              },
                            ),
                            Type.Object(
                              {
                                cores: Type.Literal(30),
                                label: Type.Literal('turbo'),
                                memory: Type.Literal(61440),
                              },
                              {
                                description:
                                  'Server-owned Elastic assignment; responses may fall back to the legacy label. Not accepted as input. Memory is measured in MiB.',
                              },
                            ),
                          ]),
                        ),
                        elasticConcurrencyEnabled: Type.Optional(
                          Type.Union([Type.Literal(false), Type.Literal(true)]),
                        ),
                        enableFunctionsBeta: Type.Optional(
                          Type.Union([Type.Literal(false), Type.Literal(true)]),
                        ),
                        fluid: Type.Optional(Type.Union([Type.Literal(false), Type.Literal(true)])),
                        functionDefaultMemoryType: Type.Optional(
                          Type.Union([
                            Type.Literal('performance'),
                            Type.Literal('performance_xl'),
                            Type.Literal('standard'),
                            Type.Literal('standard_legacy'),
                          ]),
                        ),
                        functionDefaultRegions: Type.Array(Type.String()),
                        functionDefaultTimeout: Type.Optional(Type.Number()),
                        functionZeroConfigFailover: Type.Optional(
                          Type.Union([Type.Literal(false), Type.Literal(true)]),
                        ),
                        isNSNBDisabled: Type.Optional(
                          Type.Union([Type.Literal(false), Type.Literal(true)]),
                        ),
                        buildMachineType: Type.Optional(
                          Type.Union([
                            Type.Literal('basic'),
                            Type.Literal('elastic'),
                            Type.Literal('enhanced'),
                            Type.Literal('standard'),
                            Type.Literal('turbo'),
                          ]),
                        ),
                      },
                      {
                        description:
                          'Project resource config returned by the API. `buildMachineType` is a fixed machine type or `elastic`; the active Elastic machine is reported through `elasticBuildMachine`.',
                      },
                    ),
                    rollbackDescription: Type.Optional(
                      Type.Object(
                        {
                          createdAt: Type.Number({
                            description: 'Timestamp of when the rollback was requested.',
                          }),
                          description: Type.String({
                            description:
                              'User-supplied explanation of why they rolled back the project. Limited to 250 characters.',
                          }),
                          principal: Type.Optional(
                            Type.Union([
                              Type.Object(
                                {
                                  type: Type.Literal('user'),
                                  via: Type.Union([
                                    Type.Union([
                                      Type.Object(
                                        {
                                          app: Type.Object({
                                            clientId: Type.Optional(
                                              Type.String({
                                                description:
                                                  'The protocol-facing OAuth client ID. This may differ from {@link id} when Client ID Metadata Documents (CIMD) are used.',
                                              }),
                                            ),
                                            id: Type.String({
                                              description:
                                                'The internal ID of the Vercel App backing this principal.',
                                            }),
                                          }),
                                          type: Type.Literal('app'),
                                        },
                                        {
                                          description:
                                            'Set when a Vercel App or Integration acts on behalf of a {@link User}. Captures user-consented OAuth delegation that the ACL layer may inspect to evaluate scope restrictions. This is NOT for impersonation or token-exchange provenance — those live on `auth.token`, not on the principal.',
                                        },
                                      ),
                                      Type.Object(
                                        {
                                          integration: Type.Object({
                                            configurationId: Type.String(),
                                            integrationId: Type.String(),
                                          }),
                                          type: Type.Literal('integration'),
                                        },
                                        {
                                          description:
                                            'Set when a Vercel App or Integration acts on behalf of a {@link User}. Captures user-consented OAuth delegation that the ACL layer may inspect to evaluate scope restrictions. This is NOT for impersonation or token-exchange provenance — those live on `auth.token`, not on the principal.',
                                        },
                                      ),
                                    ]),
                                    Type.Null(),
                                  ]),
                                  user: Type.Object({ id: Type.String() }),
                                },
                                {
                                  description:
                                    'The principal who rolled back the project. Absent on historical rollbacks where the principal was a user (in this case, see `userId`).',
                                },
                              ),
                              Type.Object(
                                {
                                  project: Type.Object({ id: Type.String() }),
                                  type: Type.Literal('project'),
                                },
                                {
                                  description:
                                    'The principal who rolled back the project. Absent on historical rollbacks where the principal was a user (in this case, see `userId`).',
                                },
                              ),
                              Type.Object(
                                {
                                  app: Type.Object({
                                    clientId: Type.Optional(
                                      Type.String({
                                        description:
                                          'The protocol-facing OAuth client ID. This may differ from {@link id} when Client ID Metadata Documents (CIMD) are used.',
                                      }),
                                    ),
                                    id: Type.String({
                                      description:
                                        'The internal ID of the Vercel App backing this principal.',
                                    }),
                                  }),
                                  type: Type.Literal('app'),
                                },
                                {
                                  description:
                                    'The principal who rolled back the project. Absent on historical rollbacks where the principal was a user (in this case, see `userId`).',
                                },
                              ),
                              Type.Object(
                                {
                                  integration: Type.Object({
                                    configurationId: Type.String(),
                                    integrationId: Type.String(),
                                  }),
                                  type: Type.Literal('integration'),
                                },
                                {
                                  description:
                                    'The principal who rolled back the project. Absent on historical rollbacks where the principal was a user (in this case, see `userId`).',
                                },
                              ),
                              Type.Object(
                                { type: Type.Literal('system') },
                                {
                                  description:
                                    'The principal who rolled back the project. Absent on historical rollbacks where the principal was a user (in this case, see `userId`).',
                                },
                              ),
                            ]),
                          ),
                          userId: Type.Optional(
                            Type.String({
                              description:
                                'The ID of the user who rolled back the project, when the principal was a user.',
                            }),
                          ),
                          username: Type.Optional(
                            Type.String({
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
                    rollingRelease: Type.Optional(
                      Type.Union([
                        Type.Object(
                          {
                            canaryResponseHeader: Type.Optional(
                              Type.Union([Type.Literal(false), Type.Literal(true)], {
                                description:
                                  'Whether the request served by a canary deployment should return a header indicating a canary was served. Defaults to `false` when omitted.',
                                examples: [false],
                              }),
                            ),
                            stages: Type.Optional(
                              Type.Union([
                                Type.Array(
                                  Type.Object(
                                    {
                                      duration: Type.Optional(
                                        Type.Number({
                                          description:
                                            'Duration in minutes for automatic advancement to the next stage',
                                          examples: [600],
                                        }),
                                      ),
                                      linearShift: Type.Optional(
                                        Type.Union([Type.Literal(false), Type.Literal(true)], {
                                          description:
                                            'Whether to linearly shift traffic over the duration of this stage',
                                          examples: [false],
                                        }),
                                      ),
                                      requireApproval: Type.Optional(
                                        Type.Union([Type.Literal(false), Type.Literal(true)], {
                                          description:
                                            'Whether or not this stage requires manual approval to proceed',
                                          examples: [false],
                                        }),
                                      ),
                                      targetPercentage: Type.Number({
                                        description:
                                          'The percentage of traffic to serve to the canary deployment (0-100)',
                                        examples: [25],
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
                                Type.Null(),
                              ]),
                            ),
                            target: Type.String({
                              description:
                                'The environment that the release targets, currently only supports production. Adding in case we want to configure with alias groups or custom environments.',
                              examples: ['production'],
                            }),
                          },
                          {
                            description:
                              'Project-level rolling release configuration that defines how deployments should be gradually rolled out',
                          },
                        ),
                        Type.Null(),
                      ]),
                    ),
                    rootDirectory: Type.Optional(Type.Union([Type.String(), Type.Null()])),
                    sandbox: Type.Optional(
                      Type.Object({
                        failoverRegions: Type.Optional(
                          Type.Array(
                            Type.Union([
                              Type.Literal('arn1'),
                              Type.Literal('bom1'),
                              Type.Literal('cdg1'),
                              Type.Literal('cle1'),
                              Type.Literal('cpt1'),
                              Type.Literal('dub1'),
                              Type.Literal('fra1'),
                              Type.Literal('gru1'),
                              Type.Literal('hkg1'),
                              Type.Literal('hnd1'),
                              Type.Literal('iad1'),
                              Type.Literal('icn1'),
                              Type.Literal('kix1'),
                              Type.Literal('lhr1'),
                              Type.Literal('pdx1'),
                              Type.Literal('sfo1'),
                              Type.Literal('sin1'),
                              Type.Literal('syd1'),
                              Type.Literal('yul1'),
                            ]),
                          ),
                        ),
                        region: Type.Optional(
                          Type.Union([
                            Type.Literal('arn1'),
                            Type.Literal('bom1'),
                            Type.Literal('cdg1'),
                            Type.Literal('cle1'),
                            Type.Literal('cpt1'),
                            Type.Literal('dub1'),
                            Type.Literal('fra1'),
                            Type.Literal('gru1'),
                            Type.Literal('hkg1'),
                            Type.Literal('hnd1'),
                            Type.Literal('iad1'),
                            Type.Literal('icn1'),
                            Type.Literal('kix1'),
                            Type.Literal('lhr1'),
                            Type.Literal('pdx1'),
                            Type.Literal('sfo1'),
                            Type.Literal('sin1'),
                            Type.Literal('syd1'),
                            Type.Literal('yul1'),
                          ]),
                        ),
                      }),
                    ),
                    security: Type.Optional(
                      Type.Object({
                        attackModeActiveUntil: Type.Optional(
                          Type.Union([Type.Number(), Type.Null()]),
                        ),
                        attackModeEnabled: Type.Optional(
                          Type.Union([Type.Literal(false), Type.Literal(true)]),
                        ),
                        attackModeUpdatedAt: Type.Optional(Type.Number()),
                        botIdEnabled: Type.Optional(
                          Type.Union([Type.Literal(false), Type.Literal(true)]),
                        ),
                        firewallBypassIps: Type.Optional(Type.Array(Type.String())),
                        firewallConfigVersion: Type.Optional(Type.Number()),
                        firewallEnabled: Type.Optional(
                          Type.Union([Type.Literal(false), Type.Literal(true)]),
                        ),
                        firewallSeawallEnabled: Type.Optional(
                          Type.Union([Type.Literal(false), Type.Literal(true)]),
                        ),
                        firewallUpdatedAt: Type.Optional(Type.Number()),
                        ja3Enabled: Type.Optional(
                          Type.Union([Type.Literal(false), Type.Literal(true)]),
                        ),
                        ja4Enabled: Type.Optional(
                          Type.Union([Type.Literal(false), Type.Literal(true)]),
                        ),
                        log_headers: Type.Optional(
                          Type.Union([Type.Array(Type.String()), Type.Literal('*')]),
                        ),
                        managedRules: Type.Optional(
                          Type.Union([
                            Type.Object({
                              ai_bots: Type.Object({
                                action: Type.Optional(
                                  Type.Union([
                                    Type.Literal('challenge'),
                                    Type.Literal('deny'),
                                    Type.Literal('log'),
                                  ]),
                                ),
                                active: Type.Union([Type.Literal(false), Type.Literal(true)]),
                              }),
                              bot_filter: Type.Object({
                                action: Type.Optional(
                                  Type.Union([
                                    Type.Literal('challenge'),
                                    Type.Literal('deny'),
                                    Type.Literal('log'),
                                  ]),
                                ),
                                active: Type.Union([Type.Literal(false), Type.Literal(true)]),
                              }),
                              owasp: Type.Object({
                                action: Type.Optional(
                                  Type.Union([
                                    Type.Literal('challenge'),
                                    Type.Literal('deny'),
                                    Type.Literal('log'),
                                  ]),
                                ),
                                active: Type.Union([Type.Literal(false), Type.Literal(true)]),
                              }),
                              traffic_sources: Type.Object({
                                action: Type.Optional(
                                  Type.Union([
                                    Type.Literal('challenge'),
                                    Type.Literal('deny'),
                                    Type.Literal('log'),
                                  ]),
                                ),
                                active: Type.Union([Type.Literal(false), Type.Literal(true)]),
                              }),
                              vercel_ruleset: Type.Object({
                                action: Type.Optional(
                                  Type.Union([
                                    Type.Literal('challenge'),
                                    Type.Literal('deny'),
                                    Type.Literal('log'),
                                  ]),
                                ),
                                active: Type.Union([Type.Literal(false), Type.Literal(true)]),
                              }),
                            }),
                            Type.Null(),
                          ]),
                        ),
                        pageIntegrityEnabled: Type.Optional(
                          Type.Union([Type.Literal(false), Type.Literal(true)], {
                            description:
                              'Whether Page Integrity is enabled for this project. Used by the metadata service to gate DynamoDB lookups against the page-integrity-inventory table.',
                          }),
                        ),
                        rulesets: Type.Optional(
                          Type.Record(
                            Type.String(),
                            Type.Object({
                              action: Type.Union([
                                Type.Literal('allow'),
                                Type.Literal('bypass'),
                                Type.Literal('challenge'),
                                Type.Literal('deny'),
                                Type.Literal('log'),
                                Type.Literal('rate_limit'),
                                Type.Literal('redirect'),
                              ]),
                              actionDuration: Type.Optional(
                                Type.Union([Type.String(), Type.Null()]),
                              ),
                              bypassSystem: Type.Optional(
                                Type.Union([
                                  Type.Union([Type.Literal(false), Type.Literal(true)]),
                                  Type.Null(),
                                ]),
                              ),
                              logHeaders: Type.Optional(
                                Type.Union([Type.Array(Type.String()), Type.Literal('*')]),
                              ),
                              rateLimit: Type.Optional(
                                Type.Union([
                                  Type.Object({
                                    action: Type.Optional(
                                      Type.Union([
                                        Type.Union([
                                          Type.Literal('challenge'),
                                          Type.Literal('deny'),
                                          Type.Literal('log'),
                                          Type.Literal('rate_limit'),
                                        ]),
                                        Type.Null(),
                                      ]),
                                    ),
                                    algo: Type.Union([
                                      Type.Literal('fixed_window'),
                                      Type.Literal('token_bucket'),
                                    ]),
                                    keys: Type.Array(Type.String()),
                                    limit: Type.Number(),
                                    window: Type.Number(),
                                  }),
                                  Type.Null(),
                                ]),
                              ),
                              redirect: Type.Optional(
                                Type.Union([
                                  Type.Object({
                                    location: Type.String(),
                                    permanent: Type.Union([
                                      Type.Literal(false),
                                      Type.Literal(true),
                                    ]),
                                  }),
                                  Type.Null(),
                                ]),
                              ),
                            }),
                          ),
                        ),
                      }),
                    ),
                    serverlessFunctionZeroConfigFailover: Type.Optional(
                      Type.Union([Type.Literal(false), Type.Literal(true)]),
                    ),
                    services: Type.Optional(
                      Type.Array(
                        Type.Object({
                          framework: Type.Optional(
                            Type.Union(
                              [
                                Type.Literal('actix-web'),
                                Type.Literal('angular'),
                                Type.Literal('ash'),
                                Type.Literal('astro'),
                                Type.Literal('axum'),
                                Type.Literal('blitzjs'),
                                Type.Literal('brunch'),
                                Type.Literal('bun'),
                                Type.Literal('container'),
                                Type.Literal('create-react-app'),
                                Type.Literal('django'),
                                Type.Literal('docusaurus'),
                                Type.Literal('docusaurus-2'),
                                Type.Literal('dojo'),
                                Type.Literal('eleventy'),
                                Type.Literal('elysia'),
                                Type.Literal('ember'),
                                Type.Literal('eve'),
                                Type.Literal('express'),
                                Type.Literal('factory-eve'),
                                Type.Literal('fastapi'),
                                Type.Literal('fasthtml'),
                                Type.Literal('fastify'),
                                Type.Literal('flask'),
                                Type.Literal('gatsby'),
                                Type.Literal('go'),
                                Type.Literal('gridsome'),
                                Type.Literal('h3'),
                                Type.Literal('hexo'),
                                Type.Literal('hono'),
                                Type.Literal('hugo'),
                                Type.Literal('hydrogen'),
                                Type.Literal('ionic-angular'),
                                Type.Literal('ionic-react'),
                                Type.Literal('jekyll'),
                                Type.Literal('koa'),
                                Type.Literal('mastra'),
                                Type.Literal('middleman'),
                                Type.Literal('nestjs'),
                                Type.Literal('nextjs'),
                                Type.Literal('nitro'),
                                Type.Literal('node'),
                                Type.Literal('nuxtjs'),
                                Type.Literal('parcel'),
                                Type.Literal('polymer'),
                                Type.Literal('preact'),
                                Type.Literal('python'),
                                Type.Literal('react-router'),
                                Type.Literal('redwoodjs'),
                                Type.Literal('remix'),
                                Type.Literal('ruby'),
                                Type.Literal('rust'),
                                Type.Literal('saber'),
                                Type.Literal('sanity'),
                                Type.Literal('sanity-v2'),
                                Type.Literal('sapper'),
                                Type.Literal('scully'),
                                Type.Literal('services'),
                                Type.Literal('solidstart'),
                                Type.Literal('solidstart-1'),
                                Type.Literal('stencil'),
                                Type.Literal('storybook'),
                                Type.Literal('svelte'),
                                Type.Literal('sveltekit'),
                                Type.Literal('sveltekit-1'),
                                Type.Literal('tanstack-start'),
                                Type.Literal('tanstack-start-lovable'),
                                Type.Literal('umijs'),
                                Type.Literal('vite'),
                                Type.Literal('vitepress'),
                                Type.Literal('vue'),
                                Type.Literal('vuepress'),
                                Type.Literal('xmcp'),
                                Type.Literal('zola'),
                              ],
                              {
                                description:
                                  'Framework slug, when the service has one (omitted otherwise).',
                              },
                            ),
                          ),
                          runtime: Type.Optional(
                            Type.String({
                              description:
                                "Generic runtime, e.g. 'node' | 'python' | 'go' | 'ruby' | 'rust' (Service.runtime). Omitted for static builds.",
                            }),
                          ),
                          serviceName: Type.String({
                            description: 'Service name from the deployment (Service.name).',
                          }),
                          serviceType: Type.Optional(
                            Type.Union(
                              [
                                Type.Literal('cron'),
                                Type.Literal('job'),
                                Type.Literal('web'),
                                Type.Literal('worker'),
                              ],
                              {
                                description:
                                  'Service kind (Service.type). Omitted for schemas that do not define one.',
                              },
                            ),
                          ),
                        }),
                      ),
                    ),
                    skewProtectionAllowedDomains: Type.Optional(Type.Array(Type.String())),
                    skewProtectionBoundaryAt: Type.Optional(Type.Number()),
                    skewProtectionMaxAge: Type.Optional(Type.Number()),
                    skipGitConnectDuringLink: Type.Optional(
                      Type.Union([Type.Literal(false), Type.Literal(true)]),
                    ),
                    sourceFilesOutsideRootDirectory: Type.Optional(
                      Type.Union([Type.Literal(false), Type.Literal(true)]),
                    ),
                    speedInsights: Type.Optional(
                      Type.Object({
                        canceledAt: Type.Optional(Type.Number()),
                        dataReceivedAt: Type.Optional(
                          Type.Number({
                            description:
                              'When the first free (not Speed Insights Plus) production data point was observed, in ms. Set once by subscriber-analytics-events; projects that already had data before this field shipped get it backfilled on their next batch, so it reads "first free data point observed", not necessarily "first ever".',
                          }),
                        ),
                        disabledAt: Type.Optional(Type.Number()),
                        enabledAt: Type.Optional(Type.Number()),
                        hasData: Type.Optional(
                          Type.Union([Type.Literal(false), Type.Literal(true)]),
                        ),
                        id: Type.String(),
                        paidAt: Type.Optional(Type.Number()),
                      }),
                    ),
                    ssoProtection: Type.Optional(
                      Type.Union([
                        Type.Object({
                          april2026SecurityIncidentMigrationAppliedFrom: Type.Optional(
                            Type.Union([
                              Type.Union([
                                Type.Literal('all'),
                                Type.Literal('all_except_custom_domains'),
                                Type.Literal('preview'),
                                Type.Literal('prod_deployment_urls_and_all_previews'),
                              ]),
                              Type.Null(),
                            ]),
                          ),
                          cve55182MigrationAppliedFrom: Type.Optional(
                            Type.Union([
                              Type.Union([
                                Type.Literal('all'),
                                Type.Literal('all_except_custom_domains'),
                                Type.Literal('preview'),
                                Type.Literal('prod_deployment_urls_and_all_previews'),
                              ]),
                              Type.Null(),
                            ]),
                          ),
                          deploymentType: Type.Union([
                            Type.Literal('all'),
                            Type.Literal('all_except_custom_domains'),
                            Type.Literal('preview'),
                            Type.Literal('prod_deployment_urls_and_all_previews'),
                          ]),
                        }),
                        Type.Null(),
                      ]),
                    ),
                    staticIps: Type.Optional(
                      Type.Object({
                        builds: Type.Union([Type.Literal(false), Type.Literal(true)]),
                        enabled: Type.Union([Type.Literal(false), Type.Literal(true)]),
                        regions: Type.Array(Type.String()),
                      }),
                    ),
                    targets: Type.Optional(
                      Type.Record(
                        Type.String(),
                        Type.Union([
                          Type.Object({
                            alias: Type.Optional(Type.Array(Type.String())),
                            aliasAssigned: Type.Optional(
                              Type.Union([
                                Type.Union([
                                  Type.Number(),
                                  Type.Union([Type.Literal(false), Type.Literal(true)]),
                                ]),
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
                            branchMatcher: Type.Optional(
                              Type.Object({
                                pattern: Type.String({
                                  description: 'The pattern to match against branch names',
                                }),
                                type: Type.Union(
                                  [
                                    Type.Literal('endsWith'),
                                    Type.Literal('equals'),
                                    Type.Literal('startsWith'),
                                  ],
                                  { description: 'The type of matching to perform' },
                                ),
                              }),
                            ),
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
                                Type.Literal('canceled'),
                                Type.Literal('failed'),
                                Type.Literal('skipped'),
                                Type.Literal('succeeded'),
                              ]),
                            ),
                            checksState: Type.Optional(
                              Type.Union([
                                Type.Literal('completed'),
                                Type.Literal('registered'),
                                Type.Literal('running'),
                              ]),
                            ),
                            connectBuildsEnabled: Type.Optional(
                              Type.Union([Type.Literal(false), Type.Literal(true)]),
                            ),
                            connectConfigurationId: Type.Optional(Type.String()),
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
                            deletedAt: Type.Optional(Type.Number()),
                            deploymentHostname: Type.String(),
                            forced: Type.Optional(
                              Type.Union([Type.Literal(false), Type.Literal(true)]),
                            ),
                            id: Type.String(),
                            meta: Type.Optional(Type.Record(Type.String(), Type.String())),
                            monorepoManager: Type.Optional(
                              Type.Union([Type.String(), Type.Null()]),
                            ),
                            name: Type.String(),
                            oidcTokenClaims: Type.Optional(
                              Type.Object({
                                aud: Type.String(),
                                custom_environment_id: Type.Optional(Type.String()),
                                deployment_id: Type.Optional(Type.String()),
                                environment: Type.String(),
                                iss: Type.String(),
                                mfe_group_ids: Type.Optional(Type.Array(Type.String())),
                                owner: Type.String(),
                                owner_id: Type.String(),
                                plan: Type.Optional(Type.String()),
                                project: Type.String(),
                                project_id: Type.String(),
                                scope: Type.String(),
                                sub: Type.String(),
                              }),
                            ),
                            plan: Type.Union([
                              Type.Literal('enterprise'),
                              Type.Literal('hobby'),
                              Type.Literal('pro'),
                            ]),
                            previewCommentsEnabled: Type.Optional(
                              Type.Union([Type.Literal(false), Type.Literal(true)], {
                                description:
                                  'Whether or not preview comments are enabled for the deployment',
                                examples: [false],
                              }),
                            ),
                            private: Type.Union([Type.Literal(false), Type.Literal(true)]),
                            readyAt: Type.Optional(Type.Number()),
                            readyState: Type.Union([
                              Type.Literal('BLOCKED'),
                              Type.Literal('BUILDING'),
                              Type.Literal('CANCELED'),
                              Type.Literal('ERROR'),
                              Type.Literal('INITIALIZING'),
                              Type.Literal('QUEUED'),
                              Type.Literal('READY'),
                            ]),
                            readySubstate: Type.Optional(
                              Type.Union([
                                Type.Literal('PROMOTED'),
                                Type.Literal('ROLLING'),
                                Type.Literal('STAGED'),
                              ]),
                            ),
                            requestedAt: Type.Optional(Type.Number()),
                            target: Type.Optional(Type.Union([Type.String(), Type.Null()])),
                            teamId: Type.Optional(Type.Union([Type.String(), Type.Null()])),
                            type: Type.Literal('LAMBDAS'),
                            url: Type.String(),
                            userId: Type.Optional(
                              Type.String({
                                description:
                                  'Present for user creators; omitted for app/integration/system creators.',
                              }),
                            ),
                            withCache: Type.Optional(
                              Type.Union([Type.Literal(false), Type.Literal(true)]),
                            ),
                          }),
                          Type.Null(),
                        ]),
                      ),
                    ),
                    tier: Type.Optional(
                      Type.Union([Type.Literal('critical'), Type.Literal('priority')]),
                    ),
                    tracing: Type.Optional(
                      Type.Object({
                        domains: Type.Optional(Type.String()),
                        ignorePaths: Type.Optional(Type.Array(Type.String())),
                        samplingRules: Type.Optional(
                          Type.Array(
                            Type.Object({
                              destination: Type.Optional(
                                Type.Union([Type.Literal('external'), Type.Literal('internal')], {
                                  description:
                                    "Which tracing destination this rule applies to. `internal` is the hidden Vercel production-tracing drain (internal delivery); `external` is any customer-configured drain. Derived from the owning drain's delivery type when project tracing is computed; absent on configs persisted before this field existed.",
                                }),
                              ),
                              env: Type.Optional(
                                Type.Union([Type.Literal('preview'), Type.Literal('production')]),
                              ),
                              rate: Type.Number(),
                              requestPath: Type.Optional(Type.String()),
                            }),
                          ),
                        ),
                      }),
                    ),
                    transferCompletedAt: Type.Optional(Type.Number()),
                    transferredFromAccountId: Type.Optional(Type.String()),
                    transferStartedAt: Type.Optional(Type.Number()),
                    transferToAccountId: Type.Optional(Type.String()),
                    trustedIps: Type.Optional(
                      Type.Union([
                        Type.Union([
                          Type.Object({
                            addresses: Type.Array(
                              Type.Object({
                                note: Type.Optional(Type.String()),
                                value: Type.String(),
                              }),
                            ),
                            deploymentType: Type.Union([
                              Type.Literal('all'),
                              Type.Literal('all_except_custom_domains'),
                              Type.Literal('preview'),
                              Type.Literal('prod_deployment_urls_and_all_previews'),
                              Type.Literal('production'),
                            ]),
                            protectionMode: Type.Union([
                              Type.Literal('additional'),
                              Type.Literal('exclusive'),
                            ]),
                          }),
                          Type.Object({
                            deploymentType: Type.Union([
                              Type.Literal('all'),
                              Type.Literal('all_except_custom_domains'),
                              Type.Literal('preview'),
                              Type.Literal('prod_deployment_urls_and_all_previews'),
                              Type.Literal('production'),
                            ]),
                          }),
                        ]),
                        Type.Null(),
                      ]),
                    ),
                    trustedSources: Type.Optional(
                      Type.Union([
                        Type.Object({
                          enableVercelCiSameRepository: Type.Optional(
                            Type.Union([Type.Literal(false), Type.Literal(true)], {
                              description:
                                "Allow same-team Vercel CI access to preview and production deployments built from the CI run's repository, using the deployment source rather than the current project repository link. Defaults to enabled when not stored; omitted or null Trusted Sources updates preserve the stored value.",
                            }),
                          ),
                          oidcProviders: Type.Optional(
                            Type.Record(
                              Type.String(),
                              Type.Array(
                                Type.Object({
                                  to: Type.Union([
                                    Type.Object(
                                      {
                                        preset: Type.Optional(Type.Literal('all-custom')),
                                        slugs: Type.Array(Type.String(), {
                                          description:
                                            'System environment slugs (`production`, `preview`) and/or custom environment slugs defined on the referenced project.',
                                        }),
                                      },
                                      {
                                        description:
                                          'The target envs on the current project that may be accessed.',
                                      },
                                    ),
                                    Type.Object(
                                      {
                                        preset: Type.Literal('all-custom'),
                                        slugs: Type.Optional(
                                          Type.Array(Type.String(), {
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
                                  claims: Type.Record(Type.String(), Type.Array(Type.String())),
                                  label: Type.Optional(Type.String()),
                                }),
                              ),
                            ),
                          ),
                          projects: Type.Optional(
                            Type.Record(
                              Type.String(),
                              Type.Object({
                                customAllow: Type.Optional(
                                  Type.Array(
                                    Type.Object(
                                      {
                                        from: Type.Union([
                                          Type.Object(
                                            {
                                              preset: Type.Optional(Type.Literal('all-custom')),
                                              slugs: Type.Array(Type.String(), {
                                                description:
                                                  'System environment slugs (`production`, `preview`) and/or custom environment slugs defined on the referenced project.',
                                              }),
                                            },
                                            {
                                              description:
                                                'The source envs on the trusted project that are allowed to access `to`.',
                                            },
                                          ),
                                          Type.Object(
                                            {
                                              preset: Type.Literal('all-custom'),
                                              slugs: Type.Optional(
                                                Type.Array(Type.String(), {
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
                                        to: Type.Union([
                                          Type.Object(
                                            {
                                              preset: Type.Optional(Type.Literal('all-custom')),
                                              slugs: Type.Array(Type.String(), {
                                                description:
                                                  'System environment slugs (`production`, `preview`) and/or custom environment slugs defined on the referenced project.',
                                              }),
                                            },
                                            {
                                              description:
                                                'The target envs on the current project that may be accessed.',
                                            },
                                          ),
                                          Type.Object(
                                            {
                                              preset: Type.Literal('all-custom'),
                                              slugs: Type.Optional(
                                                Type.Array(Type.String(), {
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
                                label: Type.Optional(Type.String()),
                              }),
                            ),
                          ),
                        }),
                        Type.Null(),
                      ]),
                    ),
                    updatedAt: Type.Optional(Type.Number()),
                    usageStatus: Type.Optional(
                      Type.Object({
                        bypassThrottleUntil: Type.Optional(
                          Type.Number({
                            description:
                              'Timestamp until which throttling is bypassed (project pays list rates for overage).',
                          }),
                        ),
                        exceededAllowanceUntil: Type.Optional(
                          Type.Number({
                            description:
                              'Timestamp until which the project has exceeded its CDN allowance.',
                          }),
                        ),
                        kind: Type.Literal('flat', {
                          description: "Billing mode. Always 'flat' for flat-rate projects.",
                        }),
                        teamThrottled: Type.Optional(
                          Type.Union([Type.Literal(false), Type.Literal(true)], {
                            description:
                              'Synced from `team.billing.usageStatus.throttled`. When `true`, the team has throttled all of its projects regardless of `throttled`. The effective throttle the CDN enforces is `throttled || teamThrottled`.',
                          }),
                        ),
                        throttled: Type.Optional(
                          Type.Union([Type.Literal(false), Type.Literal(true)], {
                            description:
                              'Per-project throttle, set explicitly for this project (e.g. via the per-project Flat Rate CDN endpoint).',
                          }),
                        ),
                      }),
                    ),
                    v0: Type.Optional(Type.Union([Type.Literal(false), Type.Literal(true)])),
                    v0Created: Type.Optional(Type.Union([Type.Literal(false), Type.Literal(true)])),
                    vercelFlags: Type.Optional(
                      Type.Object({
                        enabledAt: Type.Optional(
                          Type.Number({
                            description:
                              "When Flags were enabled for the project, taken from the Flags settings row's `createdAt`. Recorded by `@api/api-feature-flags` on flags sync.",
                          }),
                        ),
                      }),
                    ),
                    webAnalytics: Type.Optional(
                      Type.Object({
                        canceledAt: Type.Optional(Type.Number()),
                        disabledAt: Type.Optional(Type.Number()),
                        enabledAt: Type.Optional(Type.Number()),
                        hasData: Type.Optional(Type.Literal(true)),
                        id: Type.String(),
                      }),
                    ),
                  }),
                ),
              ),
            },
          },
        },
        '400': { description: 'One of the provided values in the request query is invalid.' },
        '401': { description: 'The request is not authorized.' },
        '403': { description: 'You do not have permission to access this resource.' },
        '404': { description: '' },
        '410': { description: '' },
      },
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
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          rollbackInfo: Type.Optional(
            Codec(
              Type.String({
                pattern:
                  '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
              }),
            )
              .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
              .Encode((value) => (value ? 'true' : 'false')),
          ),
          teamId: Type.Optional(Type.String({ examples: ['team_1a2b3c4d5e6f7g8h9i0j1k2l'] })),
          slug: Type.Optional(Type.String({ examples: ['my-team-url-slug'] })),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v9/projects/:idOrName',
    describeRoute({
      description:
        'Delete a specific project by passing either the project `id` or `name` in the URL.',
      operationId: 'deleteProject',
      security: [{ bearerToken: [] }],
      summary: 'Delete a Project',
      tags: ['projects'],
      responses: {
        '204': { description: 'The project was successfuly removed' },
        '400': { description: 'One of the provided values in the request query is invalid.' },
        '401': { description: 'The request is not authorized.' },
        '403': { description: 'You do not have permission to access this resource.' },
        '404': { description: '' },
        '409': { description: '' },
        '410': { description: '' },
      },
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
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          teamId: Type.Optional(Type.String({ examples: ['team_1a2b3c4d5e6f7g8h9i0j1k2l'] })),
          slug: Type.Optional(Type.String({ examples: ['my-team-url-slug'] })),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/v9/projects/:idOrName',
    describeRoute({
      description: 'Update the fields of a project using either its `name` or `id`.',
      operationId: 'updateProject',
      security: [{ bearerToken: [] }],
      summary: 'Update an existing project',
      tags: ['projects'],
      responses: {
        '200': {
          description: 'The project was successfully updated',
          content: {
            'application/json': {
              schema: resolver(
                toStandardSchemaV1(
                  Type.Object({
                    accountId: Type.String(),
                    alias: Type.Array(
                      Type.Object({
                        configuredBy: Type.Optional(
                          Type.Union([
                            Type.Union([
                              Type.Literal('A'),
                              Type.Literal('CNAME'),
                              Type.Literal('dns-01'),
                              Type.Literal('http'),
                            ]),
                            Type.Null(),
                          ]),
                        ),
                        configuredChangedAt: Type.Optional(
                          Type.Union([Type.Number(), Type.Null()]),
                        ),
                        createdAt: Type.Optional(Type.Union([Type.Number(), Type.Null()])),
                        deployment: Type.Union([
                          Type.Object({
                            alias: Type.Optional(Type.Array(Type.String())),
                            aliasAssigned: Type.Optional(
                              Type.Union([
                                Type.Union([
                                  Type.Number(),
                                  Type.Union([Type.Literal(false), Type.Literal(true)]),
                                ]),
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
                            branchMatcher: Type.Optional(
                              Type.Object({
                                pattern: Type.String({
                                  description: 'The pattern to match against branch names',
                                }),
                                type: Type.Union(
                                  [
                                    Type.Literal('endsWith'),
                                    Type.Literal('equals'),
                                    Type.Literal('startsWith'),
                                  ],
                                  { description: 'The type of matching to perform' },
                                ),
                              }),
                            ),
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
                                Type.Literal('canceled'),
                                Type.Literal('failed'),
                                Type.Literal('skipped'),
                                Type.Literal('succeeded'),
                              ]),
                            ),
                            checksState: Type.Optional(
                              Type.Union([
                                Type.Literal('completed'),
                                Type.Literal('registered'),
                                Type.Literal('running'),
                              ]),
                            ),
                            connectBuildsEnabled: Type.Optional(
                              Type.Union([Type.Literal(false), Type.Literal(true)]),
                            ),
                            connectConfigurationId: Type.Optional(Type.String()),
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
                            deletedAt: Type.Optional(Type.Number()),
                            deploymentHostname: Type.String(),
                            forced: Type.Optional(
                              Type.Union([Type.Literal(false), Type.Literal(true)]),
                            ),
                            id: Type.String(),
                            meta: Type.Optional(Type.Record(Type.String(), Type.String())),
                            monorepoManager: Type.Optional(
                              Type.Union([Type.String(), Type.Null()]),
                            ),
                            name: Type.String(),
                            oidcTokenClaims: Type.Optional(
                              Type.Object({
                                aud: Type.String(),
                                custom_environment_id: Type.Optional(Type.String()),
                                deployment_id: Type.Optional(Type.String()),
                                environment: Type.String(),
                                iss: Type.String(),
                                mfe_group_ids: Type.Optional(Type.Array(Type.String())),
                                owner: Type.String(),
                                owner_id: Type.String(),
                                plan: Type.Optional(Type.String()),
                                project: Type.String(),
                                project_id: Type.String(),
                                scope: Type.String(),
                                sub: Type.String(),
                              }),
                            ),
                            plan: Type.Union([
                              Type.Literal('enterprise'),
                              Type.Literal('hobby'),
                              Type.Literal('pro'),
                            ]),
                            previewCommentsEnabled: Type.Optional(
                              Type.Union([Type.Literal(false), Type.Literal(true)], {
                                description:
                                  'Whether or not preview comments are enabled for the deployment',
                                examples: [false],
                              }),
                            ),
                            private: Type.Union([Type.Literal(false), Type.Literal(true)]),
                            readyAt: Type.Optional(Type.Number()),
                            readyState: Type.Union([
                              Type.Literal('BLOCKED'),
                              Type.Literal('BUILDING'),
                              Type.Literal('CANCELED'),
                              Type.Literal('ERROR'),
                              Type.Literal('INITIALIZING'),
                              Type.Literal('QUEUED'),
                              Type.Literal('READY'),
                            ]),
                            readySubstate: Type.Optional(
                              Type.Union([
                                Type.Literal('PROMOTED'),
                                Type.Literal('ROLLING'),
                                Type.Literal('STAGED'),
                              ]),
                            ),
                            requestedAt: Type.Optional(Type.Number()),
                            target: Type.Optional(Type.Union([Type.String(), Type.Null()])),
                            teamId: Type.Optional(Type.Union([Type.String(), Type.Null()])),
                            type: Type.Literal('LAMBDAS'),
                            url: Type.String(),
                            userId: Type.Optional(
                              Type.String({
                                description:
                                  'Present for user creators; omitted for app/integration/system creators.',
                              }),
                            ),
                            withCache: Type.Optional(
                              Type.Union([Type.Literal(false), Type.Literal(true)]),
                            ),
                          }),
                          Type.Null(),
                        ]),
                        domain: Type.String(),
                        environment: Type.Union([
                          Type.Literal('preview'),
                          Type.Literal('production'),
                        ]),
                        gitBranch: Type.Optional(Type.Union([Type.String(), Type.Null()])),
                        redirect: Type.Optional(Type.Union([Type.String(), Type.Null()])),
                        redirectStatusCode: Type.Optional(
                          Type.Union([
                            Type.Union([
                              Type.Literal(301),
                              Type.Literal(302),
                              Type.Literal(307),
                              Type.Literal(308),
                            ]),
                            Type.Null(),
                          ]),
                        ),
                        target: Type.Union([
                          Type.Literal('PREVIEW'),
                          Type.Literal('PRODUCTION'),
                          Type.Literal('STAGING'),
                        ]),
                      }),
                    ),
                    analytics: Type.Optional(
                      Type.Object({
                        canceledAt: Type.Optional(Type.Union([Type.Number(), Type.Null()])),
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
                    appliedCve55182Migration: Type.Optional(
                      Type.Union([Type.Literal(false), Type.Literal(true)]),
                    ),
                    autoAssignCustomDomains: Type.Optional(
                      Type.Union([Type.Literal(false), Type.Literal(true)]),
                    ),
                    autoAssignCustomDomainsUpdatedBy: Type.Optional(Type.String()),
                    autoExposeSystemEnvs: Type.Optional(
                      Type.Union([Type.Literal(false), Type.Literal(true)]),
                    ),
                    avatar: Type.Optional(Type.Union([Type.String(), Type.Null()])),
                    avatarDarkMode: Type.Optional(Type.Union([Type.String(), Type.Null()])),
                    blobs: Type.Optional(
                      Type.Object({
                        isDefaultApp: Type.Optional(
                          Type.Union([Type.Literal(false), Type.Literal(true)], {
                            description:
                              'Marks the team-level, Vercel-managed default blob project (`vercel-blob-default-project`) that orphan blob stores are scoped to when connected without an explicit project. Set only by internal storage flows and immutable after creation — guards rely on it to protect the connected stores from being lost when the project is deleted or transferred.',
                          }),
                        ),
                      }),
                    ),
                    buildCommand: Type.Optional(Type.Union([Type.String(), Type.Null()])),
                    commandForIgnoringBuildStep: Type.Optional(
                      Type.Union([Type.String(), Type.Null()]),
                    ),
                    concurrencyBucketName: Type.Optional(Type.String()),
                    connectBuildsEnabled: Type.Optional(
                      Type.Union([Type.Literal(false), Type.Literal(true)]),
                    ),
                    connectConfigurationId: Type.Optional(Type.Union([Type.String(), Type.Null()])),
                    connectConfigurations: Type.Optional(
                      Type.Union([
                        Type.Array(
                          Type.Object({
                            aws: Type.Optional(
                              Type.Object({
                                securityGroupId: Type.Optional(Type.String()),
                                subnetIds: Type.Array(Type.String()),
                              }),
                            ),
                            buildsEnabled: Type.Union([Type.Literal(false), Type.Literal(true)]),
                            connectConfigurationId: Type.String(),
                            createdAt: Type.Number(),
                            dc: Type.Optional(Type.String()),
                            envId: Type.Union([
                              Type.String(),
                              Type.Union([Type.Literal('preview'), Type.Literal('production')]),
                            ]),
                            passive: Type.Union([Type.Literal(false), Type.Literal(true)]),
                            updatedAt: Type.Number(),
                          }),
                        ),
                        Type.Null(),
                      ]),
                    ),
                    createdAt: Type.Optional(Type.Number()),
                    creator: Type.Optional(
                      Type.Union([
                        Type.Object({
                          type: Type.Literal('user'),
                          via: Type.Union([
                            Type.Union([
                              Type.Object(
                                {
                                  app: Type.Object({
                                    clientId: Type.Optional(
                                      Type.String({
                                        description:
                                          'The protocol-facing OAuth client ID. This may differ from {@link id} when Client ID Metadata Documents (CIMD) are used.',
                                      }),
                                    ),
                                    id: Type.String({
                                      description:
                                        'The internal ID of the Vercel App backing this principal.',
                                    }),
                                  }),
                                  type: Type.Literal('app'),
                                },
                                {
                                  description:
                                    'Set when a Vercel App or Integration acts on behalf of a {@link User}. Captures user-consented OAuth delegation that the ACL layer may inspect to evaluate scope restrictions. This is NOT for impersonation or token-exchange provenance — those live on `auth.token`, not on the principal.',
                                },
                              ),
                              Type.Object(
                                {
                                  integration: Type.Object({
                                    configurationId: Type.String(),
                                    integrationId: Type.String(),
                                  }),
                                  type: Type.Literal('integration'),
                                },
                                {
                                  description:
                                    'Set when a Vercel App or Integration acts on behalf of a {@link User}. Captures user-consented OAuth delegation that the ACL layer may inspect to evaluate scope restrictions. This is NOT for impersonation or token-exchange provenance — those live on `auth.token`, not on the principal.',
                                },
                              ),
                            ]),
                            Type.Null(),
                          ]),
                          user: Type.Object({ id: Type.String() }),
                        }),
                        Type.Object({
                          project: Type.Object({ id: Type.String() }),
                          type: Type.Literal('project'),
                        }),
                        Type.Object({
                          app: Type.Object({
                            clientId: Type.Optional(
                              Type.String({
                                description:
                                  'The protocol-facing OAuth client ID. This may differ from {@link id} when Client ID Metadata Documents (CIMD) are used.',
                              }),
                            ),
                            id: Type.String({
                              description:
                                'The internal ID of the Vercel App backing this principal.',
                            }),
                          }),
                          type: Type.Literal('app'),
                        }),
                        Type.Object({
                          integration: Type.Object({
                            configurationId: Type.String(),
                            integrationId: Type.String(),
                          }),
                          type: Type.Literal('integration'),
                        }),
                        Type.Object({ type: Type.Literal('system') }),
                      ]),
                    ),
                    crons: Type.Optional(
                      Type.Object({
                        definitions: Type.Array(
                          Type.Object({
                            description: Type.Optional(
                              Type.String({
                                description:
                                  'A human-readable description of what this cron job does.',
                              }),
                            ),
                            host: Type.String({
                              description: 'The hostname that should be used.',
                              examples: ['vercel.com'],
                            }),
                            hostInferred: Type.Optional(
                              Type.Union([Type.Literal(false), Type.Literal(true)], {
                                description:
                                  'Whether the host was inferred from the production deployment URL rather than explicitly provided.',
                              }),
                            ),
                            path: Type.String({
                              description: 'The path that should be called for the cronjob.',
                              examples: ['/api/crons/sync-something?hello=world'],
                            }),
                            schedule: Type.String({
                              description: 'The cron expression.',
                              examples: ['0 0 * * *'],
                            }),
                            source: Type.Optional(
                              Type.Literal('api', {
                                description:
                                  "The origin of this definition. 'api' means created via the API. Undefined means it originated from a deployment (vercel.json).",
                              }),
                            ),
                          }),
                        ),
                        deploymentId: Type.Union([
                          Type.String({
                            description:
                              'The ID of the Deployment from which the definitions originated.',
                          }),
                          Type.Null(),
                        ]),
                        disabledAt: Type.Union([
                          Type.Number({
                            description: 'The time the feature was disabled for this project.',
                          }),
                          Type.Null(),
                        ]),
                        enabledAt: Type.Number({
                          description:
                            'The time the feature was enabled for this project. Note: It enables automatically with the first Deployment that outputs cronjobs.',
                        }),
                        updatedAt: Type.Number(),
                      }),
                    ),
                    customEnvironments: Type.Optional(
                      Type.Array(
                        Type.Object(
                          {
                            branchMatcher: Type.Optional(
                              Type.Object(
                                {
                                  pattern: Type.String({
                                    description: 'The pattern to match against branch names',
                                  }),
                                  type: Type.Union(
                                    [
                                      Type.Literal('endsWith'),
                                      Type.Literal('equals'),
                                      Type.Literal('startsWith'),
                                    ],
                                    { description: 'The type of matching to perform' },
                                  ),
                                },
                                {
                                  description:
                                    'Configuration for matching git branches to this environment',
                                },
                              ),
                            ),
                            createdAt: Type.Number({
                              description: 'Timestamp when the environment was created',
                            }),
                            currentDeploymentAliases: Type.Optional(
                              Type.Array(Type.String(), {
                                description: 'List of aliases for the current deployment',
                              }),
                            ),
                            description: Type.Optional(
                              Type.String({
                                description: "Optional description of the environment's purpose",
                              }),
                            ),
                            domains: Type.Optional(
                              Type.Array(
                                Type.Object(
                                  {
                                    apexName: Type.String(),
                                    createdAt: Type.Optional(Type.Number()),
                                    customEnvironmentId: Type.Optional(
                                      Type.Union([Type.String(), Type.Null()]),
                                    ),
                                    gitBranch: Type.Optional(
                                      Type.Union([Type.String(), Type.Null()]),
                                    ),
                                    name: Type.String(),
                                    projectId: Type.String(),
                                    redirect: Type.Optional(
                                      Type.Union([Type.String(), Type.Null()]),
                                    ),
                                    redirectStatusCode: Type.Optional(
                                      Type.Union([
                                        Type.Union([
                                          Type.Literal(301),
                                          Type.Literal(302),
                                          Type.Literal(307),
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
                                    verified: Type.Union(
                                      [Type.Literal(false), Type.Literal(true)],
                                      {
                                        description:
                                          '`true` if the domain is verified for use with the project. If `false` it will not be used as an alias on this project until the challenge in `verification` is completed.',
                                      },
                                    ),
                                  },
                                  {
                                    description: 'List of domains associated with this environment',
                                  },
                                ),
                                { description: 'List of domains associated with this environment' },
                              ),
                            ),
                            id: Type.String({
                              description:
                                'Unique identifier for the custom environment (format: env_*)',
                            }),
                            slug: Type.String({
                              description: 'URL-friendly name of the environment',
                            }),
                            type: Type.Union(
                              [
                                Type.Literal('development'),
                                Type.Literal('preview'),
                                Type.Literal('production'),
                              ],
                              {
                                description:
                                  'The type of environment (production, preview, or development)',
                              },
                            ),
                            updatedAt: Type.Number({
                              description: 'Timestamp when the environment was last updated',
                            }),
                          },
                          {
                            description:
                              'Internal representation of a custom environment with all required properties',
                          },
                        ),
                      ),
                    ),
                    customerSupportCodeVisibility: Type.Optional(
                      Type.Union([Type.Literal(false), Type.Literal(true)]),
                    ),
                    dataCache: Type.Optional(
                      Type.Object({
                        storageSizeBytes: Type.Optional(Type.Union([Type.Number(), Type.Null()])),
                        unlimited: Type.Optional(
                          Type.Union([Type.Literal(false), Type.Literal(true)]),
                        ),
                        userDisabled: Type.Union([Type.Literal(false), Type.Literal(true)]),
                      }),
                    ),
                    defaultResourceConfig: Type.Object(
                      {
                        buildMachineElasticLastUpdated: Type.Optional(Type.Number()),
                        buildMachineElasticReason: Type.Optional(
                          Type.Union([
                            Type.Literal('basic-floor'),
                            Type.Literal('build-timeout-failure'),
                            Type.Literal('enospc-failure'),
                            Type.Literal('enterprise-floor'),
                            Type.Literal('high-peak-disk'),
                            Type.Literal('high-peak-memory'),
                            Type.Literal('long-build-duration'),
                            Type.Literal('oom-failure'),
                            Type.Literal('short-build-duration'),
                            Type.Literal('sustained-high-cpu'),
                          ]),
                        ),
                        buildMachineElasticTransition: Type.Optional(
                          Type.Object({
                            algorithmVersion: Type.String(),
                            at: Type.Number(),
                            direction: Type.Union([
                              Type.Literal('downgrade'),
                              Type.Literal('upgrade'),
                            ]),
                          }),
                        ),
                        buildMachineSelection: Type.Optional(
                          Type.Union([Type.Literal('elastic'), Type.Literal('fixed')]),
                        ),
                        buildQueue: Type.Optional(
                          Type.Object({
                            configuration: Type.Optional(
                              Type.Union([
                                Type.Literal('SKIP_NAMESPACE_QUEUE'),
                                Type.Literal('WAIT_FOR_NAMESPACE_QUEUE'),
                              ]),
                            ),
                          }),
                        ),
                        elasticBuildMachine: Type.Optional(
                          Type.Union([
                            Type.Object(
                              {
                                cores: Type.Literal(4),
                                label: Type.Literal('standard'),
                                memory: Type.Literal(8192),
                              },
                              {
                                description:
                                  'Server-owned Elastic assignment; responses may fall back to the legacy label. Not accepted as input. Memory is measured in MiB.',
                              },
                            ),
                            Type.Object(
                              {
                                cores: Type.Literal(8),
                                label: Type.Literal('enhanced'),
                                memory: Type.Literal(16384),
                              },
                              {
                                description:
                                  'Server-owned Elastic assignment; responses may fall back to the legacy label. Not accepted as input. Memory is measured in MiB.',
                              },
                            ),
                            Type.Object(
                              {
                                cores: Type.Literal(14),
                                label: Type.Literal('14cpu-28gb'),
                                memory: Type.Literal(28672),
                              },
                              {
                                description:
                                  'Server-owned Elastic assignment; responses may fall back to the legacy label. Not accepted as input. Memory is measured in MiB.',
                              },
                            ),
                            Type.Object(
                              {
                                cores: Type.Literal(30),
                                label: Type.Literal('turbo'),
                                memory: Type.Literal(61440),
                              },
                              {
                                description:
                                  'Server-owned Elastic assignment; responses may fall back to the legacy label. Not accepted as input. Memory is measured in MiB.',
                              },
                            ),
                          ]),
                        ),
                        elasticConcurrencyEnabled: Type.Optional(
                          Type.Union([Type.Literal(false), Type.Literal(true)]),
                        ),
                        enableFunctionsBeta: Type.Optional(
                          Type.Union([Type.Literal(false), Type.Literal(true)]),
                        ),
                        fluid: Type.Optional(Type.Union([Type.Literal(false), Type.Literal(true)])),
                        functionDefaultMemoryType: Type.Optional(
                          Type.Union([
                            Type.Literal('performance'),
                            Type.Literal('performance_xl'),
                            Type.Literal('standard'),
                            Type.Literal('standard_legacy'),
                          ]),
                        ),
                        functionDefaultRegions: Type.Array(Type.String()),
                        functionDefaultTimeout: Type.Optional(Type.Number()),
                        functionZeroConfigFailover: Type.Optional(
                          Type.Union([Type.Literal(false), Type.Literal(true)]),
                        ),
                        isNSNBDisabled: Type.Optional(
                          Type.Union([Type.Literal(false), Type.Literal(true)]),
                        ),
                        buildMachineType: Type.Optional(
                          Type.Union([
                            Type.Literal('basic'),
                            Type.Literal('elastic'),
                            Type.Literal('enhanced'),
                            Type.Literal('standard'),
                            Type.Literal('turbo'),
                          ]),
                        ),
                      },
                      {
                        description:
                          'Project resource config returned by the API. `buildMachineType` is a fixed machine type or `elastic`; the active Elastic machine is reported through `elasticBuildMachine`.',
                      },
                    ),
                    deploymentExpiration: Type.Object(
                      {
                        deploymentsToKeep: Type.Optional(
                          Type.Number({
                            description:
                              'Minimum number of production deployments to keep for this project, even if they are over the production expiration limit.',
                          }),
                        ),
                        expirationDays: Type.Optional(
                          Type.Number({
                            description:
                              'Number of days to keep non-production deployments (mostly preview deployments) before soft deletion.',
                          }),
                        ),
                        expirationDaysCanceled: Type.Optional(
                          Type.Number({
                            description:
                              'Number of days to keep canceled deployments before soft deletion.',
                          }),
                        ),
                        expirationDaysErrored: Type.Optional(
                          Type.Number({
                            description:
                              'Number of days to keep errored deployments before soft deletion.',
                          }),
                        ),
                        expirationDaysProduction: Type.Optional(
                          Type.Number({
                            description:
                              'Number of days to keep production deployments before soft deletion.',
                          }),
                        ),
                      },
                      {
                        description:
                          'Retention policies for deployments. These are enforced at the project level, but we also maintain an instance of this at the team level as a default policy that gets applied to new projects.',
                      },
                    ),
                    deploymentPolicy: Type.Optional(
                      Type.Union([
                        Type.Object(
                          {
                            deploymentSources: Type.Optional(
                              Type.Union([
                                Type.Array(
                                  Type.Object(
                                    {
                                      enabled: Type.Union([
                                        Type.Literal(false),
                                        Type.Literal(true),
                                      ]),
                                      environments: Type.Array(
                                        Type.Union([
                                          Type.Object({
                                            target: Type.Union([
                                              Type.Literal('preview'),
                                              Type.Literal('production'),
                                            ]),
                                            type: Type.Literal('system'),
                                          }),
                                          Type.Object({
                                            environmentId: Type.String(),
                                            type: Type.Literal('custom'),
                                          }),
                                        ]),
                                      ),
                                      sources: Type.Array(
                                        Type.Union(
                                          [
                                            Type.Literal('cli'),
                                            Type.Literal('deploy-hook'),
                                            Type.Literal('git'),
                                            Type.Literal('integration'),
                                            Type.Literal('rest-api'),
                                            Type.Literal('v0'),
                                          ],
                                          {
                                            description:
                                              "Customer-configurable deployment sources. Every deploy classifies to exactly one. JSON schema in `packages/deployment-policy/schemas/body.ts` enumerates exactly these values. - `'git'` — git provider webhook. - `'cli'` — Vercel CLI (legacy classic-token CLI and SIWV CLI both). - `'rest-api'` — direct user/team-token REST upload. Does NOT cover deploy hooks, Marketplace integrations, or first-party app tokens. - `'deploy-hook'` — project deploy-hook URL. The URL is the credential. - `'integration'` — third-party Marketplace actor: Marketplace integration token, user-delegated OAuth from a Marketplace app, or an unrecognized third-party Vercel App. First-party Vercel Apps are never `'integration'`. - `'v0'` — the v0 product surface (entitlement-gated). v0 deploys through the CLI under the hood, but classifies as its own source so a team can allow or deny v0 independently of `'cli'`. First-party Vercel apps (Toolbar, etc.) classify as `'first-party'` — see `ClassifiedSource` in `./checks`. They're not in this union because they aren't customer-configurable; they bypass `checkDeploymentSources` entirely. v0 is intentionally NOT among them: like the CLI, it's a real product surface and is policy-controllable.",
                                          },
                                        ),
                                      ),
                                    },
                                    {
                                      description:
                                        '`enabled: true` with empty `sources` is deny-all.',
                                    },
                                  ),
                                ),
                                Type.Null(),
                              ]),
                            ),
                            gitSources: Type.Optional(
                              Type.Union([
                                Type.Array(
                                  Type.Object(
                                    {
                                      enabled: Type.Union([
                                        Type.Literal(false),
                                        Type.Literal(true),
                                      ]),
                                      environments: Type.Array(
                                        Type.Union([
                                          Type.Object({
                                            target: Type.Union([
                                              Type.Literal('preview'),
                                              Type.Literal('production'),
                                            ]),
                                            type: Type.Literal('system'),
                                          }),
                                          Type.Object({
                                            environmentId: Type.String(),
                                            type: Type.Literal('custom'),
                                          }),
                                        ]),
                                      ),
                                      sources: Type.Array(
                                        Type.Union([
                                          Type.Object(
                                            {
                                              org: Type.String(),
                                              provider: Type.Union([
                                                Type.Literal('bitbucket'),
                                                Type.Literal('github'),
                                              ]),
                                              repo: Type.Optional(Type.String()),
                                            },
                                            {
                                              description:
                                                "Allowlist entry for GitHub and Bitbucket, whose repos are identified by a flat `org`/`repo` (Bitbucket's workspace/owner maps to `org`, its repo slug to `repo`). Omit `repo` to match any repo in the org. Org is matched case-insensitively.",
                                            },
                                          ),
                                          Type.Object(
                                            {
                                              namespace: Type.String(),
                                              project: Type.Optional(Type.String()),
                                              provider: Type.Literal('gitlab'),
                                            },
                                            {
                                              description:
                                                'Allowlist entry for GitLab, which uses nested groups rather than a flat org/repo. `namespace` is the full group path (e.g. `group` or `group/subgroup`); `project` is the leaf project name. Omit `project` to match any project under the namespace. Namespace is matched case-insensitively.',
                                            },
                                          ),
                                        ]),
                                      ),
                                    },
                                    {
                                      description:
                                        '`enabled: true` with empty `sources` is deny-all.',
                                    },
                                  ),
                                ),
                                Type.Null(),
                              ]),
                            ),
                          },
                          {
                            description:
                              "Project shape. `null` on a rule list clears the project's override for that rule type (fall back to team for every env); omitting is equivalent. Setting `deploymentPolicy` itself to `null` clears every override at once. Kept structurally distinct from {@link TeamDeploymentPolicy} so the two storage locations don't share a type by accident.",
                          },
                        ),
                        Type.Null(),
                      ]),
                    ),
                    devCommand: Type.Optional(Type.Union([Type.String(), Type.Null()])),
                    directoryListing: Type.Union([Type.Literal(false), Type.Literal(true)]),
                    dismissedToasts: Type.Optional(
                      Type.Array(
                        Type.Object({
                          action: Type.Union([
                            Type.Literal('accept'),
                            Type.Literal('cancel'),
                            Type.Literal('delete'),
                          ]),
                          dismissedAt: Type.Number(),
                          key: Type.String(),
                          value: Type.Union([
                            Type.Union([
                              Type.String(),
                              Type.Number(),
                              Type.Object({
                                currentValue: Type.Union([
                                  Type.String(),
                                  Type.Number(),
                                  Type.Union([Type.Literal(false), Type.Literal(true)]),
                                ]),
                                previousValue: Type.Union([
                                  Type.String(),
                                  Type.Number(),
                                  Type.Union([Type.Literal(false), Type.Literal(true)]),
                                ]),
                              }),
                              Type.Union([Type.Literal(false), Type.Literal(true)]),
                            ]),
                            Type.Null(),
                          ]),
                        }),
                      ),
                    ),
                    enableAffectedProjectsDeployments: Type.Optional(
                      Type.Union([Type.Literal(false), Type.Literal(true)]),
                    ),
                    enableExternalRewriteCaching: Type.Optional(
                      Type.Union([Type.Literal(false), Type.Literal(true)]),
                    ),
                    enablePreviewFeedback: Type.Optional(
                      Type.Union([
                        Type.Union([Type.Literal(false), Type.Literal(true)]),
                        Type.Null(),
                      ]),
                    ),
                    enableProductionFeedback: Type.Optional(
                      Type.Union([
                        Type.Union([Type.Literal(false), Type.Literal(true)]),
                        Type.Null(),
                      ]),
                    ),
                    env: Type.Optional(
                      Type.Array(
                        Type.Object({
                          comment: Type.Optional(Type.String()),
                          configurationId: Type.Optional(Type.Union([Type.String(), Type.Null()])),
                          contentHint: Type.Optional(
                            Type.Union([
                              Type.Union([
                                Type.Object({
                                  storeId: Type.String(),
                                  type: Type.Literal('redis-url'),
                                }),
                                Type.Object({
                                  storeId: Type.String(),
                                  type: Type.Literal('redis-rest-api-url'),
                                }),
                                Type.Object({
                                  storeId: Type.String(),
                                  type: Type.Literal('redis-rest-api-token'),
                                }),
                                Type.Object({
                                  storeId: Type.String(),
                                  type: Type.Literal('redis-rest-api-read-only-token'),
                                }),
                                Type.Object({
                                  storeId: Type.String(),
                                  type: Type.Literal('blob-read-write-token'),
                                }),
                                Type.Object({
                                  storeId: Type.String(),
                                  type: Type.Literal('blob-store-id'),
                                }),
                                Type.Object({
                                  storeId: Type.String(),
                                  type: Type.Literal('blob-webhook-public-key'),
                                }),
                                Type.Object({
                                  storeId: Type.String(),
                                  type: Type.Literal('postgres-url'),
                                }),
                                Type.Object({
                                  storeId: Type.String(),
                                  type: Type.Literal('postgres-url-non-pooling'),
                                }),
                                Type.Object({
                                  storeId: Type.String(),
                                  type: Type.Literal('postgres-prisma-url'),
                                }),
                                Type.Object({
                                  storeId: Type.String(),
                                  type: Type.Literal('postgres-user'),
                                }),
                                Type.Object({
                                  storeId: Type.String(),
                                  type: Type.Literal('postgres-host'),
                                }),
                                Type.Object({
                                  storeId: Type.String(),
                                  type: Type.Literal('postgres-password'),
                                }),
                                Type.Object({
                                  storeId: Type.String(),
                                  type: Type.Literal('postgres-database'),
                                }),
                                Type.Object({
                                  storeId: Type.String(),
                                  type: Type.Literal('postgres-url-no-ssl'),
                                }),
                                Type.Object({
                                  integrationConfigurationId: Type.String(),
                                  integrationId: Type.String(),
                                  integrationProductId: Type.String(),
                                  storeId: Type.String(),
                                  type: Type.Literal('integration-store-secret'),
                                }),
                                Type.Object({
                                  projectId: Type.String(),
                                  type: Type.Literal('flags-connection-string'),
                                }),
                              ]),
                              Type.Null(),
                            ]),
                          ),
                          createdAt: Type.Optional(Type.Number()),
                          createdBy: Type.Optional(Type.Union([Type.String(), Type.Null()])),
                          customEnvironmentIds: Type.Optional(Type.Array(Type.String())),
                          decrypted: Type.Optional(
                            Type.Union([Type.Literal(false), Type.Literal(true)]),
                          ),
                          edgeConfigId: Type.Optional(Type.Union([Type.String(), Type.Null()])),
                          edgeConfigTokenId: Type.Optional(
                            Type.Union([Type.String(), Type.Null()]),
                          ),
                          gitBranch: Type.Optional(Type.String()),
                          id: Type.Optional(Type.String()),
                          internalContentHint: Type.Optional(
                            Type.Union([
                              Type.Object(
                                {
                                  encryptedValue: Type.String({
                                    description:
                                      'Contains the `value` of the env variable, encrypted with a special key to make decryption possible in the subscriber Lambda.',
                                  }),
                                  type: Type.Literal('flags-secret'),
                                },
                                {
                                  description:
                                    'Similar to `contentHints`, but should not be exposed to the user.',
                                },
                              ),
                              Type.Null(),
                            ]),
                          ),
                          key: Type.String(),
                          legacyValue: Type.Optional(
                            Type.String({
                              description:
                                'Legacy now-encryption ciphertext, present after migration swaps value/vsmValue',
                            }),
                          ),
                          sunsetSecretId: Type.Optional(
                            Type.String({
                              description:
                                'This is used to identify variables that have been migrated from type secret to sensitive.',
                            }),
                          ),
                          target: Type.Optional(
                            Type.Union([
                              Type.Array(Type.String()),
                              Type.Union([
                                Type.Literal('production'),
                                Type.Literal('preview'),
                                Type.Literal('development'),
                              ]),
                            ]),
                          ),
                          type: Type.Union([
                            Type.Literal('encrypted'),
                            Type.Literal('plain'),
                            Type.Literal('secret'),
                            Type.Literal('sensitive'),
                            Type.Literal('system'),
                          ]),
                          updatedAt: Type.Optional(Type.Number()),
                          updatedBy: Type.Optional(Type.Union([Type.String(), Type.Null()])),
                          value: Type.String(),
                          visibility: Type.Optional(
                            Type.Union([Type.Literal('config'), Type.Literal('secret')], {
                              description:
                                'User-facing config/secret model. When set, authoritative for new code paths. Legacy rows omit this field and callers fall back to existing `type` behavior.',
                            }),
                          ),
                          vsmValue: Type.Optional(Type.String()),
                        }),
                      ),
                    ),
                    expiration: Type.Optional(
                      Type.Union([
                        Type.Object({
                          expiresAt: Type.Number({
                            description:
                              'Unix ms timestamp when the project is scheduled to expire.',
                          }),
                        }),
                        Type.Object({
                          lockedAt: Type.Number({
                            description: 'Unix ms timestamp when the project was locked.',
                          }),
                          lockedBy: Type.String({
                            description:
                              'ID of the user, app, or integration that locked the project, or `system`.',
                          }),
                        }),
                      ]),
                    ),
                    features: Type.Optional(
                      Type.Object({
                        webAnalytics: Type.Optional(
                          Type.Union([Type.Literal(false), Type.Literal(true)]),
                        ),
                      }),
                    ),
                    framework: Type.Optional(
                      Type.Union([
                        Type.Union([
                          Type.Literal('actix-web'),
                          Type.Literal('angular'),
                          Type.Literal('ash'),
                          Type.Literal('astro'),
                          Type.Literal('axum'),
                          Type.Literal('blitzjs'),
                          Type.Literal('brunch'),
                          Type.Literal('bun'),
                          Type.Literal('container'),
                          Type.Literal('create-react-app'),
                          Type.Literal('django'),
                          Type.Literal('docusaurus'),
                          Type.Literal('docusaurus-2'),
                          Type.Literal('dojo'),
                          Type.Literal('eleventy'),
                          Type.Literal('elysia'),
                          Type.Literal('ember'),
                          Type.Literal('eve'),
                          Type.Literal('express'),
                          Type.Literal('factory-eve'),
                          Type.Literal('fastapi'),
                          Type.Literal('fasthtml'),
                          Type.Literal('fastify'),
                          Type.Literal('flask'),
                          Type.Literal('gatsby'),
                          Type.Literal('go'),
                          Type.Literal('gridsome'),
                          Type.Literal('h3'),
                          Type.Literal('hexo'),
                          Type.Literal('hono'),
                          Type.Literal('hugo'),
                          Type.Literal('hydrogen'),
                          Type.Literal('ionic-angular'),
                          Type.Literal('ionic-react'),
                          Type.Literal('jekyll'),
                          Type.Literal('koa'),
                          Type.Literal('mastra'),
                          Type.Literal('middleman'),
                          Type.Literal('nestjs'),
                          Type.Literal('nextjs'),
                          Type.Literal('nitro'),
                          Type.Literal('node'),
                          Type.Literal('nuxtjs'),
                          Type.Literal('parcel'),
                          Type.Literal('polymer'),
                          Type.Literal('preact'),
                          Type.Literal('python'),
                          Type.Literal('react-router'),
                          Type.Literal('redwoodjs'),
                          Type.Literal('remix'),
                          Type.Literal('ruby'),
                          Type.Literal('rust'),
                          Type.Literal('saber'),
                          Type.Literal('sanity'),
                          Type.Literal('sanity-v2'),
                          Type.Literal('sapper'),
                          Type.Literal('scully'),
                          Type.Literal('services'),
                          Type.Literal('solidstart'),
                          Type.Literal('solidstart-1'),
                          Type.Literal('stencil'),
                          Type.Literal('storybook'),
                          Type.Literal('svelte'),
                          Type.Literal('sveltekit'),
                          Type.Literal('sveltekit-1'),
                          Type.Literal('tanstack-start'),
                          Type.Literal('tanstack-start-lovable'),
                          Type.Literal('umijs'),
                          Type.Literal('vite'),
                          Type.Literal('vitepress'),
                          Type.Literal('vue'),
                          Type.Literal('vuepress'),
                          Type.Literal('xmcp'),
                          Type.Literal('zola'),
                        ]),
                        Type.Null(),
                      ]),
                    ),
                    gitComments: Type.Optional(
                      Type.Object({
                        onCommit: Type.Union([Type.Literal(false), Type.Literal(true)], {
                          description: 'Whether the Vercel bot should comment on commits',
                        }),
                        onPullRequest: Type.Union([Type.Literal(false), Type.Literal(true)], {
                          description: 'Whether the Vercel bot should comment on PRs',
                        }),
                      }),
                    ),
                    gitForkProtection: Type.Optional(
                      Type.Union([Type.Literal(false), Type.Literal(true)]),
                    ),
                    gitLFS: Type.Optional(Type.Union([Type.Literal(false), Type.Literal(true)])),
                    gitProviderOptions: Type.Optional(
                      Type.Object({
                        consolidatedGitCommitStatus: Type.Optional(
                          Type.Object(
                            {
                              enabled: Type.Union([Type.Literal(false), Type.Literal(true)], {
                                description: 'Whether consolidated commit status is enabled.',
                              }),
                              propagateFailures: Type.Union(
                                [Type.Literal(false), Type.Literal(true)],
                                {
                                  description:
                                    'Whether to propagate individual deployment failures to the consolidated status.',
                                },
                              ),
                            },
                            {
                              description:
                                'Configuration for consolidated git commit status reporting. When enabled, Vercel will post a single consolidated commit status instead of individual statuses for each deployment.',
                            },
                          ),
                        ),
                        createDeployments: Type.Union(
                          [Type.Literal('disabled'), Type.Literal('enabled')],
                          {
                            description:
                              'Whether the Vercel bot should automatically create GitHub deployments https://docs.github.com/en/rest/deployments/deployments#about-deployments NOTE: repository-dispatch events should be used instead',
                          },
                        ),
                        disableRepositoryDispatchEvents: Type.Optional(
                          Type.Union([Type.Literal(false), Type.Literal(true)], {
                            description:
                              'Whether the Vercel bot should not automatically create GitHub repository-dispatch events on deployment events. https://vercel.com/docs/git/vercel-for-github#repository-dispatch-events - `true`: disable repository-dispatch events for this project (explicit override of the team setting). - `false`: enable repository-dispatch events for this project (explicit override of the team setting). - absent: inherit from `team.disableRepositoryDispatchEvents`.',
                          }),
                        ),
                        gitCommitStatus: Type.Optional(
                          Type.Union([Type.Literal(false), Type.Literal(true)], {
                            description:
                              'Whether Vercel should post commit statuses for this project. When omitted, commit statuses remain enabled.',
                          }),
                        ),
                        requireVerifiedCommits: Type.Optional(
                          Type.Union([Type.Literal(false), Type.Literal(true)], {
                            description:
                              'Whether the project requires commits to be signed & verified before deployments will be created. - `true`: require verified commits for this project (explicit override of the team setting). - `false`: do not require verified commits (explicit override of the team setting). - absent: inherit from `team.requireVerifiedCommits`.',
                          }),
                        ),
                      }),
                    ),
                    hasActiveBranches: Type.Optional(
                      Type.Union([Type.Literal(false), Type.Literal(true)]),
                    ),
                    hasDeployments: Type.Optional(
                      Type.Union([Type.Literal(false), Type.Literal(true)]),
                    ),
                    id: Type.String(),
                    installCommand: Type.Optional(Type.Union([Type.String(), Type.Null()])),
                    internalRoutes: Type.Optional(
                      Type.Array(
                        Type.Union([
                          Type.Object({
                            expiry: Type.Optional(Type.Number()),
                            src: Type.String(),
                            status: Type.Number(),
                          }),
                          Type.Object({
                            has: Type.Array(
                              Type.Union([
                                Type.Object({
                                  key: Type.Literal('x-vercel-ip-country'),
                                  type: Type.Literal('header'),
                                  value: Type.Object({ eq: Type.String() }),
                                }),
                                Type.Object({
                                  type: Type.Literal('host'),
                                  value: Type.Object({ eq: Type.String() }),
                                }),
                              ]),
                            ),
                            mitigate: Type.Object({ action: Type.Literal('block_legal_cwc') }),
                            src: Type.Optional(Type.String()),
                          }),
                        ]),
                      ),
                    ),
                    ipBuckets: Type.Optional(
                      Type.Array(
                        Type.Object({
                          bucket: Type.String(),
                          default: Type.Optional(
                            Type.Union([Type.Literal(false), Type.Literal(true)]),
                          ),
                          supportUntil: Type.Optional(Type.Number()),
                        }),
                      ),
                    ),
                    jobs: Type.Optional(
                      Type.Object({
                        'flag-definitions-present': Type.Optional(
                          Type.Object({ targets: Type.Array(Type.String()) }),
                        ),
                        'health-check': Type.Optional(
                          Type.Object({ targets: Type.Array(Type.String()) }),
                        ),
                        lint: Type.Optional(Type.Object({ targets: Type.Array(Type.String()) })),
                        'mfe-config-present': Type.Optional(
                          Type.Object({ targets: Type.Array(Type.String()) }),
                        ),
                        typecheck: Type.Optional(
                          Type.Object({ targets: Type.Array(Type.String()) }),
                        ),
                      }),
                    ),
                    lastAliasRequest: Type.Optional(
                      Type.Union([
                        Type.Object(
                          {
                            fromDeploymentId: Type.Union([Type.String(), Type.Null()]),
                            fromRollingReleaseId: Type.Optional(
                              Type.String({
                                description:
                                  'If rolling back from a rolling release, fromDeploymentId captures the "base" of that rolling release, and fromRollingReleaseId captures the "target" of that rolling release.',
                              }),
                            ),
                            jobStatus: Type.Union([
                              Type.Literal('failed'),
                              Type.Literal('in-progress'),
                              Type.Literal('pending'),
                              Type.Literal('skipped'),
                              Type.Literal('succeeded'),
                            ]),
                            requestedAt: Type.Number(),
                            toDeploymentId: Type.String(),
                            type: Type.Union([Type.Literal('promote'), Type.Literal('rollback')]),
                          },
                          {
                            description:
                              'The last promote or rollback request for the project and its job status. Only populated by `GET /v9/projects/{idOrName}` when called with `rollbackInfo=true`; `null` in every other response, even if a request exists.',
                          },
                        ),
                        Type.Null(),
                      ]),
                    ),
                    lastRollbackTarget: Type.Optional(
                      Type.Union([
                        Type.Object(
                          {},
                          {
                            description:
                              'Legacy mirror of `lastAliasRequest` without `type`, kept for CLI compatibility. Only populated by `GET /v9/projects/{idOrName}` when called with `rollbackInfo=true`; `null` in every other response.',
                          },
                        ),
                        Type.Null(),
                      ]),
                    ),
                    latestDeployments: Type.Optional(
                      Type.Array(
                        Type.Object({
                          alias: Type.Optional(Type.Array(Type.String())),
                          aliasAssigned: Type.Optional(
                            Type.Union([
                              Type.Union([
                                Type.Number(),
                                Type.Union([Type.Literal(false), Type.Literal(true)]),
                              ]),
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
                          branchMatcher: Type.Optional(
                            Type.Object({
                              pattern: Type.String({
                                description: 'The pattern to match against branch names',
                              }),
                              type: Type.Union(
                                [
                                  Type.Literal('endsWith'),
                                  Type.Literal('equals'),
                                  Type.Literal('startsWith'),
                                ],
                                { description: 'The type of matching to perform' },
                              ),
                            }),
                          ),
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
                              Type.Literal('canceled'),
                              Type.Literal('failed'),
                              Type.Literal('skipped'),
                              Type.Literal('succeeded'),
                            ]),
                          ),
                          checksState: Type.Optional(
                            Type.Union([
                              Type.Literal('completed'),
                              Type.Literal('registered'),
                              Type.Literal('running'),
                            ]),
                          ),
                          connectBuildsEnabled: Type.Optional(
                            Type.Union([Type.Literal(false), Type.Literal(true)]),
                          ),
                          connectConfigurationId: Type.Optional(Type.String()),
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
                          deletedAt: Type.Optional(Type.Number()),
                          deploymentHostname: Type.String(),
                          forced: Type.Optional(
                            Type.Union([Type.Literal(false), Type.Literal(true)]),
                          ),
                          id: Type.String(),
                          meta: Type.Optional(Type.Record(Type.String(), Type.String())),
                          monorepoManager: Type.Optional(Type.Union([Type.String(), Type.Null()])),
                          name: Type.String(),
                          oidcTokenClaims: Type.Optional(
                            Type.Object({
                              aud: Type.String(),
                              custom_environment_id: Type.Optional(Type.String()),
                              deployment_id: Type.Optional(Type.String()),
                              environment: Type.String(),
                              iss: Type.String(),
                              mfe_group_ids: Type.Optional(Type.Array(Type.String())),
                              owner: Type.String(),
                              owner_id: Type.String(),
                              plan: Type.Optional(Type.String()),
                              project: Type.String(),
                              project_id: Type.String(),
                              scope: Type.String(),
                              sub: Type.String(),
                            }),
                          ),
                          plan: Type.Union([
                            Type.Literal('enterprise'),
                            Type.Literal('hobby'),
                            Type.Literal('pro'),
                          ]),
                          previewCommentsEnabled: Type.Optional(
                            Type.Union([Type.Literal(false), Type.Literal(true)], {
                              description:
                                'Whether or not preview comments are enabled for the deployment',
                              examples: [false],
                            }),
                          ),
                          private: Type.Union([Type.Literal(false), Type.Literal(true)]),
                          readyAt: Type.Optional(Type.Number()),
                          readyState: Type.Union([
                            Type.Literal('BLOCKED'),
                            Type.Literal('BUILDING'),
                            Type.Literal('CANCELED'),
                            Type.Literal('ERROR'),
                            Type.Literal('INITIALIZING'),
                            Type.Literal('QUEUED'),
                            Type.Literal('READY'),
                          ]),
                          readySubstate: Type.Optional(
                            Type.Union([
                              Type.Literal('PROMOTED'),
                              Type.Literal('ROLLING'),
                              Type.Literal('STAGED'),
                            ]),
                          ),
                          requestedAt: Type.Optional(Type.Number()),
                          target: Type.Optional(Type.Union([Type.String(), Type.Null()])),
                          teamId: Type.Optional(Type.Union([Type.String(), Type.Null()])),
                          type: Type.Literal('LAMBDAS'),
                          url: Type.String(),
                          userId: Type.Optional(
                            Type.String({
                              description:
                                'Present for user creators; omitted for app/integration/system creators.',
                            }),
                          ),
                          withCache: Type.Optional(
                            Type.Union([Type.Literal(false), Type.Literal(true)]),
                          ),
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
                          gitCredentialId: Type.String(),
                          org: Type.String(),
                          productionBranch: Type.String(),
                          repo: Type.Optional(Type.String()),
                          repoId: Type.Optional(Type.Number()),
                          repoOwnerId: Type.Optional(
                            Type.Number({
                              description:
                                'A new field, should be included in all new project links, is being added just in time when a deployment is created. This is needed for Protected Git scopes.',
                            }),
                          ),
                          sourceless: Type.Optional(
                            Type.Union([Type.Literal(false), Type.Literal(true)]),
                          ),
                          type: Type.Literal('github'),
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
                          gitCredentialId: Type.String(),
                          org: Type.String(),
                          productionBranch: Type.String(),
                          repo: Type.Optional(Type.String()),
                          repoId: Type.Optional(Type.Number()),
                          repoOwnerId: Type.Optional(
                            Type.Number({
                              description:
                                'A new field, should be included in all new project links, is being added just in time when a deployment is created. This is needed for Protected Git scopes.',
                            }),
                          ),
                          sourceless: Type.Optional(
                            Type.Union([Type.Literal(false), Type.Literal(true)]),
                          ),
                          type: Type.Literal('github-limited'),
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
                          gitCredentialId: Type.String(),
                          host: Type.String(),
                          org: Type.String(),
                          productionBranch: Type.String(),
                          repo: Type.Optional(Type.String()),
                          repoId: Type.Optional(Type.Number()),
                          repoOwnerId: Type.Optional(
                            Type.Number({
                              description:
                                'A new field, should be included in all new project links, is being added just in time when a deployment is created. This is needed for Protected Git scopes.',
                            }),
                          ),
                          sourceless: Type.Optional(
                            Type.Union([Type.Literal(false), Type.Literal(true)]),
                          ),
                          type: Type.Literal('github-custom-host'),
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
                          gitCredentialId: Type.String(),
                          productionBranch: Type.String(),
                          projectId: Type.String(),
                          projectName: Type.String(),
                          projectNamespace: Type.String(),
                          projectNameWithNamespace: Type.String(),
                          projectOwnerId: Type.Optional(
                            Type.Number({
                              description:
                                'A new field, should be included in all new project links, is being added just in time when a deployment is created. This is needed for Protected Git scopes. This is the id of the top level group that a namespace belongs to. Gitlab supports group nesting (up to 20 levels).',
                            }),
                          ),
                          projectUrl: Type.String(),
                          sourceless: Type.Optional(
                            Type.Union([Type.Literal(false), Type.Literal(true)]),
                          ),
                          type: Type.Literal('gitlab'),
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
                          gitCredentialId: Type.String(),
                          name: Type.String(),
                          owner: Type.String(),
                          productionBranch: Type.String(),
                          slug: Type.String(),
                          sourceless: Type.Optional(
                            Type.Union([Type.Literal(false), Type.Literal(true)]),
                          ),
                          type: Type.Literal('bitbucket'),
                          updatedAt: Type.Optional(Type.Number()),
                          uuid: Type.String(),
                          workspaceUuid: Type.String(),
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
                          gitCredentialId: Type.String(),
                          org: Type.String(),
                          productionBranch: Type.String(),
                          repo: Type.String(),
                          repoId: Type.String(),
                          sourceless: Type.Optional(
                            Type.Union([Type.Literal(false), Type.Literal(true)]),
                          ),
                          type: Type.Literal('vercel'),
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
                          gitCredentialId: Type.String(),
                          org: Type.String(),
                          productionBranch: Type.String(),
                          repo: Type.String(),
                          repoId: Type.String(),
                          sourceless: Type.Optional(
                            Type.Union([Type.Literal(false), Type.Literal(true)]),
                          ),
                          type: Type.Literal('v0'),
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
                          gitCredentialId: Type.String(),
                          owner: Type.String({
                            description: 'Owner (namespace) slug, e.g. `acme`.',
                          }),
                          ownerId: Type.String({
                            description: 'Origin namespace id (`ns_…`) of the owner.',
                          }),
                          productionBranch: Type.String(),
                          repo: Type.String(),
                          repoId: Type.String({ description: 'Origin repository id.' }),
                          sourceless: Type.Optional(
                            Type.Union([Type.Literal(false), Type.Literal(true)]),
                          ),
                          type: Type.Literal('cursor-origin'),
                          updatedAt: Type.Optional(Type.Number()),
                        }),
                      ]),
                    ),
                    live: Type.Optional(Type.Union([Type.Literal(false), Type.Literal(true)])),
                    microfrontends: Type.Optional(
                      Type.Union([
                        Type.Object({
                          defaultRoute: Type.Optional(
                            Type.String({
                              description:
                                'A path that is used to take screenshots and as the default path in preview links when a domain for this microfrontend is shown in the UI. Includes the leading slash, e.g. `/docs`',
                            }),
                          ),
                          enabled: Type.Literal(true, {
                            description: 'Whether microfrontends are enabled for this project.',
                          }),
                          freeProjectForLegacyLimits: Type.Optional(
                            Type.Union([Type.Literal(false), Type.Literal(true)], {
                              description:
                                'Whether the project was part of the legacy limits for hobby and pro-trial before billing was added. This field is only set when the team is upgraded to a paid plan and we are backfilling the subscription status. We cap the subscription to 2 projects and set this field for the 3rd project. When this field is set, the project is not charged for and we do not call any billing APIs for this project.',
                            }),
                          ),
                          groupIds: Type.Array(Type.String(), {
                            minItems: 1,
                            description:
                              'The group IDs of microfrontends that this project belongs to. Each microfrontend project must belong to a microfrontends group that is the set of microfrontends that are used together.',
                          }),
                          isDefaultApp: Type.Literal(true),
                          updatedAt: Type.Number({
                            description:
                              'Timestamp when the microfrontends settings were last updated.',
                          }),
                        }),
                        Type.Object({
                          defaultRoute: Type.Optional(
                            Type.String({
                              description:
                                'A path that is used to take screenshots and as the default path in preview links when a domain for this microfrontend is shown in the UI. Includes the leading slash, e.g. `/docs`',
                            }),
                          ),
                          doNotInheritDefaultAppManagedRules: Type.Optional(
                            Type.Union([Type.Literal(false), Type.Literal(true)], {
                              description:
                                "Whether requests routed to this microfrontend skip the default app's managed rulesets (OWASP Core Ruleset, Bot Protection, AI Bots), so only this project's own managed rulesets apply to its routes. The default app's custom firewall rules apply either way.",
                            }),
                          ),
                          doNotRouteWithMicrofrontendsRouting: Type.Optional(
                            Type.Union([Type.Literal(false), Type.Literal(true)], {
                              description:
                                'Whether to add microfrontends routing to aliases. This means domains in this project will route as a microfrontend.',
                            }),
                          ),
                          enabled: Type.Literal(true, {
                            description: 'Whether microfrontends are enabled for this project.',
                          }),
                          freeProjectForLegacyLimits: Type.Optional(
                            Type.Union([Type.Literal(false), Type.Literal(true)], {
                              description:
                                'Whether the project was part of the legacy limits for hobby and pro-trial before billing was added. This field is only set when the team is upgraded to a paid plan and we are backfilling the subscription status. We cap the subscription to 2 projects and set this field for the 3rd project. When this field is set, the project is not charged for and we do not call any billing APIs for this project.',
                            }),
                          ),
                          groupIds: Type.Array(Type.String(), {
                            minItems: 1,
                            description:
                              'The group IDs of microfrontends that this project belongs to. Each microfrontend project must belong to a microfrontends group that is the set of microfrontends that are used together.',
                          }),
                          isDefaultApp: Type.Optional(Type.Literal(false)),
                          routeObservabilityToThisProject: Type.Optional(
                            Type.Union([Type.Literal(false), Type.Literal(true)], {
                              description:
                                'Whether observability data should be routed to this microfrontend project or a root project.',
                            }),
                          ),
                          updatedAt: Type.Number({
                            description:
                              'Timestamp when the microfrontends settings were last updated.',
                          }),
                        }),
                        Type.Object({
                          enabled: Type.Literal(false),
                          freeProjectForLegacyLimits: Type.Optional(
                            Type.Union([Type.Literal(false), Type.Literal(true)]),
                          ),
                          groupIds: Type.Array(Type.Any(), { minItems: 0, maxItems: 0 }),
                          updatedAt: Type.Number(),
                        }),
                      ]),
                    ),
                    name: Type.String(),
                    nodeVersion: Type.Union([
                      Type.Literal('10.x'),
                      Type.Literal('12.x'),
                      Type.Literal('14.x'),
                      Type.Literal('16.x'),
                      Type.Literal('18.x'),
                      Type.Literal('20.x'),
                      Type.Literal('22.x'),
                      Type.Literal('24.x'),
                      Type.Literal('26.x'),
                      Type.Literal('8.10.x'),
                    ]),
                    oidcTokenConfig: Type.Optional(
                      Type.Object({
                        enabled: Type.Optional(
                          Type.Union([Type.Literal(false), Type.Literal(true)], {
                            description:
                              'Whether or not to generate OpenID Connect JSON Web Tokens.',
                          }),
                        ),
                        issuerMode: Type.Optional(
                          Type.Union([Type.Literal('global'), Type.Literal('team')], {
                            description:
                              '- team: `https://oidc.vercel.com/[team_slug]` - global: `https://oidc.vercel.com`',
                          }),
                        ),
                      }),
                    ),
                    optionsAllowlist: Type.Optional(
                      Type.Union([
                        Type.Object({ paths: Type.Array(Type.Object({ value: Type.String() })) }),
                        Type.Null(),
                      ]),
                    ),
                    outputDirectory: Type.Optional(Type.Union([Type.String(), Type.Null()])),
                    passiveConnectConfigurationId: Type.Optional(
                      Type.Union([Type.String(), Type.Null()]),
                    ),
                    passport: Type.Optional(
                      Type.Union([
                        Type.Object({
                          connectorId: Type.String(),
                          deploymentType: Type.Union([
                            Type.Literal('all'),
                            Type.Literal('all_except_custom_domains'),
                            Type.Literal('preview'),
                            Type.Literal('prod_deployment_urls_and_all_previews'),
                          ]),
                        }),
                        Type.Null(),
                      ]),
                    ),
                    passwordProtection: Type.Optional(
                      Type.Union([
                        Type.Object(
                          {
                            deploymentType: Type.Union([
                              Type.Literal('all'),
                              Type.Literal('all_except_custom_domains'),
                              Type.Literal('preview'),
                              Type.Literal('prod_deployment_urls_and_all_previews'),
                            ]),
                          },
                          {
                            description:
                              'Password protection settings returned without the secret password hash.',
                          },
                        ),
                        Type.Null(),
                      ]),
                    ),
                    paused: Type.Optional(Type.Union([Type.Literal(false), Type.Literal(true)])),
                    permissions: Type.Optional(
                      Type.Object(
                        {
                          accessGroup: Type.Optional(
                            Type.Array(ACLActionSchema, {
                              description:
                                'Requested and authorized operations when `checkPermissions` is used. Legacy `includePermissions` responses contain a broader, non-authoritative permission summary.',
                            }),
                          ),
                          agent: Type.Optional(
                            Type.Array(ACLActionSchema, {
                              description:
                                'Requested and authorized operations when `checkPermissions` is used. Legacy `includePermissions` responses contain a broader, non-authoritative permission summary.',
                            }),
                          ),
                          aiGatewayApiKey: Type.Optional(
                            Type.Array(ACLActionSchema, {
                              description:
                                'Requested and authorized operations when `checkPermissions` is used. Legacy `includePermissions` responses contain a broader, non-authoritative permission summary.',
                            }),
                          ),
                          aiGatewayApiKeyBypassAll: Type.Optional(
                            Type.Array(ACLActionSchema, {
                              description:
                                'Requested and authorized operations when `checkPermissions` is used. Legacy `includePermissions` responses contain a broader, non-authoritative permission summary.',
                            }),
                          ),
                          aiGatewayApiKeyOwnedBySelf: Type.Optional(
                            Type.Array(ACLActionSchema, {
                              description:
                                'Requested and authorized operations when `checkPermissions` is used. Legacy `includePermissions` responses contain a broader, non-authoritative permission summary.',
                            }),
                          ),
                          aiGatewayApiKeySpendAttribution: Type.Optional(
                            Type.Array(ACLActionSchema, {
                              description:
                                'Requested and authorized operations when `checkPermissions` is used. Legacy `includePermissions` responses contain a broader, non-authoritative permission summary.',
                            }),
                          ),
                          aiGatewayApiKeyZdrExemption: Type.Optional(
                            Type.Array(ACLActionSchema, {
                              description:
                                'Requested and authorized operations when `checkPermissions` is used. Legacy `includePermissions` responses contain a broader, non-authoritative permission summary.',
                            }),
                          ),
                          aiGatewayBudget: Type.Optional(
                            Type.Array(ACLActionSchema, {
                              description:
                                'Requested and authorized operations when `checkPermissions` is used. Legacy `includePermissions` responses contain a broader, non-authoritative permission summary.',
                            }),
                          ),
                          aiGatewayBudgetOwnedBySelf: Type.Optional(
                            Type.Array(ACLActionSchema, {
                              description:
                                'Requested and authorized operations when `checkPermissions` is used. Legacy `includePermissions` responses contain a broader, non-authoritative permission summary.',
                            }),
                          ),
                          aiGatewayByokCredentials: Type.Optional(
                            Type.Array(ACLActionSchema, {
                              description:
                                'Requested and authorized operations when `checkPermissions` is used. Legacy `includePermissions` responses contain a broader, non-authoritative permission summary.',
                            }),
                          ),
                          aiGatewayCredits: Type.Optional(
                            Type.Array(ACLActionSchema, {
                              description:
                                'Requested and authorized operations when `checkPermissions` is used. Legacy `includePermissions` responses contain a broader, non-authoritative permission summary.',
                            }),
                          ),
                          aiGatewayGuardrails: Type.Optional(
                            Type.Array(ACLActionSchema, {
                              description:
                                'Requested and authorized operations when `checkPermissions` is used. Legacy `includePermissions` responses contain a broader, non-authoritative permission summary.',
                            }),
                          ),
                          aiGatewayPrivateModels: Type.Optional(
                            Type.Array(ACLActionSchema, {
                              description:
                                'Requested and authorized operations when `checkPermissions` is used. Legacy `includePermissions` responses contain a broader, non-authoritative permission summary.',
                            }),
                          ),
                          aiGatewayRules: Type.Optional(
                            Type.Array(ACLActionSchema, {
                              description:
                                'Requested and authorized operations when `checkPermissions` is used. Legacy `includePermissions` responses contain a broader, non-authoritative permission summary.',
                            }),
                          ),
                          aiGatewaySettings: Type.Optional(
                            Type.Array(ACLActionSchema, {
                              description:
                                'Requested and authorized operations when `checkPermissions` is used. Legacy `includePermissions` responses contain a broader, non-authoritative permission summary.',
                            }),
                          ),
                          aiGatewayTranscripts: Type.Optional(
                            Type.Array(ACLActionSchema, {
                              description:
                                'Requested and authorized operations when `checkPermissions` is used. Legacy `includePermissions` responses contain a broader, non-authoritative permission summary.',
                            }),
                          ),
                          aiGatewayTranscriptsSettings: Type.Optional(
                            Type.Array(ACLActionSchema, {
                              description:
                                'Requested and authorized operations when `checkPermissions` is used. Legacy `includePermissions` responses contain a broader, non-authoritative permission summary.',
                            }),
                          ),
                          aiGatewayUsage: Type.Optional(
                            Type.Array(ACLActionSchema, {
                              description:
                                'Requested and authorized operations when `checkPermissions` is used. Legacy `includePermissions` responses contain a broader, non-authoritative permission summary.',
                            }),
                          ),
                          aiGatewayVirtualModelConfigs: Type.Optional(
                            Type.Array(ACLActionSchema, {
                              description:
                                'Requested and authorized operations when `checkPermissions` is used. Legacy `includePermissions` responses contain a broader, non-authoritative permission summary.',
                            }),
                          ),
                          alertRules: Type.Optional(
                            Type.Array(ACLActionSchema, {
                              description:
                                'Requested and authorized operations when `checkPermissions` is used. Legacy `includePermissions` responses contain a broader, non-authoritative permission summary.',
                            }),
                          ),
                          alerts: Type.Optional(
                            Type.Array(ACLActionSchema, {
                              description:
                                'Requested and authorized operations when `checkPermissions` is used. Legacy `includePermissions` responses contain a broader, non-authoritative permission summary.',
                            }),
                          ),
                          aliasGlobal: Type.Optional(
                            Type.Array(ACLActionSchema, {
                              description:
                                'Requested and authorized operations when `checkPermissions` is used. Legacy `includePermissions` responses contain a broader, non-authoritative permission summary.',
                            }),
                          ),
                          aliasProject: Type.Optional(
                            Type.Array(ACLActionSchema, {
                              description:
                                'Requested and authorized operations when `checkPermissions` is used. Legacy `includePermissions` responses contain a broader, non-authoritative permission summary.',
                            }),
                          ),
                          aliasProtectionBypass: Type.Optional(
                            Type.Array(ACLActionSchema, {
                              description:
                                'Requested and authorized operations when `checkPermissions` is used. Legacy `includePermissions` responses contain a broader, non-authoritative permission summary.',
                            }),
                          ),
                          analytics: Type.Optional(
                            Type.Array(ACLActionSchema, {
                              description:
                                'Requested and authorized operations when `checkPermissions` is used. Legacy `includePermissions` responses contain a broader, non-authoritative permission summary.',
                            }),
                          ),
                          analyticsSampling: Type.Optional(
                            Type.Array(ACLActionSchema, {
                              description:
                                'Requested and authorized operations when `checkPermissions` is used. Legacy `includePermissions` responses contain a broader, non-authoritative permission summary.',
                            }),
                          ),
                          analyticsUsage: Type.Optional(
                            Type.Array(ACLActionSchema, {
                              description:
                                'Requested and authorized operations when `checkPermissions` is used. Legacy `includePermissions` responses contain a broader, non-authoritative permission summary.',
                            }),
                          ),
                          apiKey: Type.Optional(
                            Type.Array(ACLActionSchema, {
                              description:
                                'Requested and authorized operations when `checkPermissions` is used. Legacy `includePermissions` responses contain a broader, non-authoritative permission summary.',
                            }),
                          ),
                          apiKeyAiGateway: Type.Optional(
                            Type.Array(ACLActionSchema, {
                              description:
                                'Requested and authorized operations when `checkPermissions` is used. Legacy `includePermissions` responses contain a broader, non-authoritative permission summary.',
                            }),
                          ),
                          apiKeyOwnedBySelf: Type.Optional(
                            Type.Array(ACLActionSchema, {
                              description:
                                'Requested and authorized operations when `checkPermissions` is used. Legacy `includePermissions` responses contain a broader, non-authoritative permission summary.',
                            }),
                          ),
                          auditLog: Type.Optional(
                            Type.Array(ACLActionSchema, {
                              description:
                                'Requested and authorized operations when `checkPermissions` is used. Legacy `includePermissions` responses contain a broader, non-authoritative permission summary.',
                            }),
                          ),
                          automation: Type.Optional(
                            Type.Array(ACLActionSchema, {
                              description:
                                'Requested and authorized operations when `checkPermissions` is used. Legacy `includePermissions` responses contain a broader, non-authoritative permission summary.',
                            }),
                          ),
                          billingAddress: Type.Optional(
                            Type.Array(ACLActionSchema, {
                              description:
                                'Requested and authorized operations when `checkPermissions` is used. Legacy `includePermissions` responses contain a broader, non-authoritative permission summary.',
                            }),
                          ),
                          billingInformation: Type.Optional(
                            Type.Array(ACLActionSchema, {
                              description:
                                'Requested and authorized operations when `checkPermissions` is used. Legacy `includePermissions` responses contain a broader, non-authoritative permission summary.',
                            }),
                          ),
                          billingInvoice: Type.Optional(
                            Type.Array(ACLActionSchema, {
                              description:
                                'Requested and authorized operations when `checkPermissions` is used. Legacy `includePermissions` responses contain a broader, non-authoritative permission summary.',
                            }),
                          ),
                          billingInvoiceEmailRecipient: Type.Optional(
                            Type.Array(ACLActionSchema, {
                              description:
                                'Requested and authorized operations when `checkPermissions` is used. Legacy `includePermissions` responses contain a broader, non-authoritative permission summary.',
                            }),
                          ),
                          billingInvoiceLanguage: Type.Optional(
                            Type.Array(ACLActionSchema, {
                              description:
                                'Requested and authorized operations when `checkPermissions` is used. Legacy `includePermissions` responses contain a broader, non-authoritative permission summary.',
                            }),
                          ),
                          billingPlan: Type.Optional(
                            Type.Array(ACLActionSchema, {
                              description:
                                'Requested and authorized operations when `checkPermissions` is used. Legacy `includePermissions` responses contain a broader, non-authoritative permission summary.',
                            }),
                          ),
                          billingPurchaseOrder: Type.Optional(
                            Type.Array(ACLActionSchema, {
                              description:
                                'Requested and authorized operations when `checkPermissions` is used. Legacy `includePermissions` responses contain a broader, non-authoritative permission summary.',
                            }),
                          ),
                          billingRefund: Type.Optional(
                            Type.Array(ACLActionSchema, {
                              description:
                                'Requested and authorized operations when `checkPermissions` is used. Legacy `includePermissions` responses contain a broader, non-authoritative permission summary.',
                            }),
                          ),
                          billingTaxId: Type.Optional(
                            Type.Array(ACLActionSchema, {
                              description:
                                'Requested and authorized operations when `checkPermissions` is used. Legacy `includePermissions` responses contain a broader, non-authoritative permission summary.',
                            }),
                          ),
                          blob: Type.Optional(
                            Type.Array(ACLActionSchema, {
                              description:
                                'Requested and authorized operations when `checkPermissions` is used. Legacy `includePermissions` responses contain a broader, non-authoritative permission summary.',
                            }),
                          ),
                          blobStoreTokenSet: Type.Optional(
                            Type.Array(ACLActionSchema, {
                              description:
                                'Requested and authorized operations when `checkPermissions` is used. Legacy `includePermissions` responses contain a broader, non-authoritative permission summary.',
                            }),
                          ),
                          budget: Type.Optional(
                            Type.Array(ACLActionSchema, {
                              description:
                                'Requested and authorized operations when `checkPermissions` is used. Legacy `includePermissions` responses contain a broader, non-authoritative permission summary.',
                            }),
                          ),
                          buildMachine: Type.Optional(
                            Type.Array(ACLActionSchema, {
                              description:
                                'Requested and authorized operations when `checkPermissions` is used. Legacy `includePermissions` responses contain a broader, non-authoritative permission summary.',
                            }),
                          ),
                          buildMachineDefault: Type.Optional(
                            Type.Array(ACLActionSchema, {
                              description:
                                'Requested and authorized operations when `checkPermissions` is used. Legacy `includePermissions` responses contain a broader, non-authoritative permission summary.',
                            }),
                          ),
                          bulkRedirects: Type.Optional(
                            Type.Array(ACLActionSchema, {
                              description:
                                'Requested and authorized operations when `checkPermissions` is used. Legacy `includePermissions` responses contain a broader, non-authoritative permission summary.',
                            }),
                          ),
                          cacheArtifact: Type.Optional(
                            Type.Array(ACLActionSchema, {
                              description:
                                'Requested and authorized operations when `checkPermissions` is used. Legacy `includePermissions` responses contain a broader, non-authoritative permission summary.',
                            }),
                          ),
                          cacheArtifactUsageEvent: Type.Optional(
                            Type.Array(ACLActionSchema, {
                              description:
                                'Requested and authorized operations when `checkPermissions` is used. Legacy `includePermissions` responses contain a broader, non-authoritative permission summary.',
                            }),
                          ),
                          ciInvocations: Type.Optional(
                            Type.Array(ACLActionSchema, {
                              description:
                                'Requested and authorized operations when `checkPermissions` is used. Legacy `includePermissions` responses contain a broader, non-authoritative permission summary.',
                            }),
                          ),
                          ciLogs: Type.Optional(
                            Type.Array(ACLActionSchema, {
                              description:
                                'Requested and authorized operations when `checkPermissions` is used. Legacy `includePermissions` responses contain a broader, non-authoritative permission summary.',
                            }),
                          ),
                          ciRepository: Type.Optional(
                            Type.Array(ACLActionSchema, {
                              description:
                                'Requested and authorized operations when `checkPermissions` is used. Legacy `includePermissions` responses contain a broader, non-authoritative permission summary.',
                            }),
                          ),
                          codeChecks: Type.Optional(
                            Type.Array(ACLActionSchema, {
                              description:
                                'Requested and authorized operations when `checkPermissions` is used. Legacy `includePermissions` responses contain a broader, non-authoritative permission summary.',
                            }),
                          ),
                          codeOwners: Type.Optional(
                            Type.Array(ACLActionSchema, {
                              description:
                                'Requested and authorized operations when `checkPermissions` is used. Legacy `includePermissions` responses contain a broader, non-authoritative permission summary.',
                            }),
                          ),
                          concurrentBuilds: Type.Optional(
                            Type.Array(ACLActionSchema, {
                              description:
                                'Requested and authorized operations when `checkPermissions` is used. Legacy `includePermissions` responses contain a broader, non-authoritative permission summary.',
                            }),
                          ),
                          connect: Type.Optional(
                            Type.Array(ACLActionSchema, {
                              description:
                                'Requested and authorized operations when `checkPermissions` is used. Legacy `includePermissions` responses contain a broader, non-authoritative permission summary.',
                            }),
                          ),
                          connectConfiguration: Type.Optional(
                            Type.Array(ACLActionSchema, {
                              description:
                                'Requested and authorized operations when `checkPermissions` is used. Legacy `includePermissions` responses contain a broader, non-authoritative permission summary.',
                            }),
                          ),
                          connectConfigurationLink: Type.Optional(
                            Type.Array(ACLActionSchema, {
                              description:
                                'Requested and authorized operations when `checkPermissions` is used. Legacy `includePermissions` responses contain a broader, non-authoritative permission summary.',
                            }),
                          ),
                          connectLogs: Type.Optional(
                            Type.Array(ACLActionSchema, {
                              description:
                                'Requested and authorized operations when `checkPermissions` is used. Legacy `includePermissions` responses contain a broader, non-authoritative permission summary.',
                            }),
                          ),
                          connexClient: Type.Optional(
                            Type.Array(ACLActionSchema, {
                              description:
                                'Requested and authorized operations when `checkPermissions` is used. Legacy `includePermissions` responses contain a broader, non-authoritative permission summary.',
                            }),
                          ),
                          connexClientAccess: Type.Optional(
                            Type.Array(ACLActionSchema, {
                              description:
                                'Requested and authorized operations when `checkPermissions` is used. Legacy `includePermissions` responses contain a broader, non-authoritative permission summary.',
                            }),
                          ),
                          connexClientProject: Type.Optional(
                            Type.Array(ACLActionSchema, {
                              description:
                                'Requested and authorized operations when `checkPermissions` is used. Legacy `includePermissions` responses contain a broader, non-authoritative permission summary.',
                            }),
                          ),
                          connexContact: Type.Optional(
                            Type.Array(ACLActionSchema, {
                              description:
                                'Requested and authorized operations when `checkPermissions` is used. Legacy `includePermissions` responses contain a broader, non-authoritative permission summary.',
                            }),
                          ),
                          connexInstallation: Type.Optional(
                            Type.Array(ACLActionSchema, {
                              description:
                                'Requested and authorized operations when `checkPermissions` is used. Legacy `includePermissions` responses contain a broader, non-authoritative permission summary.',
                            }),
                          ),
                          connexToken: Type.Optional(
                            Type.Array(ACLActionSchema, {
                              description:
                                'Requested and authorized operations when `checkPermissions` is used. Legacy `includePermissions` responses contain a broader, non-authoritative permission summary.',
                            }),
                          ),
                          cursorOriginInstallation: Type.Optional(
                            Type.Array(ACLActionSchema, {
                              description:
                                'Requested and authorized operations when `checkPermissions` is used. Legacy `includePermissions` responses contain a broader, non-authoritative permission summary.',
                            }),
                          ),
                          dataCacheBillingSettings: Type.Optional(
                            Type.Array(ACLActionSchema, {
                              description:
                                'Requested and authorized operations when `checkPermissions` is used. Legacy `includePermissions` responses contain a broader, non-authoritative permission summary.',
                            }),
                          ),
                          dataCacheNamespace: Type.Optional(
                            Type.Array(ACLActionSchema, {
                              description:
                                'Requested and authorized operations when `checkPermissions` is used. Legacy `includePermissions` responses contain a broader, non-authoritative permission summary.',
                            }),
                          ),
                          defaultDeploymentProtection: Type.Optional(
                            Type.Array(ACLActionSchema, {
                              description:
                                'Requested and authorized operations when `checkPermissions` is used. Legacy `includePermissions` responses contain a broader, non-authoritative permission summary.',
                            }),
                          ),
                          deployment: Type.Optional(
                            Type.Array(ACLActionSchema, {
                              description:
                                'Requested and authorized operations when `checkPermissions` is used. Legacy `includePermissions` responses contain a broader, non-authoritative permission summary.',
                            }),
                          ),
                          deploymentBuildLogs: Type.Optional(
                            Type.Array(ACLActionSchema, {
                              description:
                                'Requested and authorized operations when `checkPermissions` is used. Legacy `includePermissions` responses contain a broader, non-authoritative permission summary.',
                            }),
                          ),
                          deploymentCheck: Type.Optional(
                            Type.Array(ACLActionSchema, {
                              description:
                                'Requested and authorized operations when `checkPermissions` is used. Legacy `includePermissions` responses contain a broader, non-authoritative permission summary.',
                            }),
                          ),
                          deploymentCheckPreview: Type.Optional(
                            Type.Array(ACLActionSchema, {
                              description:
                                'Requested and authorized operations when `checkPermissions` is used. Legacy `includePermissions` responses contain a broader, non-authoritative permission summary.',
                            }),
                          ),
                          deploymentCheckReRunFromProductionBranch: Type.Optional(
                            Type.Array(ACLActionSchema, {
                              description:
                                'Requested and authorized operations when `checkPermissions` is used. Legacy `includePermissions` responses contain a broader, non-authoritative permission summary.',
                            }),
                          ),
                          deploymentPolicy: Type.Optional(
                            Type.Array(ACLActionSchema, {
                              description:
                                'Requested and authorized operations when `checkPermissions` is used. Legacy `includePermissions` responses contain a broader, non-authoritative permission summary.',
                            }),
                          ),
                          deploymentPreview: Type.Optional(
                            Type.Array(ACLActionSchema, {
                              description:
                                'Requested and authorized operations when `checkPermissions` is used. Legacy `includePermissions` responses contain a broader, non-authoritative permission summary.',
                            }),
                          ),
                          deploymentPrivate: Type.Optional(
                            Type.Array(ACLActionSchema, {
                              description:
                                'Requested and authorized operations when `checkPermissions` is used. Legacy `includePermissions` responses contain a broader, non-authoritative permission summary.',
                            }),
                          ),
                          deploymentProductionGit: Type.Optional(
                            Type.Array(ACLActionSchema, {
                              description:
                                'Requested and authorized operations when `checkPermissions` is used. Legacy `includePermissions` responses contain a broader, non-authoritative permission summary.',
                            }),
                          ),
                          deploymentPromote: Type.Optional(
                            Type.Array(ACLActionSchema, {
                              description:
                                'Requested and authorized operations when `checkPermissions` is used. Legacy `includePermissions` responses contain a broader, non-authoritative permission summary.',
                            }),
                          ),
                          deploymentProtectionException: Type.Optional(
                            Type.Array(ACLActionSchema, {
                              description:
                                'Requested and authorized operations when `checkPermissions` is used. Legacy `includePermissions` responses contain a broader, non-authoritative permission summary.',
                            }),
                          ),
                          deploymentRollback: Type.Optional(
                            Type.Array(ACLActionSchema, {
                              description:
                                'Requested and authorized operations when `checkPermissions` is used. Legacy `includePermissions` responses contain a broader, non-authoritative permission summary.',
                            }),
                          ),
                          deploymentV0: Type.Optional(
                            Type.Array(ACLActionSchema, {
                              description:
                                'Requested and authorized operations when `checkPermissions` is used. Legacy `includePermissions` responses contain a broader, non-authoritative permission summary.',
                            }),
                          ),
                          desktopDevice: Type.Optional(
                            Type.Array(ACLActionSchema, {
                              description:
                                'Requested and authorized operations when `checkPermissions` is used. Legacy `includePermissions` responses contain a broader, non-authoritative permission summary.',
                            }),
                          ),
                          domain: Type.Optional(
                            Type.Array(ACLActionSchema, {
                              description:
                                'Requested and authorized operations when `checkPermissions` is used. Legacy `includePermissions` responses contain a broader, non-authoritative permission summary.',
                            }),
                          ),
                          domainAcceptDelegation: Type.Optional(
                            Type.Array(ACLActionSchema, {
                              description:
                                'Requested and authorized operations when `checkPermissions` is used. Legacy `includePermissions` responses contain a broader, non-authoritative permission summary.',
                            }),
                          ),
                          domainAuthCodes: Type.Optional(
                            Type.Array(ACLActionSchema, {
                              description:
                                'Requested and authorized operations when `checkPermissions` is used. Legacy `includePermissions` responses contain a broader, non-authoritative permission summary.',
                            }),
                          ),
                          domainCertificate: Type.Optional(
                            Type.Array(ACLActionSchema, {
                              description:
                                'Requested and authorized operations when `checkPermissions` is used. Legacy `includePermissions` responses contain a broader, non-authoritative permission summary.',
                            }),
                          ),
                          domainCheckConfig: Type.Optional(
                            Type.Array(ACLActionSchema, {
                              description:
                                'Requested and authorized operations when `checkPermissions` is used. Legacy `includePermissions` responses contain a broader, non-authoritative permission summary.',
                            }),
                          ),
                          domainMove: Type.Optional(
                            Type.Array(ACLActionSchema, {
                              description:
                                'Requested and authorized operations when `checkPermissions` is used. Legacy `includePermissions` responses contain a broader, non-authoritative permission summary.',
                            }),
                          ),
                          domainPurchase: Type.Optional(
                            Type.Array(ACLActionSchema, {
                              description:
                                'Requested and authorized operations when `checkPermissions` is used. Legacy `includePermissions` responses contain a broader, non-authoritative permission summary.',
                            }),
                          ),
                          domainRecord: Type.Optional(
                            Type.Array(ACLActionSchema, {
                              description:
                                'Requested and authorized operations when `checkPermissions` is used. Legacy `includePermissions` responses contain a broader, non-authoritative permission summary.',
                            }),
                          ),
                          domainTransferIn: Type.Optional(
                            Type.Array(ACLActionSchema, {
                              description:
                                'Requested and authorized operations when `checkPermissions` is used. Legacy `includePermissions` responses contain a broader, non-authoritative permission summary.',
                            }),
                          ),
                          drain: Type.Optional(
                            Type.Array(ACLActionSchema, {
                              description:
                                'Requested and authorized operations when `checkPermissions` is used. Legacy `includePermissions` responses contain a broader, non-authoritative permission summary.',
                            }),
                          ),
                          drive: Type.Optional(
                            Type.Array(ACLActionSchema, {
                              description:
                                'Requested and authorized operations when `checkPermissions` is used. Legacy `includePermissions` responses contain a broader, non-authoritative permission summary.',
                            }),
                          ),
                          edgeCacheNamespace: Type.Optional(
                            Type.Array(ACLActionSchema, {
                              description:
                                'Requested and authorized operations when `checkPermissions` is used. Legacy `includePermissions` responses contain a broader, non-authoritative permission summary.',
                            }),
                          ),
                          edgeConfig: Type.Optional(
                            Type.Array(ACLActionSchema, {
                              description:
                                'Requested and authorized operations when `checkPermissions` is used. Legacy `includePermissions` responses contain a broader, non-authoritative permission summary.',
                            }),
                          ),
                          edgeConfigItem: Type.Optional(
                            Type.Array(ACLActionSchema, {
                              description:
                                'Requested and authorized operations when `checkPermissions` is used. Legacy `includePermissions` responses contain a broader, non-authoritative permission summary.',
                            }),
                          ),
                          edgeConfigSchema: Type.Optional(
                            Type.Array(ACLActionSchema, {
                              description:
                                'Requested and authorized operations when `checkPermissions` is used. Legacy `includePermissions` responses contain a broader, non-authoritative permission summary.',
                            }),
                          ),
                          edgeConfigToken: Type.Optional(
                            Type.Array(ACLActionSchema, {
                              description:
                                'Requested and authorized operations when `checkPermissions` is used. Legacy `includePermissions` responses contain a broader, non-authoritative permission summary.',
                            }),
                          ),
                          emaSetup: Type.Optional(
                            Type.Array(ACLActionSchema, {
                              description:
                                'Requested and authorized operations when `checkPermissions` is used. Legacy `includePermissions` responses contain a broader, non-authoritative permission summary.',
                            }),
                          ),
                          endpointVerification: Type.Optional(
                            Type.Array(ACLActionSchema, {
                              description:
                                'Requested and authorized operations when `checkPermissions` is used. Legacy `includePermissions` responses contain a broader, non-authoritative permission summary.',
                            }),
                          ),
                          environments: Type.Optional(
                            Type.Array(ACLActionSchema, {
                              description:
                                'Requested and authorized operations when `checkPermissions` is used. Legacy `includePermissions` responses contain a broader, non-authoritative permission summary.',
                            }),
                          ),
                          event: Type.Optional(
                            Type.Array(ACLActionSchema, {
                              description:
                                'Requested and authorized operations when `checkPermissions` is used. Legacy `includePermissions` responses contain a broader, non-authoritative permission summary.',
                            }),
                          ),
                          fileUpload: Type.Optional(
                            Type.Array(ACLActionSchema, {
                              description:
                                'Requested and authorized operations when `checkPermissions` is used. Legacy `includePermissions` responses contain a broader, non-authoritative permission summary.',
                            }),
                          ),
                          flagsExplorerSubscription: Type.Optional(
                            Type.Array(ACLActionSchema, {
                              description:
                                'Requested and authorized operations when `checkPermissions` is used. Legacy `includePermissions` responses contain a broader, non-authoritative permission summary.',
                            }),
                          ),
                          gitCredentialGrant: Type.Optional(
                            Type.Array(ACLActionSchema, {
                              description:
                                'Requested and authorized operations when `checkPermissions` is used. Legacy `includePermissions` responses contain a broader, non-authoritative permission summary.',
                            }),
                          ),
                          githubUsage: Type.Optional(
                            Type.Array(ACLActionSchema, {
                              description:
                                'Requested and authorized operations when `checkPermissions` is used. Legacy `includePermissions` responses contain a broader, non-authoritative permission summary.',
                            }),
                          ),
                          gitRepository: Type.Optional(
                            Type.Array(ACLActionSchema, {
                              description:
                                'Requested and authorized operations when `checkPermissions` is used. Legacy `includePermissions` responses contain a broader, non-authoritative permission summary.',
                            }),
                          ),
                          imageOptimizationNewPrice: Type.Optional(
                            Type.Array(ACLActionSchema, {
                              description:
                                'Requested and authorized operations when `checkPermissions` is used. Legacy `includePermissions` responses contain a broader, non-authoritative permission summary.',
                            }),
                          ),
                          integration: Type.Optional(
                            Type.Array(ACLActionSchema, {
                              description:
                                'Requested and authorized operations when `checkPermissions` is used. Legacy `includePermissions` responses contain a broader, non-authoritative permission summary.',
                            }),
                          ),
                          integrationAccount: Type.Optional(
                            Type.Array(ACLActionSchema, {
                              description:
                                'Requested and authorized operations when `checkPermissions` is used. Legacy `includePermissions` responses contain a broader, non-authoritative permission summary.',
                            }),
                          ),
                          integrationConfiguration: Type.Optional(
                            Type.Array(ACLActionSchema, {
                              description:
                                'Requested and authorized operations when `checkPermissions` is used. Legacy `includePermissions` responses contain a broader, non-authoritative permission summary.',
                            }),
                          ),
                          integrationConfigurationProjects: Type.Optional(
                            Type.Array(ACLActionSchema, {
                              description:
                                'Requested and authorized operations when `checkPermissions` is used. Legacy `includePermissions` responses contain a broader, non-authoritative permission summary.',
                            }),
                          ),
                          integrationConfigurationRole: Type.Optional(
                            Type.Array(ACLActionSchema, {
                              description:
                                'Requested and authorized operations when `checkPermissions` is used. Legacy `includePermissions` responses contain a broader, non-authoritative permission summary.',
                            }),
                          ),
                          integrationConfigurationTransfer: Type.Optional(
                            Type.Array(ACLActionSchema, {
                              description:
                                'Requested and authorized operations when `checkPermissions` is used. Legacy `includePermissions` responses contain a broader, non-authoritative permission summary.',
                            }),
                          ),
                          integrationDeploymentAction: Type.Optional(
                            Type.Array(ACLActionSchema, {
                              description:
                                'Requested and authorized operations when `checkPermissions` is used. Legacy `includePermissions` responses contain a broader, non-authoritative permission summary.',
                            }),
                          ),
                          integrationEvent: Type.Optional(
                            Type.Array(ACLActionSchema, {
                              description:
                                'Requested and authorized operations when `checkPermissions` is used. Legacy `includePermissions` responses contain a broader, non-authoritative permission summary.',
                            }),
                          ),
                          integrationLog: Type.Optional(
                            Type.Array(ACLActionSchema, {
                              description:
                                'Requested and authorized operations when `checkPermissions` is used. Legacy `includePermissions` responses contain a broader, non-authoritative permission summary.',
                            }),
                          ),
                          integrationPullRequest: Type.Optional(
                            Type.Array(ACLActionSchema, {
                              description:
                                'Requested and authorized operations when `checkPermissions` is used. Legacy `includePermissions` responses contain a broader, non-authoritative permission summary.',
                            }),
                          ),
                          integrationResource: Type.Optional(
                            Type.Array(ACLActionSchema, {
                              description:
                                'Requested and authorized operations when `checkPermissions` is used. Legacy `includePermissions` responses contain a broader, non-authoritative permission summary.',
                            }),
                          ),
                          integrationResourceData: Type.Optional(
                            Type.Array(ACLActionSchema, {
                              description:
                                'Requested and authorized operations when `checkPermissions` is used. Legacy `includePermissions` responses contain a broader, non-authoritative permission summary.',
                            }),
                          ),
                          integrationResourceReplCommand: Type.Optional(
                            Type.Array(ACLActionSchema, {
                              description:
                                'Requested and authorized operations when `checkPermissions` is used. Legacy `includePermissions` responses contain a broader, non-authoritative permission summary.',
                            }),
                          ),
                          integrationResourceSecrets: Type.Optional(
                            Type.Array(ACLActionSchema, {
                              description:
                                'Requested and authorized operations when `checkPermissions` is used. Legacy `includePermissions` responses contain a broader, non-authoritative permission summary.',
                            }),
                          ),
                          integrationSSOSession: Type.Optional(
                            Type.Array(ACLActionSchema, {
                              description:
                                'Requested and authorized operations when `checkPermissions` is used. Legacy `includePermissions` responses contain a broader, non-authoritative permission summary.',
                            }),
                          ),
                          integrationStoreTokenSet: Type.Optional(
                            Type.Array(ACLActionSchema, {
                              description:
                                'Requested and authorized operations when `checkPermissions` is used. Legacy `includePermissions` responses contain a broader, non-authoritative permission summary.',
                            }),
                          ),
                          integrationStrict: Type.Optional(
                            Type.Array(ACLActionSchema, {
                              description:
                                'Requested and authorized operations when `checkPermissions` is used. Legacy `includePermissions` responses contain a broader, non-authoritative permission summary.',
                            }),
                          ),
                          integrationVercelConfigurationOverride: Type.Optional(
                            Type.Array(ACLActionSchema, {
                              description:
                                'Requested and authorized operations when `checkPermissions` is used. Legacy `includePermissions` responses contain a broader, non-authoritative permission summary.',
                            }),
                          ),
                          ipBlocking: Type.Optional(
                            Type.Array(ACLActionSchema, {
                              description:
                                'Requested and authorized operations when `checkPermissions` is used. Legacy `includePermissions` responses contain a broader, non-authoritative permission summary.',
                            }),
                          ),
                          job: Type.Optional(
                            Type.Array(ACLActionSchema, {
                              description:
                                'Requested and authorized operations when `checkPermissions` is used. Legacy `includePermissions` responses contain a broader, non-authoritative permission summary.',
                            }),
                          ),
                          jobGlobal: Type.Optional(
                            Type.Array(ACLActionSchema, {
                              description:
                                'Requested and authorized operations when `checkPermissions` is used. Legacy `includePermissions` responses contain a broader, non-authoritative permission summary.',
                            }),
                          ),
                          kmsIssuer: Type.Optional(
                            Type.Array(ACLActionSchema, {
                              description:
                                'Requested and authorized operations when `checkPermissions` is used. Legacy `includePermissions` responses contain a broader, non-authoritative permission summary.',
                            }),
                          ),
                          kmsProjectGrant: Type.Optional(
                            Type.Array(ACLActionSchema, {
                              description:
                                'Requested and authorized operations when `checkPermissions` is used. Legacy `includePermissions` responses contain a broader, non-authoritative permission summary.',
                            }),
                          ),
                          logDrain: Type.Optional(
                            Type.Array(ACLActionSchema, {
                              description:
                                'Requested and authorized operations when `checkPermissions` is used. Legacy `includePermissions` responses contain a broader, non-authoritative permission summary.',
                            }),
                          ),
                          logs: Type.Optional(
                            Type.Array(ACLActionSchema, {
                              description:
                                'Requested and authorized operations when `checkPermissions` is used. Legacy `includePermissions` responses contain a broader, non-authoritative permission summary.',
                            }),
                          ),
                          logsPreset: Type.Optional(
                            Type.Array(ACLActionSchema, {
                              description:
                                'Requested and authorized operations when `checkPermissions` is used. Legacy `includePermissions` responses contain a broader, non-authoritative permission summary.',
                            }),
                          ),
                          marketplaceBillingData: Type.Optional(
                            Type.Array(ACLActionSchema, {
                              description:
                                'Requested and authorized operations when `checkPermissions` is used. Legacy `includePermissions` responses contain a broader, non-authoritative permission summary.',
                            }),
                          ),
                          marketplaceExperimentationEdgeConfigData: Type.Optional(
                            Type.Array(ACLActionSchema, {
                              description:
                                'Requested and authorized operations when `checkPermissions` is used. Legacy `includePermissions` responses contain a broader, non-authoritative permission summary.',
                            }),
                          ),
                          marketplaceExperimentationItem: Type.Optional(
                            Type.Array(ACLActionSchema, {
                              description:
                                'Requested and authorized operations when `checkPermissions` is used. Legacy `includePermissions` responses contain a broader, non-authoritative permission summary.',
                            }),
                          ),
                          marketplaceFlexCommit: Type.Optional(
                            Type.Array(ACLActionSchema, {
                              description:
                                'Requested and authorized operations when `checkPermissions` is used. Legacy `includePermissions` responses contain a broader, non-authoritative permission summary.',
                            }),
                          ),
                          marketplaceInstallationMember: Type.Optional(
                            Type.Array(ACLActionSchema, {
                              description:
                                'Requested and authorized operations when `checkPermissions` is used. Legacy `includePermissions` responses contain a broader, non-authoritative permission summary.',
                            }),
                          ),
                          marketplaceInvoice: Type.Optional(
                            Type.Array(ACLActionSchema, {
                              description:
                                'Requested and authorized operations when `checkPermissions` is used. Legacy `includePermissions` responses contain a broader, non-authoritative permission summary.',
                            }),
                          ),
                          marketplaceSettings: Type.Optional(
                            Type.Array(ACLActionSchema, {
                              description:
                                'Requested and authorized operations when `checkPermissions` is used. Legacy `includePermissions` responses contain a broader, non-authoritative permission summary.',
                            }),
                          ),
                          messageboard: Type.Optional(
                            Type.Array(ACLActionSchema, {
                              description:
                                'Requested and authorized operations when `checkPermissions` is used. Legacy `includePermissions` responses contain a broader, non-authoritative permission summary.',
                            }),
                          ),
                          messageboardChannel: Type.Optional(
                            Type.Array(ACLActionSchema, {
                              description:
                                'Requested and authorized operations when `checkPermissions` is used. Legacy `includePermissions` responses contain a broader, non-authoritative permission summary.',
                            }),
                          ),
                          messageboardMessage: Type.Optional(
                            Type.Array(ACLActionSchema, {
                              description:
                                'Requested and authorized operations when `checkPermissions` is used. Legacy `includePermissions` responses contain a broader, non-authoritative permission summary.',
                            }),
                          ),
                          messageboardModeration: Type.Optional(
                            Type.Array(ACLActionSchema, {
                              description:
                                'Requested and authorized operations when `checkPermissions` is used. Legacy `includePermissions` responses contain a broader, non-authoritative permission summary.',
                            }),
                          ),
                          messageboardReaction: Type.Optional(
                            Type.Array(ACLActionSchema, {
                              description:
                                'Requested and authorized operations when `checkPermissions` is used. Legacy `includePermissions` responses contain a broader, non-authoritative permission summary.',
                            }),
                          ),
                          messageboardTask: Type.Optional(
                            Type.Array(ACLActionSchema, {
                              description:
                                'Requested and authorized operations when `checkPermissions` is used. Legacy `includePermissions` responses contain a broader, non-authoritative permission summary.',
                            }),
                          ),
                          Monitoring: Type.Optional(
                            Type.Array(ACLActionSchema, {
                              description:
                                'Requested and authorized operations when `checkPermissions` is used. Legacy `includePermissions` responses contain a broader, non-authoritative permission summary.',
                            }),
                          ),
                          monitoringAlert: Type.Optional(
                            Type.Array(ACLActionSchema, {
                              description:
                                'Requested and authorized operations when `checkPermissions` is used. Legacy `includePermissions` responses contain a broader, non-authoritative permission summary.',
                            }),
                          ),
                          monitoringChart: Type.Optional(
                            Type.Array(ACLActionSchema, {
                              description:
                                'Requested and authorized operations when `checkPermissions` is used. Legacy `includePermissions` responses contain a broader, non-authoritative permission summary.',
                            }),
                          ),
                          monitoringQuery: Type.Optional(
                            Type.Array(ACLActionSchema, {
                              description:
                                'Requested and authorized operations when `checkPermissions` is used. Legacy `includePermissions` responses contain a broader, non-authoritative permission summary.',
                            }),
                          ),
                          monitoringSettings: Type.Optional(
                            Type.Array(ACLActionSchema, {
                              description:
                                'Requested and authorized operations when `checkPermissions` is used. Legacy `includePermissions` responses contain a broader, non-authoritative permission summary.',
                            }),
                          ),
                          notificationCustomerBudget: Type.Optional(
                            Type.Array(ACLActionSchema, {
                              description:
                                'Requested and authorized operations when `checkPermissions` is used. Legacy `includePermissions` responses contain a broader, non-authoritative permission summary.',
                            }),
                          ),
                          notificationDeploymentFailed: Type.Optional(
                            Type.Array(ACLActionSchema, {
                              description:
                                'Requested and authorized operations when `checkPermissions` is used. Legacy `includePermissions` responses contain a broader, non-authoritative permission summary.',
                            }),
                          ),
                          notificationDomainConfiguration: Type.Optional(
                            Type.Array(ACLActionSchema, {
                              description:
                                'Requested and authorized operations when `checkPermissions` is used. Legacy `includePermissions` responses contain a broader, non-authoritative permission summary.',
                            }),
                          ),
                          notificationDomainExpire: Type.Optional(
                            Type.Array(ACLActionSchema, {
                              description:
                                'Requested and authorized operations when `checkPermissions` is used. Legacy `includePermissions` responses contain a broader, non-authoritative permission summary.',
                            }),
                          ),
                          notificationDomainMoved: Type.Optional(
                            Type.Array(ACLActionSchema, {
                              description:
                                'Requested and authorized operations when `checkPermissions` is used. Legacy `includePermissions` responses contain a broader, non-authoritative permission summary.',
                            }),
                          ),
                          notificationDomainPurchase: Type.Optional(
                            Type.Array(ACLActionSchema, {
                              description:
                                'Requested and authorized operations when `checkPermissions` is used. Legacy `includePermissions` responses contain a broader, non-authoritative permission summary.',
                            }),
                          ),
                          notificationDomainRenewal: Type.Optional(
                            Type.Array(ACLActionSchema, {
                              description:
                                'Requested and authorized operations when `checkPermissions` is used. Legacy `includePermissions` responses contain a broader, non-authoritative permission summary.',
                            }),
                          ),
                          notificationDomainTransfer: Type.Optional(
                            Type.Array(ACLActionSchema, {
                              description:
                                'Requested and authorized operations when `checkPermissions` is used. Legacy `includePermissions` responses contain a broader, non-authoritative permission summary.',
                            }),
                          ),
                          notificationDomainUnverified: Type.Optional(
                            Type.Array(ACLActionSchema, {
                              description:
                                'Requested and authorized operations when `checkPermissions` is used. Legacy `includePermissions` responses contain a broader, non-authoritative permission summary.',
                            }),
                          ),
                          NotificationMonitoringAlert: Type.Optional(
                            Type.Array(ACLActionSchema, {
                              description:
                                'Requested and authorized operations when `checkPermissions` is used. Legacy `includePermissions` responses contain a broader, non-authoritative permission summary.',
                            }),
                          ),
                          notificationPaymentFailed: Type.Optional(
                            Type.Array(ACLActionSchema, {
                              description:
                                'Requested and authorized operations when `checkPermissions` is used. Legacy `includePermissions` responses contain a broader, non-authoritative permission summary.',
                            }),
                          ),
                          notificationPreferences: Type.Optional(
                            Type.Array(ACLActionSchema, {
                              description:
                                'Requested and authorized operations when `checkPermissions` is used. Legacy `includePermissions` responses contain a broader, non-authoritative permission summary.',
                            }),
                          ),
                          notificationStatementOfReasons: Type.Optional(
                            Type.Array(ACLActionSchema, {
                              description:
                                'Requested and authorized operations when `checkPermissions` is used. Legacy `includePermissions` responses contain a broader, non-authoritative permission summary.',
                            }),
                          ),
                          notificationUsageAlert: Type.Optional(
                            Type.Array(ACLActionSchema, {
                              description:
                                'Requested and authorized operations when `checkPermissions` is used. Legacy `includePermissions` responses contain a broader, non-authoritative permission summary.',
                            }),
                          ),
                          oauth2Application: Type.Optional(
                            Type.Array(ACLActionSchema, {
                              description:
                                'Requested and authorized operations when `checkPermissions` is used. Legacy `includePermissions` responses contain a broader, non-authoritative permission summary.',
                            }),
                          ),
                          oauth2Connection: Type.Optional(
                            Type.Array(ACLActionSchema, {
                              description:
                                'Requested and authorized operations when `checkPermissions` is used. Legacy `includePermissions` responses contain a broader, non-authoritative permission summary.',
                            }),
                          ),
                          observabilityConfiguration: Type.Optional(
                            Type.Array(ACLActionSchema, {
                              description:
                                'Requested and authorized operations when `checkPermissions` is used. Legacy `includePermissions` responses contain a broader, non-authoritative permission summary.',
                            }),
                          ),
                          observabilityData: Type.Optional(
                            Type.Array(ACLActionSchema, {
                              description:
                                'Requested and authorized operations when `checkPermissions` is used. Legacy `includePermissions` responses contain a broader, non-authoritative permission summary.',
                            }),
                          ),
                          observabilityFunnel: Type.Optional(
                            Type.Array(ACLActionSchema, {
                              description:
                                'Requested and authorized operations when `checkPermissions` is used. Legacy `includePermissions` responses contain a broader, non-authoritative permission summary.',
                            }),
                          ),
                          observabilityNotebook: Type.Optional(
                            Type.Array(ACLActionSchema, {
                              description:
                                'Requested and authorized operations when `checkPermissions` is used. Legacy `includePermissions` responses contain a broader, non-authoritative permission summary.',
                            }),
                          ),
                          oidcFederationPolicy: Type.Optional(
                            Type.Array(ACLActionSchema, {
                              description:
                                'Requested and authorized operations when `checkPermissions` is used. Legacy `includePermissions` responses contain a broader, non-authoritative permission summary.',
                            }),
                          ),
                          onDemandBuild: Type.Optional(
                            Type.Array(ACLActionSchema, {
                              description:
                                'Requested and authorized operations when `checkPermissions` is used. Legacy `includePermissions` responses contain a broader, non-authoritative permission summary.',
                            }),
                          ),
                          onDemandConcurrency: Type.Optional(
                            Type.Array(ACLActionSchema, {
                              description:
                                'Requested and authorized operations when `checkPermissions` is used. Legacy `includePermissions` responses contain a broader, non-authoritative permission summary.',
                            }),
                          ),
                          openTelemetryEndpoint: Type.Optional(
                            Type.Array(ACLActionSchema, {
                              description:
                                'Requested and authorized operations when `checkPermissions` is used. Legacy `includePermissions` responses contain a broader, non-authoritative permission summary.',
                            }),
                          ),
                          optionsAllowlist: Type.Optional(
                            Type.Array(ACLActionSchema, {
                              description:
                                'Requested and authorized operations when `checkPermissions` is used. Legacy `includePermissions` responses contain a broader, non-authoritative permission summary.',
                            }),
                          ),
                          organization: Type.Optional(
                            Type.Array(ACLActionSchema, {
                              description:
                                'Requested and authorized operations when `checkPermissions` is used. Legacy `includePermissions` responses contain a broader, non-authoritative permission summary.',
                            }),
                          ),
                          organizationAdmin: Type.Optional(
                            Type.Array(ACLActionSchema, {
                              description:
                                'Requested and authorized operations when `checkPermissions` is used. Legacy `includePermissions` responses contain a broader, non-authoritative permission summary.',
                            }),
                          ),
                          organizationDomain: Type.Optional(
                            Type.Array(ACLActionSchema, {
                              description:
                                'Requested and authorized operations when `checkPermissions` is used. Legacy `includePermissions` responses contain a broader, non-authoritative permission summary.',
                            }),
                          ),
                          organizationMember: Type.Optional(
                            Type.Array(ACLActionSchema, {
                              description:
                                'Requested and authorized operations when `checkPermissions` is used. Legacy `includePermissions` responses contain a broader, non-authoritative permission summary.',
                            }),
                          ),
                          organizationTeam: Type.Optional(
                            Type.Array(ACLActionSchema, {
                              description:
                                'Requested and authorized operations when `checkPermissions` is used. Legacy `includePermissions` responses contain a broader, non-authoritative permission summary.',
                            }),
                          ),
                          ownEvent: Type.Optional(
                            Type.Array(ACLActionSchema, {
                              description:
                                'Requested and authorized operations when `checkPermissions` is used. Legacy `includePermissions` responses contain a broader, non-authoritative permission summary.',
                            }),
                          ),
                          pageIntegrity: Type.Optional(
                            Type.Array(ACLActionSchema, {
                              description:
                                'Requested and authorized operations when `checkPermissions` is used. Legacy `includePermissions` responses contain a broader, non-authoritative permission summary.',
                            }),
                          ),
                          passwordProtection: Type.Optional(
                            Type.Array(ACLActionSchema, {
                              description:
                                'Requested and authorized operations when `checkPermissions` is used. Legacy `includePermissions` responses contain a broader, non-authoritative permission summary.',
                            }),
                          ),
                          passwordProtectionInvoiceItem: Type.Optional(
                            Type.Array(ACLActionSchema, {
                              description:
                                'Requested and authorized operations when `checkPermissions` is used. Legacy `includePermissions` responses contain a broader, non-authoritative permission summary.',
                            }),
                          ),
                          paymentMethod: Type.Optional(
                            Type.Array(ACLActionSchema, {
                              description:
                                'Requested and authorized operations when `checkPermissions` is used. Legacy `includePermissions` responses contain a broader, non-authoritative permission summary.',
                            }),
                          ),
                          perimeter: Type.Optional(
                            Type.Array(ACLActionSchema, {
                              description:
                                'Requested and authorized operations when `checkPermissions` is used. Legacy `includePermissions` responses contain a broader, non-authoritative permission summary.',
                            }),
                          ),
                          perimeterLink: Type.Optional(
                            Type.Array(ACLActionSchema, {
                              description:
                                'Requested and authorized operations when `checkPermissions` is used. Legacy `includePermissions` responses contain a broader, non-authoritative permission summary.',
                            }),
                          ),
                          permissions: Type.Optional(
                            Type.Array(ACLActionSchema, {
                              description:
                                'Requested and authorized operations when `checkPermissions` is used. Legacy `includePermissions` responses contain a broader, non-authoritative permission summary.',
                            }),
                          ),
                          postgres: Type.Optional(
                            Type.Array(ACLActionSchema, {
                              description:
                                'Requested and authorized operations when `checkPermissions` is used. Legacy `includePermissions` responses contain a broader, non-authoritative permission summary.',
                            }),
                          ),
                          postgresStoreTokenSet: Type.Optional(
                            Type.Array(ACLActionSchema, {
                              description:
                                'Requested and authorized operations when `checkPermissions` is used. Legacy `includePermissions` responses contain a broader, non-authoritative permission summary.',
                            }),
                          ),
                          previewDeploymentSuffix: Type.Optional(
                            Type.Array(ACLActionSchema, {
                              description:
                                'Requested and authorized operations when `checkPermissions` is used. Legacy `includePermissions` responses contain a broader, non-authoritative permission summary.',
                            }),
                          ),
                          privateCloudAccount: Type.Optional(
                            Type.Array(ACLActionSchema, {
                              description:
                                'Requested and authorized operations when `checkPermissions` is used. Legacy `includePermissions` responses contain a broader, non-authoritative permission summary.',
                            }),
                          ),
                          privateLinkEndpoint: Type.Optional(
                            Type.Array(ACLActionSchema, {
                              description:
                                'Requested and authorized operations when `checkPermissions` is used. Legacy `includePermissions` responses contain a broader, non-authoritative permission summary.',
                            }),
                          ),
                          privateNpmUsage: Type.Optional(
                            Type.Array(ACLActionSchema, {
                              description:
                                'Requested and authorized operations when `checkPermissions` is used. Legacy `includePermissions` responses contain a broader, non-authoritative permission summary.',
                            }),
                          ),
                          productionAliasProtectionBypass: Type.Optional(
                            Type.Array(ACLActionSchema, {
                              description:
                                'Requested and authorized operations when `checkPermissions` is used. Legacy `includePermissions` responses contain a broader, non-authoritative permission summary.',
                            }),
                          ),
                          productionShareableLink: Type.Optional(
                            Type.Array(ACLActionSchema, {
                              description:
                                'Requested and authorized operations when `checkPermissions` is used. Legacy `includePermissions` responses contain a broader, non-authoritative permission summary.',
                            }),
                          ),
                          project: Type.Optional(
                            Type.Array(ACLActionSchema, {
                              description:
                                'Requested and authorized operations when `checkPermissions` is used. Legacy `includePermissions` responses contain a broader, non-authoritative permission summary.',
                            }),
                          ),
                          projectAccessGroup: Type.Optional(
                            Type.Array(ACLActionSchema, {
                              description:
                                'Requested and authorized operations when `checkPermissions` is used. Legacy `includePermissions` responses contain a broader, non-authoritative permission summary.',
                            }),
                          ),
                          projectAnalyticsSampling: Type.Optional(
                            Type.Array(ACLActionSchema, {
                              description:
                                'Requested and authorized operations when `checkPermissions` is used. Legacy `includePermissions` responses contain a broader, non-authoritative permission summary.',
                            }),
                          ),
                          projectAnalyticsUsage: Type.Optional(
                            Type.Array(ACLActionSchema, {
                              description:
                                'Requested and authorized operations when `checkPermissions` is used. Legacy `includePermissions` responses contain a broader, non-authoritative permission summary.',
                            }),
                          ),
                          projectCheck: Type.Optional(
                            Type.Array(ACLActionSchema, {
                              description:
                                'Requested and authorized operations when `checkPermissions` is used. Legacy `includePermissions` responses contain a broader, non-authoritative permission summary.',
                            }),
                          ),
                          projectCheckRun: Type.Optional(
                            Type.Array(ACLActionSchema, {
                              description:
                                'Requested and authorized operations when `checkPermissions` is used. Legacy `includePermissions` responses contain a broader, non-authoritative permission summary.',
                            }),
                          ),
                          projectDeploymentExpiration: Type.Optional(
                            Type.Array(ACLActionSchema, {
                              description:
                                'Requested and authorized operations when `checkPermissions` is used. Legacy `includePermissions` responses contain a broader, non-authoritative permission summary.',
                            }),
                          ),
                          projectDeploymentHook: Type.Optional(
                            Type.Array(ACLActionSchema, {
                              description:
                                'Requested and authorized operations when `checkPermissions` is used. Legacy `includePermissions` responses contain a broader, non-authoritative permission summary.',
                            }),
                          ),
                          projectDeploymentProtectionStrict: Type.Optional(
                            Type.Array(ACLActionSchema, {
                              description:
                                'Requested and authorized operations when `checkPermissions` is used. Legacy `includePermissions` responses contain a broader, non-authoritative permission summary.',
                            }),
                          ),
                          projectDomain: Type.Optional(
                            Type.Array(ACLActionSchema, {
                              description:
                                'Requested and authorized operations when `checkPermissions` is used. Legacy `includePermissions` responses contain a broader, non-authoritative permission summary.',
                            }),
                          ),
                          projectDomainCheckConfig: Type.Optional(
                            Type.Array(ACLActionSchema, {
                              description:
                                'Requested and authorized operations when `checkPermissions` is used. Legacy `includePermissions` responses contain a broader, non-authoritative permission summary.',
                            }),
                          ),
                          projectDomainMove: Type.Optional(
                            Type.Array(ACLActionSchema, {
                              description:
                                'Requested and authorized operations when `checkPermissions` is used. Legacy `includePermissions` responses contain a broader, non-authoritative permission summary.',
                            }),
                          ),
                          projectDomainVerify: Type.Optional(
                            Type.Array(ACLActionSchema, {
                              description:
                                'Requested and authorized operations when `checkPermissions` is used. Legacy `includePermissions` responses contain a broader, non-authoritative permission summary.',
                            }),
                          ),
                          projectEnvVars: Type.Optional(
                            Type.Array(ACLActionSchema, {
                              description:
                                'Requested and authorized operations when `checkPermissions` is used. Legacy `includePermissions` responses contain a broader, non-authoritative permission summary.',
                            }),
                          ),
                          projectEnvVarsProduction: Type.Optional(
                            Type.Array(ACLActionSchema, {
                              description:
                                'Requested and authorized operations when `checkPermissions` is used. Legacy `includePermissions` responses contain a broader, non-authoritative permission summary.',
                            }),
                          ),
                          projectEnvVarsUnownedByIntegration: Type.Optional(
                            Type.Array(ACLActionSchema, {
                              description:
                                'Requested and authorized operations when `checkPermissions` is used. Legacy `includePermissions` responses contain a broader, non-authoritative permission summary.',
                            }),
                          ),
                          projectEvent: Type.Optional(
                            Type.Array(ACLActionSchema, {
                              description:
                                'Requested and authorized operations when `checkPermissions` is used. Legacy `includePermissions` responses contain a broader, non-authoritative permission summary.',
                            }),
                          ),
                          projectFlags: Type.Optional(
                            Type.Array(ACLActionSchema, {
                              description:
                                'Requested and authorized operations when `checkPermissions` is used. Legacy `includePermissions` responses contain a broader, non-authoritative permission summary.',
                            }),
                          ),
                          projectFlagsOverride: Type.Optional(
                            Type.Array(ACLActionSchema, {
                              description:
                                'Requested and authorized operations when `checkPermissions` is used. Legacy `includePermissions` responses contain a broader, non-authoritative permission summary.',
                            }),
                          ),
                          projectFlagsOverrideProduction: Type.Optional(
                            Type.Array(ACLActionSchema, {
                              description:
                                'Requested and authorized operations when `checkPermissions` is used. Legacy `includePermissions` responses contain a broader, non-authoritative permission summary.',
                            }),
                          ),
                          projectFlagsProduction: Type.Optional(
                            Type.Array(ACLActionSchema, {
                              description:
                                'Requested and authorized operations when `checkPermissions` is used. Legacy `includePermissions` responses contain a broader, non-authoritative permission summary.',
                            }),
                          ),
                          projectFlagsSdkKey: Type.Optional(
                            Type.Array(ACLActionSchema, {
                              description:
                                'Requested and authorized operations when `checkPermissions` is used. Legacy `includePermissions` responses contain a broader, non-authoritative permission summary.',
                            }),
                          ),
                          projectFromV0: Type.Optional(
                            Type.Array(ACLActionSchema, {
                              description:
                                'Requested and authorized operations when `checkPermissions` is used. Legacy `includePermissions` responses contain a broader, non-authoritative permission summary.',
                            }),
                          ),
                          projectId: Type.Optional(
                            Type.Array(ACLActionSchema, {
                              description:
                                'Requested and authorized operations when `checkPermissions` is used. Legacy `includePermissions` responses contain a broader, non-authoritative permission summary.',
                            }),
                          ),
                          projectIntegrationConfiguration: Type.Optional(
                            Type.Array(ACLActionSchema, {
                              description:
                                'Requested and authorized operations when `checkPermissions` is used. Legacy `includePermissions` responses contain a broader, non-authoritative permission summary.',
                            }),
                          ),
                          projectLink: Type.Optional(
                            Type.Array(ACLActionSchema, {
                              description:
                                'Requested and authorized operations when `checkPermissions` is used. Legacy `includePermissions` responses contain a broader, non-authoritative permission summary.',
                            }),
                          ),
                          projectMember: Type.Optional(
                            Type.Array(ACLActionSchema, {
                              description:
                                'Requested and authorized operations when `checkPermissions` is used. Legacy `includePermissions` responses contain a broader, non-authoritative permission summary.',
                            }),
                          ),
                          projectMonitoring: Type.Optional(
                            Type.Array(ACLActionSchema, {
                              description:
                                'Requested and authorized operations when `checkPermissions` is used. Legacy `includePermissions` responses contain a broader, non-authoritative permission summary.',
                            }),
                          ),
                          projectOIDCToken: Type.Optional(
                            Type.Array(ACLActionSchema, {
                              description:
                                'Requested and authorized operations when `checkPermissions` is used. Legacy `includePermissions` responses contain a broader, non-authoritative permission summary.',
                            }),
                          ),
                          projectPermissions: Type.Optional(
                            Type.Array(ACLActionSchema, {
                              description:
                                'Requested and authorized operations when `checkPermissions` is used. Legacy `includePermissions` responses contain a broader, non-authoritative permission summary.',
                            }),
                          ),
                          projectProductionBranch: Type.Optional(
                            Type.Array(ACLActionSchema, {
                              description:
                                'Requested and authorized operations when `checkPermissions` is used. Legacy `includePermissions` responses contain a broader, non-authoritative permission summary.',
                            }),
                          ),
                          projectProtectionBypass: Type.Optional(
                            Type.Array(ACLActionSchema, {
                              description:
                                'Requested and authorized operations when `checkPermissions` is used. Legacy `includePermissions` responses contain a broader, non-authoritative permission summary.',
                            }),
                          ),
                          projectRollingRelease: Type.Optional(
                            Type.Array(ACLActionSchema, {
                              description:
                                'Requested and authorized operations when `checkPermissions` is used. Legacy `includePermissions` responses contain a broader, non-authoritative permission summary.',
                            }),
                          ),
                          projectRoutes: Type.Optional(
                            Type.Array(ACLActionSchema, {
                              description:
                                'Requested and authorized operations when `checkPermissions` is used. Legacy `includePermissions` responses contain a broader, non-authoritative permission summary.',
                            }),
                          ),
                          projectSetting: Type.Optional(
                            Type.Array(ACLActionSchema, {
                              description:
                                'Requested and authorized operations when `checkPermissions` is used. Legacy `includePermissions` responses contain a broader, non-authoritative permission summary.',
                            }),
                          ),
                          projectSupportCase: Type.Optional(
                            Type.Array(ACLActionSchema, {
                              description:
                                'Requested and authorized operations when `checkPermissions` is used. Legacy `includePermissions` responses contain a broader, non-authoritative permission summary.',
                            }),
                          ),
                          projectSupportCaseComment: Type.Optional(
                            Type.Array(ACLActionSchema, {
                              description:
                                'Requested and authorized operations when `checkPermissions` is used. Legacy `includePermissions` responses contain a broader, non-authoritative permission summary.',
                            }),
                          ),
                          projectTier: Type.Optional(
                            Type.Array(ACLActionSchema, {
                              description:
                                'Requested and authorized operations when `checkPermissions` is used. Legacy `includePermissions` responses contain a broader, non-authoritative permission summary.',
                            }),
                          ),
                          projectTransfer: Type.Optional(
                            Type.Array(ACLActionSchema, {
                              description:
                                'Requested and authorized operations when `checkPermissions` is used. Legacy `includePermissions` responses contain a broader, non-authoritative permission summary.',
                            }),
                          ),
                          projectTransferIn: Type.Optional(
                            Type.Array(ACLActionSchema, {
                              description:
                                'Requested and authorized operations when `checkPermissions` is used. Legacy `includePermissions` responses contain a broader, non-authoritative permission summary.',
                            }),
                          ),
                          projectTransferOut: Type.Optional(
                            Type.Array(ACLActionSchema, {
                              description:
                                'Requested and authorized operations when `checkPermissions` is used. Legacy `includePermissions` responses contain a broader, non-authoritative permission summary.',
                            }),
                          ),
                          projectTransferRequest: Type.Optional(
                            Type.Array(ACLActionSchema, {
                              description:
                                'Requested and authorized operations when `checkPermissions` is used. Legacy `includePermissions` responses contain a broader, non-authoritative permission summary.',
                            }),
                          ),
                          projectUsage: Type.Optional(
                            Type.Array(ACLActionSchema, {
                              description:
                                'Requested and authorized operations when `checkPermissions` is used. Legacy `includePermissions` responses contain a broader, non-authoritative permission summary.',
                            }),
                          ),
                          proTrialOnboarding: Type.Optional(
                            Type.Array(ACLActionSchema, {
                              description:
                                'Requested and authorized operations when `checkPermissions` is used. Legacy `includePermissions` responses contain a broader, non-authoritative permission summary.',
                            }),
                          ),
                          rateLimit: Type.Optional(
                            Type.Array(ACLActionSchema, {
                              description:
                                'Requested and authorized operations when `checkPermissions` is used. Legacy `includePermissions` responses contain a broader, non-authoritative permission summary.',
                            }),
                          ),
                          redis: Type.Optional(
                            Type.Array(ACLActionSchema, {
                              description:
                                'Requested and authorized operations when `checkPermissions` is used. Legacy `includePermissions` responses contain a broader, non-authoritative permission summary.',
                            }),
                          ),
                          redisStoreTokenSet: Type.Optional(
                            Type.Array(ACLActionSchema, {
                              description:
                                'Requested and authorized operations when `checkPermissions` is used. Legacy `includePermissions` responses contain a broader, non-authoritative permission summary.',
                            }),
                          ),
                          remoteCaching: Type.Optional(
                            Type.Array(ACLActionSchema, {
                              description:
                                'Requested and authorized operations when `checkPermissions` is used. Legacy `includePermissions` responses contain a broader, non-authoritative permission summary.',
                            }),
                          ),
                          repository: Type.Optional(
                            Type.Array(ACLActionSchema, {
                              description:
                                'Requested and authorized operations when `checkPermissions` is used. Legacy `includePermissions` responses contain a broader, non-authoritative permission summary.',
                            }),
                          ),
                          samlConfig: Type.Optional(
                            Type.Array(ACLActionSchema, {
                              description:
                                'Requested and authorized operations when `checkPermissions` is used. Legacy `includePermissions` responses contain a broader, non-authoritative permission summary.',
                            }),
                          ),
                          schedule: Type.Optional(
                            Type.Array(ACLActionSchema, {
                              description:
                                'Requested and authorized operations when `checkPermissions` is used. Legacy `includePermissions` responses contain a broader, non-authoritative permission summary.',
                            }),
                          ),
                          schedulePreview: Type.Optional(
                            Type.Array(ACLActionSchema, {
                              description:
                                'Requested and authorized operations when `checkPermissions` is used. Legacy `includePermissions` responses contain a broader, non-authoritative permission summary.',
                            }),
                          ),
                          seawallConfig: Type.Optional(
                            Type.Array(ACLActionSchema, {
                              description:
                                'Requested and authorized operations when `checkPermissions` is used. Legacy `includePermissions` responses contain a broader, non-authoritative permission summary.',
                            }),
                          ),
                          secret: Type.Optional(
                            Type.Array(ACLActionSchema, {
                              description:
                                'Requested and authorized operations when `checkPermissions` is used. Legacy `includePermissions` responses contain a broader, non-authoritative permission summary.',
                            }),
                          ),
                          securityConfig: Type.Optional(
                            Type.Array(ACLActionSchema, {
                              description:
                                'Requested and authorized operations when `checkPermissions` is used. Legacy `includePermissions` responses contain a broader, non-authoritative permission summary.',
                            }),
                          ),
                          securityPlusConfiguration: Type.Optional(
                            Type.Array(ACLActionSchema, {
                              description:
                                'Requested and authorized operations when `checkPermissions` is used. Legacy `includePermissions` responses contain a broader, non-authoritative permission summary.',
                            }),
                          ),
                          sensitiveEnvironmentVariablePolicy: Type.Optional(
                            Type.Array(ACLActionSchema, {
                              description:
                                'Requested and authorized operations when `checkPermissions` is used. Legacy `includePermissions` responses contain a broader, non-authoritative permission summary.',
                            }),
                          ),
                          setting: Type.Optional(
                            Type.Array(ACLActionSchema, {
                              description:
                                'Requested and authorized operations when `checkPermissions` is used. Legacy `includePermissions` responses contain a broader, non-authoritative permission summary.',
                            }),
                          ),
                          shareableLink: Type.Optional(
                            Type.Array(ACLActionSchema, {
                              description:
                                'Requested and authorized operations when `checkPermissions` is used. Legacy `includePermissions` responses contain a broader, non-authoritative permission summary.',
                            }),
                          ),
                          shareableLinkStrict: Type.Optional(
                            Type.Array(ACLActionSchema, {
                              description:
                                'Requested and authorized operations when `checkPermissions` is used. Legacy `includePermissions` responses contain a broader, non-authoritative permission summary.',
                            }),
                          ),
                          sharedEnvVarConnection: Type.Optional(
                            Type.Array(ACLActionSchema, {
                              description:
                                'Requested and authorized operations when `checkPermissions` is used. Legacy `includePermissions` responses contain a broader, non-authoritative permission summary.',
                            }),
                          ),
                          sharedEnvVars: Type.Optional(
                            Type.Array(ACLActionSchema, {
                              description:
                                'Requested and authorized operations when `checkPermissions` is used. Legacy `includePermissions` responses contain a broader, non-authoritative permission summary.',
                            }),
                          ),
                          sharedEnvVarsProduction: Type.Optional(
                            Type.Array(ACLActionSchema, {
                              description:
                                'Requested and authorized operations when `checkPermissions` is used. Legacy `includePermissions` responses contain a broader, non-authoritative permission summary.',
                            }),
                          ),
                          skewProtection: Type.Optional(
                            Type.Array(ACLActionSchema, {
                              description:
                                'Requested and authorized operations when `checkPermissions` is used. Legacy `includePermissions` responses contain a broader, non-authoritative permission summary.',
                            }),
                          ),
                          space: Type.Optional(
                            Type.Array(ACLActionSchema, {
                              description:
                                'Requested and authorized operations when `checkPermissions` is used. Legacy `includePermissions` responses contain a broader, non-authoritative permission summary.',
                            }),
                          ),
                          spaceRun: Type.Optional(
                            Type.Array(ACLActionSchema, {
                              description:
                                'Requested and authorized operations when `checkPermissions` is used. Legacy `includePermissions` responses contain a broader, non-authoritative permission summary.',
                            }),
                          ),
                          storeIsLocked: Type.Optional(
                            Type.Array(ACLActionSchema, {
                              description:
                                'Requested and authorized operations when `checkPermissions` is used. Legacy `includePermissions` responses contain a broader, non-authoritative permission summary.',
                            }),
                          ),
                          storeTokenSetSensitive: Type.Optional(
                            Type.Array(ACLActionSchema, {
                              description:
                                'Requested and authorized operations when `checkPermissions` is used. Legacy `includePermissions` responses contain a broader, non-authoritative permission summary.',
                            }),
                          ),
                          storeTransfer: Type.Optional(
                            Type.Array(ACLActionSchema, {
                              description:
                                'Requested and authorized operations when `checkPermissions` is used. Legacy `includePermissions` responses contain a broader, non-authoritative permission summary.',
                            }),
                          ),
                          supportCase: Type.Optional(
                            Type.Array(ACLActionSchema, {
                              description:
                                'Requested and authorized operations when `checkPermissions` is used. Legacy `includePermissions` responses contain a broader, non-authoritative permission summary.',
                            }),
                          ),
                          supportCaseComment: Type.Optional(
                            Type.Array(ACLActionSchema, {
                              description:
                                'Requested and authorized operations when `checkPermissions` is used. Legacy `includePermissions` responses contain a broader, non-authoritative permission summary.',
                            }),
                          ),
                          team: Type.Optional(
                            Type.Array(ACLActionSchema, {
                              description:
                                'Requested and authorized operations when `checkPermissions` is used. Legacy `includePermissions` responses contain a broader, non-authoritative permission summary.',
                            }),
                          ),
                          teamAccessRequest: Type.Optional(
                            Type.Array(ACLActionSchema, {
                              description:
                                'Requested and authorized operations when `checkPermissions` is used. Legacy `includePermissions` responses contain a broader, non-authoritative permission summary.',
                            }),
                          ),
                          teamFellowMembership: Type.Optional(
                            Type.Array(ACLActionSchema, {
                              description:
                                'Requested and authorized operations when `checkPermissions` is used. Legacy `includePermissions` responses contain a broader, non-authoritative permission summary.',
                            }),
                          ),
                          teamGitExclusivity: Type.Optional(
                            Type.Array(ACLActionSchema, {
                              description:
                                'Requested and authorized operations when `checkPermissions` is used. Legacy `includePermissions` responses contain a broader, non-authoritative permission summary.',
                            }),
                          ),
                          teamInvite: Type.Optional(
                            Type.Array(ACLActionSchema, {
                              description:
                                'Requested and authorized operations when `checkPermissions` is used. Legacy `includePermissions` responses contain a broader, non-authoritative permission summary.',
                            }),
                          ),
                          teamInviteCode: Type.Optional(
                            Type.Array(ACLActionSchema, {
                              description:
                                'Requested and authorized operations when `checkPermissions` is used. Legacy `includePermissions` responses contain a broader, non-authoritative permission summary.',
                            }),
                          ),
                          teamInviteLink: Type.Optional(
                            Type.Array(ACLActionSchema, {
                              description:
                                'Requested and authorized operations when `checkPermissions` is used. Legacy `includePermissions` responses contain a broader, non-authoritative permission summary.',
                            }),
                          ),
                          teamJoin: Type.Optional(
                            Type.Array(ACLActionSchema, {
                              description:
                                'Requested and authorized operations when `checkPermissions` is used. Legacy `includePermissions` responses contain a broader, non-authoritative permission summary.',
                            }),
                          ),
                          teamMemberMfaStatus: Type.Optional(
                            Type.Array(ACLActionSchema, {
                              description:
                                'Requested and authorized operations when `checkPermissions` is used. Legacy `includePermissions` responses contain a broader, non-authoritative permission summary.',
                            }),
                          ),
                          teamMicrofrontends: Type.Optional(
                            Type.Array(ACLActionSchema, {
                              description:
                                'Requested and authorized operations when `checkPermissions` is used. Legacy `includePermissions` responses contain a broader, non-authoritative permission summary.',
                            }),
                          ),
                          teamOwnMembership: Type.Optional(
                            Type.Array(ACLActionSchema, {
                              description:
                                'Requested and authorized operations when `checkPermissions` is used. Legacy `includePermissions` responses contain a broader, non-authoritative permission summary.',
                            }),
                          ),
                          teamOwnMembershipDisconnectSAML: Type.Optional(
                            Type.Array(ACLActionSchema, {
                              description:
                                'Requested and authorized operations when `checkPermissions` is used. Legacy `includePermissions` responses contain a broader, non-authoritative permission summary.',
                            }),
                          ),
                          teamSudo: Type.Optional(
                            Type.Array(ACLActionSchema, {
                              description:
                                'Requested and authorized operations when `checkPermissions` is used. Legacy `includePermissions` responses contain a broader, non-authoritative permission summary.',
                            }),
                          ),
                          teamTokenInvalidation: Type.Optional(
                            Type.Array(ACLActionSchema, {
                              description:
                                'Requested and authorized operations when `checkPermissions` is used. Legacy `includePermissions` responses contain a broader, non-authoritative permission summary.',
                            }),
                          ),
                          token: Type.Optional(
                            Type.Array(ACLActionSchema, {
                              description:
                                'Requested and authorized operations when `checkPermissions` is used. Legacy `includePermissions` responses contain a broader, non-authoritative permission summary.',
                            }),
                          ),
                          toolbarComment: Type.Optional(
                            Type.Array(ACLActionSchema, {
                              description:
                                'Requested and authorized operations when `checkPermissions` is used. Legacy `includePermissions` responses contain a broader, non-authoritative permission summary.',
                            }),
                          ),
                          trustedIps: Type.Optional(
                            Type.Array(ACLActionSchema, {
                              description:
                                'Requested and authorized operations when `checkPermissions` is used. Legacy `includePermissions` responses contain a broader, non-authoritative permission summary.',
                            }),
                          ),
                          trustedSources: Type.Optional(
                            Type.Array(ACLActionSchema, {
                              description:
                                'Requested and authorized operations when `checkPermissions` is used. Legacy `includePermissions` responses contain a broader, non-authoritative permission summary.',
                            }),
                          ),
                          usage: Type.Optional(
                            Type.Array(ACLActionSchema, {
                              description:
                                'Requested and authorized operations when `checkPermissions` is used. Legacy `includePermissions` responses contain a broader, non-authoritative permission summary.',
                            }),
                          ),
                          usageCycle: Type.Optional(
                            Type.Array(ACLActionSchema, {
                              description:
                                'Requested and authorized operations when `checkPermissions` is used. Legacy `includePermissions` responses contain a broader, non-authoritative permission summary.',
                            }),
                          ),
                          user: Type.Optional(
                            Type.Array(ACLActionSchema, {
                              description:
                                'Requested and authorized operations when `checkPermissions` is used. Legacy `includePermissions` responses contain a broader, non-authoritative permission summary.',
                            }),
                          ),
                          userConnection: Type.Optional(
                            Type.Array(ACLActionSchema, {
                              description:
                                'Requested and authorized operations when `checkPermissions` is used. Legacy `includePermissions` responses contain a broader, non-authoritative permission summary.',
                            }),
                          ),
                          userMfaConfiguration: Type.Optional(
                            Type.Array(ACLActionSchema, {
                              description:
                                'Requested and authorized operations when `checkPermissions` is used. Legacy `includePermissions` responses contain a broader, non-authoritative permission summary.',
                            }),
                          ),
                          userPreference: Type.Optional(
                            Type.Array(ACLActionSchema, {
                              description:
                                'Requested and authorized operations when `checkPermissions` is used. Legacy `includePermissions` responses contain a broader, non-authoritative permission summary.',
                            }),
                          ),
                          userSudo: Type.Optional(
                            Type.Array(ACLActionSchema, {
                              description:
                                'Requested and authorized operations when `checkPermissions` is used. Legacy `includePermissions` responses contain a broader, non-authoritative permission summary.',
                            }),
                          ),
                          v0Chat: Type.Optional(
                            Type.Array(ACLActionSchema, {
                              description:
                                'Requested and authorized operations when `checkPermissions` is used. Legacy `includePermissions` responses contain a broader, non-authoritative permission summary.',
                            }),
                          ),
                          vcrRepository: Type.Optional(
                            Type.Array(ACLActionSchema, {
                              description:
                                'Requested and authorized operations when `checkPermissions` is used. Legacy `includePermissions` responses contain a broader, non-authoritative permission summary.',
                            }),
                          ),
                          vercelAppInstallation: Type.Optional(
                            Type.Array(ACLActionSchema, {
                              description:
                                'Requested and authorized operations when `checkPermissions` is used. Legacy `includePermissions` responses contain a broader, non-authoritative permission summary.',
                            }),
                          ),
                          vercelAppInstallationRequest: Type.Optional(
                            Type.Array(ACLActionSchema, {
                              description:
                                'Requested and authorized operations when `checkPermissions` is used. Legacy `includePermissions` responses contain a broader, non-authoritative permission summary.',
                            }),
                          ),
                          vercelAuth: Type.Optional(
                            Type.Array(ACLActionSchema, {
                              description:
                                'Requested and authorized operations when `checkPermissions` is used. Legacy `includePermissions` responses contain a broader, non-authoritative permission summary.',
                            }),
                          ),
                          vercelRun: Type.Optional(
                            Type.Array(ACLActionSchema, {
                              description:
                                'Requested and authorized operations when `checkPermissions` is used. Legacy `includePermissions` responses contain a broader, non-authoritative permission summary.',
                            }),
                          ),
                          vpcPeeringConnection: Type.Optional(
                            Type.Array(ACLActionSchema, {
                              description:
                                'Requested and authorized operations when `checkPermissions` is used. Legacy `includePermissions` responses contain a broader, non-authoritative permission summary.',
                            }),
                          ),
                          webAnalytics: Type.Optional(
                            Type.Array(ACLActionSchema, {
                              description:
                                'Requested and authorized operations when `checkPermissions` is used. Legacy `includePermissions` responses contain a broader, non-authoritative permission summary.',
                            }),
                          ),
                          webAnalyticsPlan: Type.Optional(
                            Type.Array(ACLActionSchema, {
                              description:
                                'Requested and authorized operations when `checkPermissions` is used. Legacy `includePermissions` responses contain a broader, non-authoritative permission summary.',
                            }),
                          ),
                          webAuthn: Type.Optional(
                            Type.Array(ACLActionSchema, {
                              description:
                                'Requested and authorized operations when `checkPermissions` is used. Legacy `includePermissions` responses contain a broader, non-authoritative permission summary.',
                            }),
                          ),
                          webhook: Type.Optional(
                            Type.Array(ACLActionSchema, {
                              description:
                                'Requested and authorized operations when `checkPermissions` is used. Legacy `includePermissions` responses contain a broader, non-authoritative permission summary.',
                            }),
                          ),
                          'webhook-event': Type.Optional(
                            Type.Array(ACLActionSchema, {
                              description:
                                'Requested and authorized operations when `checkPermissions` is used. Legacy `includePermissions` responses contain a broader, non-authoritative permission summary.',
                            }),
                          ),
                          workflowRunData: Type.Optional(
                            Type.Array(ACLActionSchema, {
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
                    productionDeploymentsFastLane: Type.Optional(
                      Type.Union([Type.Literal(false), Type.Literal(true)]),
                    ),
                    protectedSourcemaps: Type.Optional(
                      Type.Union([Type.Literal(false), Type.Literal(true)]),
                    ),
                    protectionBypass: Type.Optional(
                      Type.Record(
                        Type.String(),
                        Type.Union([
                          Type.Object({
                            configurationId: Type.String(),
                            createdAt: Type.Number(),
                            createdBy: Type.String(),
                            integrationId: Type.String(),
                            scope: Type.Literal('integration-automation-bypass'),
                          }),
                          Type.Object({
                            createdAt: Type.Number(),
                            createdBy: Type.String(),
                            isEnvVar: Type.Optional(
                              Type.Union([Type.Literal(false), Type.Literal(true)], {
                                description:
                                  'When there was only one bypass, it was automatically set as an env var on deployments. With multiple bypasses, there is always one bypass that is selected as the default, and gets set as an env var on deployments. As this is a new field, undefined means that the bypass is the env var. If there are any automation bypasses, exactly one must be the env var.',
                              }),
                            ),
                            note: Type.Optional(
                              Type.String({
                                description:
                                  'Optional note about the bypass to be displayed in the UI',
                              }),
                            ),
                            scope: Type.Literal('automation-bypass'),
                          }),
                        ]),
                      ),
                    ),
                    protectionConfig: Type.Optional(
                      Type.Object({
                        sandboxUrls: Type.Optional(
                          Type.Object({
                            inheritDeploymentProtection: Type.Optional(
                              Type.Union([Type.Literal(false), Type.Literal(true)]),
                            ),
                          }),
                        ),
                      }),
                    ),
                    resourceConfig: Type.Object(
                      {
                        buildMachineElasticLastUpdated: Type.Optional(Type.Number()),
                        buildMachineElasticReason: Type.Optional(
                          Type.Union([
                            Type.Literal('basic-floor'),
                            Type.Literal('build-timeout-failure'),
                            Type.Literal('enospc-failure'),
                            Type.Literal('enterprise-floor'),
                            Type.Literal('high-peak-disk'),
                            Type.Literal('high-peak-memory'),
                            Type.Literal('long-build-duration'),
                            Type.Literal('oom-failure'),
                            Type.Literal('short-build-duration'),
                            Type.Literal('sustained-high-cpu'),
                          ]),
                        ),
                        buildMachineElasticTransition: Type.Optional(
                          Type.Object({
                            algorithmVersion: Type.String(),
                            at: Type.Number(),
                            direction: Type.Union([
                              Type.Literal('downgrade'),
                              Type.Literal('upgrade'),
                            ]),
                          }),
                        ),
                        buildMachineSelection: Type.Optional(
                          Type.Union([Type.Literal('elastic'), Type.Literal('fixed')]),
                        ),
                        buildQueue: Type.Optional(
                          Type.Object({
                            configuration: Type.Optional(
                              Type.Union([
                                Type.Literal('SKIP_NAMESPACE_QUEUE'),
                                Type.Literal('WAIT_FOR_NAMESPACE_QUEUE'),
                              ]),
                            ),
                          }),
                        ),
                        elasticBuildMachine: Type.Optional(
                          Type.Union([
                            Type.Object(
                              {
                                cores: Type.Literal(4),
                                label: Type.Literal('standard'),
                                memory: Type.Literal(8192),
                              },
                              {
                                description:
                                  'Server-owned Elastic assignment; responses may fall back to the legacy label. Not accepted as input. Memory is measured in MiB.',
                              },
                            ),
                            Type.Object(
                              {
                                cores: Type.Literal(8),
                                label: Type.Literal('enhanced'),
                                memory: Type.Literal(16384),
                              },
                              {
                                description:
                                  'Server-owned Elastic assignment; responses may fall back to the legacy label. Not accepted as input. Memory is measured in MiB.',
                              },
                            ),
                            Type.Object(
                              {
                                cores: Type.Literal(14),
                                label: Type.Literal('14cpu-28gb'),
                                memory: Type.Literal(28672),
                              },
                              {
                                description:
                                  'Server-owned Elastic assignment; responses may fall back to the legacy label. Not accepted as input. Memory is measured in MiB.',
                              },
                            ),
                            Type.Object(
                              {
                                cores: Type.Literal(30),
                                label: Type.Literal('turbo'),
                                memory: Type.Literal(61440),
                              },
                              {
                                description:
                                  'Server-owned Elastic assignment; responses may fall back to the legacy label. Not accepted as input. Memory is measured in MiB.',
                              },
                            ),
                          ]),
                        ),
                        elasticConcurrencyEnabled: Type.Optional(
                          Type.Union([Type.Literal(false), Type.Literal(true)]),
                        ),
                        enableFunctionsBeta: Type.Optional(
                          Type.Union([Type.Literal(false), Type.Literal(true)]),
                        ),
                        fluid: Type.Optional(Type.Union([Type.Literal(false), Type.Literal(true)])),
                        functionDefaultMemoryType: Type.Optional(
                          Type.Union([
                            Type.Literal('performance'),
                            Type.Literal('performance_xl'),
                            Type.Literal('standard'),
                            Type.Literal('standard_legacy'),
                          ]),
                        ),
                        functionDefaultRegions: Type.Array(Type.String()),
                        functionDefaultTimeout: Type.Optional(Type.Number()),
                        functionZeroConfigFailover: Type.Optional(
                          Type.Union([Type.Literal(false), Type.Literal(true)]),
                        ),
                        isNSNBDisabled: Type.Optional(
                          Type.Union([Type.Literal(false), Type.Literal(true)]),
                        ),
                        buildMachineType: Type.Optional(
                          Type.Union([
                            Type.Literal('basic'),
                            Type.Literal('elastic'),
                            Type.Literal('enhanced'),
                            Type.Literal('standard'),
                            Type.Literal('turbo'),
                          ]),
                        ),
                      },
                      {
                        description:
                          'Project resource config returned by the API. `buildMachineType` is a fixed machine type or `elastic`; the active Elastic machine is reported through `elasticBuildMachine`.',
                      },
                    ),
                    rollbackDescription: Type.Optional(
                      Type.Object(
                        {
                          createdAt: Type.Number({
                            description: 'Timestamp of when the rollback was requested.',
                          }),
                          description: Type.String({
                            description:
                              'User-supplied explanation of why they rolled back the project. Limited to 250 characters.',
                          }),
                          principal: Type.Optional(
                            Type.Union([
                              Type.Object(
                                {
                                  type: Type.Literal('user'),
                                  via: Type.Union([
                                    Type.Union([
                                      Type.Object(
                                        {
                                          app: Type.Object({
                                            clientId: Type.Optional(
                                              Type.String({
                                                description:
                                                  'The protocol-facing OAuth client ID. This may differ from {@link id} when Client ID Metadata Documents (CIMD) are used.',
                                              }),
                                            ),
                                            id: Type.String({
                                              description:
                                                'The internal ID of the Vercel App backing this principal.',
                                            }),
                                          }),
                                          type: Type.Literal('app'),
                                        },
                                        {
                                          description:
                                            'Set when a Vercel App or Integration acts on behalf of a {@link User}. Captures user-consented OAuth delegation that the ACL layer may inspect to evaluate scope restrictions. This is NOT for impersonation or token-exchange provenance — those live on `auth.token`, not on the principal.',
                                        },
                                      ),
                                      Type.Object(
                                        {
                                          integration: Type.Object({
                                            configurationId: Type.String(),
                                            integrationId: Type.String(),
                                          }),
                                          type: Type.Literal('integration'),
                                        },
                                        {
                                          description:
                                            'Set when a Vercel App or Integration acts on behalf of a {@link User}. Captures user-consented OAuth delegation that the ACL layer may inspect to evaluate scope restrictions. This is NOT for impersonation or token-exchange provenance — those live on `auth.token`, not on the principal.',
                                        },
                                      ),
                                    ]),
                                    Type.Null(),
                                  ]),
                                  user: Type.Object({ id: Type.String() }),
                                },
                                {
                                  description:
                                    'The principal who rolled back the project. Absent on historical rollbacks where the principal was a user (in this case, see `userId`).',
                                },
                              ),
                              Type.Object(
                                {
                                  project: Type.Object({ id: Type.String() }),
                                  type: Type.Literal('project'),
                                },
                                {
                                  description:
                                    'The principal who rolled back the project. Absent on historical rollbacks where the principal was a user (in this case, see `userId`).',
                                },
                              ),
                              Type.Object(
                                {
                                  app: Type.Object({
                                    clientId: Type.Optional(
                                      Type.String({
                                        description:
                                          'The protocol-facing OAuth client ID. This may differ from {@link id} when Client ID Metadata Documents (CIMD) are used.',
                                      }),
                                    ),
                                    id: Type.String({
                                      description:
                                        'The internal ID of the Vercel App backing this principal.',
                                    }),
                                  }),
                                  type: Type.Literal('app'),
                                },
                                {
                                  description:
                                    'The principal who rolled back the project. Absent on historical rollbacks where the principal was a user (in this case, see `userId`).',
                                },
                              ),
                              Type.Object(
                                {
                                  integration: Type.Object({
                                    configurationId: Type.String(),
                                    integrationId: Type.String(),
                                  }),
                                  type: Type.Literal('integration'),
                                },
                                {
                                  description:
                                    'The principal who rolled back the project. Absent on historical rollbacks where the principal was a user (in this case, see `userId`).',
                                },
                              ),
                              Type.Object(
                                { type: Type.Literal('system') },
                                {
                                  description:
                                    'The principal who rolled back the project. Absent on historical rollbacks where the principal was a user (in this case, see `userId`).',
                                },
                              ),
                            ]),
                          ),
                          userId: Type.Optional(
                            Type.String({
                              description:
                                'The ID of the user who rolled back the project, when the principal was a user.',
                            }),
                          ),
                          username: Type.Optional(
                            Type.String({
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
                    rollingRelease: Type.Optional(
                      Type.Union([
                        Type.Object(
                          {
                            canaryResponseHeader: Type.Optional(
                              Type.Union([Type.Literal(false), Type.Literal(true)], {
                                description:
                                  'Whether the request served by a canary deployment should return a header indicating a canary was served. Defaults to `false` when omitted.',
                                examples: [false],
                              }),
                            ),
                            stages: Type.Optional(
                              Type.Union([
                                Type.Array(
                                  Type.Object(
                                    {
                                      duration: Type.Optional(
                                        Type.Number({
                                          description:
                                            'Duration in minutes for automatic advancement to the next stage',
                                          examples: [600],
                                        }),
                                      ),
                                      linearShift: Type.Optional(
                                        Type.Union([Type.Literal(false), Type.Literal(true)], {
                                          description:
                                            'Whether to linearly shift traffic over the duration of this stage',
                                          examples: [false],
                                        }),
                                      ),
                                      requireApproval: Type.Optional(
                                        Type.Union([Type.Literal(false), Type.Literal(true)], {
                                          description:
                                            'Whether or not this stage requires manual approval to proceed',
                                          examples: [false],
                                        }),
                                      ),
                                      targetPercentage: Type.Number({
                                        description:
                                          'The percentage of traffic to serve to the canary deployment (0-100)',
                                        examples: [25],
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
                                Type.Null(),
                              ]),
                            ),
                            target: Type.String({
                              description:
                                'The environment that the release targets, currently only supports production. Adding in case we want to configure with alias groups or custom environments.',
                              examples: ['production'],
                            }),
                          },
                          {
                            description:
                              'Project-level rolling release configuration that defines how deployments should be gradually rolled out',
                          },
                        ),
                        Type.Null(),
                      ]),
                    ),
                    rootDirectory: Type.Optional(Type.Union([Type.String(), Type.Null()])),
                    sandbox: Type.Optional(
                      Type.Object({
                        failoverRegions: Type.Optional(
                          Type.Array(
                            Type.Union([
                              Type.Literal('arn1'),
                              Type.Literal('bom1'),
                              Type.Literal('cdg1'),
                              Type.Literal('cle1'),
                              Type.Literal('cpt1'),
                              Type.Literal('dub1'),
                              Type.Literal('fra1'),
                              Type.Literal('gru1'),
                              Type.Literal('hkg1'),
                              Type.Literal('hnd1'),
                              Type.Literal('iad1'),
                              Type.Literal('icn1'),
                              Type.Literal('kix1'),
                              Type.Literal('lhr1'),
                              Type.Literal('pdx1'),
                              Type.Literal('sfo1'),
                              Type.Literal('sin1'),
                              Type.Literal('syd1'),
                              Type.Literal('yul1'),
                            ]),
                          ),
                        ),
                        region: Type.Optional(
                          Type.Union([
                            Type.Literal('arn1'),
                            Type.Literal('bom1'),
                            Type.Literal('cdg1'),
                            Type.Literal('cle1'),
                            Type.Literal('cpt1'),
                            Type.Literal('dub1'),
                            Type.Literal('fra1'),
                            Type.Literal('gru1'),
                            Type.Literal('hkg1'),
                            Type.Literal('hnd1'),
                            Type.Literal('iad1'),
                            Type.Literal('icn1'),
                            Type.Literal('kix1'),
                            Type.Literal('lhr1'),
                            Type.Literal('pdx1'),
                            Type.Literal('sfo1'),
                            Type.Literal('sin1'),
                            Type.Literal('syd1'),
                            Type.Literal('yul1'),
                          ]),
                        ),
                      }),
                    ),
                    security: Type.Optional(
                      Type.Object({
                        attackModeActiveUntil: Type.Optional(
                          Type.Union([Type.Number(), Type.Null()]),
                        ),
                        attackModeEnabled: Type.Optional(
                          Type.Union([Type.Literal(false), Type.Literal(true)]),
                        ),
                        attackModeUpdatedAt: Type.Optional(Type.Number()),
                        botIdEnabled: Type.Optional(
                          Type.Union([Type.Literal(false), Type.Literal(true)]),
                        ),
                        firewallBypassIps: Type.Optional(Type.Array(Type.String())),
                        firewallConfigVersion: Type.Optional(Type.Number()),
                        firewallEnabled: Type.Optional(
                          Type.Union([Type.Literal(false), Type.Literal(true)]),
                        ),
                        firewallSeawallEnabled: Type.Optional(
                          Type.Union([Type.Literal(false), Type.Literal(true)]),
                        ),
                        firewallUpdatedAt: Type.Optional(Type.Number()),
                        ja3Enabled: Type.Optional(
                          Type.Union([Type.Literal(false), Type.Literal(true)]),
                        ),
                        ja4Enabled: Type.Optional(
                          Type.Union([Type.Literal(false), Type.Literal(true)]),
                        ),
                        log_headers: Type.Optional(
                          Type.Union([Type.Array(Type.String()), Type.Literal('*')]),
                        ),
                        managedRules: Type.Optional(
                          Type.Union([
                            Type.Object({
                              ai_bots: Type.Object({
                                action: Type.Optional(
                                  Type.Union([
                                    Type.Literal('challenge'),
                                    Type.Literal('deny'),
                                    Type.Literal('log'),
                                  ]),
                                ),
                                active: Type.Union([Type.Literal(false), Type.Literal(true)]),
                              }),
                              bot_filter: Type.Object({
                                action: Type.Optional(
                                  Type.Union([
                                    Type.Literal('challenge'),
                                    Type.Literal('deny'),
                                    Type.Literal('log'),
                                  ]),
                                ),
                                active: Type.Union([Type.Literal(false), Type.Literal(true)]),
                              }),
                              owasp: Type.Object({
                                action: Type.Optional(
                                  Type.Union([
                                    Type.Literal('challenge'),
                                    Type.Literal('deny'),
                                    Type.Literal('log'),
                                  ]),
                                ),
                                active: Type.Union([Type.Literal(false), Type.Literal(true)]),
                              }),
                              traffic_sources: Type.Object({
                                action: Type.Optional(
                                  Type.Union([
                                    Type.Literal('challenge'),
                                    Type.Literal('deny'),
                                    Type.Literal('log'),
                                  ]),
                                ),
                                active: Type.Union([Type.Literal(false), Type.Literal(true)]),
                              }),
                              vercel_ruleset: Type.Object({
                                action: Type.Optional(
                                  Type.Union([
                                    Type.Literal('challenge'),
                                    Type.Literal('deny'),
                                    Type.Literal('log'),
                                  ]),
                                ),
                                active: Type.Union([Type.Literal(false), Type.Literal(true)]),
                              }),
                            }),
                            Type.Null(),
                          ]),
                        ),
                        pageIntegrityEnabled: Type.Optional(
                          Type.Union([Type.Literal(false), Type.Literal(true)], {
                            description:
                              'Whether Page Integrity is enabled for this project. Used by the metadata service to gate DynamoDB lookups against the page-integrity-inventory table.',
                          }),
                        ),
                        rulesets: Type.Optional(
                          Type.Record(
                            Type.String(),
                            Type.Object({
                              action: Type.Union([
                                Type.Literal('allow'),
                                Type.Literal('bypass'),
                                Type.Literal('challenge'),
                                Type.Literal('deny'),
                                Type.Literal('log'),
                                Type.Literal('rate_limit'),
                                Type.Literal('redirect'),
                              ]),
                              actionDuration: Type.Optional(
                                Type.Union([Type.String(), Type.Null()]),
                              ),
                              bypassSystem: Type.Optional(
                                Type.Union([
                                  Type.Union([Type.Literal(false), Type.Literal(true)]),
                                  Type.Null(),
                                ]),
                              ),
                              logHeaders: Type.Optional(
                                Type.Union([Type.Array(Type.String()), Type.Literal('*')]),
                              ),
                              rateLimit: Type.Optional(
                                Type.Union([
                                  Type.Object({
                                    action: Type.Optional(
                                      Type.Union([
                                        Type.Union([
                                          Type.Literal('challenge'),
                                          Type.Literal('deny'),
                                          Type.Literal('log'),
                                          Type.Literal('rate_limit'),
                                        ]),
                                        Type.Null(),
                                      ]),
                                    ),
                                    algo: Type.Union([
                                      Type.Literal('fixed_window'),
                                      Type.Literal('token_bucket'),
                                    ]),
                                    keys: Type.Array(Type.String()),
                                    limit: Type.Number(),
                                    window: Type.Number(),
                                  }),
                                  Type.Null(),
                                ]),
                              ),
                              redirect: Type.Optional(
                                Type.Union([
                                  Type.Object({
                                    location: Type.String(),
                                    permanent: Type.Union([
                                      Type.Literal(false),
                                      Type.Literal(true),
                                    ]),
                                  }),
                                  Type.Null(),
                                ]),
                              ),
                            }),
                          ),
                        ),
                      }),
                    ),
                    serverlessFunctionZeroConfigFailover: Type.Optional(
                      Type.Union([Type.Literal(false), Type.Literal(true)]),
                    ),
                    services: Type.Optional(
                      Type.Array(
                        Type.Object({
                          framework: Type.Optional(
                            Type.Union(
                              [
                                Type.Literal('actix-web'),
                                Type.Literal('angular'),
                                Type.Literal('ash'),
                                Type.Literal('astro'),
                                Type.Literal('axum'),
                                Type.Literal('blitzjs'),
                                Type.Literal('brunch'),
                                Type.Literal('bun'),
                                Type.Literal('container'),
                                Type.Literal('create-react-app'),
                                Type.Literal('django'),
                                Type.Literal('docusaurus'),
                                Type.Literal('docusaurus-2'),
                                Type.Literal('dojo'),
                                Type.Literal('eleventy'),
                                Type.Literal('elysia'),
                                Type.Literal('ember'),
                                Type.Literal('eve'),
                                Type.Literal('express'),
                                Type.Literal('factory-eve'),
                                Type.Literal('fastapi'),
                                Type.Literal('fasthtml'),
                                Type.Literal('fastify'),
                                Type.Literal('flask'),
                                Type.Literal('gatsby'),
                                Type.Literal('go'),
                                Type.Literal('gridsome'),
                                Type.Literal('h3'),
                                Type.Literal('hexo'),
                                Type.Literal('hono'),
                                Type.Literal('hugo'),
                                Type.Literal('hydrogen'),
                                Type.Literal('ionic-angular'),
                                Type.Literal('ionic-react'),
                                Type.Literal('jekyll'),
                                Type.Literal('koa'),
                                Type.Literal('mastra'),
                                Type.Literal('middleman'),
                                Type.Literal('nestjs'),
                                Type.Literal('nextjs'),
                                Type.Literal('nitro'),
                                Type.Literal('node'),
                                Type.Literal('nuxtjs'),
                                Type.Literal('parcel'),
                                Type.Literal('polymer'),
                                Type.Literal('preact'),
                                Type.Literal('python'),
                                Type.Literal('react-router'),
                                Type.Literal('redwoodjs'),
                                Type.Literal('remix'),
                                Type.Literal('ruby'),
                                Type.Literal('rust'),
                                Type.Literal('saber'),
                                Type.Literal('sanity'),
                                Type.Literal('sanity-v2'),
                                Type.Literal('sapper'),
                                Type.Literal('scully'),
                                Type.Literal('services'),
                                Type.Literal('solidstart'),
                                Type.Literal('solidstart-1'),
                                Type.Literal('stencil'),
                                Type.Literal('storybook'),
                                Type.Literal('svelte'),
                                Type.Literal('sveltekit'),
                                Type.Literal('sveltekit-1'),
                                Type.Literal('tanstack-start'),
                                Type.Literal('tanstack-start-lovable'),
                                Type.Literal('umijs'),
                                Type.Literal('vite'),
                                Type.Literal('vitepress'),
                                Type.Literal('vue'),
                                Type.Literal('vuepress'),
                                Type.Literal('xmcp'),
                                Type.Literal('zola'),
                              ],
                              {
                                description:
                                  'Framework slug, when the service has one (omitted otherwise).',
                              },
                            ),
                          ),
                          runtime: Type.Optional(
                            Type.String({
                              description:
                                "Generic runtime, e.g. 'node' | 'python' | 'go' | 'ruby' | 'rust' (Service.runtime). Omitted for static builds.",
                            }),
                          ),
                          serviceName: Type.String({
                            description: 'Service name from the deployment (Service.name).',
                          }),
                          serviceType: Type.Optional(
                            Type.Union(
                              [
                                Type.Literal('cron'),
                                Type.Literal('job'),
                                Type.Literal('web'),
                                Type.Literal('worker'),
                              ],
                              {
                                description:
                                  'Service kind (Service.type). Omitted for schemas that do not define one.',
                              },
                            ),
                          ),
                        }),
                      ),
                    ),
                    skewProtectionAllowedDomains: Type.Optional(Type.Array(Type.String())),
                    skewProtectionBoundaryAt: Type.Optional(Type.Number()),
                    skewProtectionMaxAge: Type.Optional(Type.Number()),
                    skipGitConnectDuringLink: Type.Optional(
                      Type.Union([Type.Literal(false), Type.Literal(true)]),
                    ),
                    sourceFilesOutsideRootDirectory: Type.Optional(
                      Type.Union([Type.Literal(false), Type.Literal(true)]),
                    ),
                    speedInsights: Type.Optional(
                      Type.Object({
                        canceledAt: Type.Optional(Type.Number()),
                        dataReceivedAt: Type.Optional(
                          Type.Number({
                            description:
                              'When the first free (not Speed Insights Plus) production data point was observed, in ms. Set once by subscriber-analytics-events; projects that already had data before this field shipped get it backfilled on their next batch, so it reads "first free data point observed", not necessarily "first ever".',
                          }),
                        ),
                        disabledAt: Type.Optional(Type.Number()),
                        enabledAt: Type.Optional(Type.Number()),
                        hasData: Type.Optional(
                          Type.Union([Type.Literal(false), Type.Literal(true)]),
                        ),
                        id: Type.String(),
                        paidAt: Type.Optional(Type.Number()),
                      }),
                    ),
                    ssoProtection: Type.Optional(
                      Type.Union([
                        Type.Object({
                          april2026SecurityIncidentMigrationAppliedFrom: Type.Optional(
                            Type.Union([
                              Type.Union([
                                Type.Literal('all'),
                                Type.Literal('all_except_custom_domains'),
                                Type.Literal('preview'),
                                Type.Literal('prod_deployment_urls_and_all_previews'),
                              ]),
                              Type.Null(),
                            ]),
                          ),
                          cve55182MigrationAppliedFrom: Type.Optional(
                            Type.Union([
                              Type.Union([
                                Type.Literal('all'),
                                Type.Literal('all_except_custom_domains'),
                                Type.Literal('preview'),
                                Type.Literal('prod_deployment_urls_and_all_previews'),
                              ]),
                              Type.Null(),
                            ]),
                          ),
                          deploymentType: Type.Union([
                            Type.Literal('all'),
                            Type.Literal('all_except_custom_domains'),
                            Type.Literal('preview'),
                            Type.Literal('prod_deployment_urls_and_all_previews'),
                          ]),
                        }),
                        Type.Null(),
                      ]),
                    ),
                    staticIps: Type.Optional(
                      Type.Object({
                        builds: Type.Union([Type.Literal(false), Type.Literal(true)]),
                        enabled: Type.Union([Type.Literal(false), Type.Literal(true)]),
                        regions: Type.Array(Type.String()),
                      }),
                    ),
                    targets: Type.Optional(
                      Type.Record(
                        Type.String(),
                        Type.Union([
                          Type.Object({
                            alias: Type.Optional(Type.Array(Type.String())),
                            aliasAssigned: Type.Optional(
                              Type.Union([
                                Type.Union([
                                  Type.Number(),
                                  Type.Union([Type.Literal(false), Type.Literal(true)]),
                                ]),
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
                            branchMatcher: Type.Optional(
                              Type.Object({
                                pattern: Type.String({
                                  description: 'The pattern to match against branch names',
                                }),
                                type: Type.Union(
                                  [
                                    Type.Literal('endsWith'),
                                    Type.Literal('equals'),
                                    Type.Literal('startsWith'),
                                  ],
                                  { description: 'The type of matching to perform' },
                                ),
                              }),
                            ),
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
                                Type.Literal('canceled'),
                                Type.Literal('failed'),
                                Type.Literal('skipped'),
                                Type.Literal('succeeded'),
                              ]),
                            ),
                            checksState: Type.Optional(
                              Type.Union([
                                Type.Literal('completed'),
                                Type.Literal('registered'),
                                Type.Literal('running'),
                              ]),
                            ),
                            connectBuildsEnabled: Type.Optional(
                              Type.Union([Type.Literal(false), Type.Literal(true)]),
                            ),
                            connectConfigurationId: Type.Optional(Type.String()),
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
                            deletedAt: Type.Optional(Type.Number()),
                            deploymentHostname: Type.String(),
                            forced: Type.Optional(
                              Type.Union([Type.Literal(false), Type.Literal(true)]),
                            ),
                            id: Type.String(),
                            meta: Type.Optional(Type.Record(Type.String(), Type.String())),
                            monorepoManager: Type.Optional(
                              Type.Union([Type.String(), Type.Null()]),
                            ),
                            name: Type.String(),
                            oidcTokenClaims: Type.Optional(
                              Type.Object({
                                aud: Type.String(),
                                custom_environment_id: Type.Optional(Type.String()),
                                deployment_id: Type.Optional(Type.String()),
                                environment: Type.String(),
                                iss: Type.String(),
                                mfe_group_ids: Type.Optional(Type.Array(Type.String())),
                                owner: Type.String(),
                                owner_id: Type.String(),
                                plan: Type.Optional(Type.String()),
                                project: Type.String(),
                                project_id: Type.String(),
                                scope: Type.String(),
                                sub: Type.String(),
                              }),
                            ),
                            plan: Type.Union([
                              Type.Literal('enterprise'),
                              Type.Literal('hobby'),
                              Type.Literal('pro'),
                            ]),
                            previewCommentsEnabled: Type.Optional(
                              Type.Union([Type.Literal(false), Type.Literal(true)], {
                                description:
                                  'Whether or not preview comments are enabled for the deployment',
                                examples: [false],
                              }),
                            ),
                            private: Type.Union([Type.Literal(false), Type.Literal(true)]),
                            readyAt: Type.Optional(Type.Number()),
                            readyState: Type.Union([
                              Type.Literal('BLOCKED'),
                              Type.Literal('BUILDING'),
                              Type.Literal('CANCELED'),
                              Type.Literal('ERROR'),
                              Type.Literal('INITIALIZING'),
                              Type.Literal('QUEUED'),
                              Type.Literal('READY'),
                            ]),
                            readySubstate: Type.Optional(
                              Type.Union([
                                Type.Literal('PROMOTED'),
                                Type.Literal('ROLLING'),
                                Type.Literal('STAGED'),
                              ]),
                            ),
                            requestedAt: Type.Optional(Type.Number()),
                            target: Type.Optional(Type.Union([Type.String(), Type.Null()])),
                            teamId: Type.Optional(Type.Union([Type.String(), Type.Null()])),
                            type: Type.Literal('LAMBDAS'),
                            url: Type.String(),
                            userId: Type.Optional(
                              Type.String({
                                description:
                                  'Present for user creators; omitted for app/integration/system creators.',
                              }),
                            ),
                            withCache: Type.Optional(
                              Type.Union([Type.Literal(false), Type.Literal(true)]),
                            ),
                          }),
                          Type.Null(),
                        ]),
                      ),
                    ),
                    tier: Type.Optional(
                      Type.Union([Type.Literal('critical'), Type.Literal('priority')]),
                    ),
                    tracing: Type.Optional(
                      Type.Object({
                        domains: Type.Optional(Type.String()),
                        ignorePaths: Type.Optional(Type.Array(Type.String())),
                        samplingRules: Type.Optional(
                          Type.Array(
                            Type.Object({
                              destination: Type.Optional(
                                Type.Union([Type.Literal('external'), Type.Literal('internal')], {
                                  description:
                                    "Which tracing destination this rule applies to. `internal` is the hidden Vercel production-tracing drain (internal delivery); `external` is any customer-configured drain. Derived from the owning drain's delivery type when project tracing is computed; absent on configs persisted before this field existed.",
                                }),
                              ),
                              env: Type.Optional(
                                Type.Union([Type.Literal('preview'), Type.Literal('production')]),
                              ),
                              rate: Type.Number(),
                              requestPath: Type.Optional(Type.String()),
                            }),
                          ),
                        ),
                      }),
                    ),
                    transferCompletedAt: Type.Optional(Type.Number()),
                    transferredFromAccountId: Type.Optional(Type.String()),
                    transferStartedAt: Type.Optional(Type.Number()),
                    transferToAccountId: Type.Optional(Type.String()),
                    trustedIps: Type.Optional(
                      Type.Union([
                        Type.Union([
                          Type.Object({
                            addresses: Type.Array(
                              Type.Object({
                                note: Type.Optional(Type.String()),
                                value: Type.String(),
                              }),
                            ),
                            deploymentType: Type.Union([
                              Type.Literal('all'),
                              Type.Literal('all_except_custom_domains'),
                              Type.Literal('preview'),
                              Type.Literal('prod_deployment_urls_and_all_previews'),
                              Type.Literal('production'),
                            ]),
                            protectionMode: Type.Union([
                              Type.Literal('additional'),
                              Type.Literal('exclusive'),
                            ]),
                          }),
                          Type.Object({
                            deploymentType: Type.Union([
                              Type.Literal('all'),
                              Type.Literal('all_except_custom_domains'),
                              Type.Literal('preview'),
                              Type.Literal('prod_deployment_urls_and_all_previews'),
                              Type.Literal('production'),
                            ]),
                          }),
                        ]),
                        Type.Null(),
                      ]),
                    ),
                    trustedSources: Type.Optional(
                      Type.Union([
                        Type.Object({
                          enableVercelCiSameRepository: Type.Optional(
                            Type.Union([Type.Literal(false), Type.Literal(true)], {
                              description:
                                "Allow same-team Vercel CI access to preview and production deployments built from the CI run's repository, using the deployment source rather than the current project repository link. Defaults to enabled when not stored; omitted or null Trusted Sources updates preserve the stored value.",
                            }),
                          ),
                          oidcProviders: Type.Optional(
                            Type.Record(
                              Type.String(),
                              Type.Array(
                                Type.Object({
                                  to: Type.Union([
                                    Type.Object(
                                      {
                                        preset: Type.Optional(Type.Literal('all-custom')),
                                        slugs: Type.Array(Type.String(), {
                                          description:
                                            'System environment slugs (`production`, `preview`) and/or custom environment slugs defined on the referenced project.',
                                        }),
                                      },
                                      {
                                        description:
                                          'The target envs on the current project that may be accessed.',
                                      },
                                    ),
                                    Type.Object(
                                      {
                                        preset: Type.Literal('all-custom'),
                                        slugs: Type.Optional(
                                          Type.Array(Type.String(), {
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
                                  claims: Type.Record(Type.String(), Type.Array(Type.String())),
                                  label: Type.Optional(Type.String()),
                                }),
                              ),
                            ),
                          ),
                          projects: Type.Optional(
                            Type.Record(
                              Type.String(),
                              Type.Object({
                                customAllow: Type.Optional(
                                  Type.Array(
                                    Type.Object(
                                      {
                                        from: Type.Union([
                                          Type.Object(
                                            {
                                              preset: Type.Optional(Type.Literal('all-custom')),
                                              slugs: Type.Array(Type.String(), {
                                                description:
                                                  'System environment slugs (`production`, `preview`) and/or custom environment slugs defined on the referenced project.',
                                              }),
                                            },
                                            {
                                              description:
                                                'The source envs on the trusted project that are allowed to access `to`.',
                                            },
                                          ),
                                          Type.Object(
                                            {
                                              preset: Type.Literal('all-custom'),
                                              slugs: Type.Optional(
                                                Type.Array(Type.String(), {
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
                                        to: Type.Union([
                                          Type.Object(
                                            {
                                              preset: Type.Optional(Type.Literal('all-custom')),
                                              slugs: Type.Array(Type.String(), {
                                                description:
                                                  'System environment slugs (`production`, `preview`) and/or custom environment slugs defined on the referenced project.',
                                              }),
                                            },
                                            {
                                              description:
                                                'The target envs on the current project that may be accessed.',
                                            },
                                          ),
                                          Type.Object(
                                            {
                                              preset: Type.Literal('all-custom'),
                                              slugs: Type.Optional(
                                                Type.Array(Type.String(), {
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
                                label: Type.Optional(Type.String()),
                              }),
                            ),
                          ),
                        }),
                        Type.Null(),
                      ]),
                    ),
                    updatedAt: Type.Optional(Type.Number()),
                    usageStatus: Type.Optional(
                      Type.Object({
                        bypassThrottleUntil: Type.Optional(
                          Type.Number({
                            description:
                              'Timestamp until which throttling is bypassed (project pays list rates for overage).',
                          }),
                        ),
                        exceededAllowanceUntil: Type.Optional(
                          Type.Number({
                            description:
                              'Timestamp until which the project has exceeded its CDN allowance.',
                          }),
                        ),
                        kind: Type.Literal('flat', {
                          description: "Billing mode. Always 'flat' for flat-rate projects.",
                        }),
                        teamThrottled: Type.Optional(
                          Type.Union([Type.Literal(false), Type.Literal(true)], {
                            description:
                              'Synced from `team.billing.usageStatus.throttled`. When `true`, the team has throttled all of its projects regardless of `throttled`. The effective throttle the CDN enforces is `throttled || teamThrottled`.',
                          }),
                        ),
                        throttled: Type.Optional(
                          Type.Union([Type.Literal(false), Type.Literal(true)], {
                            description:
                              'Per-project throttle, set explicitly for this project (e.g. via the per-project Flat Rate CDN endpoint).',
                          }),
                        ),
                      }),
                    ),
                    v0: Type.Optional(Type.Union([Type.Literal(false), Type.Literal(true)])),
                    v0Created: Type.Optional(Type.Union([Type.Literal(false), Type.Literal(true)])),
                    vercelFlags: Type.Optional(
                      Type.Object({
                        enabledAt: Type.Optional(
                          Type.Number({
                            description:
                              "When Flags were enabled for the project, taken from the Flags settings row's `createdAt`. Recorded by `@api/api-feature-flags` on flags sync.",
                          }),
                        ),
                      }),
                    ),
                    webAnalytics: Type.Optional(
                      Type.Object({
                        canceledAt: Type.Optional(Type.Number()),
                        disabledAt: Type.Optional(Type.Number()),
                        enabledAt: Type.Optional(Type.Number()),
                        hasData: Type.Optional(Type.Literal(true)),
                        id: Type.String(),
                      }),
                    ),
                  }),
                ),
              ),
            },
          },
        },
        '400': {
          description:
            "One of the provided values in the request body is invalid.\nOne of the provided values in the request query is invalid.\nTrusted IPs is only accessible for enterprise customers. This plan gate runs before the ACL check below on purpose: it depends only on the team's billing plan, so it can reject unsupported plans deterministically. `auth.can` resolves team membership (a DynamoDB lookup) and rejecting here first avoids depending on that external read for a request that is invalid regardless of authorization.",
        },
        '401': { description: 'The request is not authorized.' },
        '402': {
          description:
            'The account is missing a payment so payment method must be updated\nPro customers are allowed to deploy Serverless Functions to up to `proMaxRegions` regions, or if the project was created before the limit was introduced.\nDeploying to Serverless Functions to multiple regions requires a plan update',
        },
        '403': { description: 'You do not have permission to access this resource.' },
        '404': { description: '' },
        '409': {
          description:
            'The provided name for the project is already being used\nThe project is currently being transferred.',
        },
        '410': { description: '' },
        '428': { description: '' },
        '500': { description: '' },
        '503': { description: '' },
      },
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
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          teamId: Type.Optional(Type.String({ examples: ['team_1a2b3c4d5e6f7g8h9i0j1k2l'] })),
          slug: Type.Optional(Type.String({ examples: ['my-team-url-slug'] })),
        }),
      ),
    ),
    validator(
      'json',
      toStandardSchemaV1(
        Type.Object(
          {
            autoExposeSystemEnvs: Type.Optional(Type.Boolean()),
            autoAssignCustomDomains: Type.Optional(Type.Boolean()),
            autoAssignCustomDomainsUpdatedBy: Type.Optional(Type.String()),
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
            customerSupportCodeVisibility: Type.Optional(
              Type.Boolean({
                description:
                  'Specifies whether customer support can see git source for a deployment',
              }),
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
            framework: Type.Optional(
              Type.Union([
                Type.Union(
                  [
                    Type.Literal('container'),
                    Type.Literal('blitzjs'),
                    Type.Literal('nextjs'),
                    Type.Literal('gatsby'),
                    Type.Literal('remix'),
                    Type.Literal('react-router'),
                    Type.Literal('astro'),
                    Type.Literal('hexo'),
                    Type.Literal('eleventy'),
                    Type.Literal('docusaurus-2'),
                    Type.Literal('docusaurus'),
                    Type.Literal('preact'),
                    Type.Literal('solidstart-1'),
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
                    Type.Literal('tanstack-start'),
                    Type.Literal('tanstack-start-lovable'),
                    Type.Literal('vitepress'),
                    Type.Literal('vuepress'),
                    Type.Literal('parcel'),
                    Type.Literal('fastapi'),
                    Type.Literal('flask'),
                    Type.Literal('fasthtml'),
                    Type.Literal('django'),
                    Type.Literal('ash'),
                    Type.Literal('factory-eve'),
                    Type.Literal('eve'),
                    Type.Literal('sanity'),
                    Type.Literal('sanity-v2'),
                    Type.Literal('storybook'),
                    Type.Literal('nitro'),
                    Type.Literal('hono'),
                    Type.Literal('express'),
                    Type.Literal('h3'),
                    Type.Literal('koa'),
                    Type.Literal('nestjs'),
                    Type.Literal('elysia'),
                    Type.Literal('fastify'),
                    Type.Literal('xmcp'),
                    Type.Literal('python'),
                    Type.Literal('ruby'),
                    Type.Literal('rust'),
                    Type.Literal('axum'),
                    Type.Literal('actix-web'),
                    Type.Literal('bun'),
                    Type.Literal('node'),
                    Type.Literal('go'),
                    Type.Literal('services'),
                    Type.Literal('mastra'),
                  ],
                  {
                    description:
                      'The framework for this project. If you do not send this field, the project keeps its current framework. If you send `null`, the project uses the \\"Other\\" preset and Vercel does not detect the framework.',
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
            gitLFS: Type.Optional(
              Type.Boolean({
                description: 'Specifies whether Git LFS is enabled for this project.',
              }),
            ),
            protectedSourcemaps: Type.Optional(
              Type.Boolean({
                description:
                  'Specifies whether sourcemaps are protected and require authentication to access.',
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
                maxLength: 100,
                description: 'The desired name for the project',
                examples: ['a-project-name'],
              }),
            ),
            nodeVersion: Type.Optional(
              Type.Union([
                Type.Literal('26.x'),
                Type.Literal('24.x'),
                Type.Literal('22.x'),
                Type.Literal('20.x'),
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
            previewDeploymentsDisabled: Type.Optional(
              Type.Union([
                Type.Boolean({
                  description:
                    'Specifies whether preview deployments are disabled for this project.',
                }),
                Type.Null(),
              ]),
            ),
            previewDeploymentSuffix: Type.Optional(
              Type.Union([
                Type.String({
                  maxLength: 253,
                  description:
                    'Custom domain suffix for preview deployments. Takes precedence over team-level suffix. Must be a domain owned by the team.',
                }),
                Type.Null(),
              ]),
            ),
            resourceConfig: Type.Optional(
              Type.Object(
                {
                  buildMachineType: Type.Optional(
                    Type.Union([
                      Type.Null(),
                      Type.Literal('standard'),
                      Type.Literal('basic'),
                      Type.Literal('enhanced'),
                      Type.Literal('turbo'),
                      Type.Literal('elastic'),
                    ]),
                  ),
                  buildMachineSelection: Type.Optional(
                    Type.Union([Type.Literal('elastic'), Type.Literal('fixed')]),
                  ),
                  buildQueue: Type.Optional(
                    Type.Object({
                      configuration: Type.Optional(
                        Type.Union([
                          Type.Literal('SKIP_NAMESPACE_QUEUE'),
                          Type.Literal('WAIT_FOR_NAMESPACE_QUEUE'),
                        ]),
                      ),
                    }),
                  ),
                  fluid: Type.Optional(Type.Boolean()),
                  functionDefaultRegions: Type.Optional(
                    Type.Array(Type.String({ maxLength: 4 }), {
                      minItems: 1,
                      uniqueItems: true,
                      description: 'The regions to deploy Vercel Functions to for this project',
                    }),
                  ),
                  functionDefaultTimeout: Type.Optional(Type.Number({ minimum: 1, maximum: 900 })),
                  functionDefaultMemoryType: Type.Optional(
                    Type.Union([
                      Type.Literal('standard_legacy'),
                      Type.Literal('standard'),
                      Type.Literal('performance'),
                      Type.Literal('performance_xl'),
                    ]),
                  ),
                  functionZeroConfigFailover: Type.Optional(
                    Type.Union([Type.Boolean()], {
                      description:
                        'Specifies whether Zero Config Failover is enabled for this project.',
                    }),
                  ),
                  elasticConcurrencyEnabled: Type.Optional(Type.Boolean()),
                  buildMachineElasticLastUpdated: Type.Optional(Type.Number()),
                  buildMachineElasticReason: Type.Optional(
                    Type.Union([
                      Type.Literal('oom-failure'),
                      Type.Literal('enospc-failure'),
                      Type.Literal('build-timeout-failure'),
                      Type.Literal('basic-floor'),
                      Type.Literal('high-peak-memory'),
                      Type.Literal('sustained-high-cpu'),
                      Type.Literal('high-peak-disk'),
                      Type.Literal('long-build-duration'),
                      Type.Literal('short-build-duration'),
                      Type.Literal('enterprise-floor'),
                    ]),
                  ),
                  buildMachineElasticTransition: Type.Optional(
                    Type.Object(
                      {
                        at: Type.Number(),
                        direction: Type.Union([Type.Literal('upgrade'), Type.Literal('downgrade')]),
                        algorithmVersion: Type.String(),
                      },
                      { additionalProperties: false },
                    ),
                  ),
                  isNSNBDisabled: Type.Optional(Type.Boolean()),
                  enableFunctionsBeta: Type.Optional(Type.Boolean()),
                },
                {
                  additionalProperties: false,
                  description: 'Specifies resource override configuration for the project',
                },
              ),
            ),
            publicSource: Type.Optional(
              Type.Union([
                Type.Boolean({
                  description: 'Deprecated. Accepted for backwards compatibility but ignored.',
                  deprecated: true,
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
            serverlessFunctionZeroConfigFailover: Type.Optional(
              Type.Union([Type.Boolean()], {
                description: 'Specifies whether Zero Config Failover is enabled for this project.',
              }),
            ),
            skewProtectionBoundaryAt: Type.Optional(
              Type.Integer({
                minimum: 0,
                description:
                  'Deployments created before this absolute datetime have Skew Protection disabled. Value is in milliseconds since epoch to match \\"createdAt\\" fields.',
              }),
            ),
            skewProtectionMaxAge: Type.Optional(
              Type.Integer({
                minimum: 0,
                description:
                  'Deployments created before this rolling window have Skew Protection disabled. Value is in seconds to match \\"revalidate\\" fields.',
              }),
            ),
            skewProtectionAllowedDomains: Type.Optional(
              Type.Array(Type.String({ maxLength: 254 }), {
                maxItems: 12,
                description:
                  'Cross-site domains allowed to fetch skew-protected assets (hostnames, optionally with leading wildcard like *.example.com).',
              }),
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
            enablePreviewFeedback: Type.Optional(
              Type.Union([
                Type.Boolean({ description: 'Opt-in to preview toolbar on the project level' }),
                Type.Null(),
              ]),
            ),
            enableProductionFeedback: Type.Optional(
              Type.Union([
                Type.Boolean({ description: 'Opt-in to production toolbar on the project level' }),
                Type.Null(),
              ]),
            ),
            enableAffectedProjectsDeployments: Type.Optional(
              Type.Boolean({
                description:
                  'Opt-in to skip deployments when there are no changes to the root directory and its dependencies',
              }),
            ),
            enableExternalRewriteCaching: Type.Optional(
              Type.Boolean({
                description:
                  'Specifies whether external rewrite caching is enabled for this project.',
              }),
            ),
            staticIps: Type.Optional(
              Type.Object(
                { enabled: Type.Boolean({ description: 'Opt-in to Static IPs for this project' }) },
                { additionalProperties: false, description: 'Manage Static IPs for this project' },
              ),
            ),
            tracing: Type.Optional(
              Type.Union([
                Type.Object(
                  {
                    domains: Type.Optional(
                      Type.String({
                        description: 'Comma-separated list of drain endpoint domains',
                      }),
                    ),
                    ignorePaths: Type.Optional(
                      Type.Array(Type.String(), { description: 'Paths to ignore for tracing' }),
                    ),
                    samplingRules: Type.Optional(
                      Type.Array(
                        Type.Object(
                          {
                            rate: Type.Number({
                              minimum: 0,
                              maximum: 1,
                              description: 'Sampling rate from 0 to 1',
                            }),
                            env: Type.Optional(
                              Type.Union([Type.Literal('production'), Type.Literal('preview')], {
                                description: 'Environment to apply sampling to',
                              }),
                            ),
                            requestPath: Type.Optional(
                              Type.String({
                                description: 'Request path prefix to apply the sampling rule to',
                              }),
                            ),
                            destination: Type.Optional(
                              Type.Union([Type.Literal('internal'), Type.Literal('external')], {
                                description:
                                  'Tracing destination this rule applies to. Derived server-side when project tracing is computed; accepted here so a computed config can round-trip through this endpoint.',
                              }),
                            ),
                          },
                          { additionalProperties: false },
                        ),
                        { maxItems: 10, description: 'Sampling rules for trace collection' },
                      ),
                    ),
                  },
                  {
                    additionalProperties: false,
                    description: 'Tracing configuration for this project',
                  },
                ),
                Type.Null(),
              ]),
            ),
            gitComments: Type.Optional(
              Type.Union([
                Type.Object(
                  {
                    onPullRequest: Type.Boolean({
                      description: 'Whether or not Vercel should comment on pull requests',
                    }),
                    onCommit: Type.Boolean({
                      description: 'Whether or not Vercel should comment on commits',
                    }),
                  },
                  {
                    additionalProperties: false,
                    description:
                      'Opt-in to Git pull request and commit comments on the project level. Replaces `github.silent`.',
                  },
                ),
                Type.Null(),
              ]),
            ),
            gitProviderOptions: Type.Optional(
              Type.Union([
                Type.Object(
                  {
                    createDeployments: Type.Optional(
                      Type.Union([Type.Literal('enabled'), Type.Literal('disabled')], {
                        description:
                          'Whether or not Vercel should automatically create GitHub deployments',
                      }),
                    ),
                    disableRepositoryDispatchEvents: Type.Optional(
                      Type.Boolean({
                        description:
                          'Whether Vercel should not automatically create GitHub repository-dispatch events on deployment events.',
                      }),
                    ),
                    requireVerifiedCommits: Type.Optional(
                      Type.Union([
                        Type.Boolean({
                          description:
                            'Whether the project requires commits to be signed & verified before deployments will be created. `true` enables, `false` disables (explicit override of the team setting), `null` clears the override to inherit from the team setting.',
                        }),
                        Type.Null(),
                      ]),
                    ),
                    gitCommitStatus: Type.Optional(
                      Type.Boolean({
                        description:
                          'Whether Vercel should post git commit statuses for this project.',
                      }),
                    ),
                  },
                  {
                    additionalProperties: false,
                    description:
                      'Miscellaneous options related to how this projects interacts with the linked git source.',
                  },
                ),
                Type.Null(),
              ]),
            ),
            oidcTokenConfig: Type.Optional(
              Type.Object(
                {
                  enabled: Type.Optional(
                    Type.Boolean({
                      description: 'Whether or not to generate OpenID Connect JSON Web Tokens.',
                      deprecated: true,
                      default: true,
                    }),
                  ),
                  issuerMode: Type.Optional(
                    Type.Union([Type.Literal('team'), Type.Literal('global')], {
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
            passwordProtection: Type.Optional(
              Type.Union([
                Type.Object(
                  {
                    deploymentType: Type.Union(
                      [
                        Type.Literal('all'),
                        Type.Literal('preview'),
                        Type.Literal('prod_deployment_urls_and_all_previews'),
                        Type.Literal('all_except_custom_domains'),
                      ],
                      {
                        description:
                          'Specify if the password will apply to every Deployment Target or just Preview',
                      },
                    ),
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
            passport: Type.Optional(
              Type.Union([
                Type.Object(
                  {
                    connectorId: Type.String(),
                    deploymentType: Type.Optional(
                      Type.Union(
                        [
                          Type.Literal('all'),
                          Type.Literal('preview'),
                          Type.Literal('prod_deployment_urls_and_all_previews'),
                          Type.Literal('all_except_custom_domains'),
                        ],
                        { default: 'all' },
                      ),
                    ),
                  },
                  {
                    additionalProperties: false,
                    description: 'Passport configuration for the project.',
                  },
                ),
                Type.Null(),
              ]),
            ),
            sandbox: Type.Optional(
              Type.Object(
                {
                  region: Type.Optional(
                    Type.Union(
                      [
                        Type.Literal('iad1'),
                        Type.Literal('sfo1'),
                        Type.Literal('cle1'),
                        Type.Literal('cdg1'),
                        Type.Literal('fra1'),
                        Type.Literal('arn1'),
                        Type.Literal('sin1'),
                        Type.Literal('pdx1'),
                        Type.Literal('lhr1'),
                        Type.Literal('icn1'),
                        Type.Literal('bom1'),
                        Type.Literal('cpt1'),
                        Type.Literal('dub1'),
                        Type.Literal('gru1'),
                        Type.Literal('hkg1'),
                        Type.Literal('syd1'),
                        Type.Literal('yul1'),
                        Type.Literal('hnd1'),
                        Type.Literal('kix1'),
                      ],
                      {
                        description:
                          'The Vercel region sandboxes in this project are created in by default.',
                        examples: ['iad1'],
                      },
                    ),
                  ),
                  failoverRegions: Type.Optional(
                    Type.Array(
                      Type.Union([
                        Type.Literal('iad1'),
                        Type.Literal('sfo1'),
                        Type.Literal('cle1'),
                        Type.Literal('cdg1'),
                        Type.Literal('fra1'),
                        Type.Literal('arn1'),
                        Type.Literal('sin1'),
                        Type.Literal('pdx1'),
                        Type.Literal('lhr1'),
                        Type.Literal('icn1'),
                        Type.Literal('bom1'),
                        Type.Literal('cpt1'),
                        Type.Literal('dub1'),
                        Type.Literal('gru1'),
                        Type.Literal('hkg1'),
                        Type.Literal('syd1'),
                        Type.Literal('yul1'),
                        Type.Literal('hnd1'),
                        Type.Literal('kix1'),
                      ]),
                      {
                        maxItems: 19,
                        uniqueItems: true,
                        description:
                          'The regions sandboxes in this project fall back to when they cannot be created in `region`.',
                        examples: [['sfo1', 'cle1']],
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
            ssoProtection: Type.Optional(
              Type.Union([
                Type.Object(
                  {
                    deploymentType: Type.Optional(
                      Type.Union(
                        [
                          Type.Literal('all'),
                          Type.Literal('preview'),
                          Type.Literal('prod_deployment_urls_and_all_previews'),
                          Type.Literal('all_except_custom_domains'),
                        ],
                        {
                          description:
                            'Specify if the Vercel Authentication (SSO Protection) will apply to every Deployment Target or just Preview',
                          default: 'preview',
                        },
                      ),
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
            trustedIps: Type.Optional(
              Type.Union([
                Type.Object(
                  {
                    deploymentType: Type.Union(
                      [
                        Type.Literal('all'),
                        Type.Literal('preview'),
                        Type.Literal('production'),
                        Type.Literal('prod_deployment_urls_and_all_previews'),
                        Type.Literal('all_except_custom_domains'),
                      ],
                      {
                        description:
                          'Specify if the Trusted IPs will apply to every Deployment Target or just Preview',
                      },
                    ),
                    addresses: Type.Array(
                      Type.Object(
                        {
                          value: Type.String({
                            description:
                              'The IP addresses that are allowlisted. Supports IPv4 addresses and CIDR notations. IPv6 is not supported',
                          }),
                          note: Type.Optional(
                            Type.String({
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
                Type.Null(),
              ]),
            ),
            trustedSources: Type.Optional(
              Type.Union([
                Type.Object(
                  {
                    enableVercelCiSameRepository: Type.Optional(
                      Type.Boolean({
                        description:
                          'Allow same-team Vercel CI access to preview and production deployments built from the same repository as the CI run. The deployment source repository, not the current project repository link, is authoritative. Defaults to enabled when not stored. Omitting this field preserves its stored value, including when trustedSources is cleared. Set true explicitly to re-enable.',
                      }),
                    ),
                    projects: Type.Optional(
                      Type.Record(
                        Type.String(),
                        Type.Object(
                          {
                            label: Type.Optional(
                              Type.String({
                                maxLength: 100,
                                description: 'The label or description of the trusted source',
                              }),
                            ),
                            customAllow: Type.Optional(
                              Type.Array(
                                Type.Object(
                                  {
                                    to: Type.Union([Type.Any(), Type.Any()], {
                                      description:
                                        'A set of environments, expressed as explicit slugs, a named preset, or both. At least one of `slugs` or `preset` must be set.',
                                    }),
                                    from: Type.Union([Type.Any(), Type.Any()], {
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
                    oidcProviders: Type.Optional(
                      Type.Record(
                        Type.String(),
                        Type.Array(
                          Type.Object(
                            {
                              label: Type.Optional(
                                Type.String({
                                  maxLength: 100,
                                  description: 'The label or description of the trusted source',
                                }),
                              ),
                              to: Type.Union([Type.Any(), Type.Any()], {
                                description:
                                  'A set of environments, expressed as explicit slugs, a named preset, or both. At least one of `slugs` or `preset` must be set.',
                              }),
                              claims: Type.Record(
                                Type.String(),
                                Type.Array(Type.String({ maxLength: 256 }), {
                                  minItems: 1,
                                  maxItems: 20,
                                }),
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
                  {
                    additionalProperties: false,
                    description: 'Deployment Protection Trusted Sources',
                  },
                ),
                Type.Null(),
              ]),
            ),
            deploymentPolicy: Type.Optional(
              Type.Union([
                Type.Object(
                  {
                    gitSources: Type.Optional(
                      Type.Union([
                        Type.Array(
                          Type.Object(
                            {
                              enabled: Type.Boolean(),
                              environments: Type.Array(
                                Type.Union([
                                  Type.Object(
                                    {
                                      type: Type.Literal('system'),
                                      target: Type.Union([
                                        Type.Literal('production'),
                                        Type.Literal('preview'),
                                      ]),
                                    },
                                    { additionalProperties: false },
                                  ),
                                  Type.Object(
                                    { type: Type.Literal('custom'), environmentId: Type.String() },
                                    { additionalProperties: false },
                                  ),
                                ]),
                              ),
                              sources: Type.Array(
                                Type.Union([
                                  Type.Object(
                                    {
                                      provider: Type.Union([
                                        Type.Literal('github'),
                                        Type.Literal('bitbucket'),
                                      ]),
                                      org: Type.String(),
                                      repo: Type.Optional(Type.String()),
                                    },
                                    { additionalProperties: false },
                                  ),
                                  Type.Object(
                                    {
                                      provider: Type.Literal('gitlab'),
                                      namespace: Type.String(),
                                      project: Type.Optional(Type.String()),
                                    },
                                    { additionalProperties: false },
                                  ),
                                ]),
                              ),
                            },
                            { additionalProperties: false },
                          ),
                        ),
                        Type.String(),
                      ]),
                    ),
                    deploymentSources: Type.Optional(
                      Type.Union([
                        Type.Array(
                          Type.Object(
                            {
                              enabled: Type.Boolean(),
                              environments: Type.Array(
                                Type.Union([
                                  Type.Object(
                                    {
                                      type: Type.Literal('system'),
                                      target: Type.Union([
                                        Type.Literal('production'),
                                        Type.Literal('preview'),
                                      ]),
                                    },
                                    { additionalProperties: false },
                                  ),
                                  Type.Object(
                                    { type: Type.Literal('custom'), environmentId: Type.String() },
                                    { additionalProperties: false },
                                  ),
                                ]),
                              ),
                              sources: Type.Array(
                                Type.Union([
                                  Type.Literal('git'),
                                  Type.Literal('cli'),
                                  Type.Literal('rest-api'),
                                  Type.Literal('deploy-hook'),
                                  Type.Literal('integration'),
                                  Type.Literal('v0'),
                                ]),
                              ),
                            },
                            { additionalProperties: false },
                          ),
                        ),
                        Type.String(),
                      ]),
                    ),
                  },
                  {
                    additionalProperties: false,
                    description:
                      'Composable deployment-time policy. Each rule type holds a list of rules, one per environment scope.',
                  },
                ),
                Type.String(),
              ]),
            ),
            optionsAllowlist: Type.Optional(
              Type.Union([
                Type.Object(
                  {
                    paths: Type.Array(
                      Type.Object(
                        {
                          value: Type.String({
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
                Type.Null(),
              ]),
            ),
            connectConfigurations: Type.Optional(
              Type.Union([
                Type.Array(Type.Union([Type.Object({})]), {
                  minItems: 1,
                  description:
                    'The list of connections from project environments to dedicated Secure Compute networks. Shared networks must be managed through the shared-connect-links endpoint.',
                }),
                Type.Null(),
              ]),
            ),
            dismissedToasts: Type.Optional(
              Type.Array(
                Type.Object(
                  {
                    key: Type.String({ description: 'unique identifier for the dismissed toast' }),
                    dismissedAt: Type.Number({
                      description: 'unix timestamp representing the time the toast was dimissed',
                    }),
                    action: Type.Union(
                      [Type.Literal('cancel'), Type.Literal('accept'), Type.Literal('delete')],
                      {
                        description:
                          'Whether the toast was dismissed, the action was accepted, or the dismissal with this key should be removed',
                      },
                    ),
                    value: Type.Union([
                      Type.String(),
                      Type.String(),
                      Type.Boolean(),
                      Type.Number(),
                      Type.Object(
                        {
                          previousValue: Type.Union([Type.Number(), Type.Boolean(), Type.String()]),
                          currentValue: Type.Union([Type.Number(), Type.Boolean(), Type.String()]),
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
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v9/projects/:idOrName/custom-environments',
    describeRoute({
      description:
        "Retrieve custom environments for the project. Must not be named 'Production' or 'Preview'.",
      operationId: 'getProjectsByIdOrNameCustomEnvironments',
      security: [{ bearerToken: [] }],
      summary: 'Retrieve custom environments',
      tags: ['environment'],
      responses: {
        '200': {
          description: '',
          content: {
            'application/json': {
              schema: resolver(
                toStandardSchemaV1(
                  Type.Object({
                    accountLimit: Type.Object(
                      { total: Type.Number() },
                      {
                        description:
                          "The maximum number of custom environments allowed either by the team's plan type or a custom override.",
                      },
                    ),
                    environments: Type.Array(
                      Type.Object({
                        branchMatcher: Type.Optional(
                          Type.Object(
                            {
                              pattern: Type.String({
                                description: 'The pattern to match against branch names',
                              }),
                              type: Type.Union(
                                [
                                  Type.Literal('endsWith'),
                                  Type.Literal('equals'),
                                  Type.Literal('startsWith'),
                                ],
                                { description: 'The type of matching to perform' },
                              ),
                            },
                            {
                              description:
                                'Configuration for matching git branches to this environment',
                            },
                          ),
                        ),
                        createdAt: Type.Number({
                          description: 'Timestamp when the environment was created',
                        }),
                        currentDeploymentAliases: Type.Optional(
                          Type.Array(Type.String(), {
                            description: 'List of aliases for the current deployment',
                          }),
                        ),
                        description: Type.Optional(
                          Type.String({
                            description: "Optional description of the environment's purpose",
                          }),
                        ),
                        domains: Type.Optional(
                          Type.Array(
                            Type.Object(
                              {
                                apexName: Type.String(),
                                createdAt: Type.Optional(Type.Number()),
                                customEnvironmentId: Type.Optional(
                                  Type.Union([Type.String(), Type.Null()]),
                                ),
                                gitBranch: Type.Optional(Type.Union([Type.String(), Type.Null()])),
                                name: Type.String(),
                                projectId: Type.String(),
                                redirect: Type.Optional(Type.Union([Type.String(), Type.Null()])),
                                redirectStatusCode: Type.Optional(
                                  Type.Union([
                                    Type.Union([
                                      Type.Literal(301),
                                      Type.Literal(302),
                                      Type.Literal(307),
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
                                verified: Type.Union([Type.Literal(false), Type.Literal(true)], {
                                  description:
                                    '`true` if the domain is verified for use with the project. If `false` it will not be used as an alias on this project until the challenge in `verification` is completed.',
                                }),
                              },
                              { description: 'List of domains associated with this environment' },
                            ),
                            { description: 'List of domains associated with this environment' },
                          ),
                        ),
                        id: Type.String({
                          description:
                            'Unique identifier for the custom environment (format: env_*)',
                        }),
                        slug: Type.String({ description: 'URL-friendly name of the environment' }),
                        type: Type.Union(
                          [
                            Type.Literal('development'),
                            Type.Literal('preview'),
                            Type.Literal('production'),
                          ],
                          {
                            description:
                              'The type of environment (production, preview, or development)',
                          },
                        ),
                        updatedAt: Type.Number({
                          description: 'Timestamp when the environment was last updated',
                        }),
                      }),
                    ),
                  }),
                ),
              ),
            },
          },
        },
        '400': { description: 'One of the provided values in the request query is invalid.' },
        '401': { description: 'The request is not authorized.' },
        '403': { description: 'You do not have permission to access this resource.' },
        '404': { description: '' },
        '410': { description: '' },
      },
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
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          gitBranch: Type.Optional(
            Type.String({ description: 'Fetch custom environments for a specific git branch' }),
          ),
          teamId: Type.Optional(Type.String({ examples: ['team_1a2b3c4d5e6f7g8h9i0j1k2l'] })),
          slug: Type.Optional(Type.String({ examples: ['my-team-url-slug'] })),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v9/projects/:idOrName/custom-environments',
    describeRoute({
      description:
        "Creates a custom environment for the current project. Cannot be named 'Production' or 'Preview'.",
      operationId: 'createCustomEnvironment',
      security: [{ bearerToken: [] }],
      summary: 'Create a custom environment for the current project.',
      tags: ['environment'],
      responses: {
        '201': {
          description: '',
          content: {
            'application/json': {
              schema: resolver(
                toStandardSchemaV1(
                  Type.Object(
                    {
                      branchMatcher: Type.Optional(
                        Type.Object(
                          {
                            pattern: Type.String({
                              description: 'The pattern to match against branch names',
                            }),
                            type: Type.Union(
                              [
                                Type.Literal('endsWith'),
                                Type.Literal('equals'),
                                Type.Literal('startsWith'),
                              ],
                              { description: 'The type of matching to perform' },
                            ),
                          },
                          {
                            description:
                              'Configuration for matching git branches to this environment',
                          },
                        ),
                      ),
                      createdAt: Type.Number({
                        description: 'Timestamp when the environment was created',
                      }),
                      currentDeploymentAliases: Type.Optional(
                        Type.Array(Type.String(), {
                          description: 'List of aliases for the current deployment',
                        }),
                      ),
                      description: Type.Optional(
                        Type.String({
                          description: "Optional description of the environment's purpose",
                        }),
                      ),
                      domains: Type.Optional(
                        Type.Array(
                          Type.Object(
                            {
                              apexName: Type.String(),
                              createdAt: Type.Optional(Type.Number()),
                              customEnvironmentId: Type.Optional(
                                Type.Union([Type.String(), Type.Null()]),
                              ),
                              gitBranch: Type.Optional(Type.Union([Type.String(), Type.Null()])),
                              name: Type.String(),
                              projectId: Type.String(),
                              redirect: Type.Optional(Type.Union([Type.String(), Type.Null()])),
                              redirectStatusCode: Type.Optional(
                                Type.Union([
                                  Type.Union([
                                    Type.Literal(301),
                                    Type.Literal(302),
                                    Type.Literal(307),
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
                              verified: Type.Union([Type.Literal(false), Type.Literal(true)], {
                                description:
                                  '`true` if the domain is verified for use with the project. If `false` it will not be used as an alias on this project until the challenge in `verification` is completed.',
                              }),
                            },
                            { description: 'List of domains associated with this environment' },
                          ),
                          { description: 'List of domains associated with this environment' },
                        ),
                      ),
                      id: Type.String({
                        description: 'Unique identifier for the custom environment (format: env_*)',
                      }),
                      slug: Type.String({ description: 'URL-friendly name of the environment' }),
                      type: Type.Union(
                        [
                          Type.Literal('development'),
                          Type.Literal('preview'),
                          Type.Literal('production'),
                        ],
                        {
                          description:
                            'The type of environment (production, preview, or development)',
                        },
                      ),
                      updatedAt: Type.Number({
                        description: 'Timestamp when the environment was last updated',
                      }),
                    },
                    {
                      description:
                        'Internal representation of a custom environment with all required properties',
                    },
                  ),
                ),
              ),
            },
          },
        },
        '400': {
          description:
            'One of the provided values in the request body is invalid.\nOne of the provided values in the request query is invalid.',
        },
        '401': { description: 'The request is not authorized.' },
        '402': {
          description: 'The account is missing a payment so payment method must be updated',
        },
        '403': { description: 'You do not have permission to access this resource.' },
        '404': { description: '' },
        '409': { description: '' },
        '410': { description: '' },
        '500': { description: '' },
      },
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
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          teamId: Type.Optional(Type.String({ examples: ['team_1a2b3c4d5e6f7g8h9i0j1k2l'] })),
          slug: Type.Optional(Type.String({ examples: ['my-team-url-slug'] })),
        }),
      ),
    ),
    validator(
      'json',
      toStandardSchemaV1(
        Type.Object({
          slug: Type.Optional(
            Type.String({
              maxLength: 32,
              description: 'The slug of the custom environment to create.',
            }),
          ),
          description: Type.Optional(
            Type.String({
              maxLength: 256,
              description: 'Description of the custom environment. This is optional.',
            }),
          ),
          branchMatcher: Type.Optional(
            Type.Object(
              {
                type: Type.Union(
                  [Type.Literal('equals'), Type.Literal('startsWith'), Type.Literal('endsWith')],
                  { description: 'Type of matcher. One of "equals", "startsWith", or "endsWith".' },
                ),
                pattern: Type.String({
                  maxLength: 100,
                  description: 'Git branch name or portion thereof.',
                }),
              },
              { description: 'How we want to determine a matching branch. This is optional.' },
            ),
          ),
          copyEnvVarsFrom: Type.Optional(
            Type.String({
              description: 'Where to copy environment variables from. This is optional.',
            }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v9/projects/:idOrName/custom-environments/:environmentSlugOrId',
    describeRoute({
      description:
        "Retrieve a custom environment for the project. Must not be named 'Production' or 'Preview'.",
      operationId: 'getCustomEnvironment',
      security: [{ bearerToken: [] }],
      summary: 'Retrieve a custom environment',
      tags: ['environment'],
      responses: {
        '200': {
          description: '',
          content: {
            'application/json': {
              schema: resolver(
                toStandardSchemaV1(
                  Type.Object(
                    {
                      branchMatcher: Type.Optional(
                        Type.Object(
                          {
                            pattern: Type.String({
                              description: 'The pattern to match against branch names',
                            }),
                            type: Type.Union(
                              [
                                Type.Literal('endsWith'),
                                Type.Literal('equals'),
                                Type.Literal('startsWith'),
                              ],
                              { description: 'The type of matching to perform' },
                            ),
                          },
                          {
                            description:
                              'Configuration for matching git branches to this environment',
                          },
                        ),
                      ),
                      createdAt: Type.Number({
                        description: 'Timestamp when the environment was created',
                      }),
                      currentDeploymentAliases: Type.Optional(
                        Type.Array(Type.String(), {
                          description: 'List of aliases for the current deployment',
                        }),
                      ),
                      description: Type.Optional(
                        Type.String({
                          description: "Optional description of the environment's purpose",
                        }),
                      ),
                      domains: Type.Optional(
                        Type.Array(
                          Type.Object(
                            {
                              apexName: Type.String(),
                              createdAt: Type.Optional(Type.Number()),
                              customEnvironmentId: Type.Optional(
                                Type.Union([Type.String(), Type.Null()]),
                              ),
                              gitBranch: Type.Optional(Type.Union([Type.String(), Type.Null()])),
                              name: Type.String(),
                              projectId: Type.String(),
                              redirect: Type.Optional(Type.Union([Type.String(), Type.Null()])),
                              redirectStatusCode: Type.Optional(
                                Type.Union([
                                  Type.Union([
                                    Type.Literal(301),
                                    Type.Literal(302),
                                    Type.Literal(307),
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
                              verified: Type.Union([Type.Literal(false), Type.Literal(true)], {
                                description:
                                  '`true` if the domain is verified for use with the project. If `false` it will not be used as an alias on this project until the challenge in `verification` is completed.',
                              }),
                            },
                            { description: 'List of domains associated with this environment' },
                          ),
                          { description: 'List of domains associated with this environment' },
                        ),
                      ),
                      id: Type.String({
                        description: 'Unique identifier for the custom environment (format: env_*)',
                      }),
                      slug: Type.String({ description: 'URL-friendly name of the environment' }),
                      type: Type.Union(
                        [
                          Type.Literal('development'),
                          Type.Literal('preview'),
                          Type.Literal('production'),
                        ],
                        {
                          description:
                            'The type of environment (production, preview, or development)',
                        },
                      ),
                      updatedAt: Type.Number({
                        description: 'Timestamp when the environment was last updated',
                      }),
                    },
                    {
                      description:
                        'Internal representation of a custom environment with all required properties',
                    },
                  ),
                ),
              ),
            },
          },
        },
        '400': { description: 'One of the provided values in the request query is invalid.' },
        '401': { description: 'The request is not authorized.' },
        '403': { description: 'You do not have permission to access this resource.' },
        '404': { description: '' },
        '410': { description: '' },
      },
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          idOrName: Type.String({
            description: 'The unique project identifier or the project name',
          }),
          environmentSlugOrId: Type.String({
            description: 'The unique custom environment identifier within the project',
          }),
        }),
      ),
    ),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          teamId: Type.Optional(Type.String({ examples: ['team_1a2b3c4d5e6f7g8h9i0j1k2l'] })),
          slug: Type.Optional(Type.String({ examples: ['my-team-url-slug'] })),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v9/projects/:idOrName/custom-environments/:environmentSlugOrId',
    describeRoute({
      description:
        "Remove a custom environment for the project. Must not be named 'Production' or 'Preview'.",
      operationId: 'removeCustomEnvironment',
      security: [{ bearerToken: [] }],
      summary: 'Remove a custom environment',
      tags: ['environment'],
      responses: {
        '200': {
          description: '',
          content: {
            'application/json': {
              schema: resolver(
                toStandardSchemaV1(
                  Type.Object(
                    {
                      branchMatcher: Type.Optional(
                        Type.Object(
                          {
                            pattern: Type.String({
                              description: 'The pattern to match against branch names',
                            }),
                            type: Type.Union(
                              [
                                Type.Literal('endsWith'),
                                Type.Literal('equals'),
                                Type.Literal('startsWith'),
                              ],
                              { description: 'The type of matching to perform' },
                            ),
                          },
                          {
                            description:
                              'Configuration for matching git branches to this environment',
                          },
                        ),
                      ),
                      createdAt: Type.Number({
                        description: 'Timestamp when the environment was created',
                      }),
                      currentDeploymentAliases: Type.Optional(
                        Type.Array(Type.String(), {
                          description: 'List of aliases for the current deployment',
                        }),
                      ),
                      description: Type.Optional(
                        Type.String({
                          description: "Optional description of the environment's purpose",
                        }),
                      ),
                      domains: Type.Optional(
                        Type.Array(
                          Type.Object(
                            {
                              apexName: Type.String(),
                              createdAt: Type.Optional(Type.Number()),
                              customEnvironmentId: Type.Optional(
                                Type.Union([Type.String(), Type.Null()]),
                              ),
                              gitBranch: Type.Optional(Type.Union([Type.String(), Type.Null()])),
                              name: Type.String(),
                              projectId: Type.String(),
                              redirect: Type.Optional(Type.Union([Type.String(), Type.Null()])),
                              redirectStatusCode: Type.Optional(
                                Type.Union([
                                  Type.Union([
                                    Type.Literal(301),
                                    Type.Literal(302),
                                    Type.Literal(307),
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
                              verified: Type.Union([Type.Literal(false), Type.Literal(true)], {
                                description:
                                  '`true` if the domain is verified for use with the project. If `false` it will not be used as an alias on this project until the challenge in `verification` is completed.',
                              }),
                            },
                            { description: 'List of domains associated with this environment' },
                          ),
                          { description: 'List of domains associated with this environment' },
                        ),
                      ),
                      id: Type.String({
                        description: 'Unique identifier for the custom environment (format: env_*)',
                      }),
                      slug: Type.String({ description: 'URL-friendly name of the environment' }),
                      type: Type.Union(
                        [
                          Type.Literal('development'),
                          Type.Literal('preview'),
                          Type.Literal('production'),
                        ],
                        {
                          description:
                            'The type of environment (production, preview, or development)',
                        },
                      ),
                      updatedAt: Type.Number({
                        description: 'Timestamp when the environment was last updated',
                      }),
                    },
                    {
                      description:
                        'Internal representation of a custom environment with all required properties',
                    },
                  ),
                ),
              ),
            },
          },
        },
        '400': {
          description:
            'One of the provided values in the request body is invalid.\nOne of the provided values in the request query is invalid.',
        },
        '401': { description: 'The request is not authorized.' },
        '403': { description: 'You do not have permission to access this resource.' },
        '404': { description: '' },
        '410': { description: '' },
      },
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          idOrName: Type.String({
            description: 'The unique project identifier or the project name',
          }),
          environmentSlugOrId: Type.String({
            description: 'The unique custom environment identifier within the project',
          }),
        }),
      ),
    ),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          teamId: Type.Optional(Type.String({ examples: ['team_1a2b3c4d5e6f7g8h9i0j1k2l'] })),
          slug: Type.Optional(Type.String({ examples: ['my-team-url-slug'] })),
        }),
      ),
    ),
    validator(
      'json',
      toStandardSchemaV1(
        Type.Object({
          deleteUnassignedEnvironmentVariables: Type.Optional(
            Type.Boolean({
              description:
                'Delete Environment Variables that are not assigned to any environments.',
            }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/v9/projects/:idOrName/custom-environments/:environmentSlugOrId',
    describeRoute({
      description:
        "Update a custom environment for the project. Must not be named 'Production' or 'Preview'.",
      operationId: 'updateCustomEnvironment',
      security: [{ bearerToken: [] }],
      summary: 'Update a custom environment',
      tags: ['environment'],
      responses: {
        '200': {
          description: '',
          content: {
            'application/json': {
              schema: resolver(
                toStandardSchemaV1(
                  Type.Object(
                    {
                      branchMatcher: Type.Optional(
                        Type.Object(
                          {
                            pattern: Type.String({
                              description: 'The pattern to match against branch names',
                            }),
                            type: Type.Union(
                              [
                                Type.Literal('endsWith'),
                                Type.Literal('equals'),
                                Type.Literal('startsWith'),
                              ],
                              { description: 'The type of matching to perform' },
                            ),
                          },
                          {
                            description:
                              'Configuration for matching git branches to this environment',
                          },
                        ),
                      ),
                      createdAt: Type.Number({
                        description: 'Timestamp when the environment was created',
                      }),
                      currentDeploymentAliases: Type.Optional(
                        Type.Array(Type.String(), {
                          description: 'List of aliases for the current deployment',
                        }),
                      ),
                      description: Type.Optional(
                        Type.String({
                          description: "Optional description of the environment's purpose",
                        }),
                      ),
                      domains: Type.Optional(
                        Type.Array(
                          Type.Object(
                            {
                              apexName: Type.String(),
                              createdAt: Type.Optional(Type.Number()),
                              customEnvironmentId: Type.Optional(
                                Type.Union([Type.String(), Type.Null()]),
                              ),
                              gitBranch: Type.Optional(Type.Union([Type.String(), Type.Null()])),
                              name: Type.String(),
                              projectId: Type.String(),
                              redirect: Type.Optional(Type.Union([Type.String(), Type.Null()])),
                              redirectStatusCode: Type.Optional(
                                Type.Union([
                                  Type.Union([
                                    Type.Literal(301),
                                    Type.Literal(302),
                                    Type.Literal(307),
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
                              verified: Type.Union([Type.Literal(false), Type.Literal(true)], {
                                description:
                                  '`true` if the domain is verified for use with the project. If `false` it will not be used as an alias on this project until the challenge in `verification` is completed.',
                              }),
                            },
                            { description: 'List of domains associated with this environment' },
                          ),
                          { description: 'List of domains associated with this environment' },
                        ),
                      ),
                      id: Type.String({
                        description: 'Unique identifier for the custom environment (format: env_*)',
                      }),
                      slug: Type.String({ description: 'URL-friendly name of the environment' }),
                      type: Type.Union(
                        [
                          Type.Literal('development'),
                          Type.Literal('preview'),
                          Type.Literal('production'),
                        ],
                        {
                          description:
                            'The type of environment (production, preview, or development)',
                        },
                      ),
                      updatedAt: Type.Number({
                        description: 'Timestamp when the environment was last updated',
                      }),
                    },
                    {
                      description:
                        'Internal representation of a custom environment with all required properties',
                    },
                  ),
                ),
              ),
            },
          },
        },
        '400': {
          description:
            'One of the provided values in the request body is invalid.\nOne of the provided values in the request query is invalid.',
        },
        '401': { description: 'The request is not authorized.' },
        '402': {
          description: 'The account is missing a payment so payment method must be updated',
        },
        '403': { description: 'You do not have permission to access this resource.' },
        '404': { description: '' },
        '410': { description: '' },
        '500': { description: '' },
      },
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          idOrName: Type.String({
            description: 'The unique project identifier or the project name',
          }),
          environmentSlugOrId: Type.String({
            description: 'The unique custom environment identifier within the project',
          }),
        }),
      ),
    ),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          teamId: Type.Optional(Type.String({ examples: ['team_1a2b3c4d5e6f7g8h9i0j1k2l'] })),
          slug: Type.Optional(Type.String({ examples: ['my-team-url-slug'] })),
        }),
      ),
    ),
    validator(
      'json',
      toStandardSchemaV1(
        Type.Object({
          slug: Type.Optional(
            Type.String({ maxLength: 32, description: 'The slug of the custom environment.' }),
          ),
          description: Type.Optional(
            Type.String({
              maxLength: 256,
              description: 'Description of the custom environment. This is optional.',
            }),
          ),
          branchMatcher: Type.Optional(
            Type.Union([
              Type.Object(
                {
                  type: Type.Union(
                    [Type.Literal('equals'), Type.Literal('startsWith'), Type.Literal('endsWith')],
                    {
                      description: 'Type of matcher. One of "equals", "startsWith", or "endsWith".',
                    },
                  ),
                  pattern: Type.String({
                    maxLength: 100,
                    description: 'Git branch name or portion thereof.',
                  }),
                },
                { description: 'How we want to determine a matching branch. This is optional.' },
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
    '/v9/projects/:idOrName/domains',
    describeRoute({
      description:
        'Retrieve the domains associated with a given project by passing either the project `id` or `name` in the URL.',
      operationId: 'getProjectDomains',
      security: [{ bearerToken: [] }],
      summary: 'Retrieve project domains by project by id or name',
      tags: ['projects'],
      responses: {
        '200': {
          description: 'Successful response retrieving a list of domains',
          content: {
            'application/json': {
              schema: resolver(
                toStandardSchemaV1(
                  Type.Union([
                    Type.Object({
                      domains: Type.Array(
                        Type.Object({
                          apexName: Type.String(),
                          createdAt: Type.Optional(Type.Number()),
                          customEnvironmentId: Type.Optional(
                            Type.Union([Type.String(), Type.Null()]),
                          ),
                          gitBranch: Type.Optional(Type.Union([Type.String(), Type.Null()])),
                          name: Type.String(),
                          projectId: Type.String(),
                          redirect: Type.Optional(Type.Union([Type.String(), Type.Null()])),
                          redirectStatusCode: Type.Optional(
                            Type.Union([
                              Type.Union([
                                Type.Literal(301),
                                Type.Literal(302),
                                Type.Literal(307),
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
                          verified: Type.Union([Type.Literal(false), Type.Literal(true)], {
                            description:
                              '`true` if the domain is verified for use with the project. If `false` it will not be used as an alias on this project until the challenge in `verification` is completed.',
                          }),
                        }),
                      ),
                      pagination: Type.Object({
                        count: Type.Number(),
                        next: Type.Union([Type.Number(), Type.Null()]),
                        prev: Type.Union([Type.Number(), Type.Null()]),
                      }),
                    }),
                    Type.Object({
                      domains: Type.Array(
                        Type.Object({
                          apexName: Type.String(),
                          createdAt: Type.Optional(Type.Number()),
                          customEnvironmentId: Type.Optional(
                            Type.Union([Type.String(), Type.Null()]),
                          ),
                          gitBranch: Type.Optional(Type.Union([Type.String(), Type.Null()])),
                          name: Type.String(),
                          projectId: Type.String(),
                          redirect: Type.Optional(Type.Union([Type.String(), Type.Null()])),
                          redirectStatusCode: Type.Optional(
                            Type.Union([
                              Type.Union([
                                Type.Literal(301),
                                Type.Literal(302),
                                Type.Literal(307),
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
                          verified: Type.Union([Type.Literal(false), Type.Literal(true)], {
                            description:
                              '`true` if the domain is verified for use with the project. If `false` it will not be used as an alias on this project until the challenge in `verification` is completed.',
                          }),
                        }),
                      ),
                      pagination: PaginationSchema,
                    }),
                  ]),
                ),
              ),
            },
          },
        },
        '400': { description: 'One of the provided values in the request query is invalid.' },
        '401': { description: 'The request is not authorized.' },
        '403': { description: 'You do not have permission to access this resource.' },
        '404': { description: '' },
        '410': { description: '' },
      },
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          idOrName: Type.Union([Type.String()], {
            description: 'The unique project identifier or the project name',
          }),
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
          target: Type.Optional(
            Type.Union([Type.Literal('production'), Type.Literal('preview')], {
              description:
                'Filters on the target of the domain. Can be either "production", "preview"',
            }),
          ),
          customEnvironmentId: Type.Optional(
            Type.String({
              description: 'The unique custom environment identifier within the project',
              examples: ['env_123abc4567'],
            }),
          ),
          gitBranch: Type.Optional(
            Type.String({ description: 'Filters domains based on specific branch.' }),
          ),
          redirects: Type.Optional(
            Type.Union([Type.Literal('true'), Type.Literal('false')], {
              description:
                'Excludes redirect project domains when "false". Includes redirect project domains when "true" (default).',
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
          teamId: Type.Optional(Type.String({ examples: ['team_1a2b3c4d5e6f7g8h9i0j1k2l'] })),
          slug: Type.Optional(Type.String({ examples: ['my-team-url-slug'] })),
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
      security: [{ bearerToken: [] }],
      summary: 'Get a project domain',
      tags: ['projects'],
      responses: {
        '200': {
          description: '',
          content: {
            'application/json': {
              schema: resolver(
                toStandardSchemaV1(
                  Type.Object({
                    apexName: Type.String(),
                    createdAt: Type.Optional(Type.Number()),
                    customEnvironmentId: Type.Optional(Type.Union([Type.String(), Type.Null()])),
                    gitBranch: Type.Optional(Type.Union([Type.String(), Type.Null()])),
                    name: Type.String(),
                    projectId: Type.String(),
                    redirect: Type.Optional(Type.Union([Type.String(), Type.Null()])),
                    redirectStatusCode: Type.Optional(
                      Type.Union([
                        Type.Union([
                          Type.Literal(301),
                          Type.Literal(302),
                          Type.Literal(307),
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
                    verified: Type.Union([Type.Literal(false), Type.Literal(true)], {
                      description:
                        '`true` if the domain is verified for use with the project. If `false` it will not be used as an alias on this project until the challenge in `verification` is completed.',
                    }),
                  }),
                ),
              ),
            },
          },
        },
        '400': { description: 'One of the provided values in the request query is invalid.' },
        '401': { description: 'The request is not authorized.' },
        '403': { description: 'You do not have permission to access this resource.' },
        '404': { description: '' },
        '410': { description: '' },
      },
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
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          teamId: Type.Optional(Type.String({ examples: ['team_1a2b3c4d5e6f7g8h9i0j1k2l'] })),
          slug: Type.Optional(Type.String({ examples: ['my-team-url-slug'] })),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v9/projects/:idOrName/domains/:domain',
    describeRoute({
      description:
        'Remove a domain from a project by passing the domain name and by specifying the project by either passing the project `id` or `name` in the URL.',
      operationId: 'removeProjectDomain',
      security: [{ bearerToken: [] }],
      summary: 'Remove a domain from a project',
      tags: ['projects'],
      responses: {
        '200': {
          description: 'The domain was succesfully removed from the project',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(Type.Object({}))) },
          },
        },
        '400': {
          description:
            'One of the provided values in the request body is invalid.\nOne of the provided values in the request query is invalid.',
        },
        '401': { description: 'The request is not authorized.' },
        '403': { description: 'You do not have permission to access this resource.' },
        '404': { description: '' },
        '409': { description: 'The project is currently being transferred' },
        '410': { description: '' },
      },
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
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          teamId: Type.Optional(Type.String({ examples: ['team_1a2b3c4d5e6f7g8h9i0j1k2l'] })),
          slug: Type.Optional(Type.String({ examples: ['my-team-url-slug'] })),
        }),
      ),
    ),
    validator(
      'json',
      toStandardSchemaV1(
        Type.Object({
          removeRedirects: Type.Optional(
            Type.Boolean({
              description:
                'Whether to remove all domains from this project that redirect to the domain being removed.',
            }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/v9/projects/:idOrName/domains/:domain',
    describeRoute({
      description:
        "Update a project domain's configuration, including the name, git branch and redirect of the domain.",
      operationId: 'updateProjectDomain',
      security: [{ bearerToken: [] }],
      summary: 'Update a project domain',
      tags: ['projects'],
      responses: {
        '200': {
          description: 'The domain was updated successfuly',
          content: {
            'application/json': {
              schema: resolver(
                toStandardSchemaV1(
                  Type.Object({
                    apexName: Type.String(),
                    createdAt: Type.Optional(Type.Number()),
                    customEnvironmentId: Type.Optional(Type.Union([Type.String(), Type.Null()])),
                    gitBranch: Type.Optional(Type.Union([Type.String(), Type.Null()])),
                    name: Type.String(),
                    projectId: Type.String(),
                    redirect: Type.Optional(Type.Union([Type.String(), Type.Null()])),
                    redirectStatusCode: Type.Optional(
                      Type.Union([
                        Type.Union([
                          Type.Literal(301),
                          Type.Literal(302),
                          Type.Literal(307),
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
                    verified: Type.Union([Type.Literal(false), Type.Literal(true)], {
                      description:
                        '`true` if the domain is verified for use with the project. If `false` it will not be used as an alias on this project until the challenge in `verification` is completed.',
                    }),
                  }),
                ),
              ),
            },
          },
        },
        '400': {
          description:
            'One of the provided values in the request body is invalid.\nOne of the provided values in the request query is invalid.\nThe domain redirect is not valid',
        },
        '401': { description: 'The request is not authorized.' },
        '403': { description: 'You do not have permission to access this resource.' },
        '404': { description: '' },
        '409': { description: 'The project is currently being transferred' },
        '410': { description: '' },
        '429': { description: '' },
      },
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
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          teamId: Type.Optional(Type.String({ examples: ['team_1a2b3c4d5e6f7g8h9i0j1k2l'] })),
          slug: Type.Optional(Type.String({ examples: ['my-team-url-slug'] })),
        }),
      ),
    ),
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
      security: [{ bearerToken: [] }],
      summary: 'Verify project domain',
      tags: ['projects'],
      responses: {
        '200': {
          description: 'The project domain was verified successfully\nDomain is already verified',
          content: {
            'application/json': {
              schema: resolver(
                toStandardSchemaV1(
                  Type.Object({
                    apexName: Type.String(),
                    createdAt: Type.Optional(Type.Number()),
                    customEnvironmentId: Type.Optional(Type.Union([Type.String(), Type.Null()])),
                    gitBranch: Type.Optional(Type.Union([Type.String(), Type.Null()])),
                    name: Type.String(),
                    projectId: Type.String(),
                    redirect: Type.Optional(Type.Union([Type.String(), Type.Null()])),
                    redirectStatusCode: Type.Optional(
                      Type.Union([
                        Type.Union([
                          Type.Literal(301),
                          Type.Literal(302),
                          Type.Literal(307),
                          Type.Literal(308),
                        ]),
                        Type.Null(),
                      ]),
                    ),
                    updatedAt: Type.Optional(Type.Number()),
                    verified: Type.Union([Type.Literal(false), Type.Literal(true)], {
                      description:
                        '`true` if the domain is verified for use with the project. If `false` it will not be used as an alias on this project until the challenge in `verification` is completed.',
                    }),
                  }),
                ),
              ),
            },
          },
        },
        '400': {
          description:
            'One of the provided values in the request query is invalid.\nThere is an existing TXT record on the domain verifying it for another project\nThe domain does not have a TXT record that attempts to verify the project domain\nThe TXT record on the domain does not match the expected challenge for the project domain\nProject domain is not assigned to project',
        },
        '401': { description: 'The request is not authorized.' },
        '403': { description: 'You do not have permission to access this resource.' },
        '404': { description: '' },
        '410': { description: '' },
      },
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
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          teamId: Type.Optional(Type.String({ examples: ['team_1a2b3c4d5e6f7g8h9i0j1k2l'] })),
          slug: Type.Optional(Type.String({ examples: ['my-team-url-slug'] })),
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
      security: [{ bearerToken: [] }],
      summary: 'Remove an environment variable',
      tags: ['projects'],
      responses: {
        '200': {
          description: 'The environment variable was successfully removed',
          content: {
            'application/json': {
              schema: resolver(
                toStandardSchemaV1(
                  Type.Union([
                    Type.Array(
                      Type.Union([
                        Type.Object({
                          comment: Type.Optional(Type.String()),
                          configurationId: Type.Optional(Type.Union([Type.String(), Type.Null()])),
                          contentHint: Type.Optional(
                            Type.Union([
                              Type.Union([
                                Type.Object({
                                  storeId: Type.String(),
                                  type: Type.Literal('redis-url'),
                                }),
                                Type.Object({
                                  storeId: Type.String(),
                                  type: Type.Literal('redis-rest-api-url'),
                                }),
                                Type.Object({
                                  storeId: Type.String(),
                                  type: Type.Literal('redis-rest-api-token'),
                                }),
                                Type.Object({
                                  storeId: Type.String(),
                                  type: Type.Literal('redis-rest-api-read-only-token'),
                                }),
                                Type.Object({
                                  storeId: Type.String(),
                                  type: Type.Literal('blob-read-write-token'),
                                }),
                                Type.Object({
                                  storeId: Type.String(),
                                  type: Type.Literal('blob-store-id'),
                                }),
                                Type.Object({
                                  storeId: Type.String(),
                                  type: Type.Literal('blob-webhook-public-key'),
                                }),
                                Type.Object({
                                  storeId: Type.String(),
                                  type: Type.Literal('postgres-url'),
                                }),
                                Type.Object({
                                  storeId: Type.String(),
                                  type: Type.Literal('postgres-url-non-pooling'),
                                }),
                                Type.Object({
                                  storeId: Type.String(),
                                  type: Type.Literal('postgres-prisma-url'),
                                }),
                                Type.Object({
                                  storeId: Type.String(),
                                  type: Type.Literal('postgres-user'),
                                }),
                                Type.Object({
                                  storeId: Type.String(),
                                  type: Type.Literal('postgres-host'),
                                }),
                                Type.Object({
                                  storeId: Type.String(),
                                  type: Type.Literal('postgres-password'),
                                }),
                                Type.Object({
                                  storeId: Type.String(),
                                  type: Type.Literal('postgres-database'),
                                }),
                                Type.Object({
                                  storeId: Type.String(),
                                  type: Type.Literal('postgres-url-no-ssl'),
                                }),
                                Type.Object({
                                  integrationConfigurationId: Type.String(),
                                  integrationId: Type.String(),
                                  integrationProductId: Type.String(),
                                  storeId: Type.String(),
                                  type: Type.Literal('integration-store-secret'),
                                }),
                                Type.Object({
                                  projectId: Type.String(),
                                  type: Type.Literal('flags-connection-string'),
                                }),
                              ]),
                              Type.Null(),
                            ]),
                          ),
                          createdAt: Type.Optional(Type.Number()),
                          createdBy: Type.Optional(Type.Union([Type.String(), Type.Null()])),
                          customEnvironmentIds: Type.Optional(Type.Array(Type.String())),
                          decrypted: Type.Optional(
                            Type.Union([Type.Literal(false), Type.Literal(true)]),
                          ),
                          edgeConfigId: Type.Optional(Type.Union([Type.String(), Type.Null()])),
                          edgeConfigTokenId: Type.Optional(
                            Type.Union([Type.String(), Type.Null()]),
                          ),
                          gitBranch: Type.Optional(Type.String()),
                          id: Type.Optional(Type.String()),
                          internalContentHint: Type.Optional(
                            Type.Union([
                              Type.Object(
                                {
                                  encryptedValue: Type.String({
                                    description:
                                      'Contains the `value` of the env variable, encrypted with a special key to make decryption possible in the subscriber Lambda.',
                                  }),
                                  type: Type.Literal('flags-secret'),
                                },
                                {
                                  description:
                                    'Similar to `contentHints`, but should not be exposed to the user.',
                                },
                              ),
                              Type.Null(),
                            ]),
                          ),
                          key: Type.String(),
                          legacyValue: Type.Optional(
                            Type.String({
                              description:
                                'Legacy now-encryption ciphertext, present after migration swaps value/vsmValue',
                            }),
                          ),
                          sunsetSecretId: Type.Optional(
                            Type.String({
                              description:
                                'This is used to identify variables that have been migrated from type secret to sensitive.',
                            }),
                          ),
                          target: Type.Optional(
                            Type.Union([
                              Type.Array(
                                Type.Union([
                                  Type.Literal('development'),
                                  Type.Literal('development'),
                                  Type.Literal('preview'),
                                  Type.Literal('preview'),
                                  Type.Literal('production'),
                                ]),
                              ),
                              Type.Union([
                                Type.Literal('production'),
                                Type.Literal('preview'),
                                Type.Literal('development'),
                              ]),
                            ]),
                          ),
                          type: Type.Union([
                            Type.Literal('encrypted'),
                            Type.Literal('plain'),
                            Type.Literal('secret'),
                            Type.Literal('sensitive'),
                            Type.Literal('system'),
                          ]),
                          updatedAt: Type.Optional(Type.Number()),
                          updatedBy: Type.Optional(Type.Union([Type.String(), Type.Null()])),
                          value: Type.String(),
                          visibility: Type.Optional(
                            Type.Union([Type.Literal('config'), Type.Literal('secret')], {
                              description:
                                'User-facing config/secret model. When set, authoritative for new code paths. Legacy rows omit this field and callers fall back to existing `type` behavior.',
                            }),
                          ),
                        }),
                        Type.Null(),
                      ]),
                    ),
                    Type.Object({
                      comment: Type.Optional(Type.String()),
                      configurationId: Type.Optional(Type.Union([Type.String(), Type.Null()])),
                      contentHint: Type.Optional(
                        Type.Union([
                          Type.Union([
                            Type.Object({
                              storeId: Type.String(),
                              type: Type.Literal('redis-url'),
                            }),
                            Type.Object({
                              storeId: Type.String(),
                              type: Type.Literal('redis-rest-api-url'),
                            }),
                            Type.Object({
                              storeId: Type.String(),
                              type: Type.Literal('redis-rest-api-token'),
                            }),
                            Type.Object({
                              storeId: Type.String(),
                              type: Type.Literal('redis-rest-api-read-only-token'),
                            }),
                            Type.Object({
                              storeId: Type.String(),
                              type: Type.Literal('blob-read-write-token'),
                            }),
                            Type.Object({
                              storeId: Type.String(),
                              type: Type.Literal('blob-store-id'),
                            }),
                            Type.Object({
                              storeId: Type.String(),
                              type: Type.Literal('blob-webhook-public-key'),
                            }),
                            Type.Object({
                              storeId: Type.String(),
                              type: Type.Literal('postgres-url'),
                            }),
                            Type.Object({
                              storeId: Type.String(),
                              type: Type.Literal('postgres-url-non-pooling'),
                            }),
                            Type.Object({
                              storeId: Type.String(),
                              type: Type.Literal('postgres-prisma-url'),
                            }),
                            Type.Object({
                              storeId: Type.String(),
                              type: Type.Literal('postgres-user'),
                            }),
                            Type.Object({
                              storeId: Type.String(),
                              type: Type.Literal('postgres-host'),
                            }),
                            Type.Object({
                              storeId: Type.String(),
                              type: Type.Literal('postgres-password'),
                            }),
                            Type.Object({
                              storeId: Type.String(),
                              type: Type.Literal('postgres-database'),
                            }),
                            Type.Object({
                              storeId: Type.String(),
                              type: Type.Literal('postgres-url-no-ssl'),
                            }),
                            Type.Object({
                              integrationConfigurationId: Type.String(),
                              integrationId: Type.String(),
                              integrationProductId: Type.String(),
                              storeId: Type.String(),
                              type: Type.Literal('integration-store-secret'),
                            }),
                            Type.Object({
                              projectId: Type.String(),
                              type: Type.Literal('flags-connection-string'),
                            }),
                          ]),
                          Type.Null(),
                        ]),
                      ),
                      createdAt: Type.Optional(Type.Number()),
                      createdBy: Type.Optional(Type.Union([Type.String(), Type.Null()])),
                      customEnvironmentIds: Type.Optional(Type.Array(Type.String())),
                      decrypted: Type.Optional(
                        Type.Union([Type.Literal(false), Type.Literal(true)]),
                      ),
                      edgeConfigId: Type.Optional(Type.Union([Type.String(), Type.Null()])),
                      edgeConfigTokenId: Type.Optional(Type.Union([Type.String(), Type.Null()])),
                      gitBranch: Type.Optional(Type.String()),
                      id: Type.Optional(Type.String()),
                      internalContentHint: Type.Optional(
                        Type.Union([
                          Type.Object(
                            {
                              encryptedValue: Type.String({
                                description:
                                  'Contains the `value` of the env variable, encrypted with a special key to make decryption possible in the subscriber Lambda.',
                              }),
                              type: Type.Literal('flags-secret'),
                            },
                            {
                              description:
                                'Similar to `contentHints`, but should not be exposed to the user.',
                            },
                          ),
                          Type.Null(),
                        ]),
                      ),
                      key: Type.String(),
                      legacyValue: Type.Optional(
                        Type.String({
                          description:
                            'Legacy now-encryption ciphertext, present after migration swaps value/vsmValue',
                        }),
                      ),
                      sunsetSecretId: Type.Optional(
                        Type.String({
                          description:
                            'This is used to identify variables that have been migrated from type secret to sensitive.',
                        }),
                      ),
                      system: Type.Optional(Type.Union([Type.Literal(false), Type.Literal(true)])),
                      target: Type.Optional(
                        Type.Union([
                          Type.Array(
                            Type.Union([
                              Type.Literal('development'),
                              Type.Literal('development'),
                              Type.Literal('preview'),
                              Type.Literal('preview'),
                              Type.Literal('production'),
                            ]),
                          ),
                          Type.Union([
                            Type.Literal('production'),
                            Type.Literal('preview'),
                            Type.Literal('development'),
                          ]),
                        ]),
                      ),
                      type: Type.Union([
                        Type.Literal('encrypted'),
                        Type.Literal('plain'),
                        Type.Literal('secret'),
                        Type.Literal('sensitive'),
                        Type.Literal('system'),
                      ]),
                      updatedAt: Type.Optional(Type.Number()),
                      updatedBy: Type.Optional(Type.Union([Type.String(), Type.Null()])),
                      value: Type.String(),
                      visibility: Type.Optional(
                        Type.Union([Type.Literal('config'), Type.Literal('secret')], {
                          description:
                            'User-facing config/secret model. When set, authoritative for new code paths. Legacy rows omit this field and callers fall back to existing `type` behavior.',
                        }),
                      ),
                    }),
                    Type.Union([
                      Type.Object({
                        comment: Type.Optional(Type.String()),
                        configurationId: Type.Optional(Type.Union([Type.String(), Type.Null()])),
                        contentHint: Type.Optional(
                          Type.Union([
                            Type.Union([
                              Type.Object({
                                storeId: Type.String(),
                                type: Type.Literal('redis-url'),
                              }),
                              Type.Object({
                                storeId: Type.String(),
                                type: Type.Literal('redis-rest-api-url'),
                              }),
                              Type.Object({
                                storeId: Type.String(),
                                type: Type.Literal('redis-rest-api-token'),
                              }),
                              Type.Object({
                                storeId: Type.String(),
                                type: Type.Literal('redis-rest-api-read-only-token'),
                              }),
                              Type.Object({
                                storeId: Type.String(),
                                type: Type.Literal('blob-read-write-token'),
                              }),
                              Type.Object({
                                storeId: Type.String(),
                                type: Type.Literal('blob-store-id'),
                              }),
                              Type.Object({
                                storeId: Type.String(),
                                type: Type.Literal('blob-webhook-public-key'),
                              }),
                              Type.Object({
                                storeId: Type.String(),
                                type: Type.Literal('postgres-url'),
                              }),
                              Type.Object({
                                storeId: Type.String(),
                                type: Type.Literal('postgres-url-non-pooling'),
                              }),
                              Type.Object({
                                storeId: Type.String(),
                                type: Type.Literal('postgres-prisma-url'),
                              }),
                              Type.Object({
                                storeId: Type.String(),
                                type: Type.Literal('postgres-user'),
                              }),
                              Type.Object({
                                storeId: Type.String(),
                                type: Type.Literal('postgres-host'),
                              }),
                              Type.Object({
                                storeId: Type.String(),
                                type: Type.Literal('postgres-password'),
                              }),
                              Type.Object({
                                storeId: Type.String(),
                                type: Type.Literal('postgres-database'),
                              }),
                              Type.Object({
                                storeId: Type.String(),
                                type: Type.Literal('postgres-url-no-ssl'),
                              }),
                              Type.Object({
                                integrationConfigurationId: Type.String(),
                                integrationId: Type.String(),
                                integrationProductId: Type.String(),
                                storeId: Type.String(),
                                type: Type.Literal('integration-store-secret'),
                              }),
                              Type.Object({
                                projectId: Type.String(),
                                type: Type.Literal('flags-connection-string'),
                              }),
                            ]),
                            Type.Null(),
                          ]),
                        ),
                        createdAt: Type.Optional(Type.Number()),
                        createdBy: Type.Optional(Type.Union([Type.String(), Type.Null()])),
                        customEnvironmentIds: Type.Optional(Type.Array(Type.String())),
                        decrypted: Type.Optional(
                          Type.Union([Type.Literal(false), Type.Literal(true)]),
                        ),
                        edgeConfigId: Type.Optional(Type.Union([Type.String(), Type.Null()])),
                        edgeConfigTokenId: Type.Optional(Type.Union([Type.String(), Type.Null()])),
                        gitBranch: Type.Optional(Type.String()),
                        id: Type.Optional(Type.String()),
                        internalContentHint: Type.Optional(
                          Type.Union([
                            Type.Object(
                              {
                                encryptedValue: Type.String({
                                  description:
                                    'Contains the `value` of the env variable, encrypted with a special key to make decryption possible in the subscriber Lambda.',
                                }),
                                type: Type.Literal('flags-secret'),
                              },
                              {
                                description:
                                  'Similar to `contentHints`, but should not be exposed to the user.',
                              },
                            ),
                            Type.Null(),
                          ]),
                        ),
                        key: Type.String(),
                        legacyValue: Type.Optional(
                          Type.String({
                            description:
                              'Legacy now-encryption ciphertext, present after migration swaps value/vsmValue',
                          }),
                        ),
                        sunsetSecretId: Type.Optional(
                          Type.String({
                            description:
                              'This is used to identify variables that have been migrated from type secret to sensitive.',
                          }),
                        ),
                        target: Type.Optional(
                          Type.Union([
                            Type.Array(
                              Type.Union([
                                Type.Literal('development'),
                                Type.Literal('development'),
                                Type.Literal('preview'),
                                Type.Literal('preview'),
                                Type.Literal('production'),
                              ]),
                            ),
                            Type.Union([
                              Type.Literal('production'),
                              Type.Literal('preview'),
                              Type.Literal('development'),
                            ]),
                          ]),
                        ),
                        type: Type.Union([
                          Type.Literal('encrypted'),
                          Type.Literal('plain'),
                          Type.Literal('secret'),
                          Type.Literal('sensitive'),
                          Type.Literal('system'),
                        ]),
                        updatedAt: Type.Optional(Type.Number()),
                        updatedBy: Type.Optional(Type.Union([Type.String(), Type.Null()])),
                        value: Type.String(),
                        visibility: Type.Optional(
                          Type.Union([Type.Literal('config'), Type.Literal('secret')], {
                            description:
                              'User-facing config/secret model. When set, authoritative for new code paths. Legacy rows omit this field and callers fall back to existing `type` behavior.',
                          }),
                        ),
                      }),
                      Type.Null(),
                    ]),
                  ]),
                ),
              ),
            },
          },
        },
        '400': { description: 'One of the provided values in the request query is invalid.' },
        '401': { description: 'The request is not authorized.' },
        '403': { description: 'You do not have permission to access this resource.' },
        '404': { description: '' },
        '409': {
          description:
            'The project is being transfered and removing an environment variable is not possible',
        },
        '410': { description: '' },
      },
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
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          customEnvironmentId: Type.Optional(
            Type.String({
              description: 'The unique custom environment identifier within the project',
              examples: ['env_123abc4567'],
            }),
          ),
          teamId: Type.Optional(Type.String({ examples: ['team_1a2b3c4d5e6f7g8h9i0j1k2l'] })),
          slug: Type.Optional(Type.String({ examples: ['my-team-url-slug'] })),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/v9/projects/:idOrName/env/:id',
    describeRoute({
      description:
        'Edit a specific environment variable for a given project by passing the environment variable identifier and either passing the project `id` or `name` in the URL.',
      operationId: 'editProjectEnv',
      security: [{ bearerToken: [] }],
      summary: 'Edit an environment variable',
      tags: ['projects'],
      responses: {
        '200': {
          description: '',
          content: {
            'application/json': {
              schema: resolver(
                toStandardSchemaV1(
                  Type.Union([
                    Type.Object({
                      comment: Type.Optional(Type.String()),
                      configurationId: Type.Optional(Type.Union([Type.String(), Type.Null()])),
                      contentHint: Type.Optional(
                        Type.Union([
                          Type.Union([
                            Type.Object({
                              storeId: Type.String(),
                              type: Type.Literal('redis-url'),
                            }),
                            Type.Object({
                              storeId: Type.String(),
                              type: Type.Literal('redis-rest-api-url'),
                            }),
                            Type.Object({
                              storeId: Type.String(),
                              type: Type.Literal('redis-rest-api-token'),
                            }),
                            Type.Object({
                              storeId: Type.String(),
                              type: Type.Literal('redis-rest-api-read-only-token'),
                            }),
                            Type.Object({
                              storeId: Type.String(),
                              type: Type.Literal('blob-read-write-token'),
                            }),
                            Type.Object({
                              storeId: Type.String(),
                              type: Type.Literal('blob-store-id'),
                            }),
                            Type.Object({
                              storeId: Type.String(),
                              type: Type.Literal('blob-webhook-public-key'),
                            }),
                            Type.Object({
                              storeId: Type.String(),
                              type: Type.Literal('postgres-url'),
                            }),
                            Type.Object({
                              storeId: Type.String(),
                              type: Type.Literal('postgres-url-non-pooling'),
                            }),
                            Type.Object({
                              storeId: Type.String(),
                              type: Type.Literal('postgres-prisma-url'),
                            }),
                            Type.Object({
                              storeId: Type.String(),
                              type: Type.Literal('postgres-user'),
                            }),
                            Type.Object({
                              storeId: Type.String(),
                              type: Type.Literal('postgres-host'),
                            }),
                            Type.Object({
                              storeId: Type.String(),
                              type: Type.Literal('postgres-password'),
                            }),
                            Type.Object({
                              storeId: Type.String(),
                              type: Type.Literal('postgres-database'),
                            }),
                            Type.Object({
                              storeId: Type.String(),
                              type: Type.Literal('postgres-url-no-ssl'),
                            }),
                            Type.Object({
                              integrationConfigurationId: Type.String(),
                              integrationId: Type.String(),
                              integrationProductId: Type.String(),
                              storeId: Type.String(),
                              type: Type.Literal('integration-store-secret'),
                            }),
                            Type.Object({
                              projectId: Type.String(),
                              type: Type.Literal('flags-connection-string'),
                            }),
                          ]),
                          Type.Null(),
                        ]),
                      ),
                      createdAt: Type.Optional(Type.Number()),
                      createdBy: Type.Optional(Type.Union([Type.String(), Type.Null()])),
                      customEnvironmentIds: Type.Optional(Type.Array(Type.String())),
                      decrypted: Type.Optional(
                        Type.Union([Type.Literal(false), Type.Literal(true)]),
                      ),
                      edgeConfigId: Type.Optional(Type.Union([Type.String(), Type.Null()])),
                      edgeConfigTokenId: Type.Optional(Type.Union([Type.String(), Type.Null()])),
                      gitBranch: Type.Optional(Type.String()),
                      id: Type.Optional(Type.String()),
                      internalContentHint: Type.Optional(
                        Type.Union([
                          Type.Object(
                            {
                              encryptedValue: Type.String({
                                description:
                                  'Contains the `value` of the env variable, encrypted with a special key to make decryption possible in the subscriber Lambda.',
                              }),
                              type: Type.Literal('flags-secret'),
                            },
                            {
                              description:
                                'Similar to `contentHints`, but should not be exposed to the user.',
                            },
                          ),
                          Type.Null(),
                        ]),
                      ),
                      key: Type.String(),
                      legacyValue: Type.Optional(
                        Type.String({
                          description:
                            'Legacy now-encryption ciphertext, present after migration swaps value/vsmValue',
                        }),
                      ),
                      sunsetSecretId: Type.Optional(
                        Type.String({
                          description:
                            'This is used to identify variables that have been migrated from type secret to sensitive.',
                        }),
                      ),
                      target: Type.Optional(
                        Type.Union([
                          Type.Array(
                            Type.Union([
                              Type.Literal('development'),
                              Type.Literal('development'),
                              Type.Literal('preview'),
                              Type.Literal('preview'),
                              Type.Literal('production'),
                            ]),
                          ),
                          Type.Union([
                            Type.Literal('development'),
                            Type.Literal('development'),
                            Type.Literal('preview'),
                            Type.Literal('preview'),
                            Type.Literal('production'),
                          ]),
                        ]),
                      ),
                      type: Type.Union([
                        Type.Literal('encrypted'),
                        Type.Literal('plain'),
                        Type.Literal('secret'),
                        Type.Literal('sensitive'),
                        Type.Literal('system'),
                      ]),
                      updatedAt: Type.Optional(Type.Number()),
                      updatedBy: Type.Optional(Type.Union([Type.String(), Type.Null()])),
                      value: Type.String(),
                      visibility: Type.Optional(
                        Type.Union([Type.Literal('config'), Type.Literal('secret')], {
                          description:
                            'User-facing config/secret model. When set, authoritative for new code paths. Legacy rows omit this field and callers fall back to existing `type` behavior.',
                        }),
                      ),
                    }),
                    Type.Null(),
                  ]),
                ),
              ),
            },
          },
        },
        '400': {
          description:
            'One of the provided values in the request body is invalid.\nOne of the provided values in the request query is invalid.\nAt least one environment variable failed validation',
        },
        '401': { description: 'The request is not authorized.' },
        '403': { description: 'You do not have permission to access this resource.' },
        '404': { description: '' },
        '409': {
          description:
            'The project is being transfered and removing an environment variable is not possible',
        },
        '410': { description: '' },
        '429': { description: '' },
        '500': { description: '' },
      },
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
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          teamId: Type.Optional(Type.String({ examples: ['team_1a2b3c4d5e6f7g8h9i0j1k2l'] })),
          slug: Type.Optional(Type.String({ examples: ['my-team-url-slug'] })),
        }),
      ),
    ),
    validator(
      'json',
      toStandardSchemaV1(
        Type.Object(
          {
            key: Type.Optional(
              Type.String({
                description: 'The name of the environment variable',
                examples: ['GITHUB_APP_ID'],
              }),
            ),
            target: Type.Optional(
              Type.Array(
                Type.Union([
                  Type.Literal('production'),
                  Type.Literal('preview'),
                  Type.Literal('development'),
                ]),
                {
                  description: 'The target environment of the environment variable',
                  examples: [['preview']],
                },
              ),
            ),
            gitBranch: Type.Optional(
              Type.Union([
                Type.String({
                  maxLength: 250,
                  description:
                    'If defined, the git branch of the environment variable (must have target=preview)',
                  examples: ['feature-1'],
                }),
                Type.Null(),
              ]),
            ),
            type: Type.Optional(
              Type.Union(
                [
                  Type.Literal('system'),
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
            customEnvironmentIds: Type.Optional(
              Type.Array(Type.String({ examples: ['env_1234567890'] }), {
                description:
                  'The custom environments that the environment variable should be synced to',
              }),
            ),
            comment: Type.Optional(
              Type.String({
                maxLength: 500,
                description: 'A comment to add context on what this env var is for',
                examples: ['database connection string for production'],
              }),
            ),
          },
          { additionalProperties: false },
        ),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
