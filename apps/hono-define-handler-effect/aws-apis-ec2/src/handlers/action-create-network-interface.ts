import { Hono } from 'hono'
import {
  getActionCreateNetworkInterfaceHandler,
  postActionCreateNetworkInterfaceHandler,
} from '../routes'

export const actionCreateNetworkInterfaceHandler = new Hono()
  .get(
    '/#Action=CreateNetworkInterface',
    getActionCreateNetworkInterfaceHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/#Action=CreateNetworkInterface',
    postActionCreateNetworkInterfaceHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
