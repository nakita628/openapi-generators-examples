import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Type, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
import { Compile } from 'typebox/compile'
import {
  WorkflowSchema,
  _401InvalidTokenResponse,
  _404EntityNotFoundResponse,
  _429RateLimitExceededResponse,
  _500InternalServerErrorResponse,
  _400InvalidWorkflowIdResponse,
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
        Type.Object({
          approval_request_id: Type.String({ format: 'uuid' }),
          id: Type.String({ format: 'uuid' }),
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
    validator('param', toStandardSchemaV1(Type.Object({ id: Type.String({ format: 'uuid' }) }))),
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
                toStandardSchemaV1(
                  Type.Object({
                    items: Type.Array(
                      Type.Object(
                        {
                          canceled_by: Type.Optional(
                            Type.String({
                              format: 'uuid',
                              description: 'The unique ID of the user.',
                            }),
                          ),
                          dependencies: Type.Array(
                            Type.String({
                              format: 'uuid',
                              description: 'The unique ID of the job.',
                            }),
                            {
                              description:
                                'A sequence of the unique job IDs for the jobs that this job depends upon in the workflow.',
                            },
                          ),
                          job_number: Type.Optional(
                            Type.Integer({ description: 'The number of the job.', examples: [1] }),
                          ),
                          id: Type.String({
                            format: 'uuid',
                            description: 'The unique ID of the job.',
                          }),
                          started_at: Type.String({
                            format: 'date-time',
                            description: 'The date and time the job started.',
                          }),
                          name: Type.String({ description: 'The name of the job.' }),
                          approved_by: Type.Optional(
                            Type.String({
                              format: 'uuid',
                              description: 'The unique ID of the user.',
                            }),
                          ),
                          project_slug: Type.String({
                            description: 'The project-slug for the job.',
                            examples: ['gh/CircleCI-Public/api-preview-docs'],
                          }),
                          status: Type.Union(
                            [
                              Type.Literal('success'),
                              Type.Literal('running'),
                              Type.Literal('not_run'),
                              Type.Literal('failed'),
                              Type.Literal('retried'),
                              Type.Literal('queued'),
                              Type.Literal('not_running'),
                              Type.Literal('infrastructure_fail'),
                              Type.Literal('timedout'),
                              Type.Literal('on_hold'),
                              Type.Literal('terminated-unknown'),
                              Type.Literal('blocked'),
                              Type.Literal('canceled'),
                              Type.Literal('unauthorized'),
                            ],
                            { description: 'The current status of the job.' },
                          ),
                          type: Type.Union([Type.Literal('build'), Type.Literal('approval')], {
                            description: 'The type of job.',
                          }),
                          requires: Type.Optional(
                            Type.Record(
                              Type.String(),
                              Type.Array(
                                Type.Union([
                                  Type.Literal('success'),
                                  Type.Literal('not_run'),
                                  Type.Literal('failed'),
                                  Type.Literal('canceled'),
                                  Type.Literal('unauthorized'),
                                ]),
                                {
                                  description:
                                    'A sequence of statuses that the job must have one of to satisfy a dependency.',
                                },
                              ),
                              {
                                description:
                                  'A sequence of the unique jobs and required statuses that this job depends upon in the workflow.',
                                examples: [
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
                              },
                            ),
                          ),
                          stopped_at: Type.Optional(
                            Type.String({
                              format: 'date-time',
                              description: 'The time when the job stopped.',
                            }),
                          ),
                          approval_request_id: Type.Optional(
                            Type.String({
                              format: 'uuid',
                              description: 'The unique ID of the job.',
                            }),
                          ),
                        },
                        { description: 'Job' },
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
    validator('param', toStandardSchemaV1(Type.Object({ id: Type.String({ format: 'uuid' }) }))),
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
                toStandardSchemaV1(
                  Type.Object(
                    {
                      workflow_id: Type.String({
                        format: 'uuid',
                        description: 'The ID of the newly-created workflow.',
                        examples: ['0e53027b-521a-4c40-9042-47e72b3c63a3'],
                      }),
                    },
                    { description: 'A response to rerunning a workflow' },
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
    validator('param', toStandardSchemaV1(Type.Object({ id: Type.String({ format: 'uuid' }) }))),
    validator(
      'json',
      toStandardSchemaV1(
        Type.Object(
          {
            enable_ssh: Type.Optional(
              Type.Boolean({
                description:
                  'Whether to enable SSH access for the triggering user on the newly-rerun job. Requires the jobs parameter to be used and so is mutually exclusive with the from_failed parameter.',
                examples: [false],
              }),
            ),
            from_failed: Type.Optional(
              Type.Boolean({
                description:
                  'Whether to rerun the workflow from the failed job. Mutually exclusive with the jobs parameter.',
                examples: [false],
              }),
            ),
            jobs: Type.Optional(
              Type.Array(Type.String({ format: 'uuid' }), {
                description: 'A list of job IDs to rerun.',
                examples: [
                  ['c65b68ef-e73b-4bf2-be9a-7a322a9df150', '5e957edd-5e8c-4985-9178-5d0d69561822'],
                ],
              }),
            ),
            sparse_tree: Type.Optional(
              Type.Boolean({
                description:
                  'Completes rerun using sparse trees logic, an optimization for workflows that have disconnected subgraphs. Requires jobs parameter and so is mutually exclusive with the from_failed parameter.',
                examples: [false],
              }),
            ),
          },
          {
            description: 'The information you can supply when rerunning a workflow.',
            examples: [{ enable_ssh: true, jobs: ['c65b68ef-e73b-4bf2-be9a-7a322a9df150'] }],
          },
        ),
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
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(WorkflowSchema)) } },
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
    validator('param', toStandardSchemaV1(Type.Object({ id: Type.String({ format: 'uuid' }) }))),
    (c) => { throw new Error('Not implemented') },
  )
