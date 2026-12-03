import { Hono } from 'hono'
import {
  getActionDeleteNetworkInterfacePermissionHandler,
  postActionDeleteNetworkInterfacePermissionHandler,
} from '../routes'

export const actionDeleteNetworkInterfacePermissionHandler = new Hono()
  .get(
    '/#Action=DeleteNetworkInterfacePermission',
    getActionDeleteNetworkInterfacePermissionHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/#Action=DeleteNetworkInterfacePermission',
    postActionDeleteNetworkInterfacePermissionHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
