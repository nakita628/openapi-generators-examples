import { Elysia, t } from 'elysia'
import { ActionModifyvpntunnelcertificateModel } from './model'

export const actionModifyvpntunnelcertificate = new Elysia()
  .get('/#Action=ModifyVpnTunnelCertificate', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: ActionModifyvpntunnelcertificateModel.GET_ModifyVpnTunnelCertificateQuery,
    headers: ActionModifyvpntunnelcertificateModel.GET_ModifyVpnTunnelCertificateHeaders,
    response: { 200: t.Void() },
    detail: {
      tags: [],
      description: 'Modifies the VPN tunnel endpoint certificate.',
      operationId: 'GET_ModifyVpnTunnelCertificate',
    },
  })
  .post('/#Action=ModifyVpnTunnelCertificate', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: ActionModifyvpntunnelcertificateModel.POST_ModifyVpnTunnelCertificateQuery,
    headers: ActionModifyvpntunnelcertificateModel.POST_ModifyVpnTunnelCertificateHeaders,
    response: { 200: t.Void() },
    detail: {
      tags: [],
      description: 'Modifies the VPN tunnel endpoint certificate.',
      operationId: 'POST_ModifyVpnTunnelCertificate',
    },
  })
