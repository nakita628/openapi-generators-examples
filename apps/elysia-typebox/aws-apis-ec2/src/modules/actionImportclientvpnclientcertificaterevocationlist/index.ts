import { Elysia, t } from 'elysia'
import { ActionImportclientvpnclientcertificaterevocationlistModel } from './model'

export const actionImportclientvpnclientcertificaterevocationlist = new Elysia()
  .get('/#Action=ImportClientVpnClientCertificateRevocationList', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query:
      ActionImportclientvpnclientcertificaterevocationlistModel.GET_ImportClientVpnClientCertificateRevocationListQuery,
    headers:
      ActionImportclientvpnclientcertificaterevocationlistModel.GET_ImportClientVpnClientCertificateRevocationListHeaders,
    response: { 200: t.Void() },
    detail: {
      tags: [],
      description:
        '<p>Uploads a client certificate revocation list to the specified Client VPN endpoint. Uploading a client certificate revocation list overwrites the existing client certificate revocation list.</p> <p>Uploading a client certificate revocation list resets existing client connections.</p>',
      operationId: 'GET_ImportClientVpnClientCertificateRevocationList',
    },
  })
  .post('/#Action=ImportClientVpnClientCertificateRevocationList', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query:
      ActionImportclientvpnclientcertificaterevocationlistModel.POST_ImportClientVpnClientCertificateRevocationListQuery,
    headers:
      ActionImportclientvpnclientcertificaterevocationlistModel.POST_ImportClientVpnClientCertificateRevocationListHeaders,
    response: { 200: t.Void() },
    detail: {
      tags: [],
      description:
        '<p>Uploads a client certificate revocation list to the specified Client VPN endpoint. Uploading a client certificate revocation list overwrites the existing client certificate revocation list.</p> <p>Uploading a client certificate revocation list resets existing client connections.</p>',
      operationId: 'POST_ImportClientVpnClientCertificateRevocationList',
    },
  })
