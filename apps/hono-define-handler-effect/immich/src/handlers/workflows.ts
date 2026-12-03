import { Hono } from 'hono'
import {
  getWorkflowsHandler,
  postWorkflowsHandler,
  getWorkflowsTriggersHandler,
  getWorkflowsIdHandler,
  putWorkflowsIdHandler,
  deleteWorkflowsIdHandler,
  getWorkflowsIdLogsHandler,
  getWorkflowsIdShareHandler,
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
    '/workflows/triggers',
    getWorkflowsTriggersHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .get(
    '/workflows/:id',
    getWorkflowsIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/workflows/:id',
    putWorkflowsIdHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/workflows/:id',
    deleteWorkflowsIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/workflows/:id/logs',
    getWorkflowsIdLogsHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/workflows/:id/share',
    getWorkflowsIdShareHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
