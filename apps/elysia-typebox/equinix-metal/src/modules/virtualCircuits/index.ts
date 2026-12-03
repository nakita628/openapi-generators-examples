import { Elysia } from 'elysia'
import {
  AddressSchema,
  CoordinatesSchema,
  ErrorSchema,
  EventSchema,
  HrefSchema,
  MetroSchema,
  OrganizationSchema,
  ProjectSchema,
  ProjectTypeSchema,
  UserSchema,
  VirtualCircuitSchema,
  VirtualCircuitUpdateInputSchema,
  VlanVirtualCircuitSchema,
  VlanVirtualCircuitUpdateInputSchema,
  VlanVirtualCircuitStatusSchema,
  VlanVirtualCircuitTypeSchema,
  VrfSchema,
  VrfIpReservationTypeSchema,
  VrfVirtualCircuitSchema,
  VrfVirtualCircuitUpdateInputSchema,
  VrfVirtualCircuitStatusSchema,
} from '../../components/schemas'
import { VirtualCircuitsModel } from './model'

export const virtualCircuits = new Elysia()
  .model({
    Address: AddressSchema,
    Coordinates: CoordinatesSchema,
    Error: ErrorSchema,
    Event: EventSchema,
    Href: HrefSchema,
    Metro: MetroSchema,
    Organization: OrganizationSchema,
    Project: ProjectSchema,
    ProjectType: ProjectTypeSchema,
    User: UserSchema,
    VirtualCircuit: VirtualCircuitSchema,
    VirtualCircuitUpdateInput: VirtualCircuitUpdateInputSchema,
    VlanVirtualCircuit: VlanVirtualCircuitSchema,
    VlanVirtualCircuitUpdateInput: VlanVirtualCircuitUpdateInputSchema,
    VlanVirtualCircuitStatus: VlanVirtualCircuitStatusSchema,
    VlanVirtualCircuitType: VlanVirtualCircuitTypeSchema,
    Vrf: VrfSchema,
    VrfIpReservationType: VrfIpReservationTypeSchema,
    VrfVirtualCircuit: VrfVirtualCircuitSchema,
    VrfVirtualCircuitUpdateInput: VrfVirtualCircuitUpdateInputSchema,
    VrfVirtualCircuitStatus: VrfVirtualCircuitStatusSchema,
  })
  .get('/virtual-circuits/:id/events', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: VirtualCircuitsModel.findVirtualCircuitEventsParams,
    query: VirtualCircuitsModel.findVirtualCircuitEventsQuery,
    response: { 200: 'Event', 401: 'Error', 403: 'Error', 404: 'Error' },
    detail: {
      tags: ['Events'],
      summary: 'Retrieve virtual circuit events',
      description: 'Returns a list of the virtual circuit events',
      operationId: 'findVirtualCircuitEvents',
    },
  })
  .get('/virtual-circuits/:id', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: VirtualCircuitsModel.getVirtualCircuitParams,
    query: VirtualCircuitsModel.getVirtualCircuitQuery,
    response: { 200: 'VirtualCircuit', 403: 'Error', 404: 'Error' },
    detail: {
      tags: ['Interconnections'],
      summary: 'Get a virtual circuit',
      description: 'Get the details of a virtual circuit',
      operationId: 'getVirtualCircuit',
    },
  })
  .put('/virtual-circuits/:id', ({ params, query, body }) => { throw new Error('Not implemented') }, {
    params: VirtualCircuitsModel.updateVirtualCircuitParams,
    query: VirtualCircuitsModel.updateVirtualCircuitQuery,
    body: 'VirtualCircuitUpdateInput',
    response: { 200: 'VirtualCircuit', 202: 'VirtualCircuit', 403: 'Error', 404: 'Error' },
    detail: {
      tags: ['Interconnections'],
      summary: 'Update a virtual circuit',
      description: 'Update the details of a virtual circuit.',
      operationId: 'updateVirtualCircuit',
    },
  })
  .delete('/virtual-circuits/:id', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: VirtualCircuitsModel.deleteVirtualCircuitParams,
    query: VirtualCircuitsModel.deleteVirtualCircuitQuery,
    response: { 202: 'VirtualCircuit', 403: 'Error', 404: 'Error' },
    detail: {
      tags: ['Interconnections'],
      summary: 'Delete a virtual circuit',
      description: 'Delete a virtual circuit from a Dedicated Port.',
      operationId: 'deleteVirtualCircuit',
    },
  })
