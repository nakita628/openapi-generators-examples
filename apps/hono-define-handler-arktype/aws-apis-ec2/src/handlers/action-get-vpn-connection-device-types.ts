import { Hono } from 'hono'
import {
  getActionGetVpnConnectionDeviceTypesHandler,
  postActionGetVpnConnectionDeviceTypesHandler,
} from '../routes'

export const actionGetVpnConnectionDeviceTypesHandler = new Hono()
  .get(
    '/#Action=GetVpnConnectionDeviceTypes',
    getActionGetVpnConnectionDeviceTypesHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/#Action=GetVpnConnectionDeviceTypes',
    postActionGetVpnConnectionDeviceTypesHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
