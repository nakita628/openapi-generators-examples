import { Hono } from 'hono'
import {
  getActionDescribeClusterTracksHandler,
  postActionDescribeClusterTracksHandler,
} from '../routes'

export const actionDescribeClusterTracksHandler = new Hono()
  .get(
    '/#Action=DescribeClusterTracks',
    getActionDescribeClusterTracksHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/#Action=DescribeClusterTracks',
    postActionDescribeClusterTracksHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
