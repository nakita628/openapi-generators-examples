import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { type } from 'arktype'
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
    validator('param', type({ approval_request_id: 'string.uuid', id: 'string.uuid' })),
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
    validator('param', type({ id: 'string.uuid' })),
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
                type({
                  items: type(
                    type({
                      'canceled_by?': type('string.uuid').describe('The unique ID of the user.'),
                      dependencies: type(type('string.uuid').describe('The unique ID of the job.'))
                        .array()
                        .describe(
                          'A sequence of the unique job IDs for the jobs that this job depends upon in the workflow.',
                        ),
                      'job_number?': type('bigint | number.integer')
                        .or(/^-?\d+$/)
                        .pipe((data) => BigInt(data))
                        .narrow(
                          (data, ctx) =>
                            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                            ctx.mustBe('an int64'),
                        )
                        .describe('The number of the job.'),
                      id: type('string.uuid').describe('The unique ID of the job.'),
                      started_at: type(
                        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                      ).describe('The date and time the job started.'),
                      name: type('string').describe('The name of the job.'),
                      'approved_by?': type('string.uuid').describe('The unique ID of the user.'),
                      project_slug: type('string').describe('The project-slug for the job.'),
                      status: type(
                        "'success' | 'running' | 'not_run' | 'failed' | 'retried' | 'queued' | 'not_running' | 'infrastructure_fail' | 'timedout' | 'on_hold' | 'terminated-unknown' | 'blocked' | 'canceled' | 'unauthorized'",
                      ).describe('The current status of the job.'),
                      type: type("'build' | 'approval'").describe('The type of job.'),
                      'requires?': type({
                        '[string]': type(
                          "'success' | 'not_run' | 'failed' | 'canceled' | 'unauthorized'",
                        )
                          .array()
                          .describe(
                            'A sequence of statuses that the job must have one of to satisfy a dependency.',
                          ),
                      }).describe(
                        'A sequence of the unique jobs and required statuses that this job depends upon in the workflow.',
                      ),
                      'stopped_at?': type(
                        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                      ).describe('The time when the job stopped.'),
                      'approval_request_id?': type('string.uuid').describe(
                        'The unique ID of the job.',
                      ),
                    }).describe('Job'),
                  ).array(),
                  next_page_token: type('string').describe(
                    'A token to pass as a `page-token` query parameter to return the next page of results.',
                  ),
                }),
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
    validator('param', type({ id: 'string.uuid' })),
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
                type({
                  workflow_id: type('string.uuid').describe(
                    'The ID of the newly-created workflow.',
                  ),
                }).describe('A response to rerunning a workflow'),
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
    validator('param', type({ id: 'string.uuid' })),
    validator(
      'json',
      type({
        'enable_ssh?': type('boolean').describe(
          'Whether to enable SSH access for the triggering user on the newly-rerun job. Requires the jobs parameter to be used and so is mutually exclusive with the from_failed parameter.',
        ),
        'from_failed?': type('boolean').describe(
          'Whether to rerun the workflow from the failed job. Mutually exclusive with the jobs parameter.',
        ),
        'jobs?': type('string.uuid[]').describe('A list of job IDs to rerun.'),
        'sparse_tree?': type('boolean').describe(
          'Completes rerun using sparse trees logic, an optimization for workflows that have disconnected subgraphs. Requires jobs parameter and so is mutually exclusive with the from_failed parameter.',
        ),
      }).describe('The information you can supply when rerunning a workflow.'),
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
          content: { 'application/json': { schema: resolver(WorkflowSchema) } },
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
    validator('param', type({ id: 'string.uuid' })),
    (c) => { throw new Error('Not implemented') },
  )
