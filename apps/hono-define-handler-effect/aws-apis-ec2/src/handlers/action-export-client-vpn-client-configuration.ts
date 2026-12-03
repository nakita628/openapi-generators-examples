import { Hono } from 'hono'
import {
  getActionExportClientVpnClientConfigurationHandler,
  postActionExportClientVpnClientConfigurationHandler,
} from '../routes'

export const actionExportClientVpnClientConfigurationHandler = new Hono()
  .get(
    '/#Action=ExportClientVpnClientConfiguration',
    getActionExportClientVpnClientConfigurationHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/#Action=ExportClientVpnClientConfiguration',
    postActionExportClientVpnClientConfigurationHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
