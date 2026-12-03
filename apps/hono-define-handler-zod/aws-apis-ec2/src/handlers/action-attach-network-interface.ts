import { Hono } from 'hono'
import {
  getActionAttachNetworkInterfaceHandler,
  postActionAttachNetworkInterfaceHandler,
} from '../routes'

export const actionAttachNetworkInterfaceHandler = new Hono()
  .get(
    '/#Action=AttachNetworkInterface',
    getActionAttachNetworkInterfaceHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/#Action=AttachNetworkInterface',
    postActionAttachNetworkInterfaceHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
