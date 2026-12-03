import { Hono } from 'hono'
import {
  getIssueHandler,
  postIssueHandler,
  getIssueCountHandler,
  getIssueIssueIdHandler,
  deleteIssueIssueIdHandler,
  postIssueIssueIdCommentHandler,
  postIssueIssueIdStatusHandler,
} from '../routes'

export const issueHandler = new Hono()
  .get(
    '/issue',
    getIssueHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/issue',
    postIssueHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/issue/count',
    getIssueCountHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .get(
    '/issue/:issueId',
    getIssueIssueIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/issue/:issueId',
    deleteIssueIssueIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/issue/:issueId/comment',
    postIssueIssueIdCommentHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/issue/:issueId/:status',
    postIssueIssueIdStatusHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
