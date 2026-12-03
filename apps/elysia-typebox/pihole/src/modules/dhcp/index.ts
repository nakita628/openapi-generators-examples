import { Elysia, t } from 'elysia'
import { DhcpModel } from './model'

export const dhcp = new Elysia()
  .get('/dhcp/leases', () => { throw new Error('Not implemented') }, {
    response: { 200: DhcpModel.get_dhcpResponse200, 401: DhcpModel.get_dhcpResponse401 },
    detail: {
      tags: ['DHCP'],
      summary: 'Get currently active DHCP leases',
      description: 'This API hook returns the currently active DHCP leases.\n',
      operationId: 'get_dhcp',
    },
  })
  .delete('/dhcp/leases/:ip', ({ params }) => { throw new Error('Not implemented') }, {
    params: DhcpModel.delete_dhcpParams,
    response: {
      204: t.Void(),
      400: DhcpModel.delete_dhcpResponse400,
      401: DhcpModel.delete_dhcpResponse401,
      404: DhcpModel.delete_dhcpResponse404,
      503: DhcpModel.delete_dhcpResponse503,
    },
    detail: {
      tags: ['DHCP'],
      summary: 'Remove DHCP lease',
      description:
        'This API hook removes a currently active DHCP lease.\nManaging DHCP leases is only possible when the DHCP server is enabled.\n*Note:* There will be no content on success.\n',
      operationId: 'delete_dhcp',
    },
  })
