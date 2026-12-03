import { Hono } from 'hono'
import {
  getWorkflowsHandler,
  postWorkflowsHandler,
  optionsWorkflowsHandler,
  getWorkflowsWorkflowIdHandler,
  deleteWorkflowsWorkflowIdHandler,
  optionsWorkflowsWorkflowIdHandler,
  patchWorkflowsWorkflowIdHandler,
  getWorkflowsWorkflowIdExecutionsHandler,
  postWorkflowsWorkflowIdExecutionsHandler,
  optionsWorkflowsWorkflowIdExecutionsHandler,
  getWorkflowsWorkflowIdExecutionsExecutionIdHandler,
  deleteWorkflowsWorkflowIdExecutionsExecutionIdHandler,
  optionsWorkflowsWorkflowIdExecutionsExecutionIdHandler,
  patchWorkflowsWorkflowIdExecutionsExecutionIdHandler,
} from '../routes'

export const workflowsHandler = new Hono()
  .get(
    '/workflows',
    getWorkflowsHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/workflows',
    postWorkflowsHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
  )
  .options(
    '/workflows',
    optionsWorkflowsHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/workflows/:workflowId',
    getWorkflowsWorkflowIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/workflows/:workflowId',
    deleteWorkflowsWorkflowIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .options(
    '/workflows/:workflowId',
    optionsWorkflowsWorkflowIdHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .patch(
    '/workflows/:workflowId',
    patchWorkflowsWorkflowIdHandler(async (c, { param, header, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/workflows/:workflowId/executions',
    getWorkflowsWorkflowIdExecutionsHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/workflows/:workflowId/executions',
    postWorkflowsWorkflowIdExecutionsHandler(async (c, { param, header, json }) => { throw new Error('Not implemented') }),
  )
  .options(
    '/workflows/:workflowId/executions',
    optionsWorkflowsWorkflowIdExecutionsHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/workflows/:workflowId/executions/:executionId',
    getWorkflowsWorkflowIdExecutionsExecutionIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/workflows/:workflowId/executions/:executionId',
    deleteWorkflowsWorkflowIdExecutionsExecutionIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .options(
    '/workflows/:workflowId/executions/:executionId',
    optionsWorkflowsWorkflowIdExecutionsExecutionIdHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .patch(
    '/workflows/:workflowId/executions/:executionId',
    patchWorkflowsWorkflowIdExecutionsExecutionIdHandler(async (c, { param, header, json }) => { throw new Error('Not implemented') }),
  )
