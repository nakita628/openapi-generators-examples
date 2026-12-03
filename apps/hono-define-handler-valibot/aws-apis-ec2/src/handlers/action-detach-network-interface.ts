import { Hono } from 'hono'
import {
  getActionDetachNetworkInterfaceHandler,
  postActionDetachNetworkInterfaceHandler,
} from '../routes'

export const actionDetachNetworkInterfaceHandler = new Hono()
  .get(
    '/#Action=DetachNetworkInterface',
    getActionDetachNetworkInterfaceHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/#Action=DetachNetworkInterface',
    postActionDetachNetworkInterfaceHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
