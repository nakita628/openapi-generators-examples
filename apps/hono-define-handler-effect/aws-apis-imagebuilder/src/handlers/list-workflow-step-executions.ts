import { Hono } from 'hono'
import { postListWorkflowStepExecutionsHandler } from '../routes'

export const listWorkflowStepExecutionsHandler = new Hono().post(
  '/ListWorkflowStepExecutions',
  postListWorkflowStepExecutionsHandler(async (c, { query, header, json }) => { throw new Error('Not implemented') }),
)
