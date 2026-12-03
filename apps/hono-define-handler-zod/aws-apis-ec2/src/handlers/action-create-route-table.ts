import { Hono } from 'hono'
import { getActionCreateRouteTableHandler, postActionCreateRouteTableHandler } from '../routes'

export const actionCreateRouteTableHandler = new Hono()
  .get(
    '/#Action=CreateRouteTable',
    getActionCreateRouteTableHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/#Action=CreateRouteTable',
    postActionCreateRouteTableHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
