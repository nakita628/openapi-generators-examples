import { Hono } from 'hono'
import { getIssuesProjectIdAlertKeyHandler } from '../routes'

export const issuesHandler = new Hono().get(
  '/issues/:project-id/:alert-key',
  getIssuesProjectIdAlertKeyHandler(async (c, { param }) => { throw new Error('Not implemented') }),
)
