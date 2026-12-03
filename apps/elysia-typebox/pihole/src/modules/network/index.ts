import { Elysia, t } from 'elysia'
import { NetworkModel } from './model'

export const network = new Elysia()
  .get('/network/devices', ({ query }) => { throw new Error('Not implemented') }, {
    query: NetworkModel.get_networkQuery,
    response: {
      200: NetworkModel.get_networkResponse200,
      401: NetworkModel.get_networkResponse401,
    },
    detail: {
      tags: ['Network information'],
      summary: 'Get info about the devices in your local network as seen by your Pi-hole',
      description:
        'This API hook returns infos about the devices in your local network as seen by your Pi-hole. By default, this number of shown devices is limited to 10. Devices are ordered by when your Pi-hole has received the last query from this device (most recent first)\n',
      operationId: 'get_network',
    },
  })
  .delete('/network/devices/:device_id', ({ params }) => { throw new Error('Not implemented') }, {
    params: NetworkModel.delete_deviceParams,
    response: {
      204: t.Void(),
      400: NetworkModel.delete_deviceResponse400,
      401: NetworkModel.delete_deviceResponse401,
      404: NetworkModel.delete_deviceResponse404,
    },
    detail: {
      tags: ['Network information'],
      summary: 'Delete a device from the network table',
      description:
        'This API hook deletes a device from the network table. This will also remove all associated IP addresses and hostnames.\n',
      operationId: 'delete_device',
    },
  })
  .get('/network/gateway', () => { throw new Error('Not implemented') }, {
    response: {
      200: NetworkModel.get_gatewayResponse200,
      401: NetworkModel.get_gatewayResponse401,
    },
    detail: {
      tags: ['Network information'],
      summary: 'Get info about the gateway of your Pi-hole',
      description:
        'This API hook returns infos about the gateway of your Pi-hole.\n\nIf the optional parameter `detailed` is set to `true`, the response will include detailed information about the individual interfaces and routes. Note that the available information is dependent on the interface type and state.\n',
      operationId: 'get_gateway',
    },
  })
  .get('/network/routes', ({ query }) => { throw new Error('Not implemented') }, {
    query: NetworkModel.get_routesQuery,
    response: { 200: NetworkModel.get_routesResponse200, 401: NetworkModel.get_routesResponse401 },
    detail: {
      tags: ['Network information'],
      summary: 'Get info about the routes of your Pi-hole',
      description:
        'This API hook returns infos about the networking routes of your Pi-hole. Note that not all described fields are applicable to any routing type. Users must not rely on the presence of any field without checking the route type first.\n\nIf the optional parameter `detailed` is set to `true`, the response will include more detailed information about the individual routes where the available information is dependent on the route type and state.\n',
      operationId: 'get_routes',
    },
  })
  .get('/network/interfaces', () => { throw new Error('Not implemented') }, {
    response: {
      200: NetworkModel.get_interfacesResponse200,
      401: NetworkModel.get_interfacesResponse401,
    },
    detail: {
      tags: ['Network information'],
      summary: 'Get info about the interfaces of your Pi-hole',
      description:
        'This API hook returns infos about the networking interfaces of your Pi-hole. Note that not all described fields are applicable to any routing type. Users must not rely on the presence of any field without checking the route type first.\n\nIf the optional parameter `detailed` is set to `true`, the response will include more detailed information about the individual interfaces where the available information is dependent on the interface type and state.\n',
      operationId: 'get_interfaces',
    },
  })
