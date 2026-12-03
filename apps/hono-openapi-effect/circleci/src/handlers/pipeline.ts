import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Schema, SchemaTransformation } from 'effect'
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
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    items: Schema.Array(
                      Schema.Struct({
                        id: Schema.String.check(Schema.isUUID()).annotate({
                          description: 'The unique ID of the pipeline.',
                          jsonSchemaExamples: ['5034460f-c7c4-4c43-9457-de07e2029e7b'],
                        }),
                        errors: Schema.Array(
                          Schema.Struct({
                            type: Schema.Literals([
                              'config',
                              'invalid-trigger-setup',
                              'config-fetch',
                              'timeout',
                              'permission',
                              'other',
                              'trigger-rule',
                              'plan',
                            ]).annotate({ description: 'The type of error.' }),
                            message: Schema.String.annotate({
                              description: 'A human-readable error message.',
                            }),
                          }).annotate({ description: 'An error with a type and message.' }),
                        ).annotate({
                          description:
                            'A sequence of errors that have occurred within the pipeline.',
                        }),
                        project_slug: Schema.String.annotate({
                          description: 'The project-slug for the pipeline.',
                          jsonSchemaExamples: ['gh/CircleCI-Public/api-preview-docs'],
                        }),
                        updated_at: Schema.optionalKey(
                          Schema.String.check(
                            Schema.isPattern(
                              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                            ),
                          ).annotate({
                            description: 'The date and time the pipeline was last updated.',
                          }),
                        ),
                        number: Schema.Union([
                          Schema.BigInt,
                          Schema.Number.check(Schema.isInt()),
                          Schema.String.check(Schema.isPattern(/^-?\d+$/)),
                        ])
                          .pipe(
                            Schema.decodeTo(
                              Schema.BigInt,
                              SchemaTransformation.transform({
                                decode: (input) => BigInt(input),
                                encode: (output) => output,
                              }),
                            ),
                          )
                          .check(
                            Schema.isBetweenBigInt({
                              minimum: -9223372036854775808n,
                              maximum: 9223372036854775807n,
                            }),
                          )
                          .annotate({
                            description: 'The number of the pipeline.',
                            jsonSchemaExamples: [25],
                          }),
                        trigger_parameters: Schema.optionalKey(
                          Schema.Record(
                            Schema.String,
                            Schema.Union([
                              Schema.String,
                              Schema.Union([
                                Schema.BigInt,
                                Schema.Number.check(Schema.isInt()),
                                Schema.String.check(Schema.isPattern(/^-?\d+$/)),
                              ])
                                .pipe(
                                  Schema.decodeTo(
                                    Schema.BigInt,
                                    SchemaTransformation.transform({
                                      decode: (input) => BigInt(input),
                                      encode: (output) => output,
                                    }),
                                  ),
                                )
                                .check(
                                  Schema.isBetweenBigInt({
                                    minimum: -9223372036854775808n,
                                    maximum: 9223372036854775807n,
                                  }),
                                ),
                              Schema.Boolean,
                              Schema.Struct({}),
                            ]),
                          ),
                        ),
                        state: Schema.Literals([
                          'created',
                          'errored',
                          'setup-pending',
                          'setup',
                          'pending',
                        ]).annotate({ description: 'The current state of the pipeline.' }),
                        created_at: Schema.String.check(
                          Schema.isPattern(
                            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                          ),
                        ).annotate({ description: 'The date and time the pipeline was created.' }),
                        warnings: Schema.Array(
                          Schema.Struct({
                            type: Schema.String.annotate({ description: 'The type of warning.' }),
                            message: Schema.String.annotate({
                              description: 'A human-readable warning message.',
                            }),
                            description: Schema.String.annotate({
                              description: 'A short description of the warning type.',
                            }),
                            url: Schema.optionalKey(
                              Schema.String.annotate({
                                description: 'A URL with more information about the warning.',
                              }),
                            ),
                          }).annotate({ description: 'A warning with a type and message.' }),
                        ).annotate({
                          description:
                            'A sequence of warnings that have occurred within the pipeline.',
                        }),
                        trigger: Schema.Struct({
                          type: Schema.Literals([
                            'scheduled_pipeline',
                            'explicit',
                            'api',
                            'webhook',
                          ]).annotate({ description: 'The type of trigger.' }),
                          received_at: Schema.String.check(
                            Schema.isPattern(
                              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                            ),
                          ).annotate({
                            description: 'The date and time the trigger was received.',
                          }),
                          actor: Schema.Struct({
                            login: Schema.String.annotate({
                              description: 'The login information for the user on the VCS.',
                            }),
                            avatar_url: Schema.String.annotate({
                              description: "URL to the user's avatar on the VCS",
                            }),
                          }).annotate({ description: 'The user who triggered the Pipeline.' }),
                        }).annotate({ description: 'A summary of the trigger.' }),
                        vcs: Schema.optionalKey(
                          Schema.Struct({
                            provider_name: Schema.String.annotate({
                              description: 'Name of the VCS provider (e.g. GitHub, Bitbucket).',
                              jsonSchemaExamples: ['GitHub'],
                            }),
                            target_repository_url: Schema.String.annotate({
                              description:
                                'URL for the repository the trigger targets (i.e. the repository where the PR will be merged). For fork-PR pipelines, this is the URL to the parent repo. For other pipelines, the `origin_` and `target_repository_url`s will be the same.',
                              jsonSchemaExamples: [
                                'https://github.com/CircleCI-Public/api-preview-docs',
                              ],
                            }),
                            branch: Schema.optionalKey(
                              Schema.String.annotate({
                                description:
                                  'The branch where the pipeline ran. The HEAD commit on this branch was used for the pipeline. Note that `branch` and `tag` are mutually exclusive. To trigger a pipeline for a PR by number use `pull/<number>/head` for the PR ref or `pull/<number>/merge` for the merge ref (GitHub only).',
                                jsonSchemaExamples: ['feature/design-new-api'],
                              }),
                            ),
                            review_id: Schema.optionalKey(
                              Schema.String.annotate({
                                description: 'The code review id.',
                                jsonSchemaExamples: ['123'],
                              }),
                            ),
                            review_url: Schema.optionalKey(
                              Schema.String.annotate({
                                description: 'The code review URL.',
                                jsonSchemaExamples: [
                                  'https://github.com/CircleCI-Public/api-preview-docs/pull/123',
                                ],
                              }),
                            ),
                            revision: Schema.String.annotate({
                              description: 'The code revision the pipeline ran.',
                              jsonSchemaExamples: ['f454a02b5d10fcccfd7d9dd7608a76d6493a98b4'],
                            }),
                            tag: Schema.optionalKey(
                              Schema.String.annotate({
                                description:
                                  'The tag used by the pipeline. The commit that this tag points to was used for the pipeline. Note that `branch` and `tag` are mutually exclusive.',
                                jsonSchemaExamples: ['v3.1.4159'],
                              }),
                            ),
                            commit: Schema.optionalKey(
                              Schema.Struct({
                                subject: Schema.String.annotate({
                                  description: 'The subject of the commit message.',
                                }),
                                body: Schema.String.annotate({
                                  description: 'The body of the commit message.',
                                }),
                              }).annotate({ description: 'The latest commit in the pipeline.' }),
                            ),
                            origin_repository_url: Schema.String.annotate({
                              description:
                                'URL for the repository where the trigger originated. For fork-PR pipelines, this is the URL to the fork. For other pipelines the `origin_` and `target_repository_url`s will be the same.',
                              jsonSchemaExamples: [
                                'https://github.com/CircleCI-Public/api-preview-docs',
                              ],
                            }),
                          }).annotate({ description: 'VCS information for the pipeline.' }),
                        ),
                      }).annotate({ description: 'A pipeline response.' }),
                    ),
                    next_page_token: Schema.String.annotate({
                      description:
                        'A token to pass as a `page-token` query parameter to return the next page of results.',
                    }),
                  }).annotate({ description: 'List of pipelines' }),
                ),
              ),
            },
          },
        },
        default: {
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({ message: Schema.optionalKey(Schema.String) }),
                ),
              ),
            },
          },
          description: 'Error response.',
        },
      },
    }),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'org-slug': Schema.optionalKey(Schema.String),
          'page-token': Schema.optionalKey(Schema.String),
          mine: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            ).pipe(
              Schema.decodeTo(
                Schema.Boolean,
                SchemaTransformation.transform({
                  decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                  encode: (output) => (output ? 'true' : 'false'),
                }),
              ),
            ),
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
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    message: Schema.String.annotate({ description: 'A human-readable message' }),
                  }).annotate({ description: 'message response' }),
                ),
              ),
            },
          },
        },
        default: {
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({ message: Schema.optionalKey(Schema.String) }),
                ),
              ),
            },
          },
          description: 'Error response.',
        },
      },
    }),
    validator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'continuation-key': Schema.String.annotate({
            description: 'A pipeline continuation key.',
          }),
          configuration: Schema.String.annotate({
            description: 'A configuration string for the pipeline.',
          }),
          parameters: Schema.optionalKey(
            Schema.Record(
              Schema.String,
              Schema.Union([Schema.Number.check(Schema.isInt()), Schema.String, Schema.Boolean]),
            ).annotate({
              description:
                'An object containing pipeline parameters and their values. Pipeline parameters have the following size limits: 100 max entries, 128 maximum key length, 512 maximum value length.',
              jsonSchemaExamples: [{ deploy_prod: true }],
            }),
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
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    id: Schema.String.check(Schema.isUUID()).annotate({
                      description: 'The unique ID of the pipeline.',
                      jsonSchemaExamples: ['5034460f-c7c4-4c43-9457-de07e2029e7b'],
                    }),
                    errors: Schema.Array(
                      Schema.Struct({
                        type: Schema.Literals([
                          'config',
                          'invalid-trigger-setup',
                          'config-fetch',
                          'timeout',
                          'permission',
                          'other',
                          'trigger-rule',
                          'plan',
                        ]).annotate({ description: 'The type of error.' }),
                        message: Schema.String.annotate({
                          description: 'A human-readable error message.',
                        }),
                      }).annotate({ description: 'An error with a type and message.' }),
                    ).annotate({
                      description: 'A sequence of errors that have occurred within the pipeline.',
                    }),
                    project_slug: Schema.String.annotate({
                      description: 'The project-slug for the pipeline.',
                      jsonSchemaExamples: ['gh/CircleCI-Public/api-preview-docs'],
                    }),
                    updated_at: Schema.optionalKey(
                      Schema.String.check(
                        Schema.isPattern(
                          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                        ),
                      ).annotate({
                        description: 'The date and time the pipeline was last updated.',
                      }),
                    ),
                    number: Schema.Union([
                      Schema.BigInt,
                      Schema.Number.check(Schema.isInt()),
                      Schema.String.check(Schema.isPattern(/^-?\d+$/)),
                    ])
                      .pipe(
                        Schema.decodeTo(
                          Schema.BigInt,
                          SchemaTransformation.transform({
                            decode: (input) => BigInt(input),
                            encode: (output) => output,
                          }),
                        ),
                      )
                      .check(
                        Schema.isBetweenBigInt({
                          minimum: -9223372036854775808n,
                          maximum: 9223372036854775807n,
                        }),
                      )
                      .annotate({
                        description: 'The number of the pipeline.',
                        jsonSchemaExamples: [25],
                      }),
                    trigger_parameters: Schema.optionalKey(
                      Schema.Record(
                        Schema.String,
                        Schema.Union([
                          Schema.String,
                          Schema.Union([
                            Schema.BigInt,
                            Schema.Number.check(Schema.isInt()),
                            Schema.String.check(Schema.isPattern(/^-?\d+$/)),
                          ])
                            .pipe(
                              Schema.decodeTo(
                                Schema.BigInt,
                                SchemaTransformation.transform({
                                  decode: (input) => BigInt(input),
                                  encode: (output) => output,
                                }),
                              ),
                            )
                            .check(
                              Schema.isBetweenBigInt({
                                minimum: -9223372036854775808n,
                                maximum: 9223372036854775807n,
                              }),
                            ),
                          Schema.Boolean,
                          Schema.Struct({}),
                        ]),
                      ),
                    ),
                    state: Schema.Literals([
                      'created',
                      'errored',
                      'setup-pending',
                      'setup',
                      'pending',
                    ]).annotate({ description: 'The current state of the pipeline.' }),
                    created_at: Schema.String.check(
                      Schema.isPattern(
                        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                      ),
                    ).annotate({ description: 'The date and time the pipeline was created.' }),
                    warnings: Schema.Array(
                      Schema.Struct({
                        type: Schema.String.annotate({ description: 'The type of warning.' }),
                        message: Schema.String.annotate({
                          description: 'A human-readable warning message.',
                        }),
                        description: Schema.String.annotate({
                          description: 'A short description of the warning type.',
                        }),
                        url: Schema.optionalKey(
                          Schema.String.annotate({
                            description: 'A URL with more information about the warning.',
                          }),
                        ),
                      }).annotate({ description: 'A warning with a type and message.' }),
                    ).annotate({
                      description: 'A sequence of warnings that have occurred within the pipeline.',
                    }),
                    trigger: Schema.Struct({
                      type: Schema.Literals([
                        'scheduled_pipeline',
                        'explicit',
                        'api',
                        'webhook',
                      ]).annotate({ description: 'The type of trigger.' }),
                      received_at: Schema.String.check(
                        Schema.isPattern(
                          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                        ),
                      ).annotate({ description: 'The date and time the trigger was received.' }),
                      actor: Schema.Struct({
                        login: Schema.String.annotate({
                          description: 'The login information for the user on the VCS.',
                        }),
                        avatar_url: Schema.String.annotate({
                          description: "URL to the user's avatar on the VCS",
                        }),
                      }).annotate({ description: 'The user who triggered the Pipeline.' }),
                    }).annotate({ description: 'A summary of the trigger.' }),
                    vcs: Schema.optionalKey(
                      Schema.Struct({
                        provider_name: Schema.String.annotate({
                          description: 'Name of the VCS provider (e.g. GitHub, Bitbucket).',
                          jsonSchemaExamples: ['GitHub'],
                        }),
                        target_repository_url: Schema.String.annotate({
                          description:
                            'URL for the repository the trigger targets (i.e. the repository where the PR will be merged). For fork-PR pipelines, this is the URL to the parent repo. For other pipelines, the `origin_` and `target_repository_url`s will be the same.',
                          jsonSchemaExamples: [
                            'https://github.com/CircleCI-Public/api-preview-docs',
                          ],
                        }),
                        branch: Schema.optionalKey(
                          Schema.String.annotate({
                            description:
                              'The branch where the pipeline ran. The HEAD commit on this branch was used for the pipeline. Note that `branch` and `tag` are mutually exclusive. To trigger a pipeline for a PR by number use `pull/<number>/head` for the PR ref or `pull/<number>/merge` for the merge ref (GitHub only).',
                            jsonSchemaExamples: ['feature/design-new-api'],
                          }),
                        ),
                        review_id: Schema.optionalKey(
                          Schema.String.annotate({
                            description: 'The code review id.',
                            jsonSchemaExamples: ['123'],
                          }),
                        ),
                        review_url: Schema.optionalKey(
                          Schema.String.annotate({
                            description: 'The code review URL.',
                            jsonSchemaExamples: [
                              'https://github.com/CircleCI-Public/api-preview-docs/pull/123',
                            ],
                          }),
                        ),
                        revision: Schema.String.annotate({
                          description: 'The code revision the pipeline ran.',
                          jsonSchemaExamples: ['f454a02b5d10fcccfd7d9dd7608a76d6493a98b4'],
                        }),
                        tag: Schema.optionalKey(
                          Schema.String.annotate({
                            description:
                              'The tag used by the pipeline. The commit that this tag points to was used for the pipeline. Note that `branch` and `tag` are mutually exclusive.',
                            jsonSchemaExamples: ['v3.1.4159'],
                          }),
                        ),
                        commit: Schema.optionalKey(
                          Schema.Struct({
                            subject: Schema.String.annotate({
                              description: 'The subject of the commit message.',
                            }),
                            body: Schema.String.annotate({
                              description: 'The body of the commit message.',
                            }),
                          }).annotate({ description: 'The latest commit in the pipeline.' }),
                        ),
                        origin_repository_url: Schema.String.annotate({
                          description:
                            'URL for the repository where the trigger originated. For fork-PR pipelines, this is the URL to the fork. For other pipelines the `origin_` and `target_repository_url`s will be the same.',
                          jsonSchemaExamples: [
                            'https://github.com/CircleCI-Public/api-preview-docs',
                          ],
                        }),
                      }).annotate({ description: 'VCS information for the pipeline.' }),
                    ),
                  }).annotate({ description: 'A pipeline response.' }),
                ),
              ),
            },
          },
        },
        default: {
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({ message: Schema.optionalKey(Schema.String) }),
                ),
              ),
            },
          },
          description: 'Error response.',
        },
      },
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ 'pipeline-id': Schema.String.check(Schema.isUUID()) }),
      ),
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
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    source: Schema.String.annotate({
                      description:
                        'The source configuration for the pipeline, before any config compilation has been performed. If there is no config, then this field will be empty.',
                    }),
                    compiled: Schema.String.annotate({
                      description:
                        "The compiled configuration for the pipeline, after all orb expansion has been performed. If there were errors processing the pipeline's configuration, then this field may be empty.",
                    }),
                    'setup-config': Schema.optionalKey(
                      Schema.String.annotate({
                        description:
                          "The setup configuration for the pipeline used for Setup Workflows. If there were errors processing the pipeline's configuration or if setup workflows are not enabled, then this field should not exist",
                      }),
                    ),
                    'compiled-setup-config': Schema.optionalKey(
                      Schema.String.annotate({
                        description:
                          "The compiled setup configuration for the pipeline, after all orb expansion has been performed. If there were errors processing the pipeline's setup workflows, then this field may be empty.",
                      }),
                    ),
                  }).annotate({ description: 'The configuration strings for the pipeline.' }),
                ),
              ),
            },
          },
        },
        default: {
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({ message: Schema.optionalKey(Schema.String) }),
                ),
              ),
            },
          },
          description: 'Error response.',
        },
      },
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ 'pipeline-id': Schema.String.check(Schema.isUUID()) }),
      ),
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
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    items: Schema.Array(
                      Schema.Struct({
                        pipeline_id: Schema.String.check(Schema.isUUID()).annotate({
                          description: 'The ID of the pipeline this workflow belongs to.',
                          jsonSchemaExamples: ['5034460f-c7c4-4c43-9457-de07e2029e7b'],
                        }),
                        canceled_by: Schema.optionalKey(Schema.String.check(Schema.isUUID())),
                        id: Schema.String.check(Schema.isUUID()).annotate({
                          description: 'The unique ID of the workflow.',
                        }),
                        auto_rerun_number: Schema.optionalKey(
                          Schema.Union([
                            Schema.BigInt,
                            Schema.Number.check(Schema.isInt()),
                            Schema.String.check(Schema.isPattern(/^-?\d+$/)),
                          ])
                            .pipe(
                              Schema.decodeTo(
                                Schema.BigInt,
                                SchemaTransformation.transform({
                                  decode: (input) => BigInt(input),
                                  encode: (output) => output,
                                }),
                              ),
                            )
                            .check(
                              Schema.isBetweenBigInt({
                                minimum: -9223372036854775808n,
                                maximum: 9223372036854775807n,
                              }),
                              Schema.isGreaterThanOrEqualToBigInt(1n),
                            )
                            .annotate({
                              description:
                                'Present if this workflow was auto-rerun from a previous workflow. The Nth auto-rerun workflow will have auto_rerun_number N',
                              jsonSchemaExamples: [1],
                            }),
                        ),
                        name: Schema.String.annotate({
                          description: 'The name of the workflow.',
                          jsonSchemaExamples: ['build-and-test'],
                        }),
                        project_slug: Schema.String.annotate({
                          description:
                            'The project-slug for the pipeline this workflow belongs to.',
                          jsonSchemaExamples: ['gh/CircleCI-Public/api-preview-docs'],
                        }),
                        errored_by: Schema.optionalKey(Schema.String.check(Schema.isUUID())),
                        tag: Schema.optionalKey(
                          Schema.Literal('setup').annotate({
                            description: 'Tag used for the workflow',
                            jsonSchemaExamples: ['setup'],
                          }),
                        ),
                        status: Schema.Literals([
                          'success',
                          'running',
                          'not_run',
                          'failed',
                          'error',
                          'failing',
                          'on_hold',
                          'canceled',
                          'unauthorized',
                        ]).annotate({ description: 'The current status of the workflow.' }),
                        started_by: Schema.String.check(Schema.isUUID()),
                        max_auto_reruns: Schema.optionalKey(
                          Schema.Union([
                            Schema.BigInt,
                            Schema.Number.check(Schema.isInt()),
                            Schema.String.check(Schema.isPattern(/^-?\d+$/)),
                          ])
                            .pipe(
                              Schema.decodeTo(
                                Schema.BigInt,
                                SchemaTransformation.transform({
                                  decode: (input) => BigInt(input),
                                  encode: (output) => output,
                                }),
                              ),
                            )
                            .check(
                              Schema.isBetweenBigInt({
                                minimum: -9223372036854775808n,
                                maximum: 9223372036854775807n,
                              }),
                              Schema.isGreaterThanOrEqualToBigInt(1n),
                            )
                            .annotate({
                              description:
                                'The maximum number of auto reruns specified for the workflow.',
                              jsonSchemaExamples: [5],
                            }),
                        ),
                        pipeline_number: Schema.Union([
                          Schema.BigInt,
                          Schema.Number.check(Schema.isInt()),
                          Schema.String.check(Schema.isPattern(/^-?\d+$/)),
                        ])
                          .pipe(
                            Schema.decodeTo(
                              Schema.BigInt,
                              SchemaTransformation.transform({
                                decode: (input) => BigInt(input),
                                encode: (output) => output,
                              }),
                            ),
                          )
                          .check(
                            Schema.isBetweenBigInt({
                              minimum: -9223372036854775808n,
                              maximum: 9223372036854775807n,
                            }),
                          )
                          .annotate({
                            description: 'The number of the pipeline this workflow belongs to.',
                            jsonSchemaExamples: [25],
                          }),
                        created_at: Schema.String.check(
                          Schema.isPattern(
                            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                          ),
                        ).annotate({ description: 'The date and time the workflow was created.' }),
                        stopped_at: Schema.String.check(
                          Schema.isPattern(
                            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                          ),
                        ).annotate({ description: 'The date and time the workflow stopped.' }),
                      }).annotate({ description: 'A workflow' }),
                    ).annotate({ description: 'A list of workflows.' }),
                    next_page_token: Schema.String.annotate({
                      description:
                        'A token to pass as a `page-token` query parameter to return the next page of results.',
                    }),
                  }).annotate({
                    description: 'A list of workflows and associated pagination token.',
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
                Schema.toStandardSchemaV1(
                  Schema.Struct({ message: Schema.optionalKey(Schema.String) }),
                ),
              ),
            },
          },
          description: 'Error response.',
        },
      },
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ 'pipeline-id': Schema.String.check(Schema.isUUID()) }),
      ),
    ),
    validator(
      'query',
      Schema.toStandardSchemaV1(Schema.Struct({ 'page-token': Schema.optionalKey(Schema.String) })),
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
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(PipelineValuesSchema)),
            },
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
      Schema.toStandardSchemaV1(
        Schema.Struct({ pipeline_id: Schema.String.check(Schema.isUUID()) }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
