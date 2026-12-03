import { Elysia } from 'elysia'
import {
  AddressSchema,
  BgpDynamicNeighborSchema,
  BgpDynamicNeighborStateSchema,
  CoordinatesSchema,
  ErrorSchema,
  HrefSchema,
  MetalGatewayLiteSchema,
  MetalGatewayStateSchema,
  MetroSchema,
  OrganizationSchema,
  ProjectSchema,
  ProjectTypeSchema,
  UserSchema,
  UserLimitedSchema,
  VirtualNetworkSchema,
  VrfSchema,
  VrfIpReservationSchema,
  VrfIpReservationTypeSchema,
  VrfMetalGatewaySchema,
  VrfVirtualCircuitSchema,
  VrfVirtualCircuitStatusSchema,
} from '../../components/schemas'
import { BgpDynamicNeighborsModel } from './model'

export const bgpDynamicNeighbors = new Elysia()
  .model({
    Address: AddressSchema,
    BgpDynamicNeighbor: BgpDynamicNeighborSchema,
    BgpDynamicNeighborState: BgpDynamicNeighborStateSchema,
    Coordinates: CoordinatesSchema,
    Error: ErrorSchema,
    Href: HrefSchema,
    MetalGatewayLite: MetalGatewayLiteSchema,
    MetalGatewayState: MetalGatewayStateSchema,
    Metro: MetroSchema,
    Organization: OrganizationSchema,
    Project: ProjectSchema,
    ProjectType: ProjectTypeSchema,
    User: UserSchema,
    UserLimited: UserLimitedSchema,
    VirtualNetwork: VirtualNetworkSchema,
    Vrf: VrfSchema,
    VrfIpReservation: VrfIpReservationSchema,
    VrfIpReservationType: VrfIpReservationTypeSchema,
    VrfMetalGateway: VrfMetalGatewaySchema,
    VrfVirtualCircuit: VrfVirtualCircuitSchema,
    VrfVirtualCircuitStatus: VrfVirtualCircuitStatusSchema,
  })
  .get('/bgp-dynamic-neighbors/:id', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: BgpDynamicNeighborsModel.getBgpDynamicNeighborsByIdParams,
    query: BgpDynamicNeighborsModel.getBgpDynamicNeighborsByIdQuery,
    response: { 200: 'BgpDynamicNeighbor', 401: 'Error', 404: 'Error' },
    detail: {
      tags: ['VRFs'],
      summary: 'Retrieve a BGP Dynamic Neighbor',
      description: 'Return a single BGP Dynamic Neighbor resource',
      operationId: 'getBgpDynamicNeighborsById',
    },
  })
  .delete('/bgp-dynamic-neighbors/:id', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: BgpDynamicNeighborsModel.deleteBgpDynamicNeighborByIdParams,
    query: BgpDynamicNeighborsModel.deleteBgpDynamicNeighborByIdQuery,
    response: { 202: 'BgpDynamicNeighbor', 401: 'Error', 403: 'Error', 404: 'Error' },
    detail: {
      tags: ['VRFs'],
      summary: 'Delete a VRF BGP Dynamic Neighbor',
      description: 'Trigger the removal of a BGP Neighbor range from a VRF',
      operationId: 'deleteBgpDynamicNeighborById',
    },
  })
