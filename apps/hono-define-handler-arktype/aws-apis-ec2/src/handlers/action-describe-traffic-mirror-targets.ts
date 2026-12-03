import { Hono } from 'hono'
import {
  getActionDescribeTrafficMirrorTargetsHandler,
  postActionDescribeTrafficMirrorTargetsHandler,
} from '../routes'

export const actionDescribeTrafficMirrorTargetsHandler = new Hono()
  .get(
    '/#Action=DescribeTrafficMirrorTargets',
    getActionDescribeTrafficMirrorTargetsHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/#Action=DescribeTrafficMirrorTargets',
    postActionDescribeTrafficMirrorTargetsHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
