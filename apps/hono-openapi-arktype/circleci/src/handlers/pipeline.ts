import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { type } from 'arktype'
import {
  PipelineValuesSchema,
  _401InvalidTokenResponse,
  _404EntityNotFoundResponse,
  _500InternalServerErrorResponse,
  _400UnexpectedRequestBodyResponse,
} from '../components'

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
                type({
                  items: type(
                    type({
                      id: type('string.uuid').describe('The unique ID of the pipeline.'),
                      errors: type(
                        type({
                          type: type(
                            "'config' | 'invalid-trigger-setup' | 'config-fetch' | 'timeout' | 'permission' | 'other' | 'trigger-rule' | 'plan'",
                          ).describe('The type of error.'),
                          message: type('string').describe('A human-readable error message.'),
                        }).describe('An error with a type and message.'),
                      )
                        .array()
                        .describe('A sequence of errors that have occurred within the pipeline.'),
                      project_slug: type('string').describe('The project-slug for the pipeline.'),
                      'updated_at?': type(
                        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                      ).describe('The date and time the pipeline was last updated.'),
                      number: type('bigint | number.integer')
                        .or(/^-?\d+$/)
                        .pipe((data) => BigInt(data))
                        .narrow(
                          (data, ctx) =>
                            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                            ctx.mustBe('an int64'),
                        )
                        .describe('The number of the pipeline.'),
                      'trigger_parameters?': type({
                        '[string]': type(
                          type(
                            type('string').or(
                              type('bigint | number.integer')
                                .or(/^-?\d+$/)
                                .pipe((data) => BigInt(data))
                                .narrow(
                                  (data, ctx) =>
                                    (data >= -9223372036854775808n &&
                                      data <= 9223372036854775807n) ||
                                    ctx.mustBe('an int64'),
                                ),
                            ),
                          ).or('boolean'),
                        ).or(type({})),
                      }),
                      state: type(
                        "'created' | 'errored' | 'setup-pending' | 'setup' | 'pending'",
                      ).describe('The current state of the pipeline.'),
                      created_at: type(
                        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                      ).describe('The date and time the pipeline was created.'),
                      warnings: type(
                        type({
                          type: type('string').describe('The type of warning.'),
                          message: type('string').describe('A human-readable warning message.'),
                          description: type('string').describe(
                            'A short description of the warning type.',
                          ),
                          'url?': type('string').describe(
                            'A URL with more information about the warning.',
                          ),
                        }).describe('A warning with a type and message.'),
                      )
                        .array()
                        .describe('A sequence of warnings that have occurred within the pipeline.'),
                      trigger: type({
                        type: type(
                          "'scheduled_pipeline' | 'explicit' | 'api' | 'webhook'",
                        ).describe('The type of trigger.'),
                        received_at: type(
                          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                        ).describe('The date and time the trigger was received.'),
                        actor: type({
                          login: type('string').describe(
                            'The login information for the user on the VCS.',
                          ),
                          avatar_url: type('string').describe(
                            "URL to the user's avatar on the VCS",
                          ),
                        }).describe('The user who triggered the Pipeline.'),
                      }).describe('A summary of the trigger.'),
                      'vcs?': type({
                        provider_name: type('string').describe(
                          'Name of the VCS provider (e.g. GitHub, Bitbucket).',
                        ),
                        target_repository_url: type('string').describe(
                          'URL for the repository the trigger targets (i.e. the repository where the PR will be merged). For fork-PR pipelines, this is the URL to the parent repo. For other pipelines, the `origin_` and `target_repository_url`s will be the same.',
                        ),
                        'branch?': type('string').describe(
                          'The branch where the pipeline ran. The HEAD commit on this branch was used for the pipeline. Note that `branch` and `tag` are mutually exclusive. To trigger a pipeline for a PR by number use `pull/<number>/head` for the PR ref or `pull/<number>/merge` for the merge ref (GitHub only).',
                        ),
                        'review_id?': type('string').describe('The code review id.'),
                        'review_url?': type('string').describe('The code review URL.'),
                        revision: type('string').describe('The code revision the pipeline ran.'),
                        'tag?': type('string').describe(
                          'The tag used by the pipeline. The commit that this tag points to was used for the pipeline. Note that `branch` and `tag` are mutually exclusive.',
                        ),
                        'commit?': type({
                          subject: type('string').describe('The subject of the commit message.'),
                          body: type('string').describe('The body of the commit message.'),
                        }).describe('The latest commit in the pipeline.'),
                        origin_repository_url: type('string').describe(
                          'URL for the repository where the trigger originated. For fork-PR pipelines, this is the URL to the fork. For other pipelines the `origin_` and `target_repository_url`s will be the same.',
                        ),
                      }).describe('VCS information for the pipeline.'),
                    }).describe('A pipeline response.'),
                  ).array(),
                  next_page_token: type('string').describe(
                    'A token to pass as a `page-token` query parameter to return the next page of results.',
                  ),
                }).describe('List of pipelines'),
              ),
            },
          },
        },
        default: {
          content: { 'application/json': { schema: resolver(type({ 'message?': 'string' })) } },
          description: 'Error response.',
        },
      },
    }),
    validator(
      'query',
      type({
        'org-slug?': 'string',
        'page-token?': 'string',
        'mine?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
      }),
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
                type({ message: type('string').describe('A human-readable message') }).describe(
                  'message response',
                ),
              ),
            },
          },
        },
        default: {
          content: { 'application/json': { schema: resolver(type({ 'message?': 'string' })) } },
          description: 'Error response.',
        },
      },
    }),
    validator(
      'json',
      type({
        'continuation-key': type('string').describe('A pipeline continuation key.'),
        configuration: type('string').describe('A configuration string for the pipeline.'),
        'parameters?': type({ '[string]': 'number.integer | string | boolean' }).describe(
          'An object containing pipeline parameters and their values. Pipeline parameters have the following size limits: 100 max entries, 128 maximum key length, 512 maximum value length.',
        ),
      }),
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
                type({
                  id: type('string.uuid').describe('The unique ID of the pipeline.'),
                  errors: type(
                    type({
                      type: type(
                        "'config' | 'invalid-trigger-setup' | 'config-fetch' | 'timeout' | 'permission' | 'other' | 'trigger-rule' | 'plan'",
                      ).describe('The type of error.'),
                      message: type('string').describe('A human-readable error message.'),
                    }).describe('An error with a type and message.'),
                  )
                    .array()
                    .describe('A sequence of errors that have occurred within the pipeline.'),
                  project_slug: type('string').describe('The project-slug for the pipeline.'),
                  'updated_at?': type(
                    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                  ).describe('The date and time the pipeline was last updated.'),
                  number: type('bigint | number.integer')
                    .or(/^-?\d+$/)
                    .pipe((data) => BigInt(data))
                    .narrow(
                      (data, ctx) =>
                        (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                        ctx.mustBe('an int64'),
                    )
                    .describe('The number of the pipeline.'),
                  'trigger_parameters?': type({
                    '[string]': type(
                      type(
                        type('string').or(
                          type('bigint | number.integer')
                            .or(/^-?\d+$/)
                            .pipe((data) => BigInt(data))
                            .narrow(
                              (data, ctx) =>
                                (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                                ctx.mustBe('an int64'),
                            ),
                        ),
                      ).or('boolean'),
                    ).or(type({})),
                  }),
                  state: type(
                    "'created' | 'errored' | 'setup-pending' | 'setup' | 'pending'",
                  ).describe('The current state of the pipeline.'),
                  created_at: type(
                    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                  ).describe('The date and time the pipeline was created.'),
                  warnings: type(
                    type({
                      type: type('string').describe('The type of warning.'),
                      message: type('string').describe('A human-readable warning message.'),
                      description: type('string').describe(
                        'A short description of the warning type.',
                      ),
                      'url?': type('string').describe(
                        'A URL with more information about the warning.',
                      ),
                    }).describe('A warning with a type and message.'),
                  )
                    .array()
                    .describe('A sequence of warnings that have occurred within the pipeline.'),
                  trigger: type({
                    type: type("'scheduled_pipeline' | 'explicit' | 'api' | 'webhook'").describe(
                      'The type of trigger.',
                    ),
                    received_at: type(
                      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                    ).describe('The date and time the trigger was received.'),
                    actor: type({
                      login: type('string').describe(
                        'The login information for the user on the VCS.',
                      ),
                      avatar_url: type('string').describe("URL to the user's avatar on the VCS"),
                    }).describe('The user who triggered the Pipeline.'),
                  }).describe('A summary of the trigger.'),
                  'vcs?': type({
                    provider_name: type('string').describe(
                      'Name of the VCS provider (e.g. GitHub, Bitbucket).',
                    ),
                    target_repository_url: type('string').describe(
                      'URL for the repository the trigger targets (i.e. the repository where the PR will be merged). For fork-PR pipelines, this is the URL to the parent repo. For other pipelines, the `origin_` and `target_repository_url`s will be the same.',
                    ),
                    'branch?': type('string').describe(
                      'The branch where the pipeline ran. The HEAD commit on this branch was used for the pipeline. Note that `branch` and `tag` are mutually exclusive. To trigger a pipeline for a PR by number use `pull/<number>/head` for the PR ref or `pull/<number>/merge` for the merge ref (GitHub only).',
                    ),
                    'review_id?': type('string').describe('The code review id.'),
                    'review_url?': type('string').describe('The code review URL.'),
                    revision: type('string').describe('The code revision the pipeline ran.'),
                    'tag?': type('string').describe(
                      'The tag used by the pipeline. The commit that this tag points to was used for the pipeline. Note that `branch` and `tag` are mutually exclusive.',
                    ),
                    'commit?': type({
                      subject: type('string').describe('The subject of the commit message.'),
                      body: type('string').describe('The body of the commit message.'),
                    }).describe('The latest commit in the pipeline.'),
                    origin_repository_url: type('string').describe(
                      'URL for the repository where the trigger originated. For fork-PR pipelines, this is the URL to the fork. For other pipelines the `origin_` and `target_repository_url`s will be the same.',
                    ),
                  }).describe('VCS information for the pipeline.'),
                }).describe('A pipeline response.'),
              ),
            },
          },
        },
        default: {
          content: { 'application/json': { schema: resolver(type({ 'message?': 'string' })) } },
          description: 'Error response.',
        },
      },
    }),
    validator('param', type({ 'pipeline-id': 'string.uuid' })),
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
                type({
                  source: type('string').describe(
                    'The source configuration for the pipeline, before any config compilation has been performed. If there is no config, then this field will be empty.',
                  ),
                  compiled: type('string').describe(
                    "The compiled configuration for the pipeline, after all orb expansion has been performed. If there were errors processing the pipeline's configuration, then this field may be empty.",
                  ),
                  'setup-config?': type('string').describe(
                    "The setup configuration for the pipeline used for Setup Workflows. If there were errors processing the pipeline's configuration or if setup workflows are not enabled, then this field should not exist",
                  ),
                  'compiled-setup-config?': type('string').describe(
                    "The compiled setup configuration for the pipeline, after all orb expansion has been performed. If there were errors processing the pipeline's setup workflows, then this field may be empty.",
                  ),
                }).describe('The configuration strings for the pipeline.'),
              ),
            },
          },
        },
        default: {
          content: { 'application/json': { schema: resolver(type({ 'message?': 'string' })) } },
          description: 'Error response.',
        },
      },
    }),
    validator('param', type({ 'pipeline-id': 'string.uuid' })),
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
                type({
                  items: type(
                    type({
                      pipeline_id: type('string.uuid').describe(
                        'The ID of the pipeline this workflow belongs to.',
                      ),
                      'canceled_by?': 'string.uuid',
                      id: type('string.uuid').describe('The unique ID of the workflow.'),
                      'auto_rerun_number?': type('bigint | number.integer')
                        .or(/^-?\d+$/)
                        .pipe((data) => BigInt(data))
                        .narrow(
                          (data, ctx) =>
                            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                            ctx.mustBe('an int64'),
                        )
                        .narrow((data, ctx) => data >= 1n || ctx.mustBe('at least 1'))
                        .describe(
                          'Present if this workflow was auto-rerun from a previous workflow. The Nth auto-rerun workflow will have auto_rerun_number N',
                        ),
                      name: type('string').describe('The name of the workflow.'),
                      project_slug: type('string').describe(
                        'The project-slug for the pipeline this workflow belongs to.',
                      ),
                      'errored_by?': 'string.uuid',
                      'tag?': type("'setup'").describe('Tag used for the workflow'),
                      status: type(
                        "'success' | 'running' | 'not_run' | 'failed' | 'error' | 'failing' | 'on_hold' | 'canceled' | 'unauthorized'",
                      ).describe('The current status of the workflow.'),
                      started_by: 'string.uuid',
                      'max_auto_reruns?': type('bigint | number.integer')
                        .or(/^-?\d+$/)
                        .pipe((data) => BigInt(data))
                        .narrow(
                          (data, ctx) =>
                            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                            ctx.mustBe('an int64'),
                        )
                        .narrow((data, ctx) => data >= 1n || ctx.mustBe('at least 1'))
                        .describe('The maximum number of auto reruns specified for the workflow.'),
                      pipeline_number: type('bigint | number.integer')
                        .or(/^-?\d+$/)
                        .pipe((data) => BigInt(data))
                        .narrow(
                          (data, ctx) =>
                            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                            ctx.mustBe('an int64'),
                        )
                        .describe('The number of the pipeline this workflow belongs to.'),
                      created_at: type(
                        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                      ).describe('The date and time the workflow was created.'),
                      stopped_at: type(
                        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                      ).describe('The date and time the workflow stopped.'),
                    }).describe('A workflow'),
                  )
                    .array()
                    .describe('A list of workflows.'),
                  next_page_token: type('string').describe(
                    'A token to pass as a `page-token` query parameter to return the next page of results.',
                  ),
                }).describe('A list of workflows and associated pagination token.'),
              ),
            },
          },
        },
        default: {
          content: { 'application/json': { schema: resolver(type({ 'message?': 'string' })) } },
          description: 'Error response.',
        },
      },
    }),
    validator('param', type({ 'pipeline-id': 'string.uuid' })),
    validator('query', type({ 'page-token?': 'string' })),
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
          content: { 'application/json': { schema: resolver(PipelineValuesSchema) } },
        },
        '400': _400UnexpectedRequestBodyResponse,
        '401': _401InvalidTokenResponse,
        '404': _404EntityNotFoundResponse,
        '500': _500InternalServerErrorResponse,
      },
    }),
    validator('param', type({ pipeline_id: 'string.uuid' })),
    (c) => { throw new Error('Not implemented') },
  )
