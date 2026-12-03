import { Hono } from 'hono'
import { postListWorkflowExecutionsHandler } from '../routes'

export const listWorkflowExecutionsHandler = new Hono().post(
  '/ListWorkflowExecutions',
  postListWorkflowExecutionsHandler(async (c, { query, header, json }) => { throw new Error('Not implemented') }),
)
