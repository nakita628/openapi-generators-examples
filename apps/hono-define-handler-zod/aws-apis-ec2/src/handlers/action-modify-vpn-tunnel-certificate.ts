import { Hono } from 'hono'
import {
  getActionModifyVpnTunnelCertificateHandler,
  postActionModifyVpnTunnelCertificateHandler,
} from '../routes'

export const actionModifyVpnTunnelCertificateHandler = new Hono()
  .get(
    '/#Action=ModifyVpnTunnelCertificate',
    getActionModifyVpnTunnelCertificateHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/#Action=ModifyVpnTunnelCertificate',
    postActionModifyVpnTunnelCertificateHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
