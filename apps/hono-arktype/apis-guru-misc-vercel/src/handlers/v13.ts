import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'

export const v13Handler = new Hono()
  .post(
    '/v13/deployments',
    sValidator(
      'query',
      type({
        'forceNew?': type("'0' | '1'").describe(
          'Forces a new deployment even if there is a previous similar deployment',
        ),
        'skipAutoDetectionConfirmation?': type("'0' | '1'").describe(
          'Allows to skip framework detection so the API would not fail to ask for confirmation',
        ),
        'teamId?': 'string',
      }),
    ),
    sValidator(
      'json',
      type({
        '$schema?': type('string').describe(
          'Ignored. Can be set to get completions, validations and documentation in some editors.',
        ),
        'alias?': type(
          type(
            type('string').narrow(
              (data, ctx) => [...data].length <= 253 || ctx.mustBe('at most 253 characters'),
            ),
          ).array(),
        )
          .and(type('unknown[] <= 50'))
          .describe(
            'Aliases that will get assigned when the deployment is `READY` and the target is `production`. The client needs to make a `GET` request to its API to ensure the assignment',
          ),
        'build?': type({
          'env?': type({
            '[string]': type('string').narrow(
              (data, ctx) => [...data].length <= 65536 || ctx.mustBe('at most 65536 characters'),
            ),
          }).describe(
            "An object containing the deployment's environment variable names and values to be passed to Builds. Secrets can be referenced by prefixing the value with `@`",
          ),
          '+': 'reject',
        }).describe(
          'An object containing another object with information to be passed to the Build Process',
        ),
        'buildCommand?': type(
          type('string').narrow(
            (data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters'),
          ),
        )
          .or('null')
          .describe(
            'The build command for this project. When `null` is used this value will be automatically detected',
          ),
        'builds?': type(
          type(
            type({
              'config?': type({}).describe(
                'Optionally, an object including arbitrary metadata to be passed to the Builder',
              ),
              'src?': type('string')
                .narrow(
                  (data, ctx) => [...data].length <= 4096 || ctx.mustBe('at most 4096 characters'),
                )
                .describe(
                  'A glob expression or pathname. If more than one file is resolved, one build will be created per matched file. It can include `*` and `**`',
                ),
              use: type('string')
                .narrow(
                  (data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters'),
                )
                .describe(
                  'An npm module to be installed by the build process. It can include a semver compatible version (e.g.: `@org/proj@1`)',
                ),
              '+': 'reject',
            }),
          ).array(),
        )
          .and(type('0 <= unknown[] <= 128'))
          .describe('A list of build descriptions whose src references valid source files.'),
        'cleanUrls?': type('boolean').describe(
          'When set to `true`, all HTML files and Serverless Functions will have their extension removed. When visiting a path that ends with the extension, a 308 response will redirect the client to the extensionless path.',
        ),
        'crons?': type(
          type(
            type({
              path: type('string')
                .and(/^\/.*/)
                .narrow(
                  (data, ctx) => [...data].length <= 512 || ctx.mustBe('at most 512 characters'),
                ),
              schedule: type('string').narrow(
                (data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters'),
              ),
            }),
          ).array(),
        )
          .and(type('unknown[] <= 20'))
          .describe('An array of cron jobs that should be created for production Deployments.'),
        'deploymentId?': type('string').describe(
          'An deployment id for an existing deployment to redeploy',
        ),
        'devCommand?': type(
          type('string').narrow(
            (data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters'),
          ),
        )
          .or('null')
          .describe(
            'The dev command for this project. When `null` is used this value will be automatically detected',
          ),
        'env?': type({
          '[string]': type('string').narrow(
            (data, ctx) => [...data].length <= 65536 || ctx.mustBe('at most 65536 characters'),
          ),
        }).describe(
          "An object containing the deployment's environment variable names and values. Secrets can be referenced by prefixing the value with `@`",
        ),
        'files?': type(
          type(
            type({
              data: type('string').describe(
                'The file content, it could be either a `base64` (useful for images, etc.) of the files or the plain content for source code',
              ),
              'encoding?': type("'base64' | 'utf-8'").describe(
                'The file content encoding, it could be either a base64 (useful for images, etc.) of the files or the plain text for source code.',
              ),
              file: type('string').describe('The file name including the whole path'),
              '+': 'reject',
            }).describe('Used in the case you want to inline a file inside the request'),
          ).or(
            type({
              file: type('string').describe('The file path relative to the project root'),
              'sha?': type('string').describe(
                'The file contents hashed with SHA1, used to check the integrity',
              ),
              'size?': type('number.integer').describe('The file size in bytes'),
              '+': 'reject',
            }).describe('Used in the case you want to reference a file that was already uploaded'),
          ),
        )
          .array()
          .describe('A list of objects with the files to be deployed'),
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
        'functions?': type({
          '[string]': type({
            'excludeFiles?': type('string')
              .narrow(
                (data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters'),
              )
              .describe(
                'A glob pattern to match files that should be excluded from your Serverless Function. If you’re using a Community Runtime, the behavior might vary.',
              ),
            'includeFiles?': type('string')
              .narrow(
                (data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters'),
              )
              .describe(
                'A glob pattern to match files that should be included in your Serverless Function. If you’re using a Community Runtime, the behavior might vary.',
              ),
            'maxDuration?': type('number >= 1 & number <= 900').describe(
              'An integer defining how long your Serverless Function should be allowed to run on every request in seconds (between 1 and the maximum limit of your plan).',
            ),
            'memory?': type('number >= 128 & number <= 3008').describe(
              'An integer defining the memory your Serverless Function should be provided with (between 128 and 3008).',
            ),
            'runtime?': type('string')
              .narrow(
                (data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters'),
              )
              .describe('The npm package name of a Runtime, including its version'),
            '+': 'reject',
          }),
        }).describe(
          'An object describing custom options for your Serverless Functions. Each key must be glob pattern that matches the paths of the Serverless Functions you would like to customize (like `api/*.js` or `api/test.js`).',
        ),
        'git?': type({
          'deploymentEnabled?': type('boolean')
            .or(type({ '[string]': 'boolean' }))
            .describe(
              'Specifies the branches that will not trigger an auto-deployment when committing to them. Any non specified branch is `true` by default.',
            ),
        }),
        'gitMetadata?': type({
          'commitAuthorName?': type('string').describe('The name of the author of the commit'),
          'commitMessage?': type('string').describe('The commit message'),
          'commitRef?': type('string').describe('The branch on which the commit was made'),
          'commitSha?': type('string').describe('The hash of the commit'),
          'dirty?': type('boolean').describe(
            'Whether or not there have been modifications to the working tree since the latest commit',
          ),
          remoteUrl: type('string').describe("The git repository's remote origin url"),
          '+': 'reject',
        }).describe('Populates initial git metadata for different git providers.'),
        'gitSource?': type(
          type(
            type(
              type(
                type({
                  ref: 'string',
                  repoId: 'number | string',
                  'sha?': 'string',
                  type: "'github'",
                }),
              ).or(
                type({
                  org: 'string',
                  ref: 'string',
                  repo: 'string',
                  'sha?': 'string',
                  type: "'github'",
                }),
              ),
            ).or(
              type({
                projectId: 'number | string',
                ref: 'string',
                'sha?': 'string',
                type: "'gitlab'",
              }),
            ),
          ).or(
            type({
              ref: 'string',
              repoUuid: 'string',
              'sha?': 'string',
              type: "'bitbucket'",
              'workspaceUuid?': 'string',
            }),
          ),
        )
          .or(
            type({
              owner: 'string',
              ref: 'string',
              'sha?': 'string',
              slug: 'string',
              type: "'bitbucket'",
            }),
          )
          .describe(
            'Defines the Git Repository source to be deployed. This property can not be used in combination with `files`.',
          ),
        'headers?': type(
          type(
            type({
              'has?': type(
                type(
                  type(
                    type({
                      type: type("'host'").describe('The type of request element to check'),
                      value: type('string')
                        .narrow(
                          (data, ctx) =>
                            [...data].length <= 4096 || ctx.mustBe('at most 4096 characters'),
                        )
                        .describe(
                          'A regular expression used to match the value. Named groups can be used in the destination',
                        ),
                      '+': 'reject',
                    }),
                  ).or(
                    type({
                      key: type('string')
                        .narrow(
                          (data, ctx) =>
                            [...data].length <= 4096 || ctx.mustBe('at most 4096 characters'),
                        )
                        .describe('The name of the element contained in the particular type'),
                      type: type("'header' | 'cookie' | 'query'").describe(
                        'The type of request element to check',
                      ),
                      'value?': type('string')
                        .narrow(
                          (data, ctx) =>
                            [...data].length <= 4096 || ctx.mustBe('at most 4096 characters'),
                        )
                        .describe(
                          'A regular expression used to match the value. Named groups can be used in the destination',
                        ),
                      '+': 'reject',
                    }),
                  ),
                ).array(),
              )
                .and(type('unknown[] <= 16'))
                .describe('An array of requirements that are needed to match'),
              headers: type(
                type(
                  type({
                    key: type('string').narrow(
                      (data, ctx) =>
                        [...data].length <= 4096 || ctx.mustBe('at most 4096 characters'),
                    ),
                    value: type('string').narrow(
                      (data, ctx) =>
                        [...data].length <= 4096 || ctx.mustBe('at most 4096 characters'),
                    ),
                    '+': 'reject',
                  }),
                ).array(),
              )
                .and(type('unknown[] <= 1024'))
                .describe('An array of key/value pairs representing each response header.'),
              'missing?': type(
                type(
                  type(
                    type({
                      type: type("'host'").describe('The type of request element to check'),
                      value: type('string')
                        .narrow(
                          (data, ctx) =>
                            [...data].length <= 4096 || ctx.mustBe('at most 4096 characters'),
                        )
                        .describe(
                          'A regular expression used to match the value. Named groups can be used in the destination',
                        ),
                      '+': 'reject',
                    }),
                  ).or(
                    type({
                      key: type('string')
                        .narrow(
                          (data, ctx) =>
                            [...data].length <= 4096 || ctx.mustBe('at most 4096 characters'),
                        )
                        .describe('The name of the element contained in the particular type'),
                      type: type("'header' | 'cookie' | 'query'").describe(
                        'The type of request element to check',
                      ),
                      'value?': type('string')
                        .narrow(
                          (data, ctx) =>
                            [...data].length <= 4096 || ctx.mustBe('at most 4096 characters'),
                        )
                        .describe(
                          'A regular expression used to match the value. Named groups can be used in the destination',
                        ),
                      '+': 'reject',
                    }),
                  ),
                ).array(),
              )
                .and(type('unknown[] <= 16'))
                .describe('An array of requirements that are needed to match'),
              source: type('string')
                .narrow(
                  (data, ctx) => [...data].length <= 4096 || ctx.mustBe('at most 4096 characters'),
                )
                .describe('A pattern that matches each incoming pathname (excluding querystring)'),
              '+': 'reject',
            }),
          ).array(),
        )
          .and(type('unknown[] <= 1024'))
          .describe('A list of header definitions.'),
        'ignoreCommand?': type(
          type('string').narrow(
            (data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters'),
          ),
        ).or('null'),
        'installCommand?': type(
          type('string').narrow(
            (data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters'),
          ),
        )
          .or('null')
          .describe(
            'The install command for this project. When `null` is used this value will be automatically detected',
          ),
        'meta?': type({
          '[string]': type('string').narrow(
            (data, ctx) => [...data].length <= 65536 || ctx.mustBe('at most 65536 characters'),
          ),
        }).describe(
          "An object containing the deployment's metadata. Multiple key-value pairs can be attached to a deployment",
        ),
        'monorepoManager?': type('string | null').describe(
          'The monorepo manager that is being used for this deployment. When `null` is used no monorepo manager is selected',
        ),
        name: type('string').describe('A string with the project name used in the deployment URL'),
        'outputDirectory?': type(
          type('string').narrow(
            (data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters'),
          ),
        )
          .or('null')
          .describe(
            'The output directory of the project. When `null` is used this value will be automatically detected',
          ),
        'project?': type('string').describe(
          'The target project identifier in which the deployment will be created. When defined, this parameter overrides name',
        ),
        'projectSettings?': type({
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
          'installCommand?': type(
            type('string').narrow(
              (data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters'),
            ),
          )
            .or('null')
            .describe(
              'The install command for this project. When `null` is used this value will be automatically detected',
            ),
          'outputDirectory?': type(
            type('string').narrow(
              (data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters'),
            ),
          )
            .or('null')
            .describe(
              'The output directory of the project. When `null` is used this value will be automatically detected',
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
            'Indicates if there are source files outside of the root directory, typically used for monorepos',
          ),
          '+': 'reject',
        }).describe(
          'Project settings that will be applied to the deployment. It is required for the first deployment of a project and will be saved for any following deployments',
        ),
        'public?': type('boolean').describe(
          "Whether a deployment's source and logs are available publicly",
        ),
        'redirects?': type(
          type(
            type({
              destination: type('string')
                .narrow(
                  (data, ctx) => [...data].length <= 4096 || ctx.mustBe('at most 4096 characters'),
                )
                .describe(
                  'A location destination defined as an absolute pathname or external URL.',
                ),
              'has?': type(
                type(
                  type(
                    type({
                      type: type("'host'").describe('The type of request element to check'),
                      value: type('string')
                        .narrow(
                          (data, ctx) =>
                            [...data].length <= 4096 || ctx.mustBe('at most 4096 characters'),
                        )
                        .describe(
                          'A regular expression used to match the value. Named groups can be used in the destination',
                        ),
                      '+': 'reject',
                    }),
                  ).or(
                    type({
                      key: type('string')
                        .narrow(
                          (data, ctx) =>
                            [...data].length <= 4096 || ctx.mustBe('at most 4096 characters'),
                        )
                        .describe('The name of the element contained in the particular type'),
                      type: type("'header' | 'cookie' | 'query'").describe(
                        'The type of request element to check',
                      ),
                      'value?': type('string')
                        .narrow(
                          (data, ctx) =>
                            [...data].length <= 4096 || ctx.mustBe('at most 4096 characters'),
                        )
                        .describe(
                          'A regular expression used to match the value. Named groups can be used in the destination',
                        ),
                      '+': 'reject',
                    }),
                  ),
                ).array(),
              )
                .and(type('unknown[] <= 16'))
                .describe('An array of requirements that are needed to match'),
              'missing?': type(
                type(
                  type(
                    type({
                      type: type("'host'").describe('The type of request element to check'),
                      value: type('string')
                        .narrow(
                          (data, ctx) =>
                            [...data].length <= 4096 || ctx.mustBe('at most 4096 characters'),
                        )
                        .describe(
                          'A regular expression used to match the value. Named groups can be used in the destination',
                        ),
                      '+': 'reject',
                    }),
                  ).or(
                    type({
                      key: type('string')
                        .narrow(
                          (data, ctx) =>
                            [...data].length <= 4096 || ctx.mustBe('at most 4096 characters'),
                        )
                        .describe('The name of the element contained in the particular type'),
                      type: type("'header' | 'cookie' | 'query'").describe(
                        'The type of request element to check',
                      ),
                      'value?': type('string')
                        .narrow(
                          (data, ctx) =>
                            [...data].length <= 4096 || ctx.mustBe('at most 4096 characters'),
                        )
                        .describe(
                          'A regular expression used to match the value. Named groups can be used in the destination',
                        ),
                      '+': 'reject',
                    }),
                  ),
                ).array(),
              )
                .and(type('unknown[] <= 16'))
                .describe('An array of requirements that are needed to match'),
              'permanent?': type('boolean').describe(
                'A boolean to toggle between permanent and temporary redirect. When `true`, the status code is `308`. When `false` the status code is `307`.',
              ),
              source: type('string')
                .narrow(
                  (data, ctx) => [...data].length <= 4096 || ctx.mustBe('at most 4096 characters'),
                )
                .describe('A pattern that matches each incoming pathname (excluding querystring).'),
              '+': 'reject',
            }),
          ).array(),
        )
          .and(type('unknown[] <= 1024'))
          .describe('A list of redirect definitions.'),
        'regions?': type(
          type(
            type('string').narrow(
              (data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters'),
            ),
          ).array(),
        )
          .and(type('1 <= unknown[] <= 1000'))
          .describe(
            "An array of the regions the deployment's Serverless Functions should be deployed to",
          ),
        'rewrites?': type(
          type(
            type({
              destination: type('string')
                .narrow(
                  (data, ctx) => [...data].length <= 4096 || ctx.mustBe('at most 4096 characters'),
                )
                .describe('An absolute pathname to an existing resource or an external URL.'),
              'has?': type(
                type(
                  type(
                    type({
                      type: type("'host'").describe('The type of request element to check'),
                      value: type('string')
                        .narrow(
                          (data, ctx) =>
                            [...data].length <= 4096 || ctx.mustBe('at most 4096 characters'),
                        )
                        .describe(
                          'A regular expression used to match the value. Named groups can be used in the destination',
                        ),
                      '+': 'reject',
                    }),
                  ).or(
                    type({
                      key: type('string')
                        .narrow(
                          (data, ctx) =>
                            [...data].length <= 4096 || ctx.mustBe('at most 4096 characters'),
                        )
                        .describe('The name of the element contained in the particular type'),
                      type: type("'header' | 'cookie' | 'query'").describe(
                        'The type of request element to check',
                      ),
                      'value?': type('string')
                        .narrow(
                          (data, ctx) =>
                            [...data].length <= 4096 || ctx.mustBe('at most 4096 characters'),
                        )
                        .describe(
                          'A regular expression used to match the value. Named groups can be used in the destination',
                        ),
                      '+': 'reject',
                    }),
                  ),
                ).array(),
              )
                .and(type('unknown[] <= 16'))
                .describe('An array of requirements that are needed to match'),
              'missing?': type(
                type(
                  type(
                    type({
                      type: type("'host'").describe('The type of request element to check'),
                      value: type('string')
                        .narrow(
                          (data, ctx) =>
                            [...data].length <= 4096 || ctx.mustBe('at most 4096 characters'),
                        )
                        .describe(
                          'A regular expression used to match the value. Named groups can be used in the destination',
                        ),
                      '+': 'reject',
                    }),
                  ).or(
                    type({
                      key: type('string')
                        .narrow(
                          (data, ctx) =>
                            [...data].length <= 4096 || ctx.mustBe('at most 4096 characters'),
                        )
                        .describe('The name of the element contained in the particular type'),
                      type: type("'header' | 'cookie' | 'query'").describe(
                        'The type of request element to check',
                      ),
                      'value?': type('string')
                        .narrow(
                          (data, ctx) =>
                            [...data].length <= 4096 || ctx.mustBe('at most 4096 characters'),
                        )
                        .describe(
                          'A regular expression used to match the value. Named groups can be used in the destination',
                        ),
                      '+': 'reject',
                    }),
                  ),
                ).array(),
              )
                .and(type('unknown[] <= 16'))
                .describe('An array of requirements that are needed to match'),
              source: type('string')
                .narrow(
                  (data, ctx) => [...data].length <= 4096 || ctx.mustBe('at most 4096 characters'),
                )
                .describe('A pattern that matches each incoming pathname (excluding querystring).'),
              '+': 'reject',
            }),
          ).array(),
        )
          .and(type('unknown[] <= 1024'))
          .describe('A list of rewrite definitions.'),
        'routes?': type(
          type(
            type(
              type({
                'caseSensitive?': 'boolean',
                'check?': 'boolean',
                'continue?': 'boolean',
                'dest?': type('string').narrow(
                  (data, ctx) => [...data].length <= 4096 || ctx.mustBe('at most 4096 characters'),
                ),
                'has?': type(
                  type(
                    type(
                      type({
                        type: type("'host'").describe('The type of request element to check'),
                        value: type('string')
                          .narrow(
                            (data, ctx) =>
                              [...data].length <= 4096 || ctx.mustBe('at most 4096 characters'),
                          )
                          .describe(
                            'A regular expression used to match the value. Named groups can be used in the destination',
                          ),
                        '+': 'reject',
                      }),
                    ).or(
                      type({
                        key: type('string')
                          .narrow(
                            (data, ctx) =>
                              [...data].length <= 4096 || ctx.mustBe('at most 4096 characters'),
                          )
                          .describe('The name of the element contained in the particular type'),
                        type: type("'header' | 'cookie' | 'query'").describe(
                          'The type of request element to check',
                        ),
                        'value?': type('string')
                          .narrow(
                            (data, ctx) =>
                              [...data].length <= 4096 || ctx.mustBe('at most 4096 characters'),
                          )
                          .describe(
                            'A regular expression used to match the value. Named groups can be used in the destination',
                          ),
                        '+': 'reject',
                      }),
                    ),
                  ).array(),
                )
                  .and(type('unknown[] <= 16'))
                  .describe('An array of requirements that are needed to match'),
                'headers?': type({
                  '[string]': type('string').narrow(
                    (data, ctx) =>
                      [...data].length <= 4096 || ctx.mustBe('at most 4096 characters'),
                  ),
                }),
                'important?': 'boolean',
                'locale?': type({
                  'cookie?': type('string').narrow(
                    (data, ctx) =>
                      [...data].length <= 4096 || ctx.mustBe('at most 4096 characters'),
                  ),
                  'default?': type('string').narrow(
                    (data, ctx) =>
                      [...data].length <= 4096 || ctx.mustBe('at most 4096 characters'),
                  ),
                  'path?': type('string').narrow(
                    (data, ctx) =>
                      [...data].length <= 4096 || ctx.mustBe('at most 4096 characters'),
                  ),
                  'redirect?': type({
                    '[string]': type('string').narrow(
                      (data, ctx) =>
                        [...data].length <= 4096 || ctx.mustBe('at most 4096 characters'),
                    ),
                  }),
                  'value?': type('string').narrow(
                    (data, ctx) =>
                      [...data].length <= 4096 || ctx.mustBe('at most 4096 characters'),
                  ),
                  '+': 'reject',
                }).narrow((data) => Object.keys(data).length >= 1),
                'methods?': type(
                  type(
                    type('string').narrow(
                      (data, ctx) => [...data].length <= 32 || ctx.mustBe('at most 32 characters'),
                    ),
                  ).array(),
                ).and(type('unknown[] <= 10')),
                'middleware?': 'number',
                'middlewarePath?': 'string',
                'middlewareRawSrc?': 'string[]',
                'missing?': type(
                  type(
                    type(
                      type({
                        type: type("'host'").describe('The type of request element to check'),
                        value: type('string')
                          .narrow(
                            (data, ctx) =>
                              [...data].length <= 4096 || ctx.mustBe('at most 4096 characters'),
                          )
                          .describe(
                            'A regular expression used to match the value. Named groups can be used in the destination',
                          ),
                        '+': 'reject',
                      }),
                    ).or(
                      type({
                        key: type('string')
                          .narrow(
                            (data, ctx) =>
                              [...data].length <= 4096 || ctx.mustBe('at most 4096 characters'),
                          )
                          .describe('The name of the element contained in the particular type'),
                        type: type("'header' | 'cookie' | 'query'").describe(
                          'The type of request element to check',
                        ),
                        'value?': type('string')
                          .narrow(
                            (data, ctx) =>
                              [...data].length <= 4096 || ctx.mustBe('at most 4096 characters'),
                          )
                          .describe(
                            'A regular expression used to match the value. Named groups can be used in the destination',
                          ),
                        '+': 'reject',
                      }),
                    ),
                  ).array(),
                )
                  .and(type('unknown[] <= 16'))
                  .describe('An array of requirements that are needed to match'),
                'override?': 'boolean',
                src: type('string').narrow(
                  (data, ctx) => [...data].length <= 4096 || ctx.mustBe('at most 4096 characters'),
                ),
                'status?': 'number.integer >= 100 & number.integer <= 999',
                'user?': 'boolean',
                '+': 'reject',
              }),
            ).or(
              type({
                handle: "'error' | 'filesystem' | 'hit' | 'miss' | 'resource' | 'rewrite'",
                '+': 'reject',
              }),
            ),
          ).array(),
        )
          .and(type('unknown[] <= 1024'))
          .describe(
            'A list of routes objects used to rewrite paths to point towards other internal or external paths',
          ),
        'target?': type("'staging' | 'production'").describe(
          'Either not defined, `staging`, or `production`. If `staging`, a staging alias in the format `<project>.<team>.now.sh` will be assigned. If `production`, any aliases defined in `alias` will be assigned',
        ),
        'trailingSlash?': type('boolean').describe(
          'When `false`, visiting a path that ends with a forward slash will respond with a `308` status code and redirect to the path without the trailing slash.',
        ),
        'withLatestCommit?': type('boolean').describe(
          "When `true` and `deploymentId` is passed in, the sha from the previous deployment's `gitSource` is removed forcing the latest commit to be used.",
        ),
        '+': 'reject',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v13/deployments/:idOrUrl',
    sValidator(
      'param',
      type({
        idOrUrl: type('string').describe('The unique identifier or hostname of the deployment.'),
      }),
    ),
    sValidator(
      'query',
      type({
        'withGitRepoInfo?': type('string').describe('Whether to add in gitRepo information.'),
        'teamId?': 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v13/deployments/:id',
    sValidator(
      'param',
      type({ id: type('string').describe('The ID of the deployment to be deleted') }),
    ),
    sValidator(
      'query',
      type({
        'url?': type('string').describe(
          'A Deployment or Alias URL. In case it is passed, the ID will be ignored',
        ),
        'teamId?': 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
