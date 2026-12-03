import { Hono } from 'hono'
import {
  getActionDescribeClientVpnRoutesHandler,
  postActionDescribeClientVpnRoutesHandler,
} from '../routes'

export const actionDescribeClientVpnRoutesHandler = new Hono()
  .get(
    '/#Action=DescribeClientVpnRoutes',
    getActionDescribeClientVpnRoutesHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/#Action=DescribeClientVpnRoutes',
    postActionDescribeClientVpnRoutesHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
