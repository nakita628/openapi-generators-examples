import { Hono } from 'hono'
import {
  getActionModifyNetworkInterfaceAttributeHandler,
  postActionModifyNetworkInterfaceAttributeHandler,
} from '../routes'

export const actionModifyNetworkInterfaceAttributeHandler = new Hono()
  .get(
    '/#Action=ModifyNetworkInterfaceAttribute',
    getActionModifyNetworkInterfaceAttributeHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/#Action=ModifyNetworkInterfaceAttribute',
    postActionModifyNetworkInterfaceAttributeHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
