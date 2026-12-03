import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Type, Codec, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
import { Compile } from 'typebox/compile'
import {
  PipelineValuesSchema,
  _401InvalidTokenResponse,
  _404EntityNotFoundResponse,
  _500InternalServerErrorResponse,
  _400UnexpectedRequestBodyResponse,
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

export const pipelineHandler = new Hono()
  .get(
    '/pipeline',
    describeRoute({
      summary: 'Get a list of pipelines',
      description:
        'Returns all pipelines for the most recently built projects (max 250) you follow in an organization.',
      tags: ['Pipeline'],
      operationId: 'listPipelines',
      responses: {
        '200': {
          description: 'A sequence of pipelines.',
          links: {
            NextPipelinePage: {
              operationId: 'listPipelines',
              parameters: { 'page-token': '$response.body#/next_page_token' },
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
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          'org-slug': Type.Optional(Type.String()),
          'page-token': Type.Optional(Type.String()),
          mine: Type.Optional(
            Codec(
              Type.String({
                pattern:
                  '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
              }),
            )
              .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
              .Encode((value) => (value ? 'true' : 'false')),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/pipeline/continue',
    describeRoute({
      summary: 'Continue a pipeline',
      description:
        'Continue a pipeline from the setup phase. For information on using pipeline parameters with dynamic configuration, see the [Pipeline values and parameters](https://circleci.com/docs/pipeline-variables/#pipeline-parameters-and-dynamic-configuration) docs.',
      tags: ['Pipeline'],
      operationId: 'continuePipeline',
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
      'json',
      toStandardSchemaV1(
        Type.Object({
          'continuation-key': Type.String({ description: 'A pipeline continuation key.' }),
          configuration: Type.String({ description: 'A configuration string for the pipeline.' }),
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
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/pipeline/:pipeline-id',
    describeRoute({
      summary: 'Get a pipeline by ID',
      description: 'Returns a pipeline by the pipeline ID.',
      tags: ['Pipeline'],
      operationId: 'getPipelineById',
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
      toStandardSchemaV1(Type.Object({ 'pipeline-id': Type.String({ format: 'uuid' }) })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/pipeline/:pipeline-id/config',
    describeRoute({
      summary: "Get a pipeline's configuration",
      description: "Returns a pipeline's configuration by ID.",
      tags: ['Pipeline'],
      operationId: 'getPipelineConfigById',
      responses: {
        '200': {
          description: 'The configuration strings for the pipeline.',
          content: {
            'application/json': {
              schema: resolver(
                toStandardSchemaV1(
                  Type.Object(
                    {
                      source: Type.String({
                        description:
                          'The source configuration for the pipeline, before any config compilation has been performed. If there is no config, then this field will be empty.',
                      }),
                      compiled: Type.String({
                        description:
                          "The compiled configuration for the pipeline, after all orb expansion has been performed. If there were errors processing the pipeline's configuration, then this field may be empty.",
                      }),
                      'setup-config': Type.Optional(
                        Type.String({
                          description:
                            "The setup configuration for the pipeline used for Setup Workflows. If there were errors processing the pipeline's configuration or if setup workflows are not enabled, then this field should not exist",
                        }),
                      ),
                      'compiled-setup-config': Type.Optional(
                        Type.String({
                          description:
                            "The compiled setup configuration for the pipeline, after all orb expansion has been performed. If there were errors processing the pipeline's setup workflows, then this field may be empty.",
                        }),
                      ),
                    },
                    { description: 'The configuration strings for the pipeline.' },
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
      toStandardSchemaV1(Type.Object({ 'pipeline-id': Type.String({ format: 'uuid' }) })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/pipeline/:pipeline-id/workflow',
    describeRoute({
      summary: "Get a pipeline's workflows",
      description: 'Returns a paginated list of workflows by pipeline ID.',
      tags: ['Pipeline'],
      operationId: 'listWorkflowsByPipelineId',
      responses: {
        '200': {
          description: 'A paginated list of workflow objects.',
          links: {
            NextPipelineWorkflowsPage: {
              operationId: 'listWorkflowsByPipelineId',
              parameters: {
                'pipeline-id': '$request.path.pipeline-id',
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
                            pipeline_id: Type.String({
                              format: 'uuid',
                              description: 'The ID of the pipeline this workflow belongs to.',
                              examples: ['5034460f-c7c4-4c43-9457-de07e2029e7b'],
                            }),
                            canceled_by: Type.Optional(Type.String({ format: 'uuid' })),
                            id: Type.String({
                              format: 'uuid',
                              description: 'The unique ID of the workflow.',
                            }),
                            auto_rerun_number: Type.Optional(
                              Type.Integer({
                                minimum: 1,
                                description:
                                  'Present if this workflow was auto-rerun from a previous workflow. The Nth auto-rerun workflow will have auto_rerun_number N',
                                examples: [1],
                              }),
                            ),
                            name: Type.String({
                              description: 'The name of the workflow.',
                              examples: ['build-and-test'],
                            }),
                            project_slug: Type.String({
                              description:
                                'The project-slug for the pipeline this workflow belongs to.',
                              examples: ['gh/CircleCI-Public/api-preview-docs'],
                            }),
                            errored_by: Type.Optional(Type.String({ format: 'uuid' })),
                            tag: Type.Optional(
                              Type.Literal('setup', {
                                description: 'Tag used for the workflow',
                                examples: ['setup'],
                              }),
                            ),
                            status: Type.Union(
                              [
                                Type.Literal('success'),
                                Type.Literal('running'),
                                Type.Literal('not_run'),
                                Type.Literal('failed'),
                                Type.Literal('error'),
                                Type.Literal('failing'),
                                Type.Literal('on_hold'),
                                Type.Literal('canceled'),
                                Type.Literal('unauthorized'),
                              ],
                              { description: 'The current status of the workflow.' },
                            ),
                            started_by: Type.String({ format: 'uuid' }),
                            max_auto_reruns: Type.Optional(
                              Type.Integer({
                                minimum: 1,
                                description:
                                  'The maximum number of auto reruns specified for the workflow.',
                                examples: [5],
                              }),
                            ),
                            pipeline_number: Type.Integer({
                              description: 'The number of the pipeline this workflow belongs to.',
                              examples: [25],
                            }),
                            created_at: Type.String({
                              format: 'date-time',
                              description: 'The date and time the workflow was created.',
                            }),
                            stopped_at: Type.String({
                              format: 'date-time',
                              description: 'The date and time the workflow stopped.',
                            }),
                          },
                          { description: 'A workflow' },
                        ),
                        { description: 'A list of workflows.' },
                      ),
                      next_page_token: Type.String({
                        description:
                          'A token to pass as a `page-token` query parameter to return the next page of results.',
                      }),
                    },
                    { description: 'A list of workflows and associated pagination token.' },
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
      toStandardSchemaV1(Type.Object({ 'pipeline-id': Type.String({ format: 'uuid' }) })),
    ),
    validator(
      'query',
      toStandardSchemaV1(Type.Object({ 'page-token': Type.Optional(Type.String()) })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/pipeline/:pipeline_id/values',
    describeRoute({
      operationId: 'getPipelineValuesById',
      summary: 'Get pipeline values for a pipeline',
      description:
        'Returns a map of pipeline values by pipeline ID. For more information see the [pipeline values reference page](https://circleci.com/docs/variables/#pipeline-values).',
      tags: ['Pipeline'],
      responses: {
        '200': {
          description: 'A JSON object of pipeline values.',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(PipelineValuesSchema)) },
          },
        },
        '400': _400UnexpectedRequestBodyResponse,
        '401': _401InvalidTokenResponse,
        '404': _404EntityNotFoundResponse,
        '500': _500InternalServerErrorResponse,
      },
    }),
    validator(
      'param',
      toStandardSchemaV1(Type.Object({ pipeline_id: Type.String({ format: 'uuid' }) })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
