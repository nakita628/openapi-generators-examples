import { Elysia } from 'elysia'
import {
  AddressSchema,
  CoordinatesSchema,
  ErrorSchema,
  EventSchema,
  EventListSchema,
  FabricServiceTokenSchema,
  FabricServiceTokenRoleSchema,
  FabricServiceTokenServiceTokenTypeSchema,
  FabricServiceTokenStateSchema,
  HrefSchema,
  InterconnectionSchema,
  InterconnectionPortSchema,
  InterconnectionPortListSchema,
  InterconnectionPortRoleSchema,
  InterconnectionPortStatusSchema,
  InterconnectionUpdateInputSchema,
  InterconnectionModeSchema,
  InterconnectionRedundancySchema,
  InterconnectionTypeSchema,
  MetaSchema,
  MetroSchema,
  OrganizationSchema,
  ProjectSchema,
  ProjectTypeSchema,
  UserSchema,
  VirtualCircuitSchema,
  VirtualCircuitCreateInputSchema,
  VirtualCircuitListSchema,
  VlanVirtualCircuitSchema,
  VlanVirtualCircuitCreateInputSchema,
  VlanVirtualCircuitStatusSchema,
  VlanVirtualCircuitTypeSchema,
  VrfSchema,
  VrfIpReservationTypeSchema,
  VrfVirtualCircuitSchema,
  VrfVirtualCircuitCreateInputSchema,
  VrfVirtualCircuitStatusSchema,
} from '../../components/schemas'
import { ConnectionsModel } from './model'

