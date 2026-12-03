import { Hono } from 'hono'
import {
  getActionDeleteNetworkInterfaceHandler,
  postActionDeleteNetworkInterfaceHandler,
} from '../routes'

export const actionDeleteNetworkInterfaceHandler = new Hono()
  .get(
    '/#Action=DeleteNetworkInterface',
    getActionDeleteNetworkInterfaceHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/#Action=DeleteNetworkInterface',
    postActionDeleteNetworkInterfaceHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
