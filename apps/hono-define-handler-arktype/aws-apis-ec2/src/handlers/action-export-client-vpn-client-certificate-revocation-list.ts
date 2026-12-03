import { Hono } from 'hono'
import {
  getActionExportClientVpnClientCertificateRevocationListHandler,
  postActionExportClientVpnClientCertificateRevocationListHandler,
} from '../routes'

export const actionExportClientVpnClientCertificateRevocationListHandler = new Hono()
  .get(
    '/#Action=ExportClientVpnClientCertificateRevocationList',
    getActionExportClientVpnClientCertificateRevocationListHandler(
      async (c, { query, header }) => { throw new Error('Not implemented') },
    ),
  )
  .post(
    '/#Action=ExportClientVpnClientCertificateRevocationList',
    postActionExportClientVpnClientCertificateRevocationListHandler(
      async (c, { query, header }) => { throw new Error('Not implemented') },
    ),
  )
