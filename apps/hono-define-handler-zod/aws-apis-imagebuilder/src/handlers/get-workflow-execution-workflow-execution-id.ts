import { Hono } from 'hono'
import { getGetWorkflowExecutionWorkflowExecutionIdHandler } from '../routes'

export const getWorkflowExecutionWorkflowExecutionIdHandler = new Hono().get(
  '/GetWorkflowExecution#workflowExecutionId',
  getGetWorkflowExecutionWorkflowExecutionIdHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
)
