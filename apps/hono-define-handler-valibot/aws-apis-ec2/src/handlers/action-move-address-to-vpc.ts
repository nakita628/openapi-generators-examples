import { Hono } from 'hono'
import { getActionMoveAddressToVpcHandler, postActionMoveAddressToVpcHandler } from '../routes'

export const actionMoveAddressToVpcHandler = new Hono()
  .get(
    '/#Action=MoveAddressToVpc',
    getActionMoveAddressToVpcHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/#Action=MoveAddressToVpc',
    postActionMoveAddressToVpcHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
