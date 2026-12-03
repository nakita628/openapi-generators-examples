import { Hono } from 'hono'
import {
  getAutomationsHandler,
  postAutomationsHandler,
  getAutomationsAutomationIdHandler,
  deleteAutomationsAutomationIdHandler,
  patchAutomationsAutomationIdHandler,
  postAutomationsAutomationIdDuplicateHandler,
  postAutomationsAutomationIdStopHandler,
  getAutomationsAutomationIdRunsHandler,
  getAutomationsAutomationIdRunsRunIdHandler,
  postAutomationsAutomationIdRunsRunIdCancelHandler,
} from '../routes'

export const automationsHandler = new Hono()
  .get(
    '/automations',
    getAutomationsHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/automations',
    postAutomationsHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/automations/:automation_id',
    getAutomationsAutomationIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/automations/:automation_id',
    deleteAutomationsAutomationIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .patch(
    '/automations/:automation_id',
    patchAutomationsAutomationIdHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/automations/:automation_id/duplicate',
    postAutomationsAutomationIdDuplicateHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/automations/:automation_id/stop',
    postAutomationsAutomationIdStopHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/automations/:automation_id/runs',
    getAutomationsAutomationIdRunsHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/automations/:automation_id/runs/:run_id',
    getAutomationsAutomationIdRunsRunIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/automations/:automation_id/runs/:run_id/cancel',
    postAutomationsAutomationIdRunsRunIdCancelHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
