import { Hono } from 'hono'
import {
  getIssuesHandler,
  getIssuesCountHandler,
  getIssuesIdHandler,
  putIssuesIdHandler,
  deleteIssuesIdHandler,
} from '../routes'

export const issuesHandler = new Hono()
  .get(
    '/issues',
    getIssuesHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/issues/count',
    getIssuesCountHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/issues/:id',
    getIssuesIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/issues/:id',
    putIssuesIdHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/issues/:id',
    deleteIssuesIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
