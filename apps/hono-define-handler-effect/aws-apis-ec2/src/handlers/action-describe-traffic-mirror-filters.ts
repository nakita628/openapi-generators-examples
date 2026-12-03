import { Hono } from 'hono'
import {
  getActionDescribeTrafficMirrorFiltersHandler,
  postActionDescribeTrafficMirrorFiltersHandler,
} from '../routes'

export const actionDescribeTrafficMirrorFiltersHandler = new Hono()
  .get(
    '/#Action=DescribeTrafficMirrorFilters',
    getActionDescribeTrafficMirrorFiltersHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/#Action=DescribeTrafficMirrorFilters',
    postActionDescribeTrafficMirrorFiltersHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
