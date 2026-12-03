import { Elysia, t } from 'elysia'
import { ActionGetvpnconnectiondevicetypesModel } from './model'

export const actionGetvpnconnectiondevicetypes = new Elysia()
  .get('/#Action=GetVpnConnectionDeviceTypes', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: ActionGetvpnconnectiondevicetypesModel.GET_GetVpnConnectionDeviceTypesQuery,
    headers: ActionGetvpnconnectiondevicetypesModel.GET_GetVpnConnectionDeviceTypesHeaders,
    response: { 200: t.Void() },
    detail: {
      tags: [],
      description:
        'Obtain a list of customer gateway devices for which sample configuration files can be provided. The request has no additional parameters. You can also see the list of device types with sample configuration files available under <a href="https://docs.aws.amazon.com/vpn/latest/s2svpn/your-cgw.html">Your customer gateway device</a> in the <i>Amazon Web Services Site-to-Site VPN User Guide</i>.',
      operationId: 'GET_GetVpnConnectionDeviceTypes',
    },
  })
  .post('/#Action=GetVpnConnectionDeviceTypes', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: ActionGetvpnconnectiondevicetypesModel.POST_GetVpnConnectionDeviceTypesQuery,
    headers: ActionGetvpnconnectiondevicetypesModel.POST_GetVpnConnectionDeviceTypesHeaders,
    response: { 200: t.Void() },
    detail: {
      tags: [],
      description:
        'Obtain a list of customer gateway devices for which sample configuration files can be provided. The request has no additional parameters. You can also see the list of device types with sample configuration files available under <a href="https://docs.aws.amazon.com/vpn/latest/s2svpn/your-cgw.html">Your customer gateway device</a> in the <i>Amazon Web Services Site-to-Site VPN User Guide</i>.',
      operationId: 'POST_GetVpnConnectionDeviceTypes',
    },
  })
