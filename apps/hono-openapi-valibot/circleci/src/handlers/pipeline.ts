import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'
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
                v.pipe(
                  v.object({
                    items: v.array(
                      v.pipe(
                        v.object({
                          id: v.pipe(
                            v.pipe(
                              v.string(),
                              v.regex(
                                /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
                              ),
                            ),
                            v.description('The unique ID of the pipeline.'),
                            v.metadata({ examples: ['5034460f-c7c4-4c43-9457-de07e2029e7b'] }),
                          ),
                          errors: v.pipe(
                            v.array(
                              v.pipe(
                                v.object({
                                  type: v.pipe(
                                    v.picklist([
                                      'config',
                                      'invalid-trigger-setup',
                                      'config-fetch',
                                      'timeout',
                                      'permission',
                                      'other',
                                      'trigger-rule',
                                      'plan',
                                    ]),
                                    v.description('The type of error.'),
                                  ),
                                  message: v.pipe(
                                    v.string(),
                                    v.description('A human-readable error message.'),
                                  ),
                                }),
                                v.description('An error with a type and message.'),
                              ),
                            ),
                            v.description(
                              'A sequence of errors that have occurred within the pipeline.',
                            ),
                          ),
                          project_slug: v.pipe(
                            v.string(),
                            v.description('The project-slug for the pipeline.'),
                            v.metadata({ examples: ['gh/CircleCI-Public/api-preview-docs'] }),
                          ),
                          updated_at: v.optional(
                            v.pipe(
                              v.pipe(
                                v.string(),
                                v.regex(
                                  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                                ),
                              ),
                              v.description('The date and time the pipeline was last updated.'),
                            ),
                          ),
                          number: v.pipe(
                            v.pipe(
                              v.union([
                                v.bigint(),
                                v.pipe(v.number(), v.integer()),
                                v.pipe(v.string(), v.regex(/^-?\d+$/)),
                              ]),
                              v.transform((input) => BigInt(input)),
                              v.minValue(-9223372036854775808n),
                              v.maxValue(9223372036854775807n),
                            ),
                            v.description('The number of the pipeline.'),
                            v.metadata({ examples: [25] }),
                          ),
                          trigger_parameters: v.optional(
                            v.record(
                              v.string(),
                              v.union([
                                v.string(),
                                v.pipe(
                                  v.union([
                                    v.bigint(),
                                    v.pipe(v.number(), v.integer()),
                                    v.pipe(v.string(), v.regex(/^-?\d+$/)),
                                  ]),
                                  v.transform((input) => BigInt(input)),
                                  v.minValue(-9223372036854775808n),
                                  v.maxValue(9223372036854775807n),
                                ),
                                v.boolean(),
                                v.object({}),
                              ]),
                            ),
                          ),
                          state: v.pipe(
                            v.picklist(['created', 'errored', 'setup-pending', 'setup', 'pending']),
                            v.description('The current state of the pipeline.'),
                          ),
                          created_at: v.pipe(
                            v.pipe(
                              v.string(),
                              v.regex(
                                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                              ),
                            ),
                            v.description('The date and time the pipeline was created.'),
                          ),
                          warnings: v.pipe(
                            v.array(
                              v.pipe(
                                v.object({
                                  type: v.pipe(v.string(), v.description('The type of warning.')),
                                  message: v.pipe(
                                    v.string(),
                                    v.description('A human-readable warning message.'),
                                  ),
                                  description: v.pipe(
                                    v.string(),
                                    v.description('A short description of the warning type.'),
                                  ),
                                  url: v.optional(
                                    v.pipe(
                                      v.string(),
                                      v.description(
                                        'A URL with more information about the warning.',
                                      ),
                                    ),
                                  ),
                                }),
                                v.description('A warning with a type and message.'),
                              ),
                            ),
                            v.description(
                              'A sequence of warnings that have occurred within the pipeline.',
                            ),
                          ),
                          trigger: v.pipe(
                            v.object({
                              type: v.pipe(
                                v.picklist(['scheduled_pipeline', 'explicit', 'api', 'webhook']),
                                v.description('The type of trigger.'),
                              ),
                              received_at: v.pipe(
                                v.pipe(
                                  v.string(),
                                  v.regex(
                                    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                                  ),
                                ),
                                v.description('The date and time the trigger was received.'),
                              ),
                              actor: v.pipe(
                                v.object({
                                  login: v.pipe(
                                    v.string(),
                                    v.description('The login information for the user on the VCS.'),
                                  ),
                                  avatar_url: v.pipe(
                                    v.string(),
                                    v.description("URL to the user's avatar on the VCS"),
                                  ),
                                }),
                                v.description('The user who triggered the Pipeline.'),
                              ),
                            }),
                            v.description('A summary of the trigger.'),
                          ),
                          vcs: v.optional(
                            v.pipe(
                              v.object({
                                provider_name: v.pipe(
                                  v.string(),
                                  v.description(
                                    'Name of the VCS provider (e.g. GitHub, Bitbucket).',
                                  ),
                                  v.metadata({ examples: ['GitHub'] }),
                                ),
                                target_repository_url: v.pipe(
                                  v.string(),
                                  v.description(
                                    'URL for the repository the trigger targets (i.e. the repository where the PR will be merged). For fork-PR pipelines, this is the URL to the parent repo. For other pipelines, the `origin_` and `target_repository_url`s will be the same.',
                                  ),
                                  v.metadata({
                                    examples: [
                                      'https://github.com/CircleCI-Public/api-preview-docs',
                                    ],
                                  }),
                                ),
                                branch: v.optional(
                                  v.pipe(
                                    v.string(),
                                    v.description(
                                      'The branch where the pipeline ran. The HEAD commit on this branch was used for the pipeline. Note that `branch` and `tag` are mutually exclusive. To trigger a pipeline for a PR by number use `pull/<number>/head` for the PR ref or `pull/<number>/merge` for the merge ref (GitHub only).',
                                    ),
                                    v.metadata({ examples: ['feature/design-new-api'] }),
                                  ),
                                ),
                                review_id: v.optional(
                                  v.pipe(
                                    v.string(),
                                    v.description('The code review id.'),
                                    v.metadata({ examples: ['123'] }),
                                  ),
                                ),
                                review_url: v.optional(
                                  v.pipe(
                                    v.string(),
                                    v.description('The code review URL.'),
                                    v.metadata({
                                      examples: [
                                        'https://github.com/CircleCI-Public/api-preview-docs/pull/123',
                                      ],
                                    }),
                                  ),
                                ),
                                revision: v.pipe(
                                  v.string(),
                                  v.description('The code revision the pipeline ran.'),
                                  v.metadata({
                                    examples: ['f454a02b5d10fcccfd7d9dd7608a76d6493a98b4'],
                                  }),
                                ),
                                tag: v.optional(
                                  v.pipe(
                                    v.string(),
                                    v.description(
                                      'The tag used by the pipeline. The commit that this tag points to was used for the pipeline. Note that `branch` and `tag` are mutually exclusive.',
                                    ),
                                    v.metadata({ examples: ['v3.1.4159'] }),
                                  ),
                                ),
                                commit: v.optional(
                                  v.pipe(
                                    v.object({
                                      subject: v.pipe(
                                        v.string(),
                                        v.description('The subject of the commit message.'),
                                      ),
                                      body: v.pipe(
                                        v.string(),
                                        v.description('The body of the commit message.'),
                                      ),
                                    }),
                                    v.description('The latest commit in the pipeline.'),
                                  ),
                                ),
                                origin_repository_url: v.pipe(
                                  v.string(),
                                  v.description(
                                    'URL for the repository where the trigger originated. For fork-PR pipelines, this is the URL to the fork. For other pipelines the `origin_` and `target_repository_url`s will be the same.',
                                  ),
                                  v.metadata({
                                    examples: [
                                      'https://github.com/CircleCI-Public/api-preview-docs',
                                    ],
                                  }),
                                ),
                              }),
                              v.description('VCS information for the pipeline.'),
                            ),
                          ),
                        }),
                        v.description('A pipeline response.'),
                      ),
                    ),
                    next_page_token: v.pipe(
                      v.string(),
                      v.description(
                        'A token to pass as a `page-token` query parameter to return the next page of results.',
                      ),
                    ),
                  }),
                  v.description('List of pipelines'),
                ),
              ),
            },
          },
        },
        default: {
          content: {
            'application/json': { schema: resolver(v.partial(v.object({ message: v.string() }))) },
          },
          description: 'Error response.',
        },
      },
    }),
    validator(
      'query',
      v.partial(
        v.object({
          'org-slug': v.string(),
          'page-token': v.string(),
          mine: v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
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
                v.pipe(
                  v.object({
                    message: v.pipe(v.string(), v.description('A human-readable message')),
                  }),
                  v.description('message response'),
                ),
              ),
            },
          },
        },
        default: {
          content: {
            'application/json': { schema: resolver(v.partial(v.object({ message: v.string() }))) },
          },
          description: 'Error response.',
        },
      },
    }),
    validator(
      'json',
      v.object({
        'continuation-key': v.pipe(v.string(), v.description('A pipeline continuation key.')),
        configuration: v.pipe(
          v.string(),
          v.description('A configuration string for the pipeline.'),
        ),
        parameters: v.optional(
          v.pipe(
            v.record(
              v.string(),
              v.union([v.pipe(v.number(), v.integer()), v.string(), v.boolean()]),
            ),
            v.description(
              'An object containing pipeline parameters and their values. Pipeline parameters have the following size limits: 100 max entries, 128 maximum key length, 512 maximum value length.',
            ),
            v.metadata({ examples: [{ deploy_prod: true }] }),
          ),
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
                v.pipe(
                  v.object({
                    id: v.pipe(
                      v.pipe(
                        v.string(),
                        v.regex(
                          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
                        ),
                      ),
                      v.description('The unique ID of the pipeline.'),
                      v.metadata({ examples: ['5034460f-c7c4-4c43-9457-de07e2029e7b'] }),
                    ),
                    errors: v.pipe(
                      v.array(
                        v.pipe(
                          v.object({
                            type: v.pipe(
                              v.picklist([
                                'config',
                                'invalid-trigger-setup',
                                'config-fetch',
                                'timeout',
                                'permission',
                                'other',
                                'trigger-rule',
                                'plan',
                              ]),
                              v.description('The type of error.'),
                            ),
                            message: v.pipe(
                              v.string(),
                              v.description('A human-readable error message.'),
                            ),
                          }),
                          v.description('An error with a type and message.'),
                        ),
                      ),
                      v.description('A sequence of errors that have occurred within the pipeline.'),
                    ),
                    project_slug: v.pipe(
                      v.string(),
                      v.description('The project-slug for the pipeline.'),
                      v.metadata({ examples: ['gh/CircleCI-Public/api-preview-docs'] }),
                    ),
                    updated_at: v.optional(
                      v.pipe(
                        v.pipe(
                          v.string(),
                          v.regex(
                            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                          ),
                        ),
                        v.description('The date and time the pipeline was last updated.'),
                      ),
                    ),
                    number: v.pipe(
                      v.pipe(
                        v.union([
                          v.bigint(),
                          v.pipe(v.number(), v.integer()),
                          v.pipe(v.string(), v.regex(/^-?\d+$/)),
                        ]),
                        v.transform((input) => BigInt(input)),
                        v.minValue(-9223372036854775808n),
                        v.maxValue(9223372036854775807n),
                      ),
                      v.description('The number of the pipeline.'),
                      v.metadata({ examples: [25] }),
                    ),
                    trigger_parameters: v.optional(
                      v.record(
                        v.string(),
                        v.union([
                          v.string(),
                          v.pipe(
                            v.union([
                              v.bigint(),
                              v.pipe(v.number(), v.integer()),
                              v.pipe(v.string(), v.regex(/^-?\d+$/)),
                            ]),
                            v.transform((input) => BigInt(input)),
                            v.minValue(-9223372036854775808n),
                            v.maxValue(9223372036854775807n),
                          ),
                          v.boolean(),
                          v.object({}),
                        ]),
                      ),
                    ),
                    state: v.pipe(
                      v.picklist(['created', 'errored', 'setup-pending', 'setup', 'pending']),
                      v.description('The current state of the pipeline.'),
                    ),
                    created_at: v.pipe(
                      v.pipe(
                        v.string(),
                        v.regex(
                          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                        ),
                      ),
                      v.description('The date and time the pipeline was created.'),
                    ),
                    warnings: v.pipe(
                      v.array(
                        v.pipe(
                          v.object({
                            type: v.pipe(v.string(), v.description('The type of warning.')),
                            message: v.pipe(
                              v.string(),
                              v.description('A human-readable warning message.'),
                            ),
                            description: v.pipe(
                              v.string(),
                              v.description('A short description of the warning type.'),
                            ),
                            url: v.optional(
                              v.pipe(
                                v.string(),
                                v.description('A URL with more information about the warning.'),
                              ),
                            ),
                          }),
                          v.description('A warning with a type and message.'),
                        ),
                      ),
                      v.description(
                        'A sequence of warnings that have occurred within the pipeline.',
                      ),
                    ),
                    trigger: v.pipe(
                      v.object({
                        type: v.pipe(
                          v.picklist(['scheduled_pipeline', 'explicit', 'api', 'webhook']),
                          v.description('The type of trigger.'),
                        ),
                        received_at: v.pipe(
                          v.pipe(
                            v.string(),
                            v.regex(
                              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                            ),
                          ),
                          v.description('The date and time the trigger was received.'),
                        ),
                        actor: v.pipe(
                          v.object({
                            login: v.pipe(
                              v.string(),
                              v.description('The login information for the user on the VCS.'),
                            ),
                            avatar_url: v.pipe(
                              v.string(),
                              v.description("URL to the user's avatar on the VCS"),
                            ),
                          }),
                          v.description('The user who triggered the Pipeline.'),
                        ),
                      }),
                      v.description('A summary of the trigger.'),
                    ),
                    vcs: v.optional(
                      v.pipe(
                        v.object({
                          provider_name: v.pipe(
                            v.string(),
                            v.description('Name of the VCS provider (e.g. GitHub, Bitbucket).'),
                            v.metadata({ examples: ['GitHub'] }),
                          ),
                          target_repository_url: v.pipe(
                            v.string(),
                            v.description(
                              'URL for the repository the trigger targets (i.e. the repository where the PR will be merged). For fork-PR pipelines, this is the URL to the parent repo. For other pipelines, the `origin_` and `target_repository_url`s will be the same.',
                            ),
                            v.metadata({
                              examples: ['https://github.com/CircleCI-Public/api-preview-docs'],
                            }),
                          ),
                          branch: v.optional(
                            v.pipe(
                              v.string(),
                              v.description(
                                'The branch where the pipeline ran. The HEAD commit on this branch was used for the pipeline. Note that `branch` and `tag` are mutually exclusive. To trigger a pipeline for a PR by number use `pull/<number>/head` for the PR ref or `pull/<number>/merge` for the merge ref (GitHub only).',
                              ),
                              v.metadata({ examples: ['feature/design-new-api'] }),
                            ),
                          ),
                          review_id: v.optional(
                            v.pipe(
                              v.string(),
                              v.description('The code review id.'),
                              v.metadata({ examples: ['123'] }),
                            ),
                          ),
                          review_url: v.optional(
                            v.pipe(
                              v.string(),
                              v.description('The code review URL.'),
                              v.metadata({
                                examples: [
                                  'https://github.com/CircleCI-Public/api-preview-docs/pull/123',
                                ],
                              }),
                            ),
                          ),
                          revision: v.pipe(
                            v.string(),
                            v.description('The code revision the pipeline ran.'),
                            v.metadata({ examples: ['f454a02b5d10fcccfd7d9dd7608a76d6493a98b4'] }),
                          ),
                          tag: v.optional(
                            v.pipe(
                              v.string(),
                              v.description(
                                'The tag used by the pipeline. The commit that this tag points to was used for the pipeline. Note that `branch` and `tag` are mutually exclusive.',
                              ),
                              v.metadata({ examples: ['v3.1.4159'] }),
                            ),
                          ),
                          commit: v.optional(
                            v.pipe(
                              v.object({
                                subject: v.pipe(
                                  v.string(),
                                  v.description('The subject of the commit message.'),
                                ),
                                body: v.pipe(
                                  v.string(),
                                  v.description('The body of the commit message.'),
                                ),
                              }),
                              v.description('The latest commit in the pipeline.'),
                            ),
                          ),
                          origin_repository_url: v.pipe(
                            v.string(),
                            v.description(
                              'URL for the repository where the trigger originated. For fork-PR pipelines, this is the URL to the fork. For other pipelines the `origin_` and `target_repository_url`s will be the same.',
                            ),
                            v.metadata({
                              examples: ['https://github.com/CircleCI-Public/api-preview-docs'],
                            }),
                          ),
                        }),
                        v.description('VCS information for the pipeline.'),
                      ),
                    ),
                  }),
                  v.description('A pipeline response.'),
                ),
              ),
            },
          },
        },
        default: {
          content: {
            'application/json': { schema: resolver(v.partial(v.object({ message: v.string() }))) },
          },
          description: 'Error response.',
        },
      },
    }),
    validator(
      'param',
      v.object({
        'pipeline-id': v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
      }),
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
                v.pipe(
                  v.object({
                    source: v.pipe(
                      v.string(),
                      v.description(
                        'The source configuration for the pipeline, before any config compilation has been performed. If there is no config, then this field will be empty.',
                      ),
                    ),
                    compiled: v.pipe(
                      v.string(),
                      v.description(
                        "The compiled configuration for the pipeline, after all orb expansion has been performed. If there were errors processing the pipeline's configuration, then this field may be empty.",
                      ),
                    ),
                    'setup-config': v.optional(
                      v.pipe(
                        v.string(),
                        v.description(
                          "The setup configuration for the pipeline used for Setup Workflows. If there were errors processing the pipeline's configuration or if setup workflows are not enabled, then this field should not exist",
                        ),
                      ),
                    ),
                    'compiled-setup-config': v.optional(
                      v.pipe(
                        v.string(),
                        v.description(
                          "The compiled setup configuration for the pipeline, after all orb expansion has been performed. If there were errors processing the pipeline's setup workflows, then this field may be empty.",
                        ),
                      ),
                    ),
                  }),
                  v.description('The configuration strings for the pipeline.'),
                ),
              ),
            },
          },
        },
        default: {
          content: {
            'application/json': { schema: resolver(v.partial(v.object({ message: v.string() }))) },
          },
          description: 'Error response.',
        },
      },
    }),
    validator(
      'param',
      v.object({
        'pipeline-id': v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
      }),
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
                v.pipe(
                  v.object({
                    items: v.pipe(
                      v.array(
                        v.pipe(
                          v.object({
                            pipeline_id: v.pipe(
                              v.pipe(
                                v.string(),
                                v.regex(
                                  /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
                                ),
                              ),
                              v.description('The ID of the pipeline this workflow belongs to.'),
                              v.metadata({ examples: ['5034460f-c7c4-4c43-9457-de07e2029e7b'] }),
                            ),
                            canceled_by: v.optional(
                              v.pipe(
                                v.string(),
                                v.regex(
                                  /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
                                ),
                              ),
                            ),
                            id: v.pipe(
                              v.pipe(
                                v.string(),
                                v.regex(
                                  /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
                                ),
                              ),
                              v.description('The unique ID of the workflow.'),
                            ),
                            auto_rerun_number: v.optional(
                              v.pipe(
                                v.pipe(
                                  v.union([
                                    v.bigint(),
                                    v.pipe(v.number(), v.integer()),
                                    v.pipe(v.string(), v.regex(/^-?\d+$/)),
                                  ]),
                                  v.transform((input) => BigInt(input)),
                                  v.minValue(-9223372036854775808n),
                                  v.maxValue(9223372036854775807n),
                                  v.minValue(1n),
                                ),
                                v.description(
                                  'Present if this workflow was auto-rerun from a previous workflow. The Nth auto-rerun workflow will have auto_rerun_number N',
                                ),
                                v.metadata({ examples: [1] }),
                              ),
                            ),
                            name: v.pipe(
                              v.string(),
                              v.description('The name of the workflow.'),
                              v.metadata({ examples: ['build-and-test'] }),
                            ),
                            project_slug: v.pipe(
                              v.string(),
                              v.description(
                                'The project-slug for the pipeline this workflow belongs to.',
                              ),
                              v.metadata({ examples: ['gh/CircleCI-Public/api-preview-docs'] }),
                            ),
                            errored_by: v.optional(
                              v.pipe(
                                v.string(),
                                v.regex(
                                  /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
                                ),
                              ),
                            ),
                            tag: v.optional(
                              v.pipe(
                                v.literal('setup'),
                                v.description('Tag used for the workflow'),
                                v.metadata({ examples: ['setup'] }),
                              ),
                            ),
                            status: v.pipe(
                              v.picklist([
                                'success',
                                'running',
                                'not_run',
                                'failed',
                                'error',
                                'failing',
                                'on_hold',
                                'canceled',
                                'unauthorized',
                              ]),
                              v.description('The current status of the workflow.'),
                            ),
                            started_by: v.pipe(
                              v.string(),
                              v.regex(
                                /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
                              ),
                            ),
                            max_auto_reruns: v.optional(
                              v.pipe(
                                v.pipe(
                                  v.union([
                                    v.bigint(),
                                    v.pipe(v.number(), v.integer()),
                                    v.pipe(v.string(), v.regex(/^-?\d+$/)),
                                  ]),
                                  v.transform((input) => BigInt(input)),
                                  v.minValue(-9223372036854775808n),
                                  v.maxValue(9223372036854775807n),
                                  v.minValue(1n),
                                ),
                                v.description(
                                  'The maximum number of auto reruns specified for the workflow.',
                                ),
                                v.metadata({ examples: [5] }),
                              ),
                            ),
                            pipeline_number: v.pipe(
                              v.pipe(
                                v.union([
                                  v.bigint(),
                                  v.pipe(v.number(), v.integer()),
                                  v.pipe(v.string(), v.regex(/^-?\d+$/)),
                                ]),
                                v.transform((input) => BigInt(input)),
                                v.minValue(-9223372036854775808n),
                                v.maxValue(9223372036854775807n),
                              ),
                              v.description('The number of the pipeline this workflow belongs to.'),
                              v.metadata({ examples: [25] }),
                            ),
                            created_at: v.pipe(
                              v.pipe(
                                v.string(),
                                v.regex(
                                  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                                ),
                              ),
                              v.description('The date and time the workflow was created.'),
                            ),
                            stopped_at: v.pipe(
                              v.pipe(
                                v.string(),
                                v.regex(
                                  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                                ),
                              ),
                              v.description('The date and time the workflow stopped.'),
                            ),
                          }),
                          v.description('A workflow'),
                        ),
                      ),
                      v.description('A list of workflows.'),
                    ),
                    next_page_token: v.pipe(
                      v.string(),
                      v.description(
                        'A token to pass as a `page-token` query parameter to return the next page of results.',
                      ),
                    ),
                  }),
                  v.description('A list of workflows and associated pagination token.'),
                ),
              ),
            },
          },
        },
        default: {
          content: {
            'application/json': { schema: resolver(v.partial(v.object({ message: v.string() }))) },
          },
          description: 'Error response.',
        },
      },
    }),
    validator(
      'param',
      v.object({
        'pipeline-id': v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
      }),
    ),
    validator('query', v.partial(v.object({ 'page-token': v.string() }))),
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
    validator(
      'param',
      v.object({
        pipeline_id: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
