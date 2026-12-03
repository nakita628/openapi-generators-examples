import { Elysia } from 'elysia'
import {
  AddressSchema,
  CoordinatesSchema,
  ErrorSchema,
  EventSchema,
  HrefSchema,
  MetalGatewayLiteSchema,
  MetalGatewayStateSchema,
  MetroSchema,
  OrganizationSchema,
  ProjectSchema,
  ProjectTypeSchema,
  UserSchema,
  VirtualNetworkSchema,
  VrfSchema,
  VrfIpReservationSchema,
  VrfIpReservationTypeSchema,
  VrfMetalGatewaySchema,
  VrfRouteSchema,
  VrfRouteUpdateInputSchema,
  VrfRouteStatusSchema,
  VrfRouteTypeSchema,
  VrfVirtualCircuitSchema,
  VrfVirtualCircuitStatusSchema,
} from '../../components/schemas'
import { RoutesModel } from './model'

export const routes = new Elysia()
  .model({
    Address: AddressSchema,
    Coordinates: CoordinatesSchema,
    Error: ErrorSchema,
    Event: EventSchema,
    Href: HrefSchema,
    MetalGatewayLite: MetalGatewayLiteSchema,
    MetalGatewayState: MetalGatewayStateSchema,
    Metro: MetroSchema,
    Organization: OrganizationSchema,
    Project: ProjectSchema,
    ProjectType: ProjectTypeSchema,
    User: UserSchema,
    VirtualNetwork: VirtualNetworkSchema,
    Vrf: VrfSchema,
    VrfIpReservation: VrfIpReservationSchema,
    VrfIpReservationType: VrfIpReservationTypeSchema,
    VrfMetalGateway: VrfMetalGatewaySchema,
    VrfRoute: VrfRouteSchema,
    VrfRouteUpdateInput: VrfRouteUpdateInputSchema,
    VrfRouteStatus: VrfRouteStatusSchema,
    VrfRouteType: VrfRouteTypeSchema,
    VrfVirtualCircuit: VrfVirtualCircuitSchema,
    VrfVirtualCircuitStatus: VrfVirtualCircuitStatusSchema,
  })
  .get('/routes/:id', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: RoutesModel.findVrfRouteByIdParams,
    query: RoutesModel.findVrfRouteByIdQuery,
    response: { 200: 'VrfRoute', 401: 'Error', 404: 'Error' },
    detail: {
      tags: ['VRFs'],
      summary: 'Retrieve a VRF Route',
      description: 'Returns a single VRF Route resource',
      operationId: 'findVrfRouteById',
    },
  })
  .put('/routes/:id', ({ params, query, body }) => { throw new Error('Not implemented') }, {
    params: RoutesModel.updateVrfRouteByIdParams,
    query: RoutesModel.updateVrfRouteByIdQuery,
    body: 'VrfRouteUpdateInput',
    response: {
      202: 'VrfRoute',
      401: 'Error',
      403: 'Error',
      404: 'Error',
      422: 'Error',
      429: 'Error',
    },
    detail: {
      tags: ['VRFs'],
      summary: 'Update a VRF Route',
      description:
        'Requests a VRF Route be redeployed across the network. Updating the prefix or next-hop address on a route is not currently supported.',
      operationId: 'updateVrfRouteById',
    },
  })
  .delete('/routes/:id', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: RoutesModel.deleteVrfRouteByIdParams,
    query: RoutesModel.deleteVrfRouteByIdQuery,
    response: { 202: 'VrfRoute', 401: 'Error', 403: 'Error', 404: 'Error' },
    detail: {
      tags: ['VRFs'],
      summary: 'Delete a VRF Route',
      description:
        "Trigger the deletion of a VRF Route resource. The status of the route will update to 'deleting', and the route resource will remain accessible while background operations remove the route from the network. Once the route has been removed from the network, the resource will be fully deleted.",
      operationId: 'deleteVrfRouteById',
    },
  })
  .get('/routes/:id/events', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: RoutesModel.findVrfRouteEventsParams,
    query: RoutesModel.findVrfRouteEventsQuery,
    response: { 200: 'Event', 401: 'Error', 403: 'Error', 404: 'Error' },
    detail: {
      tags: ['Events'],
      summary: 'Retrieve VRF route events',
      description: 'Returns a list of the VRF route events',
      operationId: 'findVrfRouteEvents',
    },
  })
