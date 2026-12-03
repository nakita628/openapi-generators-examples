import { Hono } from 'hono'
import {
  getActionAssociateRouteTableHandler,
  postActionAssociateRouteTableHandler,
} from '../routes'

export const actionAssociateRouteTableHandler = new Hono()
  .get(
    '/#Action=AssociateRouteTable',
    getActionAssociateRouteTableHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/#Action=AssociateRouteTable',
    postActionAssociateRouteTableHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
