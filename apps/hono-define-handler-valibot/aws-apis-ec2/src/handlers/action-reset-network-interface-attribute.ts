import { Hono } from 'hono'
import {
  getActionResetNetworkInterfaceAttributeHandler,
  postActionResetNetworkInterfaceAttributeHandler,
} from '../routes'

export const actionResetNetworkInterfaceAttributeHandler = new Hono()
  .get(
    '/#Action=ResetNetworkInterfaceAttribute',
    getActionResetNetworkInterfaceAttributeHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/#Action=ResetNetworkInterfaceAttribute',
    postActionResetNetworkInterfaceAttributeHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
