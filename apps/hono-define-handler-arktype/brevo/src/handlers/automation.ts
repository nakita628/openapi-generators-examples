import { Hono } from 'hono'
import {
  getAutomationCatalogHandler,
  getAutomationCatalogTypeSchemaHandler,
  getAutomationWorkflowsHandler,
  postAutomationWorkflowsHandler,
  postAutomationWorkflowsValidateHandler,
  getAutomationWorkflowsWorkflowIdHandler,
  putAutomationWorkflowsWorkflowIdHandler,
  getAutomationWorkflowsWorkflowIdMetricsHandler,
  putAutomationWorkflowsWorkflowIdStatusHandler,
} from '../routes'

export const automationHandler = new Hono()
  .get(
    '/automation/catalog',
    getAutomationCatalogHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/automation/catalog/:type/schema',
    getAutomationCatalogTypeSchemaHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/automation/workflows',
    getAutomationWorkflowsHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/automation/workflows',
    postAutomationWorkflowsHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/automation/workflows/validate',
    postAutomationWorkflowsValidateHandler(async (c, { query, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/automation/workflows/:workflowId',
    getAutomationWorkflowsWorkflowIdHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/automation/workflows/:workflowId',
    putAutomationWorkflowsWorkflowIdHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/automation/workflows/:workflowId/metrics',
    getAutomationWorkflowsWorkflowIdMetricsHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/automation/workflows/:workflowId/status',
    putAutomationWorkflowsWorkflowIdStatusHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
