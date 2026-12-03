import { Hono } from 'hono'
import {
  getWorkflowversionsHandler,
  postWorkflowversionsHandler,
  getWorkflowversionsWorkflowVersionIdHandler,
} from '../routes'

export const workflowversionsHandler = new Hono()
  .get(
    '/workflowversions',
    getWorkflowversionsHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/workflowversions',
    postWorkflowversionsHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/workflowversions/:workflowVersionId',
    getWorkflowversionsWorkflowVersionIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
