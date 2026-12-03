import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Type, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
import { Compile } from 'typebox/compile'
import {
  ProjectSettingsSchema,
  TriggerPipelineRequestSchema,
  PipelineNotTriggeredResponseSchema,
  PipelineTriggeredResponseSchema,
  _401InvalidTokenResponse,
  _404EntityNotFoundResponse,
  _429RateLimitExceededResponse,
  _500InternalServerErrorResponse,
  _400UnexpectedRequestBodyResponse,
  _403PermissionDeniedResponse,
  _404ProjectNotFoundResponse,
} from '../components'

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

export const projectHandler = new Hono()
  .get(
    '/project/:project-slug',
    describeRoute({
      summary: 'Get a project',
      description: 'Retrieves a project by project slug.',
      tags: ['Project'],
      operationId: 'getProjectBySlug',
      responses: {
        '200': {
          description: 'A project object',
          content: {
            'application/json': {
              schema: resolver(
                toStandardSchemaV1(
                  Type.Object(
                    {
                      slug: Type.String({
                        description:
                          'Project slug in the form `vcs-slug/org-name/repo-name`. The `/` characters may be URL-escaped. For projects that use GitLab or GitHub App, use `circleci` as the `vcs-slug`, replace `org-name` with the organization ID (found in Organization Settings), and replace `repo-name` with the project ID (found in Project Settings).',
                        examples: ['gh/CircleCI-Public/api-preview-docs'],
                      }),
                      name: Type.String({
                        description: 'The name of the project',
                        examples: ['api-preview-docs'],
                      }),
                      id: Type.String({ format: 'uuid' }),
                      organization_name: Type.String({
                        description: 'The name of the organization the project belongs to',
                        examples: ['CircleCI-Public'],
                      }),
                      organization_slug: Type.String({
                        description: 'The slug of the organization the project belongs to',
                        examples: ['gh/CircleCI-Public'],
                      }),
                      organization_id: Type.String({
                        format: 'uuid',
                        description: 'The id of the organization the project belongs to',
                        examples: ['ec6887ec-7d44-4b31-b468-7e552408ee32'],
                      }),
                      vcs_info: Type.Object(
                        {
                          vcs_url: Type.String({
                            description: "URL to the repository hosting the project's code",
                            examples: ['https://github.com/CircleCI-Public/api-preview-docs'],
                          }),
                          provider: Type.Union(
                            [
                              Type.Literal('Bitbucket'),
                              Type.Literal('CircleCI'),
                              Type.Literal('GitHub'),
                            ],
                            { description: 'The VCS provider' },
                          ),
                          default_branch: Type.String({ examples: ['main'] }),
                        },
                        {
                          description:
                            'Information about the VCS that hosts the project source code.',
                        },
                      ),
                    },
                    { description: 'NOTE: The definition of Project is subject to change.' },
                  ),
                ),
              ),
            },
          },
        },
        default: {
          content: {
            'application/json': {
              schema: resolver(
                toStandardSchemaV1(Type.Object({ message: Type.Optional(Type.String()) })),
              ),
            },
          },
          description: 'Error response.',
        },
      },
    }),
    validator('param', toStandardSchemaV1(Type.Object({ 'project-slug': Type.String() }))),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/project/:project-slug',
    describeRoute({
      summary: 'Delete a project',
      description: 'Deletes a project by project slug',
      tags: ['Project'],
      operationId: 'deleteProjectBySlug',
      responses: {
        '200': {
          description: 'A confirmation message.',
          content: {
            'application/json': {
              schema: resolver(
                toStandardSchemaV1(
                  Type.Object(
                    { message: Type.String({ description: 'A human-readable message' }) },
                    { description: 'message response' },
                  ),
                ),
              ),
            },
          },
        },
        default: {
          content: {
            'application/json': {
              schema: resolver(
                toStandardSchemaV1(Type.Object({ message: Type.Optional(Type.String()) })),
              ),
            },
          },
          description: 'Error response.',
        },
      },
    }),
    validator('param', toStandardSchemaV1(Type.Object({ 'project-slug': Type.String() }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/project/:project-slug/checkout-key',
    describeRoute({
      summary: 'Get all checkout keys',
      description: 'Returns a sequence of checkout keys for `:project`.',
      tags: ['Project'],
      operationId: 'listCheckoutKeys',
      responses: {
        '200': {
          description: 'A sequence of checkout keys.',
          content: {
            'application/json': {
              schema: resolver(
                toStandardSchemaV1(
                  Type.Object({
                    items: Type.Array(
                      Type.Object(
                        {
                          'public-key': Type.String({
                            description: 'A public SSH key.',
                            examples: ['ssh-rsa ...'],
                          }),
                          type: Type.Union(
                            [Type.Literal('deploy-key'), Type.Literal('github-user-key')],
                            {
                              description:
                                'The type of checkout key. This may be either `deploy-key` or `github-user-key`.',
                              examples: ['deploy-key'],
                            },
                          ),
                          fingerprint: Type.String({
                            description: 'An SSH key fingerprint.',
                            examples: ['c9:0b:1c:4f:d5:65:56:b9:ad:88:f9:81:2b:37:74:2f'],
                          }),
                          preferred: Type.Boolean({
                            description: 'A boolean value that indicates if this key is preferred.',
                            examples: [true],
                          }),
                          'created-at': Type.String({
                            format: 'date-time',
                            description: 'The date and time the checkout key was created.',
                            examples: ['2015-09-21T17:29:21.042Z'],
                          }),
                        },
                        { description: 'A checkout key' },
                      ),
                    ),
                    next_page_token: Type.String({
                      description:
                        'A token to pass as a `page-token` query parameter to return the next page of results.',
                    }),
                  }),
                ),
              ),
            },
          },
        },
        default: {
          content: {
            'application/json': {
              schema: resolver(
                toStandardSchemaV1(Type.Object({ message: Type.Optional(Type.String()) })),
              ),
            },
          },
          description: 'Error response.',
        },
      },
    }),
    validator('param', toStandardSchemaV1(Type.Object({ 'project-slug': Type.String() }))),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          digest: Type.Optional(Type.Union([Type.Literal('sha256'), Type.Literal('md5')])),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/project/:project-slug/checkout-key',
    describeRoute({
      summary: 'Create a new checkout key',
      description:
        'Not available to projects that use GitLab or GitHub App. Creates a new checkout key. This API request is only usable with a user API token.\n                           Please ensure that you have authorized your account with GitHub before creating user keys.\n                           This is necessary to give CircleCI the permission to create a user key associated with\n                           your GitHub user account. You can find this page by visiting Project Settings > Checkout SSH Keys',
      tags: ['Project'],
      operationId: 'createCheckoutKey',
      responses: {
        '201': {
          description: 'The checkout key.',
          content: {
            'application/json': {
              schema: resolver(
                toStandardSchemaV1(
                  Type.Object(
                    {
                      'public-key': Type.String({
                        description: 'A public SSH key.',
                        examples: ['ssh-rsa ...'],
                      }),
                      type: Type.Union(
                        [Type.Literal('deploy-key'), Type.Literal('github-user-key')],
                        {
                          description:
                            'The type of checkout key. This may be either `deploy-key` or `github-user-key`.',
                          examples: ['deploy-key'],
                        },
                      ),
                      fingerprint: Type.String({
                        description: 'An SSH key fingerprint.',
                        examples: ['c9:0b:1c:4f:d5:65:56:b9:ad:88:f9:81:2b:37:74:2f'],
                      }),
                      preferred: Type.Boolean({
                        description: 'A boolean value that indicates if this key is preferred.',
                        examples: [true],
                      }),
                      'created-at': Type.String({
                        format: 'date-time',
                        description: 'The date and time the checkout key was created.',
                        examples: ['2015-09-21T17:29:21.042Z'],
                      }),
                    },
                    { description: 'A checkout key' },
                  ),
                ),
              ),
            },
          },
        },
        default: {
          content: {
            'application/json': {
              schema: resolver(
                toStandardSchemaV1(Type.Object({ message: Type.Optional(Type.String()) })),
              ),
            },
          },
          description: 'Error response.',
        },
      },
    }),
    validator('param', toStandardSchemaV1(Type.Object({ 'project-slug': Type.String() }))),
    validator(
      'json',
      toStandardSchemaV1(
        Type.Object({
          type: Type.Union([Type.Literal('user-key'), Type.Literal('deploy-key')], {
            description:
              'The type of checkout key to create. This may be either `deploy-key` or `user-key`.',
            examples: ['deploy-key'],
          }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/project/:project-slug/checkout-key/:fingerprint',
    describeRoute({
      summary: 'Get a checkout key',
      description:
        'Returns an individual checkout key via md5 or sha256 fingerprint. sha256 keys should be url-encoded.',
      tags: ['Project'],
      operationId: 'getCheckoutKey',
      responses: {
        '200': {
          description: 'The checkout key.',
          content: {
            'application/json': {
              schema: resolver(
                toStandardSchemaV1(
                  Type.Object(
                    {
                      'public-key': Type.String({
                        description: 'A public SSH key.',
                        examples: ['ssh-rsa ...'],
                      }),
                      type: Type.Union(
                        [Type.Literal('deploy-key'), Type.Literal('github-user-key')],
                        {
                          description:
                            'The type of checkout key. This may be either `deploy-key` or `github-user-key`.',
                          examples: ['deploy-key'],
                        },
                      ),
                      fingerprint: Type.String({
                        description: 'An SSH key fingerprint.',
                        examples: ['c9:0b:1c:4f:d5:65:56:b9:ad:88:f9:81:2b:37:74:2f'],
                      }),
                      preferred: Type.Boolean({
                        description: 'A boolean value that indicates if this key is preferred.',
                        examples: [true],
                      }),
                      'created-at': Type.String({
                        format: 'date-time',
                        description: 'The date and time the checkout key was created.',
                        examples: ['2015-09-21T17:29:21.042Z'],
                      }),
                    },
                    { description: 'A checkout key' },
                  ),
                ),
              ),
            },
          },
        },
        default: {
          content: {
            'application/json': {
              schema: resolver(
                toStandardSchemaV1(Type.Object({ message: Type.Optional(Type.String()) })),
              ),
            },
          },
          description: 'Error response.',
        },
      },
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({ 'project-slug': Type.String(), fingerprint: Type.String() }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/project/:project-slug/checkout-key/:fingerprint',
    describeRoute({
      summary: 'Delete a checkout key',
      description:
        'Deletes the checkout key via md5 or sha256 fingerprint. sha256 keys should be url-encoded.',
      tags: ['Project'],
      operationId: 'deleteCheckoutKey',
      responses: {
        '200': {
          description: 'A confirmation message.',
          content: {
            'application/json': {
              schema: resolver(
                toStandardSchemaV1(
                  Type.Object(
                    { message: Type.String({ description: 'A human-readable message' }) },
                    { description: 'message response' },
                  ),
                ),
              ),
            },
          },
        },
        default: {
          content: {
            'application/json': {
              schema: resolver(
                toStandardSchemaV1(Type.Object({ message: Type.Optional(Type.String()) })),
              ),
            },
          },
          description: 'Error response.',
        },
      },
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({ 'project-slug': Type.String(), fingerprint: Type.String() }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/project/:project-slug/envvar',
    describeRoute({
      summary: 'List all environment variables',
      description:
        "Returns four 'x' characters, in addition to the last four ASCII characters of the value, consistent with the display of environment variable values on the CircleCI website.",
      tags: ['Project'],
      operationId: 'listEnvVars',
      responses: {
        '200': {
          description: 'A sequence of environment variables.',
          content: {
            'application/json': {
              schema: resolver(
                toStandardSchemaV1(
                  Type.Object({
                    items: Type.Array(
                      Type.Object(
                        {
                          name: Type.String({
                            description: 'The name of the environment variable.',
                            examples: ['foo'],
                          }),
                          value: Type.String({
                            description: 'The value of the environment variable.',
                            examples: ['xxxx1234'],
                          }),
                          'created-at': Type.Optional(
                            Type.Any({
                              description: 'The creation timestamp of the environment variable.',
                              examples: ['#joda/inst 2023-04-14T21:20:14+0000'],
                            }),
                          ),
                        },
                        {
                          description:
                            'An environment variable is a map containing a value and an optional timestamp.',
                        },
                      ),
                    ),
                    next_page_token: Type.String({
                      description:
                        'A token to pass as a `page-token` query parameter to return the next page of results.',
                    }),
                  }),
                ),
              ),
            },
          },
        },
        default: {
          content: {
            'application/json': {
              schema: resolver(
                toStandardSchemaV1(Type.Object({ message: Type.Optional(Type.String()) })),
              ),
            },
          },
          description: 'Error response.',
        },
      },
    }),
    validator('param', toStandardSchemaV1(Type.Object({ 'project-slug': Type.String() }))),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/project/:project-slug/envvar',
    describeRoute({
      summary: 'Create an environment variable',
      description: 'Creates a new environment variable.',
      tags: ['Project'],
      operationId: 'createEnvVar',
      responses: {
        '201': {
          description: 'The environment variable.',
          content: {
            'application/json': {
              schema: resolver(
                toStandardSchemaV1(
                  Type.Object(
                    {
                      name: Type.String({
                        description: 'The name of the environment variable.',
                        examples: ['foo'],
                      }),
                      value: Type.String({
                        description: 'The value of the environment variable.',
                        examples: ['xxxx1234'],
                      }),
                      'created-at': Type.Optional(
                        Type.Any({
                          description: 'The creation timestamp of the environment variable.',
                          examples: ['#joda/inst 2023-04-14T21:20:14+0000'],
                        }),
                      ),
                    },
                    {
                      description:
                        'An environment variable is a map containing a value and an optional timestamp.',
                    },
                  ),
                ),
              ),
            },
          },
        },
        default: {
          content: {
            'application/json': {
              schema: resolver(
                toStandardSchemaV1(Type.Object({ message: Type.Optional(Type.String()) })),
              ),
            },
          },
          description: 'Error response.',
        },
      },
    }),
    validator('param', toStandardSchemaV1(Type.Object({ 'project-slug': Type.String() }))),
    validator(
      'json',
      toStandardSchemaV1(
        Type.Object(
          {
            name: Type.String({
              description: 'The name of the environment variable.',
              examples: ['foo'],
            }),
            value: Type.String({
              description: 'The value of the environment variable.',
              examples: ['xxxx1234'],
            }),
          },
          { description: 'An environment variable request requires a name and a value' },
        ),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/project/:project-slug/envvar/:name',
    describeRoute({
      summary: 'Get a masked environment variable',
      description: 'Returns the masked value of environment variable :name.',
      tags: ['Project'],
      operationId: 'getEnvVar',
      responses: {
        '200': {
          description: 'The environment variable.',
          content: {
            'application/json': {
              schema: resolver(
                toStandardSchemaV1(
                  Type.Object(
                    {
                      name: Type.String({
                        description: 'The name of the environment variable.',
                        examples: ['foo'],
                      }),
                      value: Type.String({
                        description: 'The value of the environment variable.',
                        examples: ['xxxx1234'],
                      }),
                      'created-at': Type.Optional(
                        Type.Any({
                          description: 'The creation timestamp of the environment variable.',
                          examples: ['#joda/inst 2023-04-14T21:20:14+0000'],
                        }),
                      ),
                    },
                    {
                      description:
                        'An environment variable is a map containing a value and an optional timestamp.',
                    },
                  ),
                ),
              ),
            },
          },
        },
        default: {
          content: {
            'application/json': {
              schema: resolver(
                toStandardSchemaV1(Type.Object({ message: Type.Optional(Type.String()) })),
              ),
            },
          },
          description: 'Error response.',
        },
      },
    }),
    validator(
      'param',
      toStandardSchemaV1(Type.Object({ 'project-slug': Type.String(), name: Type.String() })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/project/:project-slug/envvar/:name',
    describeRoute({
      summary: 'Delete an environment variable',
      description: 'Deletes the environment variable named :name.',
      tags: ['Project'],
      operationId: 'deleteEnvVar',
      responses: {
        '200': {
          description: 'A confirmation message.',
          content: {
            'application/json': {
              schema: resolver(
                toStandardSchemaV1(
                  Type.Object(
                    { message: Type.String({ description: 'A human-readable message' }) },
                    { description: 'message response' },
                  ),
                ),
              ),
            },
          },
        },
        default: {
          content: {
            'application/json': {
              schema: resolver(
                toStandardSchemaV1(Type.Object({ message: Type.Optional(Type.String()) })),
              ),
            },
          },
          description: 'Error response.',
        },
      },
    }),
    validator(
      'param',
      toStandardSchemaV1(Type.Object({ 'project-slug': Type.String(), name: Type.String() })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/project/:project-slug/job/:job-number/cancel',
    describeRoute({
      summary: 'Cancel job by job number',
      description: 'Cancel job with a given job number.',
      tags: ['Job'],
      operationId: 'cancelJobByJobNumber',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(
                toStandardSchemaV1(
                  Type.Object(
                    { message: Type.String({ description: 'A human-readable message' }) },
                    { description: 'message response' },
                  ),
                ),
              ),
            },
          },
          description: '',
        },
        default: {
          content: {
            'application/json': {
              schema: resolver(
                toStandardSchemaV1(Type.Object({ message: Type.Optional(Type.String()) })),
              ),
            },
          },
          description: 'Error response.',
        },
      },
    }),
    validator(
      'param',
      toStandardSchemaV1(Type.Object({ 'job-number': Type.Any(), 'project-slug': Type.String() })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/project/:project-slug/pipeline',
    describeRoute({
      summary: 'Get all pipelines',
      description: 'Returns all pipelines for this project.',
      tags: ['Pipeline'],
      operationId: 'listPipelinesForProject',
      responses: {
        '200': {
          description: 'A sequence of pipelines.',
          links: {
            NextPipelinePage: {
              operationId: 'listPipelinesForProject',
              parameters: {
                'project-slug': '$request.path.project-slug',
                'page-token': '$response.body#/next_page_token',
              },
            },
          },
          content: {
            'application/json': {
              schema: resolver(
                toStandardSchemaV1(
                  Type.Object(
                    {
                      items: Type.Array(
                        Type.Object(
                          {
                            id: Type.String({
                              format: 'uuid',
                              description: 'The unique ID of the pipeline.',
                              examples: ['5034460f-c7c4-4c43-9457-de07e2029e7b'],
                            }),
                            errors: Type.Array(
                              Type.Object(
                                {
                                  type: Type.Union(
                                    [
                                      Type.Literal('config'),
                                      Type.Literal('invalid-trigger-setup'),
                                      Type.Literal('config-fetch'),
                                      Type.Literal('timeout'),
                                      Type.Literal('permission'),
                                      Type.Literal('other'),
                                      Type.Literal('trigger-rule'),
                                      Type.Literal('plan'),
                                    ],
                                    { description: 'The type of error.' },
                                  ),
                                  message: Type.String({
                                    description: 'A human-readable error message.',
                                  }),
                                },
                                { description: 'An error with a type and message.' },
                              ),
                              {
                                description:
                                  'A sequence of errors that have occurred within the pipeline.',
                              },
                            ),
                            project_slug: Type.String({
                              description: 'The project-slug for the pipeline.',
                              examples: ['gh/CircleCI-Public/api-preview-docs'],
                            }),
                            updated_at: Type.Optional(
                              Type.String({
                                format: 'date-time',
                                description: 'The date and time the pipeline was last updated.',
                              }),
                            ),
                            number: Type.Integer({
                              description: 'The number of the pipeline.',
                              examples: [25],
                            }),
                            trigger_parameters: Type.Optional(
                              Type.Record(
                                Type.String(),
                                Type.Union([
                                  Type.String(),
                                  Type.Integer(),
                                  Type.Boolean(),
                                  Type.Object({}),
                                ]),
                              ),
                            ),
                            state: Type.Union(
                              [
                                Type.Literal('created'),
                                Type.Literal('errored'),
                                Type.Literal('setup-pending'),
                                Type.Literal('setup'),
                                Type.Literal('pending'),
                              ],
                              { description: 'The current state of the pipeline.' },
                            ),
                            created_at: Type.String({
                              format: 'date-time',
                              description: 'The date and time the pipeline was created.',
                            }),
                            warnings: Type.Array(
                              Type.Object(
                                {
                                  type: Type.String({ description: 'The type of warning.' }),
                                  message: Type.String({
                                    description: 'A human-readable warning message.',
                                  }),
                                  description: Type.String({
                                    description: 'A short description of the warning type.',
                                  }),
                                  url: Type.Optional(
                                    Type.String({
                                      description: 'A URL with more information about the warning.',
                                    }),
                                  ),
                                },
                                { description: 'A warning with a type and message.' },
                              ),
                              {
                                description:
                                  'A sequence of warnings that have occurred within the pipeline.',
                              },
                            ),
                            trigger: Type.Object(
                              {
                                type: Type.Union(
                                  [
                                    Type.Literal('scheduled_pipeline'),
                                    Type.Literal('explicit'),
                                    Type.Literal('api'),
                                    Type.Literal('webhook'),
                                  ],
                                  { description: 'The type of trigger.' },
                                ),
                                received_at: Type.String({
                                  format: 'date-time',
                                  description: 'The date and time the trigger was received.',
                                }),
                                actor: Type.Object(
                                  {
                                    login: Type.String({
                                      description: 'The login information for the user on the VCS.',
                                    }),
                                    avatar_url: Type.String({
                                      description: "URL to the user's avatar on the VCS",
                                    }),
                                  },
                                  { description: 'The user who triggered the Pipeline.' },
                                ),
                              },
                              { description: 'A summary of the trigger.' },
                            ),
                            vcs: Type.Optional(
                              Type.Object(
                                {
                                  provider_name: Type.String({
                                    description:
                                      'Name of the VCS provider (e.g. GitHub, Bitbucket).',
                                    examples: ['GitHub'],
                                  }),
                                  target_repository_url: Type.String({
                                    description:
                                      'URL for the repository the trigger targets (i.e. the repository where the PR will be merged). For fork-PR pipelines, this is the URL to the parent repo. For other pipelines, the `origin_` and `target_repository_url`s will be the same.',
                                    examples: [
                                      'https://github.com/CircleCI-Public/api-preview-docs',
                                    ],
                                  }),
                                  branch: Type.Optional(
                                    Type.String({
                                      description:
                                        'The branch where the pipeline ran. The HEAD commit on this branch was used for the pipeline. Note that `branch` and `tag` are mutually exclusive. To trigger a pipeline for a PR by number use `pull/<number>/head` for the PR ref or `pull/<number>/merge` for the merge ref (GitHub only).',
                                      examples: ['feature/design-new-api'],
                                    }),
                                  ),
                                  review_id: Type.Optional(
                                    Type.String({
                                      description: 'The code review id.',
                                      examples: ['123'],
                                    }),
                                  ),
                                  review_url: Type.Optional(
                                    Type.String({
                                      description: 'The code review URL.',
                                      examples: [
                                        'https://github.com/CircleCI-Public/api-preview-docs/pull/123',
                                      ],
                                    }),
                                  ),
                                  revision: Type.String({
                                    description: 'The code revision the pipeline ran.',
                                    examples: ['f454a02b5d10fcccfd7d9dd7608a76d6493a98b4'],
                                  }),
                                  tag: Type.Optional(
                                    Type.String({
                                      description:
                                        'The tag used by the pipeline. The commit that this tag points to was used for the pipeline. Note that `branch` and `tag` are mutually exclusive.',
                                      examples: ['v3.1.4159'],
                                    }),
                                  ),
                                  commit: Type.Optional(
                                    Type.Object(
                                      {
                                        subject: Type.String({
                                          description: 'The subject of the commit message.',
                                        }),
                                        body: Type.String({
                                          description: 'The body of the commit message.',
                                        }),
                                      },
                                      { description: 'The latest commit in the pipeline.' },
                                    ),
                                  ),
                                  origin_repository_url: Type.String({
                                    description:
                                      'URL for the repository where the trigger originated. For fork-PR pipelines, this is the URL to the fork. For other pipelines the `origin_` and `target_repository_url`s will be the same.',
                                    examples: [
                                      'https://github.com/CircleCI-Public/api-preview-docs',
                                    ],
                                  }),
                                },
                                { description: 'VCS information for the pipeline.' },
                              ),
                            ),
                          },
                          { description: 'A pipeline response.' },
                        ),
                      ),
                      next_page_token: Type.String({
                        description:
                          'A token to pass as a `page-token` query parameter to return the next page of results.',
                      }),
                    },
                    { description: 'List of pipelines' },
                  ),
                ),
              ),
            },
          },
        },
        default: {
          content: {
            'application/json': {
              schema: resolver(
                toStandardSchemaV1(Type.Object({ message: Type.Optional(Type.String()) })),
              ),
            },
          },
          description: 'Error response.',
        },
      },
    }),
    validator('param', toStandardSchemaV1(Type.Object({ 'project-slug': Type.String() }))),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          branch: Type.Optional(Type.String()),
          'page-token': Type.Optional(Type.String()),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/project/:project-slug/pipeline',
    describeRoute({
      summary: 'Trigger a new pipeline',
      description:
        '**[This endpoint is superseded by the [new Trigger Pipeline API](#tag/Pipeline/operation/triggerPipelineRun), which supports all organization and pipeline types except GitLab.]** Triggers a new pipeline on the project. Does not support triggering pipelines integrated with GitLab or GitHub App.',
      tags: ['Pipeline'],
      operationId: 'triggerPipeline',
      responses: {
        '201': {
          description: 'The created pipeline.',
          content: {
            'application/json': {
              schema: resolver(
                toStandardSchemaV1(
                  Type.Object(
                    {
                      id: Type.String({
                        format: 'uuid',
                        description: 'The unique ID of the pipeline.',
                        examples: ['5034460f-c7c4-4c43-9457-de07e2029e7b'],
                      }),
                      state: Type.Union(
                        [
                          Type.Literal('created'),
                          Type.Literal('errored'),
                          Type.Literal('setup-pending'),
                          Type.Literal('setup'),
                          Type.Literal('pending'),
                        ],
                        { description: 'The current state of the pipeline.' },
                      ),
                      number: Type.Integer({
                        description: 'The number of the pipeline.',
                        examples: [25],
                      }),
                      created_at: Type.String({
                        format: 'date-time',
                        description: 'The date and time the pipeline was created.',
                      }),
                    },
                    { description: 'A pipeline creation response.' },
                  ),
                ),
              ),
            },
          },
        },
        default: {
          content: {
            'application/json': {
              schema: resolver(
                toStandardSchemaV1(Type.Object({ message: Type.Optional(Type.String()) })),
              ),
            },
          },
          description: 'Error response.',
        },
      },
    }),
    validator('param', toStandardSchemaV1(Type.Object({ 'project-slug': Type.String() }))),
    validator(
      'json',
      toStandardSchemaV1(
        Type.Object(
          {
            branch: Type.Optional(
              Type.String({
                description:
                  'The branch where the pipeline ran. The HEAD commit on this branch was used for the pipeline. Note that `branch` and `tag` are mutually exclusive. To trigger a pipeline for a PR by number use `pull/<number>/head` for the PR ref or `pull/<number>/merge` for the merge ref (GitHub only).',
                examples: ['feature/design-new-api'],
              }),
            ),
            tag: Type.Optional(
              Type.String({
                description:
                  'The tag used by the pipeline. The commit that this tag points to was used for the pipeline. Note that `branch` and `tag` are mutually exclusive.',
                examples: ['v3.1.4159'],
              }),
            ),
            parameters: Type.Optional(
              Type.Record(
                Type.String(),
                Type.Union([Type.Integer(), Type.String(), Type.Boolean()]),
                {
                  description:
                    'An object containing pipeline parameters and their values. Pipeline parameters have the following size limits: 100 max entries, 128 maximum key length, 512 maximum value length.',
                  examples: [{ deploy_prod: true }],
                },
              ),
            ),
          },
          { description: 'The information you can supply when triggering a pipeline.' },
        ),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/project/:project-slug/pipeline/mine',
    describeRoute({
      summary: 'Get your pipelines',
      description: 'Returns a sequence of all pipelines for this project triggered by the user.',
      tags: ['Pipeline'],
      operationId: 'listMyPipelines',
      responses: {
        '200': {
          description: 'A sequence of pipelines.',
          links: {
            NextPipelinePage: {
              operationId: 'listMyPipelines',
              parameters: {
                'project-slug': '$request.path.project-slug',
                'page-token': '$response.body#/next_page_token',
              },
            },
          },
          content: {
            'application/json': {
              schema: resolver(
                toStandardSchemaV1(
                  Type.Object(
                    {
                      items: Type.Array(
                        Type.Object(
                          {
                            id: Type.String({
                              format: 'uuid',
                              description: 'The unique ID of the pipeline.',
                              examples: ['5034460f-c7c4-4c43-9457-de07e2029e7b'],
                            }),
                            errors: Type.Array(
                              Type.Object(
                                {
                                  type: Type.Union(
                                    [
                                      Type.Literal('config'),
                                      Type.Literal('invalid-trigger-setup'),
                                      Type.Literal('config-fetch'),
                                      Type.Literal('timeout'),
                                      Type.Literal('permission'),
                                      Type.Literal('other'),
                                      Type.Literal('trigger-rule'),
                                      Type.Literal('plan'),
                                    ],
                                    { description: 'The type of error.' },
                                  ),
                                  message: Type.String({
                                    description: 'A human-readable error message.',
                                  }),
                                },
                                { description: 'An error with a type and message.' },
                              ),
                              {
                                description:
                                  'A sequence of errors that have occurred within the pipeline.',
                              },
                            ),
                            project_slug: Type.String({
                              description: 'The project-slug for the pipeline.',
                              examples: ['gh/CircleCI-Public/api-preview-docs'],
                            }),
                            updated_at: Type.Optional(
                              Type.String({
                                format: 'date-time',
                                description: 'The date and time the pipeline was last updated.',
                              }),
                            ),
                            number: Type.Integer({
                              description: 'The number of the pipeline.',
                              examples: [25],
                            }),
                            trigger_parameters: Type.Optional(
                              Type.Record(
                                Type.String(),
                                Type.Union([
                                  Type.String(),
                                  Type.Integer(),
                                  Type.Boolean(),
                                  Type.Object({}),
                                ]),
                              ),
                            ),
                            state: Type.Union(
                              [
                                Type.Literal('created'),
                                Type.Literal('errored'),
                                Type.Literal('setup-pending'),
                                Type.Literal('setup'),
                                Type.Literal('pending'),
                              ],
                              { description: 'The current state of the pipeline.' },
                            ),
                            created_at: Type.String({
                              format: 'date-time',
                              description: 'The date and time the pipeline was created.',
                            }),
                            warnings: Type.Array(
                              Type.Object(
                                {
                                  type: Type.String({ description: 'The type of warning.' }),
                                  message: Type.String({
                                    description: 'A human-readable warning message.',
                                  }),
                                  description: Type.String({
                                    description: 'A short description of the warning type.',
                                  }),
                                  url: Type.Optional(
                                    Type.String({
                                      description: 'A URL with more information about the warning.',
                                    }),
                                  ),
                                },
                                { description: 'A warning with a type and message.' },
                              ),
                              {
                                description:
                                  'A sequence of warnings that have occurred within the pipeline.',
                              },
                            ),
                            trigger: Type.Object(
                              {
                                type: Type.Union(
                                  [
                                    Type.Literal('scheduled_pipeline'),
                                    Type.Literal('explicit'),
                                    Type.Literal('api'),
                                    Type.Literal('webhook'),
                                  ],
                                  { description: 'The type of trigger.' },
                                ),
                                received_at: Type.String({
                                  format: 'date-time',
                                  description: 'The date and time the trigger was received.',
                                }),
                                actor: Type.Object(
                                  {
                                    login: Type.String({
                                      description: 'The login information for the user on the VCS.',
                                    }),
                                    avatar_url: Type.String({
                                      description: "URL to the user's avatar on the VCS",
                                    }),
                                  },
                                  { description: 'The user who triggered the Pipeline.' },
                                ),
                              },
                              { description: 'A summary of the trigger.' },
                            ),
                            vcs: Type.Optional(
                              Type.Object(
                                {
                                  provider_name: Type.String({
                                    description:
                                      'Name of the VCS provider (e.g. GitHub, Bitbucket).',
                                    examples: ['GitHub'],
                                  }),
                                  target_repository_url: Type.String({
                                    description:
                                      'URL for the repository the trigger targets (i.e. the repository where the PR will be merged). For fork-PR pipelines, this is the URL to the parent repo. For other pipelines, the `origin_` and `target_repository_url`s will be the same.',
                                    examples: [
                                      'https://github.com/CircleCI-Public/api-preview-docs',
                                    ],
                                  }),
                                  branch: Type.Optional(
                                    Type.String({
                                      description:
                                        'The branch where the pipeline ran. The HEAD commit on this branch was used for the pipeline. Note that `branch` and `tag` are mutually exclusive. To trigger a pipeline for a PR by number use `pull/<number>/head` for the PR ref or `pull/<number>/merge` for the merge ref (GitHub only).',
                                      examples: ['feature/design-new-api'],
                                    }),
                                  ),
                                  review_id: Type.Optional(
                                    Type.String({
                                      description: 'The code review id.',
                                      examples: ['123'],
                                    }),
                                  ),
                                  review_url: Type.Optional(
                                    Type.String({
                                      description: 'The code review URL.',
                                      examples: [
                                        'https://github.com/CircleCI-Public/api-preview-docs/pull/123',
                                      ],
                                    }),
                                  ),
                                  revision: Type.String({
                                    description: 'The code revision the pipeline ran.',
                                    examples: ['f454a02b5d10fcccfd7d9dd7608a76d6493a98b4'],
                                  }),
                                  tag: Type.Optional(
                                    Type.String({
                                      description:
                                        'The tag used by the pipeline. The commit that this tag points to was used for the pipeline. Note that `branch` and `tag` are mutually exclusive.',
                                      examples: ['v3.1.4159'],
                                    }),
                                  ),
                                  commit: Type.Optional(
                                    Type.Object(
                                      {
                                        subject: Type.String({
                                          description: 'The subject of the commit message.',
                                        }),
                                        body: Type.String({
                                          description: 'The body of the commit message.',
                                        }),
                                      },
                                      { description: 'The latest commit in the pipeline.' },
                                    ),
                                  ),
                                  origin_repository_url: Type.String({
                                    description:
                                      'URL for the repository where the trigger originated. For fork-PR pipelines, this is the URL to the fork. For other pipelines the `origin_` and `target_repository_url`s will be the same.',
                                    examples: [
                                      'https://github.com/CircleCI-Public/api-preview-docs',
                                    ],
                                  }),
                                },
                                { description: 'VCS information for the pipeline.' },
                              ),
                            ),
                          },
                          { description: 'A pipeline response.' },
                        ),
                      ),
                      next_page_token: Type.String({
                        description:
                          'A token to pass as a `page-token` query parameter to return the next page of results.',
                      }),
                    },
                    { description: 'List of pipelines' },
                  ),
                ),
              ),
            },
          },
        },
        default: {
          content: {
            'application/json': {
              schema: resolver(
                toStandardSchemaV1(Type.Object({ message: Type.Optional(Type.String()) })),
              ),
            },
          },
          description: 'Error response.',
        },
      },
    }),
    validator('param', toStandardSchemaV1(Type.Object({ 'project-slug': Type.String() }))),
    validator(
      'query',
      toStandardSchemaV1(Type.Object({ 'page-token': Type.Optional(Type.String()) })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/project/:project-slug/pipeline/:pipeline-number',
    describeRoute({
      summary: 'Get a pipeline by pipeline number',
      description: 'Returns a pipeline by the pipeline number.',
      tags: ['Pipeline'],
      operationId: 'getPipelineByNumber',
      responses: {
        '200': {
          description: 'A pipeline object.',
          links: {
            ProjectFromPipeline: {
              operationId: 'getProjectBySlug',
              parameters: { project_slug: '$response.body#/project_slug' },
            },
          },
          content: {
            'application/json': {
              schema: resolver(
                toStandardSchemaV1(
                  Type.Object(
                    {
                      id: Type.String({
                        format: 'uuid',
                        description: 'The unique ID of the pipeline.',
                        examples: ['5034460f-c7c4-4c43-9457-de07e2029e7b'],
                      }),
                      errors: Type.Array(
                        Type.Object(
                          {
                            type: Type.Union(
                              [
                                Type.Literal('config'),
                                Type.Literal('invalid-trigger-setup'),
                                Type.Literal('config-fetch'),
                                Type.Literal('timeout'),
                                Type.Literal('permission'),
                                Type.Literal('other'),
                                Type.Literal('trigger-rule'),
                                Type.Literal('plan'),
                              ],
                              { description: 'The type of error.' },
                            ),
                            message: Type.String({
                              description: 'A human-readable error message.',
                            }),
                          },
                          { description: 'An error with a type and message.' },
                        ),
                        {
                          description:
                            'A sequence of errors that have occurred within the pipeline.',
                        },
                      ),
                      project_slug: Type.String({
                        description: 'The project-slug for the pipeline.',
                        examples: ['gh/CircleCI-Public/api-preview-docs'],
                      }),
                      updated_at: Type.Optional(
                        Type.String({
                          format: 'date-time',
                          description: 'The date and time the pipeline was last updated.',
                        }),
                      ),
                      number: Type.Integer({
                        description: 'The number of the pipeline.',
                        examples: [25],
                      }),
                      trigger_parameters: Type.Optional(
                        Type.Record(
                          Type.String(),
                          Type.Union([
                            Type.String(),
                            Type.Integer(),
                            Type.Boolean(),
                            Type.Object({}),
                          ]),
                        ),
                      ),
                      state: Type.Union(
                        [
                          Type.Literal('created'),
                          Type.Literal('errored'),
                          Type.Literal('setup-pending'),
                          Type.Literal('setup'),
                          Type.Literal('pending'),
                        ],
                        { description: 'The current state of the pipeline.' },
                      ),
                      created_at: Type.String({
                        format: 'date-time',
                        description: 'The date and time the pipeline was created.',
                      }),
                      warnings: Type.Array(
                        Type.Object(
                          {
                            type: Type.String({ description: 'The type of warning.' }),
                            message: Type.String({
                              description: 'A human-readable warning message.',
                            }),
                            description: Type.String({
                              description: 'A short description of the warning type.',
                            }),
                            url: Type.Optional(
                              Type.String({
                                description: 'A URL with more information about the warning.',
                              }),
                            ),
                          },
                          { description: 'A warning with a type and message.' },
                        ),
                        {
                          description:
                            'A sequence of warnings that have occurred within the pipeline.',
                        },
                      ),
                      trigger: Type.Object(
                        {
                          type: Type.Union(
                            [
                              Type.Literal('scheduled_pipeline'),
                              Type.Literal('explicit'),
                              Type.Literal('api'),
                              Type.Literal('webhook'),
                            ],
                            { description: 'The type of trigger.' },
                          ),
                          received_at: Type.String({
                            format: 'date-time',
                            description: 'The date and time the trigger was received.',
                          }),
                          actor: Type.Object(
                            {
                              login: Type.String({
                                description: 'The login information for the user on the VCS.',
                              }),
                              avatar_url: Type.String({
                                description: "URL to the user's avatar on the VCS",
                              }),
                            },
                            { description: 'The user who triggered the Pipeline.' },
                          ),
                        },
                        { description: 'A summary of the trigger.' },
                      ),
                      vcs: Type.Optional(
                        Type.Object(
                          {
                            provider_name: Type.String({
                              description: 'Name of the VCS provider (e.g. GitHub, Bitbucket).',
                              examples: ['GitHub'],
                            }),
                            target_repository_url: Type.String({
                              description:
                                'URL for the repository the trigger targets (i.e. the repository where the PR will be merged). For fork-PR pipelines, this is the URL to the parent repo. For other pipelines, the `origin_` and `target_repository_url`s will be the same.',
                              examples: ['https://github.com/CircleCI-Public/api-preview-docs'],
                            }),
                            branch: Type.Optional(
                              Type.String({
                                description:
                                  'The branch where the pipeline ran. The HEAD commit on this branch was used for the pipeline. Note that `branch` and `tag` are mutually exclusive. To trigger a pipeline for a PR by number use `pull/<number>/head` for the PR ref or `pull/<number>/merge` for the merge ref (GitHub only).',
                                examples: ['feature/design-new-api'],
                              }),
                            ),
                            review_id: Type.Optional(
                              Type.String({
                                description: 'The code review id.',
                                examples: ['123'],
                              }),
                            ),
                            review_url: Type.Optional(
                              Type.String({
                                description: 'The code review URL.',
                                examples: [
                                  'https://github.com/CircleCI-Public/api-preview-docs/pull/123',
                                ],
                              }),
                            ),
                            revision: Type.String({
                              description: 'The code revision the pipeline ran.',
                              examples: ['f454a02b5d10fcccfd7d9dd7608a76d6493a98b4'],
                            }),
                            tag: Type.Optional(
                              Type.String({
                                description:
                                  'The tag used by the pipeline. The commit that this tag points to was used for the pipeline. Note that `branch` and `tag` are mutually exclusive.',
                                examples: ['v3.1.4159'],
                              }),
                            ),
                            commit: Type.Optional(
                              Type.Object(
                                {
                                  subject: Type.String({
                                    description: 'The subject of the commit message.',
                                  }),
                                  body: Type.String({
                                    description: 'The body of the commit message.',
                                  }),
                                },
                                { description: 'The latest commit in the pipeline.' },
                              ),
                            ),
                            origin_repository_url: Type.String({
                              description:
                                'URL for the repository where the trigger originated. For fork-PR pipelines, this is the URL to the fork. For other pipelines the `origin_` and `target_repository_url`s will be the same.',
                              examples: ['https://github.com/CircleCI-Public/api-preview-docs'],
                            }),
                          },
                          { description: 'VCS information for the pipeline.' },
                        ),
                      ),
                    },
                    { description: 'A pipeline response.' },
                  ),
                ),
              ),
            },
          },
        },
        default: {
          content: {
            'application/json': {
              schema: resolver(
                toStandardSchemaV1(Type.Object({ message: Type.Optional(Type.String()) })),
              ),
            },
          },
          description: 'Error response.',
        },
      },
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({ 'project-slug': Type.String(), 'pipeline-number': Type.Any() }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/project/:project-slug/schedule',
    describeRoute({
      summary: 'List schedule triggers',
      description:
        '**CircleCI Server:** This endpoint is not available on CircleCI Server.\n\nFor a given project, returns all schedules associated with GitHub OAuth or Bitbucket Cloud pipeline definitions. Does not return schedule triggers associated with GitHub App pipelines. To fetch schedule triggers associated with GitHub App pipelines, use the [List pipeline definition triggers](https://circleci.com/docs/api/v2/index.html#tag/Trigger/operation/listPipelineDefinitionTriggers) endpoint.',
      tags: ['Schedule'],
      operationId: 'listSchedulesForProject',
      responses: {
        '200': {
          description: 'A sequence of schedules.',
          content: {
            'application/json': {
              schema: resolver(
                toStandardSchemaV1(
                  Type.Object(
                    {
                      items: Type.Array(
                        Type.Object(
                          {
                            id: Type.String({
                              format: 'uuid',
                              description: 'The unique ID of the schedule.',
                            }),
                            timetable: Type.Union(
                              [
                                Type.Object({
                                  'per-hour': Type.Integer({
                                    description:
                                      'Number of times a schedule triggers per hour, value must be between 1 and 60',
                                  }),
                                  'hours-of-day': Type.Array(
                                    Type.Integer({
                                      description:
                                        'Hour in a day in UTC, value must be between 0 and 24',
                                    }),
                                    {
                                      description: 'Hours in a day in which the schedule triggers.',
                                    },
                                  ),
                                  'days-of-week': Type.Array(
                                    Type.Union(
                                      [
                                        Type.Literal('TUE'),
                                        Type.Literal('SAT'),
                                        Type.Literal('SUN'),
                                        Type.Literal('MON'),
                                        Type.Literal('THU'),
                                        Type.Literal('WED'),
                                        Type.Literal('FRI'),
                                      ],
                                      { description: 'Day in a week, in three letters format' },
                                    ),
                                    {
                                      description: 'Days in a week in which the schedule triggers.',
                                    },
                                  ),
                                  'days-of-month': Type.Optional(
                                    Type.Array(
                                      Type.Integer({
                                        description: 'Day in a month, between 1 and 31.',
                                      }),
                                      {
                                        description:
                                          'Days in a month in which the schedule triggers. This is mutually exclusive with days in a week.',
                                      },
                                    ),
                                  ),
                                  months: Type.Optional(
                                    Type.Array(
                                      Type.Union(
                                        [
                                          Type.Literal('MAR'),
                                          Type.Literal('NOV'),
                                          Type.Literal('DEC'),
                                          Type.Literal('JUN'),
                                          Type.Literal('MAY'),
                                          Type.Literal('OCT'),
                                          Type.Literal('FEB'),
                                          Type.Literal('APR'),
                                          Type.Literal('SEP'),
                                          Type.Literal('AUG'),
                                          Type.Literal('JAN'),
                                          Type.Literal('JUL'),
                                        ],
                                        { description: 'Month, in three letters format.' },
                                      ),
                                      { description: 'Months in which the schedule triggers.' },
                                    ),
                                  ),
                                }),
                                Type.Object({
                                  'per-hour': Type.Integer({
                                    description:
                                      'Number of times a schedule triggers per hour, value must be between 1 and 60',
                                  }),
                                  'hours-of-day': Type.Array(
                                    Type.Integer({
                                      description:
                                        'Hour in a day in UTC, value must be between 0 and 24',
                                    }),
                                    {
                                      description: 'Hours in a day in which the schedule triggers.',
                                    },
                                  ),
                                  'days-of-month': Type.Array(
                                    Type.Integer({
                                      description: 'Day in a month, between 1 and 31.',
                                    }),
                                    {
                                      description:
                                        'Days in a month in which the schedule triggers. This is mutually exclusive with days in a week.',
                                    },
                                  ),
                                  'days-of-week': Type.Optional(
                                    Type.Array(
                                      Type.Union(
                                        [
                                          Type.Literal('TUE'),
                                          Type.Literal('SAT'),
                                          Type.Literal('SUN'),
                                          Type.Literal('MON'),
                                          Type.Literal('THU'),
                                          Type.Literal('WED'),
                                          Type.Literal('FRI'),
                                        ],
                                        { description: 'Day in a week, in three letters format' },
                                      ),
                                      {
                                        description:
                                          'Days in a week in which the schedule triggers.',
                                      },
                                    ),
                                  ),
                                  months: Type.Optional(
                                    Type.Array(
                                      Type.Union(
                                        [
                                          Type.Literal('MAR'),
                                          Type.Literal('NOV'),
                                          Type.Literal('DEC'),
                                          Type.Literal('JUN'),
                                          Type.Literal('MAY'),
                                          Type.Literal('OCT'),
                                          Type.Literal('FEB'),
                                          Type.Literal('APR'),
                                          Type.Literal('SEP'),
                                          Type.Literal('AUG'),
                                          Type.Literal('JAN'),
                                          Type.Literal('JUL'),
                                        ],
                                        { description: 'Month, in three letters format.' },
                                      ),
                                      { description: 'Months in which the schedule triggers.' },
                                    ),
                                  ),
                                }),
                              ],
                              { description: 'Timetable that specifies when a schedule triggers.' },
                            ),
                            'updated-at': Type.String({
                              format: 'date-time',
                              description: 'The date and time the pipeline was last updated.',
                            }),
                            name: Type.String({ description: 'Name of the schedule.' }),
                            'created-at': Type.String({
                              format: 'date-time',
                              description: 'The date and time the pipeline was created.',
                            }),
                            'project-slug': Type.String({
                              description: 'The project-slug for the schedule',
                              examples: ['gh/CircleCI-Public/api-preview-docs'],
                            }),
                            parameters: Type.Record(
                              Type.String(),
                              Type.Union([Type.Integer(), Type.String(), Type.Boolean()]),
                              {
                                description:
                                  'Pipeline parameters represented as key-value pairs. Must contain branch or tag.',
                                examples: [{ deploy_prod: true, branch: 'feature/design-new-api' }],
                              },
                            ),
                            actor: Type.Object(
                              {
                                avatar_url: Type.String({
                                  description: "URL to the user's avatar on the VCS",
                                }),
                                id: Type.String({
                                  format: 'uuid',
                                  description: 'The unique ID of the user.',
                                }),
                                login: Type.String({
                                  description: 'The login information for the user on the VCS.',
                                }),
                                name: Type.String({ description: 'The name of the user.' }),
                              },
                              {
                                description:
                                  'The attribution actor who will run the scheduled pipeline.',
                              },
                            ),
                            description: Type.String({
                              description: 'Description of the schedule.',
                            }),
                          },
                          { description: 'A schedule response' },
                        ),
                      ),
                      next_page_token: Type.String({
                        description:
                          'A token to pass as a `page-token` query parameter to return the next page of results.',
                      }),
                    },
                    { description: 'A sequence of schedules' },
                  ),
                ),
              ),
            },
          },
        },
        default: {
          content: {
            'application/json': {
              schema: resolver(
                toStandardSchemaV1(Type.Object({ message: Type.Optional(Type.String()) })),
              ),
            },
          },
          description: 'Error response.',
        },
      },
    }),
    validator('param', toStandardSchemaV1(Type.Object({ 'project-slug': Type.String() }))),
    validator(
      'query',
      toStandardSchemaV1(Type.Object({ 'page-token': Type.Optional(Type.String()) })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/project/:project-slug/schedule',
    describeRoute({
      summary: 'Create a schedule',
      description:
        '**CircleCI Server:** This endpoint is not available on CircleCI Server.\n\nCreates a schedule and returns the created schedule. Available only on organizations of type `bitbucket` and `github`, and for the latter will exclusively create schedule triggers associated with the GitHub OAuth pipeline definition. For projects of type `circleci`, or to create schedule triggers for GitHub App pipeline definitions, use the [Create trigger](https://circleci.com/docs/api/v2/index.html#tag/Trigger/operation/createTrigger) endpoint.',
      tags: ['Schedule'],
      operationId: 'createSchedule',
      responses: {
        '201': {
          description: 'A schedule object.',
          content: {
            'application/json': {
              schema: resolver(
                toStandardSchemaV1(
                  Type.Object(
                    {
                      id: Type.String({
                        format: 'uuid',
                        description: 'The unique ID of the schedule.',
                      }),
                      timetable: Type.Union(
                        [
                          Type.Object({
                            'per-hour': Type.Integer({
                              description:
                                'Number of times a schedule triggers per hour, value must be between 1 and 60',
                            }),
                            'hours-of-day': Type.Array(
                              Type.Integer({
                                description: 'Hour in a day in UTC, value must be between 0 and 24',
                              }),
                              { description: 'Hours in a day in which the schedule triggers.' },
                            ),
                            'days-of-week': Type.Array(
                              Type.Union(
                                [
                                  Type.Literal('TUE'),
                                  Type.Literal('SAT'),
                                  Type.Literal('SUN'),
                                  Type.Literal('MON'),
                                  Type.Literal('THU'),
                                  Type.Literal('WED'),
                                  Type.Literal('FRI'),
                                ],
                                { description: 'Day in a week, in three letters format' },
                              ),
                              { description: 'Days in a week in which the schedule triggers.' },
                            ),
                            'days-of-month': Type.Optional(
                              Type.Array(
                                Type.Integer({ description: 'Day in a month, between 1 and 31.' }),
                                {
                                  description:
                                    'Days in a month in which the schedule triggers. This is mutually exclusive with days in a week.',
                                },
                              ),
                            ),
                            months: Type.Optional(
                              Type.Array(
                                Type.Union(
                                  [
                                    Type.Literal('MAR'),
                                    Type.Literal('NOV'),
                                    Type.Literal('DEC'),
                                    Type.Literal('JUN'),
                                    Type.Literal('MAY'),
                                    Type.Literal('OCT'),
                                    Type.Literal('FEB'),
                                    Type.Literal('APR'),
                                    Type.Literal('SEP'),
                                    Type.Literal('AUG'),
                                    Type.Literal('JAN'),
                                    Type.Literal('JUL'),
                                  ],
                                  { description: 'Month, in three letters format.' },
                                ),
                                { description: 'Months in which the schedule triggers.' },
                              ),
                            ),
                          }),
                          Type.Object({
                            'per-hour': Type.Integer({
                              description:
                                'Number of times a schedule triggers per hour, value must be between 1 and 60',
                            }),
                            'hours-of-day': Type.Array(
                              Type.Integer({
                                description: 'Hour in a day in UTC, value must be between 0 and 24',
                              }),
                              { description: 'Hours in a day in which the schedule triggers.' },
                            ),
                            'days-of-month': Type.Array(
                              Type.Integer({ description: 'Day in a month, between 1 and 31.' }),
                              {
                                description:
                                  'Days in a month in which the schedule triggers. This is mutually exclusive with days in a week.',
                              },
                            ),
                            'days-of-week': Type.Optional(
                              Type.Array(
                                Type.Union(
                                  [
                                    Type.Literal('TUE'),
                                    Type.Literal('SAT'),
                                    Type.Literal('SUN'),
                                    Type.Literal('MON'),
                                    Type.Literal('THU'),
                                    Type.Literal('WED'),
                                    Type.Literal('FRI'),
                                  ],
                                  { description: 'Day in a week, in three letters format' },
                                ),
                                { description: 'Days in a week in which the schedule triggers.' },
                              ),
                            ),
                            months: Type.Optional(
                              Type.Array(
                                Type.Union(
                                  [
                                    Type.Literal('MAR'),
                                    Type.Literal('NOV'),
                                    Type.Literal('DEC'),
                                    Type.Literal('JUN'),
                                    Type.Literal('MAY'),
                                    Type.Literal('OCT'),
                                    Type.Literal('FEB'),
                                    Type.Literal('APR'),
                                    Type.Literal('SEP'),
                                    Type.Literal('AUG'),
                                    Type.Literal('JAN'),
                                    Type.Literal('JUL'),
                                  ],
                                  { description: 'Month, in three letters format.' },
                                ),
                                { description: 'Months in which the schedule triggers.' },
                              ),
                            ),
                          }),
                        ],
                        { description: 'Timetable that specifies when a schedule triggers.' },
                      ),
                      'updated-at': Type.String({
                        format: 'date-time',
                        description: 'The date and time the pipeline was last updated.',
                      }),
                      name: Type.String({ description: 'Name of the schedule.' }),
                      'created-at': Type.String({
                        format: 'date-time',
                        description: 'The date and time the pipeline was created.',
                      }),
                      'project-slug': Type.String({
                        description: 'The project-slug for the schedule',
                        examples: ['gh/CircleCI-Public/api-preview-docs'],
                      }),
                      parameters: Type.Record(
                        Type.String(),
                        Type.Union([Type.Integer(), Type.String(), Type.Boolean()]),
                        {
                          description:
                            'Pipeline parameters represented as key-value pairs. Must contain branch or tag.',
                          examples: [{ deploy_prod: true, branch: 'feature/design-new-api' }],
                        },
                      ),
                      actor: Type.Object(
                        {
                          avatar_url: Type.String({
                            description: "URL to the user's avatar on the VCS",
                          }),
                          id: Type.String({
                            format: 'uuid',
                            description: 'The unique ID of the user.',
                          }),
                          login: Type.String({
                            description: 'The login information for the user on the VCS.',
                          }),
                          name: Type.String({ description: 'The name of the user.' }),
                        },
                        {
                          description: 'The attribution actor who will run the scheduled pipeline.',
                        },
                      ),
                      description: Type.String({ description: 'Description of the schedule.' }),
                    },
                    { description: 'A schedule response' },
                  ),
                ),
              ),
            },
          },
        },
        default: {
          content: {
            'application/json': {
              schema: resolver(
                toStandardSchemaV1(Type.Object({ message: Type.Optional(Type.String()) })),
              ),
            },
          },
          description: 'Error response.',
        },
      },
    }),
    validator('param', toStandardSchemaV1(Type.Object({ 'project-slug': Type.String() }))),
    validator(
      'json',
      toStandardSchemaV1(
        Type.Object(
          {
            name: Type.String({ description: 'Name of the schedule.' }),
            timetable: Type.Union(
              [
                Type.Object({
                  'per-hour': Type.Integer({
                    description:
                      'Number of times a schedule triggers per hour, value must be between 1 and 60',
                  }),
                  'hours-of-day': Type.Array(
                    Type.Integer({
                      description: 'Hour in a day in UTC, value must be between 0 and 24',
                    }),
                    { description: 'Hours in a day in which the schedule triggers.' },
                  ),
                  'days-of-week': Type.Array(
                    Type.Union(
                      [
                        Type.Literal('TUE'),
                        Type.Literal('SAT'),
                        Type.Literal('SUN'),
                        Type.Literal('MON'),
                        Type.Literal('THU'),
                        Type.Literal('WED'),
                        Type.Literal('FRI'),
                      ],
                      { description: 'Day in a week, in three letters format' },
                    ),
                    { description: 'Days in a week in which the schedule triggers.' },
                  ),
                  'days-of-month': Type.Optional(
                    Type.Array(Type.Integer({ description: 'Day in a month, between 1 and 31.' }), {
                      description:
                        'Days in a month in which the schedule triggers. This is mutually exclusive with days in a week.',
                    }),
                  ),
                  months: Type.Optional(
                    Type.Array(
                      Type.Union(
                        [
                          Type.Literal('MAR'),
                          Type.Literal('NOV'),
                          Type.Literal('DEC'),
                          Type.Literal('JUN'),
                          Type.Literal('MAY'),
                          Type.Literal('OCT'),
                          Type.Literal('FEB'),
                          Type.Literal('APR'),
                          Type.Literal('SEP'),
                          Type.Literal('AUG'),
                          Type.Literal('JAN'),
                          Type.Literal('JUL'),
                        ],
                        { description: 'Month, in three letters format.' },
                      ),
                      { description: 'Months in which the schedule triggers.' },
                    ),
                  ),
                }),
                Type.Object({
                  'per-hour': Type.Integer({
                    description:
                      'Number of times a schedule triggers per hour, value must be between 1 and 60',
                  }),
                  'hours-of-day': Type.Array(
                    Type.Integer({
                      description: 'Hour in a day in UTC, value must be between 0 and 24',
                    }),
                    { description: 'Hours in a day in which the schedule triggers.' },
                  ),
                  'days-of-month': Type.Array(
                    Type.Integer({ description: 'Day in a month, between 1 and 31.' }),
                    {
                      description:
                        'Days in a month in which the schedule triggers. This is mutually exclusive with days in a week.',
                    },
                  ),
                  'days-of-week': Type.Optional(
                    Type.Array(
                      Type.Union(
                        [
                          Type.Literal('TUE'),
                          Type.Literal('SAT'),
                          Type.Literal('SUN'),
                          Type.Literal('MON'),
                          Type.Literal('THU'),
                          Type.Literal('WED'),
                          Type.Literal('FRI'),
                        ],
                        { description: 'Day in a week, in three letters format' },
                      ),
                      { description: 'Days in a week in which the schedule triggers.' },
                    ),
                  ),
                  months: Type.Optional(
                    Type.Array(
                      Type.Union(
                        [
                          Type.Literal('MAR'),
                          Type.Literal('NOV'),
                          Type.Literal('DEC'),
                          Type.Literal('JUN'),
                          Type.Literal('MAY'),
                          Type.Literal('OCT'),
                          Type.Literal('FEB'),
                          Type.Literal('APR'),
                          Type.Literal('SEP'),
                          Type.Literal('AUG'),
                          Type.Literal('JAN'),
                          Type.Literal('JUL'),
                        ],
                        { description: 'Month, in three letters format.' },
                      ),
                      { description: 'Months in which the schedule triggers.' },
                    ),
                  ),
                }),
              ],
              { description: 'Timetable that specifies when a schedule triggers.' },
            ),
            'attribution-actor': Type.Union([Type.Literal('current'), Type.Literal('system')], {
              description: 'The attribution-actor of the scheduled pipeline.',
              examples: ['current'],
            }),
            parameters: Type.Record(
              Type.String(),
              Type.Union([Type.Integer(), Type.String(), Type.Boolean()]),
              {
                description:
                  'Pipeline parameters represented as key-value pairs. Must contain branch or tag.',
                examples: [{ deploy_prod: true, branch: 'feature/design-new-api' }],
              },
            ),
            description: Type.Optional(
              Type.String({ description: 'Description of the schedule.' }),
            ),
          },
          { description: 'The parameters for a create schedule request' },
        ),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/project/:provider/:organization/:project/settings',
    describeRoute({
      operationId: 'getProjectSettings',
      summary: 'Get project settings',
      description:
        'Returns a list of the advanced settings for a CircleCI project, whether enabled (true) or not (false).',
      tags: ['Project'],
      responses: {
        '200': {
          description: 'Successful response.',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ProjectSettingsSchema)) },
          },
        },
        '401': _401InvalidTokenResponse,
        '403': _403PermissionDeniedResponse,
        '404': _404ProjectNotFoundResponse,
        '429': _429RateLimitExceededResponse,
        '500': _500InternalServerErrorResponse,
      },
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          provider: Type.Union([
            Type.Literal('github'),
            Type.Literal('gh'),
            Type.Literal('bitbucket'),
            Type.Literal('bb'),
            Type.Literal('circleci'),
          ]),
          organization: Type.String(),
          project: Type.String(),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/project/:provider/:organization/:project/settings',
    describeRoute({
      operationId: 'patchProjectSettings',
      summary: 'Update project settings',
      description: 'Updates one or more of the advanced settings for a CircleCI project.',
      tags: ['Project'],
      responses: {
        '200': {
          description:
            'Successful response. Always includes the full advanced settings object. Returned even when the provided updates match the existing settings, but can also be returned when `oss: true` fails to set.',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ProjectSettingsSchema)) },
          },
        },
        '400': {
          description: 'Request is malformed, e.g. with improperly encoded JSON',
          content: {
            'application/json': {
              schema: resolver(
                toStandardSchemaV1(
                  Type.Object(
                    { message: Type.Optional(Type.String()) },
                    { additionalProperties: false },
                  ),
                ),
              ),
              examples: {
                invalid_json: {
                  summary: 'Invalid JSON body',
                  value: { message: 'Invalid JSON body.' },
                },
                too_many_branch_overrides: {
                  summary: 'More than 100 branches sent for `pr_only_branch_overrides`',
                  value: {
                    message: "Field 'pr_only_branch_overrides' only supports up to 100 branches.",
                  },
                },
                no_json: {
                  summary: 'Empty JSON request body',
                  value: { message: 'No JSON fields found.' },
                },
                unexpected_field: {
                  summary: 'Incorrect root field name',
                  value: { message: "Unexpected JSON field 'incorrect'" },
                },
                unknown_setting: {
                  summary: 'Incorrect setting name',
                  value: { message: "Unknown advanced setting 'incorrect'." },
                },
                incorrect_type: {
                  summary: 'Incorrect setting type',
                  value: { message: "Setting 'autocancel_builds' must be boolean." },
                },
                oss: {
                  summary: 'Incorrect OSS value for project',
                  value: { message: "Feature flag 'oss' is not settable for this project." },
                },
              },
            },
          },
        },
        '401': _401InvalidTokenResponse,
        '403': _403PermissionDeniedResponse,
        '404': _404ProjectNotFoundResponse,
        '429': _429RateLimitExceededResponse,
        '500': _500InternalServerErrorResponse,
      },
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          provider: Type.Union([
            Type.Literal('github'),
            Type.Literal('gh'),
            Type.Literal('bitbucket'),
            Type.Literal('bb'),
            Type.Literal('circleci'),
          ]),
          organization: Type.String(),
          project: Type.String(),
        }),
      ),
    ),
    validator('json', toStandardSchemaV1(ProjectSettingsSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/project/:provider/:organization/:project/pipeline/run',
    describeRoute({
      operationId: 'triggerPipelineRun',
      summary: '[Recommended] Trigger a new pipeline',
      description:
        '**CircleCI Server:** This endpoint is not available on CircleCI Server. To trigger a pipeline on Server, use [Trigger a new pipeline](https://circleci.com/docs/api/v2/index.html#tag/Pipeline/operation/triggerPipeline).\n\nTrigger a pipeline given a pipeline definition ID. Currently only supported for pipeline definitions where `config_source.provider` is `github_app`, `github_server`, `github_oauth`, or `bitbucket_oauth`.\n\nThe slash-separated project slug is shown in Project Settings > Overview.\n\nDepending on the organization type, the project slug may have a human-readable format (`vcs_type/org_name/project_name`)\nor be an opaque string (e.g. `circleci/43G3lM5RtfFE7v5sa4nWAU/44n9wujWcTnVZ2b5S8Fnat`).',
      tags: ['Pipeline'],
      responses: {
        '200': {
          description: 'Successful response with no created pipeline.',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(PipelineNotTriggeredResponseSchema)),
            },
          },
        },
        '201': {
          description: 'Successful response.',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(PipelineTriggeredResponseSchema)),
            },
          },
        },
        '400': _400UnexpectedRequestBodyResponse,
        '401': _401InvalidTokenResponse,
        '404': _404EntityNotFoundResponse,
      },
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          provider: Type.Union([
            Type.Literal('github'),
            Type.Literal('gh'),
            Type.Literal('bitbucket'),
            Type.Literal('bb'),
            Type.Literal('circleci'),
          ]),
          organization: Type.String(),
          project: Type.String(),
        }),
      ),
    ),
    validator('json', toStandardSchemaV1(TriggerPipelineRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
