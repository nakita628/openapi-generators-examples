import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Schema, SchemaTransformation } from 'effect'
import {
  WorkflowSchema,
  _401InvalidTokenResponse,
  _404EntityNotFoundResponse,
  _429RateLimitExceededResponse,
  _500InternalServerErrorResponse,
  _400InvalidWorkflowIdResponse,
} from '../components'

export const workflowHandler = new Hono()
  .post(
    '/workflow/:id/approve/:approval_request_id',
    describeRoute({
      summary: 'Approve a job',
      description: 'Approves a pending approval job in a workflow.',
      tags: ['Workflow'],
      operationId: 'approvePendingApprovalJobById',
      responses: {
        '202': {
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
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          approval_request_id: Schema.String.check(Schema.isUUID()),
          id: Schema.String.check(Schema.isUUID()),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/workflow/:id/cancel',
    describeRoute({
      summary: 'Cancel a workflow',
      description: 'Cancels a running workflow.',
      tags: ['Workflow'],
      operationId: 'cancelWorkflow',
      responses: {
        '202': {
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
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String.check(Schema.isUUID()) })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/workflow/:id/job',
    describeRoute({
      summary: "Get a workflow's jobs",
      description: 'Returns a sequence of jobs for a workflow.',
      tags: ['Workflow'],
      operationId: 'listWorkflowJobs',
      responses: {
        '200': {
          description: 'A paginated sequence of jobs.',
          links: {
            NextWorkflowJobPage: {
              operationId: 'listWorkflowJobs',
              parameters: {
                id: '$request.path.id',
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
                        canceled_by: Schema.optionalKey(
                          Schema.String.check(Schema.isUUID()).annotate({
                            description: 'The unique ID of the user.',
                          }),
                        ),
                        dependencies: Schema.Array(
                          Schema.String.check(Schema.isUUID()).annotate({
                            description: 'The unique ID of the job.',
                          }),
                        ).annotate({
                          description:
                            'A sequence of the unique job IDs for the jobs that this job depends upon in the workflow.',
                        }),
                        job_number: Schema.optionalKey(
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
                            )
                            .annotate({
                              description: 'The number of the job.',
                              jsonSchemaExamples: [1],
                            }),
                        ),
                        id: Schema.String.check(Schema.isUUID()).annotate({
                          description: 'The unique ID of the job.',
                        }),
                        started_at: Schema.String.check(
                          Schema.isPattern(
                            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                          ),
                        ).annotate({ description: 'The date and time the job started.' }),
                        name: Schema.String.annotate({ description: 'The name of the job.' }),
                        approved_by: Schema.optionalKey(
                          Schema.String.check(Schema.isUUID()).annotate({
                            description: 'The unique ID of the user.',
                          }),
                        ),
                        project_slug: Schema.String.annotate({
                          description: 'The project-slug for the job.',
                          jsonSchemaExamples: ['gh/CircleCI-Public/api-preview-docs'],
                        }),
                        status: Schema.Literals([
                          'success',
                          'running',
                          'not_run',
                          'failed',
                          'retried',
                          'queued',
                          'not_running',
                          'infrastructure_fail',
                          'timedout',
                          'on_hold',
                          'terminated-unknown',
                          'blocked',
                          'canceled',
                          'unauthorized',
                        ]).annotate({ description: 'The current status of the job.' }),
                        type: Schema.Literals(['build', 'approval']).annotate({
                          description: 'The type of job.',
                        }),
                        requires: Schema.optionalKey(
                          Schema.Record(
                            Schema.String,
                            Schema.Array(
                              Schema.Literals([
                                'success',
                                'not_run',
                                'failed',
                                'canceled',
                                'unauthorized',
                              ]),
                            ).annotate({
                              description:
                                'A sequence of statuses that the job must have one of to satisfy a dependency.',
                            }),
                          ).annotate({
                            description:
                              'A sequence of the unique jobs and required statuses that this job depends upon in the workflow.',
                            jsonSchemaExamples: [
                              {
                                'd212e286-9962-4ed7-92e2-8699622ed720': ['success'],
                                '74be7583-44de-42a6-be75-8344de52a6f2': ['failed', 'canceled'],
                                'a3349b77-90f7-4a39-b49b-7790f7da3943': [
                                  'success',
                                  'failed',
                                  'canceled',
                                ],
                              },
                            ],
                          }),
                        ),
                        stopped_at: Schema.optionalKey(
                          Schema.String.check(
                            Schema.isPattern(
                              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                            ),
                          ).annotate({ description: 'The time when the job stopped.' }),
                        ),
                        approval_request_id: Schema.optionalKey(
                          Schema.String.check(Schema.isUUID()).annotate({
                            description: 'The unique ID of the job.',
                          }),
                        ),
                      }).annotate({ description: 'Job' }),
                    ),
                    next_page_token: Schema.String.annotate({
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
      Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String.check(Schema.isUUID()) })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/workflow/:id/rerun',
    describeRoute({
      summary: 'Rerun a workflow',
      description: 'Reruns a workflow.',
      tags: ['Workflow'],
      operationId: 'rerunWorkflow',
      responses: {
        '202': {
          description: 'A confirmation message.',
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    workflow_id: Schema.String.check(Schema.isUUID()).annotate({
                      description: 'The ID of the newly-created workflow.',
                      jsonSchemaExamples: ['0e53027b-521a-4c40-9042-47e72b3c63a3'],
                    }),
                  }).annotate({ description: 'A response to rerunning a workflow' }),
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
      Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String.check(Schema.isUUID()) })),
    ),
    validator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          enable_ssh: Schema.optionalKey(
            Schema.Boolean.annotate({
              description:
                'Whether to enable SSH access for the triggering user on the newly-rerun job. Requires the jobs parameter to be used and so is mutually exclusive with the from_failed parameter.',
              jsonSchemaExamples: [false],
            }),
          ),
          from_failed: Schema.optionalKey(
            Schema.Boolean.annotate({
              description:
                'Whether to rerun the workflow from the failed job. Mutually exclusive with the jobs parameter.',
              jsonSchemaExamples: [false],
            }),
          ),
          jobs: Schema.optionalKey(
            Schema.Array(Schema.String.check(Schema.isUUID())).annotate({
              description: 'A list of job IDs to rerun.',
              jsonSchemaExamples: [
                ['c65b68ef-e73b-4bf2-be9a-7a322a9df150', '5e957edd-5e8c-4985-9178-5d0d69561822'],
              ],
            }),
          ),
          sparse_tree: Schema.optionalKey(
            Schema.Boolean.annotate({
              description:
                'Completes rerun using sparse trees logic, an optimization for workflows that have disconnected subgraphs. Requires jobs parameter and so is mutually exclusive with the from_failed parameter.',
              jsonSchemaExamples: [false],
            }),
          ),
        }).annotate({
          description: 'The information you can supply when rerunning a workflow.',
          jsonSchemaExamples: [
            { enable_ssh: true, jobs: ['c65b68ef-e73b-4bf2-be9a-7a322a9df150'] },
          ],
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/workflow/:id',
    describeRoute({
      summary: 'Get a workflow',
      description: 'Returns summary fields of a workflow by ID.',
      tags: ['Workflow'],
      operationId: 'getWorkflowById',
      responses: {
        '200': {
          description: 'A workflow object.',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(WorkflowSchema)) },
          },
          links: {
            ProjectFromGetWorkflow: {
              operationId: 'getProjectBySlug',
              parameters: { project_slug: '$response.body#/project_slug' },
            },
            WorkflowJobs: {
              operationId: 'listWorkflowJobs',
              parameters: { id: '$response.body#/id' },
            },
            CancelWorkflow: {
              operationId: 'cancelWorkflow',
              parameters: { id: '$response.body#/id' },
            },
          },
        },
        '400': _400InvalidWorkflowIdResponse,
        '401': _401InvalidTokenResponse,
        '404': _404EntityNotFoundResponse,
        '429': _429RateLimitExceededResponse,
        '500': _500InternalServerErrorResponse,
      },
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String.check(Schema.isUUID()) })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
