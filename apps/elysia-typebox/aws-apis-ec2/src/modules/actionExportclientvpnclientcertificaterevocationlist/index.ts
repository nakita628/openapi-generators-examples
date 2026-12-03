import { Elysia, t } from 'elysia'
import { ActionExportclientvpnclientcertificaterevocationlistModel } from './model'

export const actionExportclientvpnclientcertificaterevocationlist = new Elysia()
  .get('/#Action=ExportClientVpnClientCertificateRevocationList', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query:
      ActionExportclientvpnclientcertificaterevocationlistModel.GET_ExportClientVpnClientCertificateRevocationListQuery,
    headers:
      ActionExportclientvpnclientcertificaterevocationlistModel.GET_ExportClientVpnClientCertificateRevocationListHeaders,
    response: { 200: t.Void() },
    detail: {
      tags: [],
      description:
        'Downloads the client certificate revocation list for the specified Client VPN endpoint.',
      operationId: 'GET_ExportClientVpnClientCertificateRevocationList',
    },
  })
  .post('/#Action=ExportClientVpnClientCertificateRevocationList', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query:
      ActionExportclientvpnclientcertificaterevocationlistModel.POST_ExportClientVpnClientCertificateRevocationListQuery,
    headers:
      ActionExportclientvpnclientcertificaterevocationlistModel.POST_ExportClientVpnClientCertificateRevocationListHeaders,
    response: { 200: t.Void() },
    detail: {
      tags: [],
      description:
        'Downloads the client certificate revocation list for the specified Client VPN endpoint.',
      operationId: 'POST_ExportClientVpnClientCertificateRevocationList',
    },
  })
