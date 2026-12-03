import { Elysia, t } from 'elysia'
import { ActionGetvpnconnectiondevicesampleconfigurationModel } from './model'

export const actionGetvpnconnectiondevicesampleconfiguration = new Elysia()
  .get('/#Action=GetVpnConnectionDeviceSampleConfiguration', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query:
      ActionGetvpnconnectiondevicesampleconfigurationModel.GET_GetVpnConnectionDeviceSampleConfigurationQuery,
    headers:
      ActionGetvpnconnectiondevicesampleconfigurationModel.GET_GetVpnConnectionDeviceSampleConfigurationHeaders,
    response: { 200: t.Void() },
    detail: {
      tags: [],
      description:
        'Download an Amazon Web Services-provided sample configuration file to be used with the customer gateway device specified for your Site-to-Site VPN connection.',
      operationId: 'GET_GetVpnConnectionDeviceSampleConfiguration',
    },
  })
  .post('/#Action=GetVpnConnectionDeviceSampleConfiguration', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query:
      ActionGetvpnconnectiondevicesampleconfigurationModel.POST_GetVpnConnectionDeviceSampleConfigurationQuery,
    headers:
      ActionGetvpnconnectiondevicesampleconfigurationModel.POST_GetVpnConnectionDeviceSampleConfigurationHeaders,
    response: { 200: t.Void() },
    detail: {
      tags: [],
      description:
        'Download an Amazon Web Services-provided sample configuration file to be used with the customer gateway device specified for your Site-to-Site VPN connection.',
      operationId: 'POST_GetVpnConnectionDeviceSampleConfiguration',
    },
  })
