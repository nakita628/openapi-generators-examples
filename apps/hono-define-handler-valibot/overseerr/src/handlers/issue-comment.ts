import { Hono } from 'hono'
import {
  getIssueCommentCommentIdHandler,
  putIssueCommentCommentIdHandler,
  deleteIssueCommentCommentIdHandler,
} from '../routes'

export const issueCommentHandler = new Hono()
  .get(
    '/issueComment/:commentId',
    getIssueCommentCommentIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/issueComment/:commentId',
    putIssueCommentCommentIdHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/issueComment/:commentId',
    deleteIssueCommentCommentIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
