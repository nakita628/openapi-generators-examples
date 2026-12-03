import { Hono } from 'hono'
import { postIssueHandler } from '../routes'

export const issueHandler = new Hono().post(
  '/issue',
  postIssueHandler(async (c, { json }) => { throw new Error('Not implemented') }),
)
