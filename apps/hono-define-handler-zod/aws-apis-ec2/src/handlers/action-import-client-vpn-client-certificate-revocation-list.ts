import { Hono } from 'hono'
import {
  getActionImportClientVpnClientCertificateRevocationListHandler,
  postActionImportClientVpnClientCertificateRevocationListHandler,
} from '../routes'

export const actionImportClientVpnClientCertificateRevocationListHandler = new Hono()
  .get(
    '/#Action=ImportClientVpnClientCertificateRevocationList',
    getActionImportClientVpnClientCertificateRevocationListHandler(
      async (c, { query, header }) => { throw new Error('Not implemented') },
    ),
  )
  .post(
    '/#Action=ImportClientVpnClientCertificateRevocationList',
    postActionImportClientVpnClientCertificateRevocationListHandler(
      async (c, { query, header }) => { throw new Error('Not implemented') },
    ),
  )
