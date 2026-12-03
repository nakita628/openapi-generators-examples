import { Hono } from 'hono'
import {
  postIssuesSearchHandler,
  postIssuesGetHandler,
  postIssuesSubscribeHandler,
} from '../routes'

export const issuesHandler = new Hono()
  .post(
    '/issues/search',
    postIssuesSearchHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/issues/get',
    postIssuesGetHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/issues/subscribe',
    postIssuesSubscribeHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
