import { Hono } from 'hono'
import {
  getIssueTriggersHandler,
  putIssueTriggersHandler,
  postIssueTriggersHandler,
  getIssueTriggersIdHandler,
  putIssueTriggersIdHandler,
  deleteIssueTriggersIdHandler,
  putIssueTriggersIdDisableHandler,
  putIssueTriggersIdEnableHandler,
} from '../routes'

export const issueTriggersHandler = new Hono()
  .get(
    '/issue-triggers',
    getIssueTriggersHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/issue-triggers',
    putIssueTriggersHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/issue-triggers',
    postIssueTriggersHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/issue-triggers/:id',
    getIssueTriggersIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/issue-triggers/:id',
    putIssueTriggersIdHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/issue-triggers/:id',
    deleteIssueTriggersIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/issue-triggers/:id/disable',
    putIssueTriggersIdDisableHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/issue-triggers/:id/enable',
    putIssueTriggersIdEnableHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
