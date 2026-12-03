import { Hono } from 'hono'
import {
  getAutomationsHandler,
  postAutomationsHandler,
  getAutomationsIdHandler,
  deleteAutomationsIdHandler,
  patchAutomationsIdHandler,
} from '../routes'

export const automationsHandler = new Hono()
  .get(
    '/automations',
    getAutomationsHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/automations',
    postAutomationsHandler(async (c, { form }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/automations/:id',
    getAutomationsIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/automations/:id',
    deleteAutomationsIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .patch(
    '/automations/:id',
    patchAutomationsIdHandler(async (c, { param, form }) => { throw new Error('Not implemented') }),
  )
