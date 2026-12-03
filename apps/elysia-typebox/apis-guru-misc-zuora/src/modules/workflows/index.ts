import { Elysia, t } from 'elysia'
import { WorkflowsModel } from './model'

export const workflows = new Elysia()
  .get('/workflows', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: WorkflowsModel.GET_WorkflowsQuery,
    headers: WorkflowsModel.GET_WorkflowsHeaders,
    response: { 200: t.Void() },
    detail: {
      tags: ['Workflows'],
      summary: 'List workflows',
      description: 'Retrieves a list of workflows available in your Zuora tenant.      \n',
      operationId: 'GET_Workflows',
    },
  })
  .post('/workflows/import', ({ headers }) => { throw new Error('Not implemented') }, {
    headers: WorkflowsModel.POST_WorkflowImportHeaders,
    response: { 200: t.Void() },
    detail: {
      tags: ['Workflows'],
      summary: 'Import a workflow',
      description:
        'Creates a copy of a workflow using the exported JSON document of the original workflow.',
      operationId: 'POST_WorkflowImport',
    },
  })
  .get('/workflows/metrics.json', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: WorkflowsModel.GET_WorkflowsUsagesQuery,
    headers: WorkflowsModel.GET_WorkflowsUsagesHeaders,
    response: { 200: t.Void() },
    detail: {
      tags: ['Workflows'],
      summary: 'Retrieve workflow task usage',
      description: 'Gets workflow task usage sorted by day within a specified time frame.\n',
      operationId: 'GET_WorkflowsUsages',
    },
  })
  .get('/workflows/tasks', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: WorkflowsModel.GET_WorkflowsTasksQuery,
    headers: WorkflowsModel.GET_WorkflowsTasksHeaders,
    response: { 200: t.Void() },
    detail: {
      tags: ['Workflows'],
      summary: 'List workflow tasks',
      description: 'Retrieves a list of workflow tasks available in your Zuora tenant.\n',
      operationId: 'GET_WorkflowsTasks',
    },
  })
  .put('/workflows/tasks/batch_update', ({ headers }) => { throw new Error('Not implemented') }, {
    headers: WorkflowsModel.PUT_WorkflowsTasksUpdateHeaders,
    response: { 200: t.Void(), 400: t.Void(), 404: t.Void() },
    detail: {
      tags: ['Workflows'],
      summary: 'Update workflow tasks',
      description: 'Updates a group of workflow tasks.\n',
      operationId: 'PUT_WorkflowsTasksUpdate',
    },
  })
  .get('/workflows/tasks/:task_id', ({ params, headers }) => { throw new Error('Not implemented') }, {
    params: WorkflowsModel.GET_WorkflowsTaskParams,
    headers: WorkflowsModel.GET_WorkflowsTaskHeaders,
    response: { 200: t.Void() },
    detail: {
      tags: ['Workflows'],
      summary: 'Retrieve a workflow task',
      description: 'Retrieves a specific workflow task by its ID.\n',
      operationId: 'GET_WorkflowsTask',
    },
  })
  .post('/workflows/tasks/:task_id/rerun', ({ params, headers }) => { throw new Error('Not implemented') }, {
    params: WorkflowsModel.POST_WorkflowsTaskRerunParams,
    headers: WorkflowsModel.POST_WorkflowsTaskRerunHeaders,
    response: { 200: t.Void() },
    detail: {
      tags: ['Workflows'],
      summary: 'Rerun a workflow task',
      description: 'Reruns a specific workflow task by its ID.\n',
      operationId: 'POST_WorkflowsTaskRerun',
    },
  })
  .get('/workflows/:workflow_id', ({ params, headers }) => { throw new Error('Not implemented') }, {
    params: WorkflowsModel.GET_WorkflowParams,
    headers: WorkflowsModel.GET_WorkflowHeaders,
    response: { 200: t.Void() },
    detail: {
      tags: ['Workflows'],
      summary: 'Retrieve a workflow',
      description: 'Retrieves information about a specific workflow by its ID.\n',
      operationId: 'GET_Workflow',
    },
  })
  .delete('/workflows/:workflow_id', ({ params, headers }) => { throw new Error('Not implemented') }, {
    params: WorkflowsModel.DELETE_WorkflowParams,
    headers: WorkflowsModel.DELETE_WorkflowHeaders,
    response: { 200: t.Void(), 404: t.Void() },
    detail: {
      tags: ['Workflows'],
      summary: 'Delete a workflow',
      description: 'Deletes a specific workflow by its ID.\n',
      operationId: 'DELETE_Workflow',
    },
  })
  .patch('/workflows/:workflow_id', ({ params, headers }) => { throw new Error('Not implemented') }, {
    params: WorkflowsModel.PATCH_UpdateWorkflowParams,
    headers: WorkflowsModel.PATCH_UpdateWorkflowHeaders,
    response: { 200: t.Void(), 404: t.Void(), 422: t.Void() },
    detail: {
      tags: ['Workflows'],
      summary: 'Update a workflow definition',
      description:
        'Updates the definition of a specific workflow by its ID, which allows you to [configure the settings of a workflow](https://knowledgecenter.zuora.com/CE_Workflow/Using_Workflow/B_Configure_a_Workflow) via API.\n',
      operationId: 'PATCH_UpdateWorkflow',
    },
  })
  .get('/workflows/:workflow_id/export', ({ params, headers }) => { throw new Error('Not implemented') }, {
    params: WorkflowsModel.GET_WorkflowExportParams,
    headers: WorkflowsModel.GET_WorkflowExportHeaders,
    response: { 200: t.Void() },
    detail: {
      tags: ['Workflows'],
      summary: 'Export a workflow',
      description:
        'Export a Workflow in a JSON document. This document can be used to create a copy of this workflow.',
      operationId: 'GET_WorkflowExport',
    },
  })
  .post('/workflows/:workflow_id/run', ({ params, headers }) => { throw new Error('Not implemented') }, {
    params: WorkflowsModel.POST_Run_WorkflowParams,
    headers: WorkflowsModel.POST_Run_WorkflowHeaders,
    response: { 200: t.Void(), 400: t.Void(), 406: t.Void(), 409: t.Void() },
    detail: {
      tags: ['Workflows'],
      summary: 'Run a workflow',
      description:
        'Run a specified workflow. In the request body, you can include parameters that you want to pass to the workflow. For the parameters to be recognized and picked up by tasks in the workflow, you need to define the parameters first. \n\nTo learn about how to define parameters, see [Configure the settings of a workflow](https://knowledgecenter.zuora.com/CE_Workflow/Using_Workflow/B_Configure_a_Workflow).\n',
      operationId: 'POST_Run_Workflow',
    },
  })
