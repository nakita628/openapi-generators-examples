import { Hono } from 'hono'
import {
  getActionCreateNetworkInterfacePermissionHandler,
  postActionCreateNetworkInterfacePermissionHandler,
} from '../routes'

export const actionCreateNetworkInterfacePermissionHandler = new Hono()
  .get(
    '/#Action=CreateNetworkInterfacePermission',
    getActionCreateNetworkInterfacePermissionHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/#Action=CreateNetworkInterfacePermission',
    postActionCreateNetworkInterfacePermissionHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
