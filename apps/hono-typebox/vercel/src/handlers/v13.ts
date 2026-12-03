import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type } from 'typebox'

export const v13Handler = new Hono()
  .get(
    '/v13/deployments/:idOrUrl',
    tbValidator(
      'param',
      Type.Object({
        idOrUrl: Type.String({
          description: 'The unique identifier or hostname of the deployment.',
          examples: ['dpl_89qyp1cskzkLrVicDaZoDbjyHuDJ'],
        }),
      }),
    ),
    tbValidator(
      'query',
      Type.Object({
        withGitRepoInfo: Type.Optional(
          Type.String({
            description:
              'When `true`, the response includes the `gitSource` object with the commit SHA, branch name, and connected repository metadata. Defaults to `false`.',
            examples: ['true'],
          }),
        ),
        teamId: Type.Optional(Type.String({ examples: ['team_1a2b3c4d5e6f7g8h9i0j1k2l'] })),
        slug: Type.Optional(Type.String({ examples: ['my-team-url-slug'] })),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v13/deployments',
    tbValidator(
      'query',
      Type.Object({
        forceNew: Type.Optional(
          Type.Union([Type.Literal('0'), Type.Literal('1')], {
            description:
              'Forces a new deployment even if there is a previous similar deployment. Set to `1` to bypass deployment deduplication and always trigger a fresh build.',
            examples: ['1'],
          }),
        ),
        skipAutoDetectionConfirmation: Type.Optional(
          Type.Union([Type.Literal('0'), Type.Literal('1')], {
            description:
              'Set to `1` to skip framework auto-detection and proceed without confirmation. By default, if Vercel detects a framework that differs from the project setting, the API returns a `400` asking you to confirm. Use this to suppress that check in automated pipelines.',
            examples: ['1'],
          }),
        ),
        teamId: Type.Optional(Type.String({ examples: ['team_1a2b3c4d5e6f7g8h9i0j1k2l'] })),
        slug: Type.Optional(Type.String({ examples: ['my-team-url-slug'] })),
      }),
    ),
    tbValidator(
      'json',
      Type.Object(
        {
          buildMachine: Type.Optional(
            Type.Literal('turbo', {
              description:
                'Selects a custom build machine for this deployment without changing project settings.',
            }),
          ),
          customEnvironmentSlugOrId: Type.Optional(
            Type.String({
              description:
                'The slug or ID of a custom environment to deploy to, overriding the default target environment. When omitted, the deployment targets the environment inferred from the branch (production or preview).',
              examples: ['staging'],
            }),
          ),
          deploymentId: Type.Optional(
            Type.String({
              description:
                'The ID of an existing deployment to redeploy. All project settings and environment variables are inherited from the original unless explicitly overridden in this request. The redeployment gets a new ID, URL, and build.',
              examples: ['dpl_2qn7PZrx89yxY34vEZPD31Y9XVj6'],
            }),
          ),
          files: Type.Optional(
            Type.Array(
              Type.Union([
                Type.Object(
                  {
                    data: Type.String({
                      description:
                        'The file content, it could be either a `base64` (useful for images, etc.) of the files or the plain content for source code',
                    }),
                    encoding: Type.Optional(
                      Type.Union([Type.Literal('base64'), Type.Literal('utf-8')], {
                        description:
                          'The file content encoding, it could be either a base64 (useful for images, etc.) of the files or the plain text for source code.',
                      }),
                    ),
                    file: Type.String({
                      description: 'The file name including the whole path',
                      examples: ['folder/file.js'],
                    }),
                  },
                  {
                    additionalProperties: false,
                    description: 'Used in the case you want to inline a file inside the request',
                  },
                ),
                Type.Object(
                  {
                    file: Type.String({
                      description: 'The file path relative to the project root',
                      examples: ['folder/file.js'],
                    }),
                    sha: Type.Optional(
                      Type.String({
                        description:
                          'The file contents hashed with SHA1, used to check the integrity',
                      }),
                    ),
                    size: Type.Optional(Type.Integer({ description: 'The file size in bytes' })),
                  },
                  {
                    additionalProperties: false,
                    description:
                      'Used in the case you want to reference a file that was already uploaded',
                  },
                ),
              ]),
              {
                description:
                  'The files to include in the deployment. Each entry is either an inlined file (with `data` and `encoding`) or a reference to a previously uploaded file (with `sha` and `size`). Required for non-git deployments. Cannot be used together with `gitSource`.',
              },
            ),
          ),
          gitAccessToken: Type.Optional(
            Type.String({
              maxLength: 1024,
              description:
                'Available only to Vercel platform accounts. A read-only GitHub access token scoped to the requested repository. Use a token with a lifetime of 24 hours or less that remains valid until source retrieval completes.',
              writeOnly: true,
            }),
          ),
          gitMetadata: Type.Optional(
            Type.Object(
              {
                remoteUrl: Type.Optional(
                  Type.String({
                    description: "The git repository's remote origin url",
                    examples: ['https://github.com/vercel/next.js'],
                  }),
                ),
                commitAuthorName: Type.Optional(
                  Type.String({
                    description: 'The name of the author of the commit',
                    examples: ['kyliau'],
                  }),
                ),
                commitAuthorEmail: Type.Optional(
                  Type.String({
                    description: 'The email of the author of the commit',
                    examples: ['kyliau@example.com'],
                  }),
                ),
                commitMessage: Type.Optional(
                  Type.String({
                    description: 'The commit message',
                    examples: ['add method to measure Interaction to Next Paint (INP) (#36490)'],
                  }),
                ),
                commitRef: Type.Optional(
                  Type.String({
                    description: 'The branch on which the commit was made',
                    examples: ['main'],
                  }),
                ),
                commitSha: Type.Optional(
                  Type.String({
                    description: 'The hash of the commit',
                    examples: ['dc36199b2234c6586ebe05ec94078a895c707e29'],
                  }),
                ),
                dirty: Type.Optional(
                  Type.Boolean({
                    description:
                      'Whether or not there have been modifications to the working tree since the latest commit',
                    examples: [true],
                  }),
                ),
                ci: Type.Optional(
                  Type.Boolean({
                    description: 'True if process.env.CI was set when deploying',
                    examples: [true],
                  }),
                ),
                ciType: Type.Optional(
                  Type.String({
                    description: 'The type of CI system used',
                    examples: ['github-actions'],
                  }),
                ),
                ciGitProviderUsername: Type.Optional(
                  Type.String({
                    description:
                      'The username used for the Git Provider (e.g. GitHub) if their CI (e.g. GitHub Actions) was used, if available',
                    examples: ['rauchg'],
                  }),
                ),
                ciGitRepoVisibility: Type.Optional(
                  Type.String({
                    description:
                      'The visibility of the Git repository if their CI (e.g. GitHub Actions) was used, if available',
                    examples: ['private'],
                  }),
                ),
                rootDirectory: Type.Optional(
                  Type.String({
                    description:
                      'Path of the deployed directory relative to the detected git repository root. Empty string when deploying from the repository root.',
                    examples: ['apps/web'],
                  }),
                ),
              },
              {
                additionalProperties: false,
                description: 'Populates initial git metadata for different git providers.',
              },
            ),
          ),
          gitSource: Type.Optional(
            Type.Union(
              [
                Type.Object({
                  type: Type.Literal('vercel'),
                  repoId: Type.String({
                    description: 'The stable Vercel Git repository ID.',
                    examples: [123456789],
                  }),
                  sha: Type.String({ examples: ['a1b2c3d4e5f6g7h8i9j0k1l2m3n4o5p6q7r8s9t0'] }),
                }),
                Type.Object({
                  ref: Type.String({ examples: ['main'] }),
                  repoId: Type.Union([Type.Number(), Type.String()], { examples: [123456789] }),
                  sha: Type.Optional(
                    Type.String({ examples: ['a1b2c3d4e5f6g7h8i9j0k1l2m3n4o5p6q7r8s9t0'] }),
                  ),
                  type: Type.Literal('github'),
                }),
                Type.Object({
                  org: Type.String({ examples: ['vercel'] }),
                  ref: Type.String({ examples: ['main'] }),
                  repo: Type.String({ examples: ['next.js'] }),
                  sha: Type.Optional(
                    Type.String({ examples: ['a1b2c3d4e5f6g7h8i9j0k1l2m3n4o5p6q7r8s9t0'] }),
                  ),
                  type: Type.Literal('github'),
                }),
                Type.Object({
                  ref: Type.String({ examples: ['main'] }),
                  repoId: Type.Union([Type.Number(), Type.String()], { examples: [123456789] }),
                  sha: Type.Optional(
                    Type.String({ examples: ['a1b2c3d4e5f6g7h8i9j0k1l2m3n4o5p6q7r8s9t0'] }),
                  ),
                  type: Type.Literal('github-limited'),
                }),
                Type.Object({
                  org: Type.String({ examples: ['vercel'] }),
                  ref: Type.String({ examples: ['main'] }),
                  repo: Type.String({ examples: ['next.js'] }),
                  sha: Type.Optional(
                    Type.String({ examples: ['a1b2c3d4e5f6g7h8i9j0k1l2m3n4o5p6q7r8s9t0'] }),
                  ),
                  type: Type.Literal('github-limited'),
                }),
                Type.Object({
                  projectId: Type.Union([Type.Number(), Type.String()], { examples: [987654321] }),
                  ref: Type.String({ examples: ['main'] }),
                  sha: Type.Optional(
                    Type.String({ examples: ['a1b2c3d4e5f6g7h8i9j0k1l2m3n4o5p6q7r8s9t0'] }),
                  ),
                  type: Type.Literal('gitlab'),
                }),
                Type.Object({
                  ref: Type.String({ examples: ['main'] }),
                  repoUuid: Type.String({ examples: ['123e4567-e89b-12d3-a456-426614174000'] }),
                  sha: Type.Optional(
                    Type.String({ examples: ['a1b2c3d4e5f6g7h8i9j0k1l2m3n4o5p6q7r8s9t0'] }),
                  ),
                  type: Type.Literal('bitbucket'),
                  workspaceUuid: Type.Optional(
                    Type.String({ examples: ['987e6543-e21b-12d3-a456-426614174000'] }),
                  ),
                }),
                Type.Object({
                  owner: Type.String({ examples: ['bitbucket_user'] }),
                  ref: Type.String({ examples: ['main'] }),
                  sha: Type.Optional(
                    Type.String({ examples: ['a1b2c3d4e5f6g7h8i9j0k1l2m3n4o5p6q7r8s9t0'] }),
                  ),
                  slug: Type.String({ examples: ['my-awesome-project'] }),
                  type: Type.Literal('bitbucket'),
                }),
                Type.Object(
                  {
                    owner: Type.Optional(
                      Type.String({
                        description:
                          'The Origin workspace slug. Optional because Vercel resolves it from the linked project.',
                        examples: ['bitbucket_user'],
                      }),
                    ),
                    ref: Type.String({
                      description: 'The branch or Git reference to deploy.',
                      examples: ['main'],
                    }),
                    repo: Type.Optional(
                      Type.String({
                        description:
                          'The Origin repository name. Optional because Vercel resolves it from the linked project.',
                        examples: ['next.js'],
                      }),
                    ),
                    repoId: Type.String({
                      description:
                        'The stable Origin repository ID. Read it from the `link.repoId` field returned by the project API.',
                      examples: [123456789],
                    }),
                    sha: Type.Optional(
                      Type.String({
                        description:
                          'The commit SHA to deploy. When omitted, Vercel resolves the latest commit on `ref`.',
                        examples: ['a1b2c3d4e5f6g7h8i9j0k1l2m3n4o5p6q7r8s9t0'],
                      }),
                    ),
                    type: Type.Literal('cursor-origin'),
                  },
                  {
                    description:
                      'Deploys from the Cursor Origin repository linked to the target project. The repository ID must match the linked repository; Vercel resolves the owner and repository name from the project link.',
                  },
                ),
              ],
              {
                description:
                  'Defines the Git Repository source to be deployed. This property can not be used in combination with `files`.',
              },
            ),
          ),
          meta: Type.Optional(
            Type.Record(Type.String(), Type.String({ maxLength: 65536 }), {
              maxProperties: 100,
              description:
                "An object containing the deployment's metadata. Multiple key-value pairs can be attached to a deployment. For deployments created with a Cursor Origin `gitSource`, Vercel automatically adds `cursorOriginDeployment`, `cursorOriginCommitSha`, `cursorOriginCommitRef`, `cursorOriginCommitMessage`, `cursorOriginCommitAuthorName`, `cursorOriginCommitAuthorEmail` when available, `cursorOriginOwner`, `cursorOriginRepo`, `cursorOriginRepoId`, and `cursorOriginPrId` for pull request deployments.",
              examples: [{ foo: 'bar' }],
            }),
          ),
          monorepoManager: Type.Optional(
            Type.Union([
              Type.String({
                description:
                  'The monorepo manager that is being used for this deployment. When `null` is used no monorepo manager is selected',
              }),
              Type.Null(),
            ]),
          ),
          name: Type.String({
            description: 'A string with the project name used in the deployment URL',
            examples: ['my-instant-deployment'],
          }),
          project: Type.Optional(
            Type.String({
              description:
                'The target project identifier in which the deployment will be created. When defined, this parameter overrides name',
              examples: ['my-deployment-project'],
            }),
          ),
          projectSettings: Type.Optional(
            Type.Object(
              {
                buildCommand: Type.Optional(
                  Type.Union([
                    Type.String({
                      maxLength: 256,
                      description:
                        'The build command for this project. When `null` is used this value will be automatically detected',
                      examples: ['next build'],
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
                framework: Type.Optional(
                  Type.Union([
                    Type.Union(
                      [
                        Type.Literal('services'),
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
                        Type.Literal('mastra'),
                      ],
                      {
                        description:
                          'The framework that is being used for this project. When `null` is used no framework is selected',
                      },
                    ),
                    Type.Null(),
                  ]),
                ),
                installCommand: Type.Optional(
                  Type.Union([
                    Type.String({
                      maxLength: 256,
                      description:
                        'The install command for this project. When `null` is used this value will be automatically detected',
                      examples: ['pnpm install'],
                    }),
                    Type.Null(),
                  ]),
                ),
                nodeVersion: Type.Optional(
                  Type.Union(
                    [
                      Type.Literal('26.x'),
                      Type.Literal('24.x'),
                      Type.Literal('22.x'),
                      Type.Literal('20.x'),
                      Type.Literal('18.x'),
                      Type.Literal('16.x'),
                      Type.Literal('14.x'),
                      Type.Literal('12.x'),
                      Type.Literal('10.x'),
                      Type.Literal('8.10.x'),
                    ],
                    {
                      description:
                        'Override the Node.js version that should be used for this deployment',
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
                    description:
                      'Indicates if there are source files outside of the root directory, typically used for monorepos',
                  }),
                ),
              },
              {
                additionalProperties: false,
                description:
                  'Project settings that will be applied to the deployment. It is required for the first deployment of a project and will be saved for any following deployments',
              },
            ),
          ),
          target: Type.Optional(
            Type.String({
              description:
                'Either not defined, `staging`, `production`, or a custom environment identifier. If `staging`, a staging alias in the format `<project>-<team>.vercel.app` will be assigned. If `production`, any aliases defined in `alias` will be assigned. If omitted, the target will be `preview`.',
              examples: ['production'],
            }),
          ),
          withLatestCommit: Type.Optional(
            Type.Boolean({
              description:
                "When `true` and `deploymentId` is passed in, the sha from the previous deployment's `gitSource` is removed forcing the latest commit to be used.",
            }),
          ),
        },
        { additionalProperties: false },
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v13/deployments/:id',
    tbValidator(
      'param',
      Type.Object({
        id: Type.String({
          description: 'The ID of the deployment to be deleted',
          examples: ['dpl_5WJWYSyB7BpgTj3EuwF37WMRBXBtPQ2iTMJHJBJyRfd'],
        }),
      }),
    ),
    tbValidator(
      'query',
      Type.Object({
        url: Type.Optional(
          Type.String({
            description: 'A Deployment or Alias URL. In case it is passed, the ID will be ignored',
            examples: ['https://files-orcin-xi.vercel.app/'],
          }),
        ),
        teamId: Type.Optional(Type.String({ examples: ['team_1a2b3c4d5e6f7g8h9i0j1k2l'] })),
        slug: Type.Optional(Type.String({ examples: ['my-team-url-slug'] })),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
