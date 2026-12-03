import { Hono } from 'hono'
import {
  getWorkflowsHandler,
  postWorkflowsHandler,
  getWorkflowsWorkflowIdHandler,
  deleteWorkflowsWorkflowIdHandler,
  patchWorkflowsWorkflowIdHandler,
} from '../routes'

export const workflowsHandler = new Hono()
  .get(
    '/workflows',
    getWorkflowsHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/workflows',
    postWorkflowsHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/workflows/:workflowId',
    getWorkflowsWorkflowIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/workflows/:workflowId',
    deleteWorkflowsWorkflowIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .patch(
    '/workflows/:workflowId',
    patchWorkflowsWorkflowIdHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
