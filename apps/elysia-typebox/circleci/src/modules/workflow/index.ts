import { Elysia } from 'elysia'
import { WorkflowSchema } from '../../components/schemas'
import { WorkflowModel } from './model'

export const workflow = new Elysia()
  .model({ Workflow: WorkflowSchema })
  .post('/workflow/:id/approve/:approval_request_id', ({ params }) => { throw new Error('Not implemented') }, {
    params: WorkflowModel.approvePendingApprovalJobByIdParams,
    response: {
      202: WorkflowModel.approvePendingApprovalJobByIdResponse202,
      default: WorkflowModel.approvePendingApprovalJobByIdResponsedefault,
    },
    detail: {
      tags: ['Workflow'],
      summary: 'Approve a job',
      description: 'Approves a pending approval job in a workflow.',
      operationId: 'approvePendingApprovalJobById',
    },
  })
  .post('/workflow/:id/cancel', ({ params }) => { throw new Error('Not implemented') }, {
    params: WorkflowModel.cancelWorkflowParams,
    response: {
      202: WorkflowModel.cancelWorkflowResponse202,
      default: WorkflowModel.cancelWorkflowResponsedefault,
    },
    detail: {
      tags: ['Workflow'],
      summary: 'Cancel a workflow',
      description: 'Cancels a running workflow.',
      operationId: 'cancelWorkflow',
    },
  })
  .get('/workflow/:id/job', ({ params }) => { throw new Error('Not implemented') }, {
    params: WorkflowModel.listWorkflowJobsParams,
    response: {
      200: WorkflowModel.listWorkflowJobsResponse200,
      default: WorkflowModel.listWorkflowJobsResponsedefault,
    },
    detail: {
      tags: ['Workflow'],
      summary: "Get a workflow's jobs",
      description: 'Returns a sequence of jobs for a workflow.',
      operationId: 'listWorkflowJobs',
    },
  })
  .post('/workflow/:id/rerun', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: WorkflowModel.rerunWorkflowParams,
    body: WorkflowModel.rerunWorkflowBody,
    response: {
      202: WorkflowModel.rerunWorkflowResponse202,
      default: WorkflowModel.rerunWorkflowResponsedefault,
    },
    detail: {
      tags: ['Workflow'],
      summary: 'Rerun a workflow',
      description: 'Reruns a workflow.',
      operationId: 'rerunWorkflow',
    },
  })
  .get('/workflow/:id', ({ params }) => { throw new Error('Not implemented') }, {
    params: WorkflowModel.getWorkflowByIdParams,
    response: {
      200: 'Workflow',
      400: WorkflowModel.getWorkflowByIdResponse400,
      401: WorkflowModel.getWorkflowByIdResponse401,
      404: WorkflowModel.getWorkflowByIdResponse404,
      429: WorkflowModel.getWorkflowByIdResponse429,
      500: WorkflowModel.getWorkflowByIdResponse500,
    },
    detail: {
      tags: ['Workflow'],
      summary: 'Get a workflow',
      description: 'Returns summary fields of a workflow by ID.',
      operationId: 'getWorkflowById',
    },
  })
