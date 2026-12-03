import { Hono } from 'hono'
import {
  getActionDisassociateRouteTableHandler,
  postActionDisassociateRouteTableHandler,
} from '../routes'

export const actionDisassociateRouteTableHandler = new Hono()
  .get(
    '/#Action=DisassociateRouteTable',
    getActionDisassociateRouteTableHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/#Action=DisassociateRouteTable',
    postActionDisassociateRouteTableHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
