import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type, Codec } from 'typebox'

export const v9Handler = new Hono()
  .get(
    '/v9/domains/:domain/verification',
    tbValidator(
      'param',
      Type.Object({
        domain: Type.String({
          description: 'The domain name to get the verification record for',
          examples: ['example.com'],
        }),
      }),
    ),
    tbValidator(
      'query',
      Type.Object({
        teamId: Type.Optional(Type.String({ examples: ['team_1a2b3c4d5e6f7g8h9i0j1k2l'] })),
        slug: Type.Optional(Type.String({ examples: ['my-team-url-slug'] })),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v9/domains/:domain/claim',
    tbValidator(
      'param',
      Type.Object({
        domain: Type.String({
          description: 'The domain name to claim ownership of',
          examples: ['example.com'],
        }),
      }),
    ),
    tbValidator(
      'query',
      Type.Object({
        teamId: Type.Optional(Type.String({ examples: ['team_1a2b3c4d5e6f7g8h9i0j1k2l'] })),
        slug: Type.Optional(Type.String({ examples: ['my-team-url-slug'] })),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v9/projects/:idOrName',
    tbValidator(
      'param',
      Type.Object({
        idOrName: Type.String({
          description: 'The unique project identifier or the project name',
          examples: ['prj_12HKQaOmR5t5Uy6vdcQsNIiZgHGB'],
        }),
      }),
    ),
    tbValidator(
      'query',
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
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v9/projects/:idOrName',
    tbValidator(
      'param',
      Type.Object({
        idOrName: Type.String({
          description: 'The unique project identifier or the project name',
          examples: ['prj_12HKQaOmR5t5Uy6vdcQsNIiZgHGB'],
        }),
      }),
    ),
    tbValidator(
      'query',
      Type.Object({
        teamId: Type.Optional(Type.String({ examples: ['team_1a2b3c4d5e6f7g8h9i0j1k2l'] })),
        slug: Type.Optional(Type.String({ examples: ['my-team-url-slug'] })),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/v9/projects/:idOrName',
    tbValidator(
      'param',
      Type.Object({
        idOrName: Type.String({
          description: 'The unique project identifier or the project name',
          examples: ['prj_12HKQaOmR5t5Uy6vdcQsNIiZgHGB'],
        }),
      }),
    ),
    tbValidator(
      'query',
      Type.Object({
        teamId: Type.Optional(Type.String({ examples: ['team_1a2b3c4d5e6f7g8h9i0j1k2l'] })),
        slug: Type.Optional(Type.String({ examples: ['my-team-url-slug'] })),
      }),
    ),
    tbValidator(
      'json',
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
              description: 'Specifies whether customer support can see git source for a deployment',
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
            Type.Boolean({ description: 'Specifies whether Git LFS is enabled for this project.' }),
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
                description: 'Specifies whether preview deployments are disabled for this project.',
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
                    Type.String({ description: 'Comma-separated list of drain endpoint domains' }),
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
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v9/projects/:idOrName/custom-environments',
    tbValidator(
      'param',
      Type.Object({
        idOrName: Type.String({ description: 'The unique project identifier or the project name' }),
      }),
    ),
    tbValidator(
      'query',
      Type.Object({
        gitBranch: Type.Optional(
          Type.String({ description: 'Fetch custom environments for a specific git branch' }),
        ),
        teamId: Type.Optional(Type.String({ examples: ['team_1a2b3c4d5e6f7g8h9i0j1k2l'] })),
        slug: Type.Optional(Type.String({ examples: ['my-team-url-slug'] })),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v9/projects/:idOrName/custom-environments',
    tbValidator(
      'param',
      Type.Object({
        idOrName: Type.String({ description: 'The unique project identifier or the project name' }),
      }),
    ),
    tbValidator(
      'query',
      Type.Object({
        teamId: Type.Optional(Type.String({ examples: ['team_1a2b3c4d5e6f7g8h9i0j1k2l'] })),
        slug: Type.Optional(Type.String({ examples: ['my-team-url-slug'] })),
      }),
    ),
    tbValidator(
      'json',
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
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v9/projects/:idOrName/custom-environments/:environmentSlugOrId',
    tbValidator(
      'param',
      Type.Object({
        idOrName: Type.String({ description: 'The unique project identifier or the project name' }),
        environmentSlugOrId: Type.String({
          description: 'The unique custom environment identifier within the project',
        }),
      }),
    ),
    tbValidator(
      'query',
      Type.Object({
        teamId: Type.Optional(Type.String({ examples: ['team_1a2b3c4d5e6f7g8h9i0j1k2l'] })),
        slug: Type.Optional(Type.String({ examples: ['my-team-url-slug'] })),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v9/projects/:idOrName/custom-environments/:environmentSlugOrId',
    tbValidator(
      'param',
      Type.Object({
        idOrName: Type.String({ description: 'The unique project identifier or the project name' }),
        environmentSlugOrId: Type.String({
          description: 'The unique custom environment identifier within the project',
        }),
      }),
    ),
    tbValidator(
      'query',
      Type.Object({
        teamId: Type.Optional(Type.String({ examples: ['team_1a2b3c4d5e6f7g8h9i0j1k2l'] })),
        slug: Type.Optional(Type.String({ examples: ['my-team-url-slug'] })),
      }),
    ),
    tbValidator(
      'json',
      Type.Object({
        deleteUnassignedEnvironmentVariables: Type.Optional(
          Type.Boolean({
            description: 'Delete Environment Variables that are not assigned to any environments.',
          }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/v9/projects/:idOrName/custom-environments/:environmentSlugOrId',
    tbValidator(
      'param',
      Type.Object({
        idOrName: Type.String({ description: 'The unique project identifier or the project name' }),
        environmentSlugOrId: Type.String({
          description: 'The unique custom environment identifier within the project',
        }),
      }),
    ),
    tbValidator(
      'query',
      Type.Object({
        teamId: Type.Optional(Type.String({ examples: ['team_1a2b3c4d5e6f7g8h9i0j1k2l'] })),
        slug: Type.Optional(Type.String({ examples: ['my-team-url-slug'] })),
      }),
    ),
    tbValidator(
      'json',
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
                  { description: 'Type of matcher. One of "equals", "startsWith", or "endsWith".' },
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
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v9/projects/:idOrName/domains',
    tbValidator(
      'param',
      Type.Object({
        idOrName: Type.Union([Type.String()], {
          description: 'The unique project identifier or the project name',
        }),
      }),
    ),
    tbValidator(
      'query',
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
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v9/projects/:idOrName/domains/:domain',
    tbValidator(
      'param',
      Type.Object({
        idOrName: Type.String({ description: 'The unique project identifier or the project name' }),
        domain: Type.String({
          description: 'The project domain name',
          examples: ['www.example.com'],
        }),
      }),
    ),
    tbValidator(
      'query',
      Type.Object({
        teamId: Type.Optional(Type.String({ examples: ['team_1a2b3c4d5e6f7g8h9i0j1k2l'] })),
        slug: Type.Optional(Type.String({ examples: ['my-team-url-slug'] })),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v9/projects/:idOrName/domains/:domain',
    tbValidator(
      'param',
      Type.Object({
        idOrName: Type.String({ description: 'The unique project identifier or the project name' }),
        domain: Type.String({
          description: 'The project domain name',
          examples: ['www.example.com'],
        }),
      }),
    ),
    tbValidator(
      'query',
      Type.Object({
        teamId: Type.Optional(Type.String({ examples: ['team_1a2b3c4d5e6f7g8h9i0j1k2l'] })),
        slug: Type.Optional(Type.String({ examples: ['my-team-url-slug'] })),
      }),
    ),
    tbValidator(
      'json',
      Type.Object({
        removeRedirects: Type.Optional(
          Type.Boolean({
            description:
              'Whether to remove all domains from this project that redirect to the domain being removed.',
          }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/v9/projects/:idOrName/domains/:domain',
    tbValidator(
      'param',
      Type.Object({
        idOrName: Type.String({ description: 'The unique project identifier or the project name' }),
        domain: Type.String({
          description: 'The project domain name',
          examples: ['www.example.com'],
        }),
      }),
    ),
    tbValidator(
      'query',
      Type.Object({
        teamId: Type.Optional(Type.String({ examples: ['team_1a2b3c4d5e6f7g8h9i0j1k2l'] })),
        slug: Type.Optional(Type.String({ examples: ['my-team-url-slug'] })),
      }),
    ),
    tbValidator(
      'json',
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
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v9/projects/:idOrName/domains/:domain/verify',
    tbValidator(
      'param',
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
    tbValidator(
      'query',
      Type.Object({
        teamId: Type.Optional(Type.String({ examples: ['team_1a2b3c4d5e6f7g8h9i0j1k2l'] })),
        slug: Type.Optional(Type.String({ examples: ['my-team-url-slug'] })),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v9/projects/:idOrName/env/:id',
    tbValidator(
      'param',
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
    tbValidator(
      'query',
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
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/v9/projects/:idOrName/env/:id',
    tbValidator(
      'param',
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
    tbValidator(
      'query',
      Type.Object({
        teamId: Type.Optional(Type.String({ examples: ['team_1a2b3c4d5e6f7g8h9i0j1k2l'] })),
        slug: Type.Optional(Type.String({ examples: ['my-team-url-slug'] })),
      }),
    ),
    tbValidator(
      'json',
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
    (c) => { throw new Error('Not implemented') },
  )
