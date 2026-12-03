import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type } from 'typebox'

export const v11Handler = new Hono().post(
  '/v11/projects',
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
        expiration: Type.Optional(
          Type.Object(
            {
              timeframe: Type.Union(
                [
                  Type.Literal('1-hour'),
                  Type.Literal('1-day'),
                  Type.Literal('1-week'),
                  Type.Literal('2-week'),
                  Type.Literal('1-month'),
                ],
                { description: 'How far in the future the project will be automatically deleted' },
              ),
            },
            {
              additionalProperties: false,
              description:
                'Schedules the project for automatic deletion after the given timeframe.',
            },
          ),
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
              key: Type.String({ description: 'Name of the ENV variable' }),
              target: Type.Union(
                [
                  Type.Union([
                    Type.Literal('production'),
                    Type.Literal('preview'),
                    Type.Literal('development'),
                  ]),
                  Type.Array(
                    Type.Union([
                      Type.Literal('production'),
                      Type.Literal('preview'),
                      Type.Literal('development'),
                    ]),
                  ),
                ],
                {
                  description:
                    'Deployment Target or Targets in which the ENV variable will be used',
                },
              ),
              gitBranch: Type.Optional(
                Type.String({
                  maxLength: 250,
                  description:
                    'If defined, the git branch of the environment variable (must have target=preview)',
                }),
              ),
              type: Type.Optional(
                Type.Union(
                  [
                    Type.Literal('system'),
                    Type.Literal('encrypted'),
                    Type.Literal('plain'),
                    Type.Literal('sensitive'),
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
                'The framework for this project. If you do not send this field, Vercel detects the framework on the first deployment. If you send `null`, the project uses the \\"Other\\" preset and Vercel does not detect the framework.',
            },
          ),
        ),
        gitRepository: Type.Optional(
          Type.Object(
            {
              repo: Type.String({
                description: 'The name of the git repository. For example: \\"vercel/next.js\\"',
              }),
              type: Type.Union(
                [
                  Type.Literal('github'),
                  Type.Literal('github-limited'),
                  Type.Literal('gitlab'),
                  Type.Literal('bitbucket'),
                  Type.Literal('vercel'),
                  Type.Literal('cursor-origin'),
                ],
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
          maxLength: 100,
          description: 'The desired name for the project',
          examples: ['a-project-name'],
        }),
        skipGitConnectDuringLink: Type.Optional(
          Type.Boolean({
            description:
              'Opts-out of the message prompting a CLI user to connect a Git repository in `vercel link`.',
            deprecated: true,
          }),
        ),
        ssoProtection: Type.Optional(
          Type.Union([
            Type.Object(
              {
                deploymentType: Type.Union([
                  Type.Literal('all'),
                  Type.Literal('preview'),
                  Type.Literal('prod_deployment_urls_and_all_previews'),
                  Type.Literal('all_except_custom_domains'),
                ]),
              },
              {
                description:
                  'The Vercel Auth setting for the project (historically named \\"SSO Protection\\")',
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
        enableAffectedProjectsDeployments: Type.Optional(
          Type.Boolean({
            description:
              'Opt-in to skip deployments when there are no changes to the root directory and its dependencies',
          }),
        ),
        resourceConfig: Type.Optional(
          Type.Object(
            {
              buildMachineType: Type.Optional(
                Type.Union([
                  Type.Literal('standard'),
                  Type.Literal('basic'),
                  Type.Literal('enhanced'),
                  Type.Literal('turbo'),
                  Type.Literal('elastic'),
                ]),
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
              buildMachineSelection: Type.Optional(
                Type.Union([Type.Literal('elastic'), Type.Literal('fixed')]),
              ),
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
              enableFunctionsBeta: Type.Optional(Type.Boolean()),
            },
            {
              additionalProperties: false,
              description: 'Specifies resource override configuration for the project',
            },
          ),
        ),
      },
      { additionalProperties: false },
    ),
  ),
  (c) => { throw new Error('Not implemented') },
)
