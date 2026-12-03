import { Hono } from 'hono'
import {
  getWorkflowsHandler,
  postWorkflowsHandler,
  postWorkflowsSetHandler,
  putWorkflowsWorkflowHandler,
  deleteWorkflowsWorkflowHandler,
} from '../routes'

export const workflowsHandler = new Hono()
  .get(
    '/workflows',
    getWorkflowsHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .post(
    '/workflows',
    postWorkflowsHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/workflows/set',
    postWorkflowsSetHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/workflows/:workflow',
    putWorkflowsWorkflowHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/workflows/:workflow',
    deleteWorkflowsWorkflowHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
