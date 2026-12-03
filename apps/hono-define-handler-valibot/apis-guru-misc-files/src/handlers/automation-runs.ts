import { Hono } from 'hono'
import { getAutomationRunsHandler, getAutomationRunsIdHandler } from '../routes'

export const automationRunsHandler = new Hono()
  .get(
    '/automation_runs',
    getAutomationRunsHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/automation_runs/:id',
    getAutomationRunsIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
