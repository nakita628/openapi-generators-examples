import { Hono } from 'hono'
import { getGetWorkflowStepExecutionStepExecutionIdHandler } from '../routes'

export const getWorkflowStepExecutionStepExecutionIdHandler = new Hono().get(
  '/GetWorkflowStepExecution#stepExecutionId',
  getGetWorkflowStepExecutionStepExecutionIdHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
)
