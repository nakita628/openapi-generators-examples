import { Hono } from 'hono'
import {
  getActionDescribeTrafficMirrorSessionsHandler,
  postActionDescribeTrafficMirrorSessionsHandler,
} from '../routes'

export const actionDescribeTrafficMirrorSessionsHandler = new Hono()
  .get(
    '/#Action=DescribeTrafficMirrorSessions',
    getActionDescribeTrafficMirrorSessionsHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/#Action=DescribeTrafficMirrorSessions',
    postActionDescribeTrafficMirrorSessionsHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
