import { Elysia, t } from 'elysia'
import {
  AddressSchema,
  CoordinatesSchema,
  ErrorSchema,
  HrefSchema,
  MetaSchema,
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
  VrfIpReservationListSchema,
  VrfIpReservationTypeSchema,
  VrfMetalGatewaySchema,
  VrfRouteSchema,
  VrfRouteCreateInputSchema,
  VrfRouteListSchema,
  VrfRouteStatusSchema,
  VrfRouteTypeSchema,
  VrfUpdateInputSchema,
  VrfVirtualCircuitSchema,
  VrfVirtualCircuitStatusSchema,
} from '../../components/schemas'
import { VrfsModel } from './model'

export const vrfs = new Elysia()
  .model({
    Address: AddressSchema,
    Coordinates: CoordinatesSchema,
    Error: ErrorSchema,
    Href: HrefSchema,
    Meta: MetaSchema,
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
    VrfIpReservationList: VrfIpReservationListSchema,
    VrfIpReservationType: VrfIpReservationTypeSchema,
    VrfMetalGateway: VrfMetalGatewaySchema,
    VrfRoute: VrfRouteSchema,
    VrfRouteCreateInput: VrfRouteCreateInputSchema,
    VrfRouteList: VrfRouteListSchema,
    VrfRouteStatus: VrfRouteStatusSchema,
    VrfRouteType: VrfRouteTypeSchema,
    VrfUpdateInput: VrfUpdateInputSchema,
    VrfVirtualCircuit: VrfVirtualCircuitSchema,
    VrfVirtualCircuitStatus: VrfVirtualCircuitStatusSchema,
  })
  .get('/vrfs/:vrf_id', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: VrfsModel.findVrfByIdParams,
    query: VrfsModel.findVrfByIdQuery,
    response: { 200: 'Vrf', 401: 'Error', 403: 'Error', 404: 'Error' },
    detail: {
      tags: ['VRFs'],
      summary: 'Retrieve a VRF',
      description: 'Returns a single VRF resource',
      operationId: 'findVrfById',
    },
  })
  .put('/vrfs/:vrf_id', ({ params, query, body }) => { throw new Error('Not implemented') }, {
    params: VrfsModel.updateVrfParams,
    query: VrfsModel.updateVrfQuery,
    body: 'VrfUpdateInput',
    response: { 200: 'Vrf', 401: 'Error', 403: 'Error', 404: 'Error', 422: 'Error' },
    detail: {
      tags: ['VRFs'],
      summary: 'Update the VRF',
      description: 'Updates the VRF.',
      operationId: 'updateVrf',
    },
  })
  .delete('/vrfs/:vrf_id', ({ params }) => { throw new Error('Not implemented') }, {
    params: VrfsModel.deleteVrfParams,
    response: { 204: t.Void(), 401: 'Error', 403: 'Error', 404: 'Error' },
    detail: {
      tags: ['VRFs'],
      summary: 'Delete the VRF',
      description: 'Deletes the VRF',
      operationId: 'deleteVrf',
    },
  })
  .get('/vrfs/:vrf_id/ips', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: VrfsModel.findVrfIpReservationsParams,
    query: VrfsModel.findVrfIpReservationsQuery,
    response: { 200: 'VrfIpReservationList', 403: 'Error', 404: 'Error' },
    detail: {
      tags: ['VRFs'],
      summary: 'Retrieve all VRF IP Reservations in the VRF',
      description: 'Returns the list of VRF IP Reservations for the VRF.',
      operationId: 'findVrfIpReservations',
    },
  })
  .get('/vrfs/:vrf_id/ips/:id', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: VrfsModel.findVrfIpReservationParams,
    query: VrfsModel.findVrfIpReservationQuery,
    response: { 200: 'VrfIpReservation', 403: 'Error', 404: 'Error' },
    detail: {
      tags: ['VRFs'],
      summary: 'Retrieve all VRF IP Reservations in the VRF',
      description: 'Returns the IP Reservation for the VRF.',
      operationId: 'findVrfIpReservation',
    },
  })
  .get('/vrfs/:vrf_id/routes', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: VrfsModel.getVrfRoutesParams,
    query: VrfsModel.getVrfRoutesQuery,
    response: { 200: 'VrfRouteList', 401: 'Error', 404: 'Error' },
    detail: {
      tags: ['VRFs'],
      summary: 'Retrieve all routes in the VRF',
      description: 'Returns the list of routes for the VRF',
      operationId: 'getVrfRoutes',
    },
  })
  .post('/vrfs/:vrf_id/routes', ({ params, query, body }) => { throw new Error('Not implemented') }, {
    params: VrfsModel.createVrfRouteParams,
    query: VrfsModel.createVrfRouteQuery,
    body: 'VrfRouteCreateInput',
    response: { 200: 'VrfRoute', 401: 'Error', 403: 'Error', 404: 'Error', 422: 'Error' },
    detail: {
      tags: ['VRFs'],
      summary: 'Create a VRF route',
      description:
        'Create a route in a VRF. Currently only static default routes are supported.\n\nNotice: VRFs are a test feature currently under active development, and only available to certain users. Please contact Customer Success for more information.\n',
      operationId: 'createVrfRoute',
    },
  })
