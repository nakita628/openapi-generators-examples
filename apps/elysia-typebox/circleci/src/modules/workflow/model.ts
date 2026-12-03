import { t, type UnwrapSchema } from 'elysia'

export const WorkflowModel = {
  approvePendingApprovalJobByIdParams: t.Object({
    approval_request_id: t.String({ format: 'uuid' }),
    id: t.String({ format: 'uuid' }),
  }),
  approvePendingApprovalJobByIdResponse202: t.Object(
    { message: t.String({ description: 'A human-readable message' }) },
    { title: 'MessageResponse', description: 'message response' },
  ),
  approvePendingApprovalJobByIdResponsedefault: t.Object({ message: t.Optional(t.String()) }),
  cancelWorkflowParams: t.Object({ id: t.String({ format: 'uuid' }) }),
  cancelWorkflowResponse202: t.Object(
    { message: t.String({ description: 'A human-readable message' }) },
    { title: 'MessageResponse', description: 'message response' },
  ),
  cancelWorkflowResponsedefault: t.Object({ message: t.Optional(t.String()) }),
  listWorkflowJobsParams: t.Object({ id: t.String({ format: 'uuid' }) }),
  listWorkflowJobsResponse200: t.Object(
    {
      items: t.Array(
        t.Object(
          {
            canceled_by: t.Optional(
              t.String({ format: 'uuid', description: 'The unique ID of the user.' }),
            ),
            dependencies: t.Array(
              t.String({ format: 'uuid', description: 'The unique ID of the job.' }),
              {
                description:
                  'A sequence of the unique job IDs for the jobs that this job depends upon in the workflow.',
              },
            ),
            job_number: t.Optional(
              t.Integer({
                format: 'int64',
                maximum: 9007199254740991,
                example: 1,
                description: 'The number of the job.',
              }),
            ),
            id: t.String({ format: 'uuid', description: 'The unique ID of the job.' }),
            started_at: t.Date({ description: 'The date and time the job started.' }),
            name: t.String({ description: 'The name of the job.' }),
            approved_by: t.Optional(
              t.String({ format: 'uuid', description: 'The unique ID of the user.' }),
            ),
            project_slug: t.String({
              example: 'gh/CircleCI-Public/api-preview-docs',
              description: 'The project-slug for the job.',
            }),
            status: t.UnionEnum(
              [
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
              ],
              { description: 'The current status of the job.', default: undefined },
            ),
            type: t.UnionEnum(['build', 'approval'], {
              description: 'The type of job.',
              default: undefined,
            }),
            requires: t.Optional(
              t.Record(
                t.String(),
                t.Array(
                  t.UnionEnum(['success', 'not_run', 'failed', 'canceled', 'unauthorized'], {
                    default: undefined,
                  }),
                  {
                    description:
                      'A sequence of statuses that the job must have one of to satisfy a dependency.',
                  },
                ),
                {
                  example: {
                    'd212e286-9962-4ed7-92e2-8699622ed720': ['success'],
                    '74be7583-44de-42a6-be75-8344de52a6f2': ['failed', 'canceled'],
                    'a3349b77-90f7-4a39-b49b-7790f7da3943': ['success', 'failed', 'canceled'],
                  },
                  description:
                    'A sequence of the unique jobs and required statuses that this job depends upon in the workflow.',
                },
              ),
            ),
            stopped_at: t.Optional(t.Date({ description: 'The time when the job stopped.' })),
            approval_request_id: t.Optional(
              t.String({ format: 'uuid', description: 'The unique ID of the job.' }),
            ),
          },
          { title: 'Job', description: 'Job' },
        ),
      ),
      next_page_token: t.String({
        description:
          'A token to pass as a `page-token` query parameter to return the next page of results.',
      }),
    },
    { title: 'WorkflowJobListResponse' },
  ),
  listWorkflowJobsResponsedefault: t.Object({ message: t.Optional(t.String()) }),
  rerunWorkflowParams: t.Object({ id: t.String({ format: 'uuid' }) }),
  rerunWorkflowBody: t.Object(
    {
      enable_ssh: t.Optional(
        t.Boolean({
          example: false,
          description:
            'Whether to enable SSH access for the triggering user on the newly-rerun job. Requires the jobs parameter to be used and so is mutually exclusive with the from_failed parameter.',
        }),
      ),
      from_failed: t.Optional(
        t.Boolean({
          example: false,
          description:
            'Whether to rerun the workflow from the failed job. Mutually exclusive with the jobs parameter.',
        }),
      ),
      jobs: t.Optional(
        t.Array(t.String({ format: 'uuid' }), {
          example: ['c65b68ef-e73b-4bf2-be9a-7a322a9df150', '5e957edd-5e8c-4985-9178-5d0d69561822'],
          description: 'A list of job IDs to rerun.',
        }),
      ),
      sparse_tree: t.Optional(
        t.Boolean({
          example: false,
          description:
            'Completes rerun using sparse trees logic, an optimization for workflows that have disconnected subgraphs. Requires jobs parameter and so is mutually exclusive with the from_failed parameter.',
        }),
      ),
    },
    {
      example: { enable_ssh: true, jobs: ['c65b68ef-e73b-4bf2-be9a-7a322a9df150'] },
      title: 'RerunWorkflowParameters',
      description: 'The information you can supply when rerunning a workflow.',
    },
  ),
  rerunWorkflowResponse202: t.Object(
    {
      workflow_id: t.String({
        format: 'uuid',
        example: '0e53027b-521a-4c40-9042-47e72b3c63a3',
        description: 'The ID of the newly-created workflow.',
      }),
    },
    { description: 'A response to rerunning a workflow' },
  ),
  rerunWorkflowResponsedefault: t.Object({ message: t.Optional(t.String()) }),
  getWorkflowByIdParams: t.Object({ id: t.String({ format: 'uuid' }) }),
  getWorkflowByIdResponse400: t.Object(
    { message: t.Optional(t.String({ default: 'Workflow ID provided is invalid.' })) },
    { additionalProperties: false },
  ),
  getWorkflowByIdResponse401: t.Object(
    { message: t.Optional(t.String()) },
    { additionalProperties: false },
  ),
  getWorkflowByIdResponse404: t.Object(
    { message: t.Optional(t.String()) },
    { additionalProperties: false },
  ),
  getWorkflowByIdResponse429: t.Object(
    { message: t.Optional(t.String({ default: 'Rate limit exceeded.' })) },
    { additionalProperties: false },
  ),
  getWorkflowByIdResponse500: t.Object(
    { message: t.Optional(t.String({ default: 'Internal server error.' })) },
    { additionalProperties: false },
  ),
} as const

export type WorkflowModel = {
  [k in keyof typeof WorkflowModel]: UnwrapSchema<(typeof WorkflowModel)[k]>
}
