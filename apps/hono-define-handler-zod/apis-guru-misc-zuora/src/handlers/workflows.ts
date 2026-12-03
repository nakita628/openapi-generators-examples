import { Hono } from 'hono'
import {
  getWorkflowsHandler,
  postWorkflowsImportHandler,
  getWorkflowsMetricsJsonHandler,
  getWorkflowsTasksHandler,
  putWorkflowsTasksBatchUpdateHandler,
  getWorkflowsTasksTaskIdHandler,
  postWorkflowsTasksTaskIdRerunHandler,
  getWorkflowsWorkflowIdHandler,
  deleteWorkflowsWorkflowIdHandler,
  patchWorkflowsWorkflowIdHandler,
  getWorkflowsWorkflowIdExportHandler,
  postWorkflowsWorkflowIdRunHandler,
} from '../routes'

export const workflowsHandler = new Hono()
  .get(
    '/workflows',
    getWorkflowsHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/workflows/import',
    postWorkflowsImportHandler(async (c, { header }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/workflows/metrics.json',
    getWorkflowsMetricsJsonHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/workflows/tasks',
    getWorkflowsTasksHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/workflows/tasks/batch_update',
    putWorkflowsTasksBatchUpdateHandler(async (c, { header }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/workflows/tasks/:task_id',
    getWorkflowsTasksTaskIdHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/workflows/tasks/:task_id/rerun',
    postWorkflowsTasksTaskIdRerunHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/workflows/:workflow_id',
    getWorkflowsWorkflowIdHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/workflows/:workflow_id',
    deleteWorkflowsWorkflowIdHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .patch(
    '/workflows/:workflow_id',
    patchWorkflowsWorkflowIdHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/workflows/:workflow_id/export',
    getWorkflowsWorkflowIdExportHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/workflows/:workflow_id/run',
    postWorkflowsWorkflowIdRunHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
