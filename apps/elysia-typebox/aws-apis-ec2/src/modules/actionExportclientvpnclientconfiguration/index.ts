import { Elysia, t } from 'elysia'
import { ActionExportclientvpnclientconfigurationModel } from './model'

export const actionExportclientvpnclientconfiguration = new Elysia()
  .get('/#Action=ExportClientVpnClientConfiguration', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query:
      ActionExportclientvpnclientconfigurationModel.GET_ExportClientVpnClientConfigurationQuery,
    headers:
      ActionExportclientvpnclientconfigurationModel.GET_ExportClientVpnClientConfigurationHeaders,
    response: { 200: t.Void() },
    detail: {
      tags: [],
      description:
        'Downloads the contents of the Client VPN endpoint configuration file for the specified Client VPN endpoint. The Client VPN endpoint configuration file includes the Client VPN endpoint and certificate information clients need to establish a connection with the Client VPN endpoint.',
      operationId: 'GET_ExportClientVpnClientConfiguration',
    },
  })
  .post('/#Action=ExportClientVpnClientConfiguration', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query:
      ActionExportclientvpnclientconfigurationModel.POST_ExportClientVpnClientConfigurationQuery,
    headers:
      ActionExportclientvpnclientconfigurationModel.POST_ExportClientVpnClientConfigurationHeaders,
    response: { 200: t.Void() },
    detail: {
      tags: [],
      description:
        'Downloads the contents of the Client VPN endpoint configuration file for the specified Client VPN endpoint. The Client VPN endpoint configuration file includes the Client VPN endpoint and certificate information clients need to establish a connection with the Client VPN endpoint.',
      operationId: 'POST_ExportClientVpnClientConfiguration',
    },
  })
