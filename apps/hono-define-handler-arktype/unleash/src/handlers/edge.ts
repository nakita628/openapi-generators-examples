import { Hono } from 'hono'
import { postEdgeValidateHandler, postEdgeIssueTokenHandler } from '../routes'

export const edgeHandler = new Hono()
  .post(
    '/edge/validate',
    postEdgeValidateHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/edge/issue-token',
    postEdgeIssueTokenHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
