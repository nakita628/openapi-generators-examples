import { Hono } from 'hono'
import { getIssuesHandler, deleteIssuesHandler } from '../routes'

export const issuesHandler = new Hono()
  .get(
    '/issues',
    getIssuesHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/issues',
    deleteIssuesHandler(async (c) => { throw new Error('Not implemented') }),
  )