export const connections = new Elysia()
  .model({
    Address: AddressSchema,
    Coordinates: CoordinatesSchema,
    Error: ErrorSchema,
    Event: EventSchema,
    EventList: EventListSchema,
    FabricServiceToken: FabricServiceTokenSchema,
    FabricServiceTokenRole: FabricServiceTokenRoleSchema,
    FabricServiceTokenServiceTokenType: FabricServiceTokenServiceTokenTypeSchema,
    FabricServiceTokenState: FabricServiceTokenStateSchema,
    Href: HrefSchema,
    Interconnection: InterconnectionSchema,
    InterconnectionPort: InterconnectionPortSchema,
    InterconnectionPortList: InterconnectionPortListSchema,
    InterconnectionPortRole: InterconnectionPortRoleSchema,
    InterconnectionPortStatus: InterconnectionPortStatusSchema,
    InterconnectionUpdateInput: InterconnectionUpdateInputSchema,
    InterconnectionMode: InterconnectionModeSchema,
    InterconnectionRedundancy: InterconnectionRedundancySchema,
    InterconnectionType: InterconnectionTypeSchema,
    Meta: MetaSchema,
    Metro: MetroSchema,
    Organization: OrganizationSchema,
    Project: ProjectSchema,
    ProjectType: ProjectTypeSchema,
    User: UserSchema,
    VirtualCircuit: VirtualCircuitSchema,
    VirtualCircuitCreateInput: VirtualCircuitCreateInputSchema,
    VirtualCircuitList: VirtualCircuitListSchema,
    VlanVirtualCircuit: VlanVirtualCircuitSchema,
    VlanVirtualCircuitCreateInput: VlanVirtualCircuitCreateInputSchema,
    VlanVirtualCircuitStatus: VlanVirtualCircuitStatusSchema,
    VlanVirtualCircuitType: VlanVirtualCircuitTypeSchema,
    Vrf: VrfSchema,
    VrfIpReservationType: VrfIpReservationTypeSchema,
    VrfVirtualCircuit: VrfVirtualCircuitSchema,
    VrfVirtualCircuitCreateInput: VrfVirtualCircuitCreateInputSchema,
    VrfVirtualCircuitStatus: VrfVirtualCircuitStatusSchema,
  })
  .get('/connections/:connection_id', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: ConnectionsModel.getInterconnectionParams,
    query: ConnectionsModel.getInterconnectionQuery,
    response: { 200: 'Interconnection', 403: 'Error', 404: 'Error' },
    detail: {
      tags: ['Interconnections'],
      summary: 'Get interconnection',
      description: 'Get the details of a interconnection',
      operationId: 'getInterconnection',
    },
  })
  .put('/connections/:connection_id', ({ params, query, body }) => { throw new Error('Not implemented') }, {
    params: ConnectionsModel.updateInterconnectionParams,
    query: ConnectionsModel.updateInterconnectionQuery,
    body: 'InterconnectionUpdateInput',
    response: { 200: 'Interconnection', 403: 'Error', 404: 'Error' },
    detail: {
      tags: ['Interconnections'],
      summary: 'Update interconnection',
      description: 'Update the details of a interconnection',
      operationId: 'updateInterconnection',
    },
  })
  .delete('/connections/:connection_id', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: ConnectionsModel.deleteInterconnectionParams,
    query: ConnectionsModel.deleteInterconnectionQuery,
    response: { 202: 'Interconnection', 403: 'Error', 404: 'Error' },
    detail: {
      tags: ['Interconnections'],
      summary: 'Delete interconnection',
      description: 'Delete a interconnection, its associated ports and virtual circuits.',
      operationId: 'deleteInterconnection',
    },
  })
  .get('/connections/:connection_id/events', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: ConnectionsModel.findInterconnectionEventsParams,
    query: ConnectionsModel.findInterconnectionEventsQuery,
    response: { 200: 'EventList', 401: 'Error', 403: 'Error', 404: 'Error' },
    detail: {
      tags: ['Events'],
      summary: 'Retrieve interconnection events',
      description: 'Returns a list of the interconnection events',
      operationId: 'findInterconnectionEvents',
    },
  })
  .get('/connections/:connection_id/ports', ({ params }) => { throw new Error('Not implemented') }, {
    params: ConnectionsModel.listInterconnectionPortsParams,
    response: { 200: 'InterconnectionPortList', 403: 'Error', 404: 'Error' },
    detail: {
      tags: ['Interconnections'],
      summary: "List a interconnection's ports",
      description: 'List the ports associated to an interconnection.',
      operationId: 'listInterconnectionPorts',
    },
  })
  .get('/connections/:connection_id/virtual-circuits', ({ params }) => { throw new Error('Not implemented') }, {
    params: ConnectionsModel.listInterconnectionVirtualCircuitsParams,
    response: { 200: 'VirtualCircuitList', 403: 'Error', 404: 'Error' },
    detail: {
      tags: ['Interconnections'],
      summary: "List a interconnection's virtual circuits",
      description:
        'List the virtual circuit record(s) associated with a particular interconnection id.',
      operationId: 'listInterconnectionVirtualCircuits',
    },
  })
  .get('/connections/:connection_id/ports/:port_id', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: ConnectionsModel.getInterconnectionPortParams,
    query: ConnectionsModel.getInterconnectionPortQuery,
    response: { 200: 'InterconnectionPort', 403: 'Error', 404: 'Error' },
    detail: {
      tags: ['Interconnections'],
      summary: 'Get a interconnection port',
      description: 'Get the details of an interconnection port.',
      operationId: 'getInterconnectionPort',
    },
  })
  .get('/connections/:connection_id/ports/:port_id/events', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: ConnectionsModel.findInterconnectionPortEventsParams,
    query: ConnectionsModel.findInterconnectionPortEventsQuery,
    response: { 200: 'Event', 401: 'Error', 403: 'Error', 404: 'Error' },
    detail: {
      tags: ['Events'],
      summary: 'Retrieve interconnection port events',
      description: 'Returns a list of the interconnection port events',
      operationId: 'findInterconnectionPortEvents',
    },
  })
  .get('/connections/:connection_id/ports/:port_id/virtual-circuits', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: ConnectionsModel.listInterconnectionPortVirtualCircuitsParams,
    query: ConnectionsModel.listInterconnectionPortVirtualCircuitsQuery,
    response: { 200: 'VirtualCircuitList', 403: 'Error', 404: 'Error' },
    detail: {
      tags: ['Interconnections'],
      summary: "List a interconnection port's virtual circuits",
      description:
        'List the virtual circuit record(s) associatiated with a particular interconnection port.',
      operationId: 'listInterconnectionPortVirtualCircuits',
    },
  })
  .post('/connections/:connection_id/ports/:port_id/virtual-circuits', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: ConnectionsModel.createInterconnectionPortVirtualCircuitParams,
    body: 'VirtualCircuitCreateInput',
    response: { 201: 'VirtualCircuit', 403: 'Error', 404: 'Error' },
    detail: {
      tags: ['Interconnections'],
      summary: 'Create a new Virtual Circuit',
      description:
        'Create a new Virtual Circuit on a Dedicated Port. To create a regular Virtual Circuit, specify a Virtual Network record and an NNI VLAN value. To create a VRF-based Virtual Circuit, specify the VRF ID and subnet, along with the NNI VLAN value.',
      operationId: 'createInterconnectionPortVirtualCircuit',
    },
  })
