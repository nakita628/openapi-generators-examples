import { Hono } from 'hono'
import {
  getActionGetVpnConnectionDeviceSampleConfigurationHandler,
  postActionGetVpnConnectionDeviceSampleConfigurationHandler,
} from '../routes'

export const actionGetVpnConnectionDeviceSampleConfigurationHandler = new Hono()
  .get(
    '/#Action=GetVpnConnectionDeviceSampleConfiguration',
    getActionGetVpnConnectionDeviceSampleConfigurationHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/#Action=GetVpnConnectionDeviceSampleConfiguration',
    postActionGetVpnConnectionDeviceSampleConfigurationHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
