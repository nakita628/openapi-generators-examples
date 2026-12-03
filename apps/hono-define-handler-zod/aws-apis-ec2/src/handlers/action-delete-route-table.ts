import { Hono } from 'hono'
import { getActionDeleteRouteTableHandler, postActionDeleteRouteTableHandler } from '../routes'

export const actionDeleteRouteTableHandler = new Hono()
  .get(
    '/#Action=DeleteRouteTable',
    getActionDeleteRouteTableHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/#Action=DeleteRouteTable',
    postActionDeleteRouteTableHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
