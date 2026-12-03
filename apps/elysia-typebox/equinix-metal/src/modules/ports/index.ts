import { Elysia } from 'elysia'
import {
  BondPortDataSchema,
  ErrorSchema,
  HrefSchema,
  MetalGatewayLiteSchema,
  MetalGatewayStateSchema,
  PortSchema,
  PortAssignInputSchema,
  PortConvertLayer3InputSchema,
  PortConvertLayer3InputRequestIpsInnerSchema,
  PortDataSchema,
  PortVlanAssignmentSchema,
  PortVlanAssignmentBatchSchema,
  PortVlanAssignmentBatchCreateInputSchema,
  PortVlanAssignmentBatchCreateInputVlanAssignmentsInnerSchema,
  PortVlanAssignmentBatchListSchema,
  PortVlanAssignmentBatchStateSchema,
  PortVlanAssignmentBatchVlanAssignmentsInnerSchema,
  PortVlanAssignmentBatchVlanAssignmentsInnerStateSchema,
  PortVlanAssignmentListSchema,
  PortVlanAssignmentStateSchema,
  PortNetworkTypeSchema,
  PortTypeSchema,
  VirtualNetworkSchema,
} from '../../components/schemas'
import { PortsModel } from './model'

export const ports = new Elysia()
  .model({
    BondPortData: BondPortDataSchema,
    Error: ErrorSchema,
    Href: HrefSchema,
    MetalGatewayLite: MetalGatewayLiteSchema,
    MetalGatewayState: MetalGatewayStateSchema,
    Port: PortSchema,
    PortAssignInput: PortAssignInputSchema,
    PortConvertLayer3Input: PortConvertLayer3InputSchema,
    PortConvertLayer3InputRequestIpsInner: PortConvertLayer3InputRequestIpsInnerSchema,
    PortData: PortDataSchema,
    PortVlanAssignment: PortVlanAssignmentSchema,
    PortVlanAssignmentBatch: PortVlanAssignmentBatchSchema,
    PortVlanAssignmentBatchCreateInput: PortVlanAssignmentBatchCreateInputSchema,
    PortVlanAssignmentBatchCreateInputVlanAssignmentsInner:
      PortVlanAssignmentBatchCreateInputVlanAssignmentsInnerSchema,
    PortVlanAssignmentBatchList: PortVlanAssignmentBatchListSchema,
    PortVlanAssignmentBatchState: PortVlanAssignmentBatchStateSchema,
    PortVlanAssignmentBatchVlanAssignmentsInner: PortVlanAssignmentBatchVlanAssignmentsInnerSchema,
    PortVlanAssignmentBatchVlanAssignmentsInnerState:
      PortVlanAssignmentBatchVlanAssignmentsInnerStateSchema,
    PortVlanAssignmentList: PortVlanAssignmentListSchema,
    PortVlanAssignmentState: PortVlanAssignmentStateSchema,
    PortNetworkType: PortNetworkTypeSchema,
    PortType: PortTypeSchema,
    VirtualNetwork: VirtualNetworkSchema,
  })
  .get('/ports/:id', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: PortsModel.findPortByIdParams,
    query: PortsModel.findPortByIdQuery,
    response: { 200: 'Port', 401: 'Error', 404: 'Error' },
    detail: {
      tags: ['Ports'],
      summary: 'Retrieve a port',
      description: 'Returns a port',
      operationId: 'findPortById',
    },
  })
  .post('/ports/:id/assign', ({ params, query, body }) => { throw new Error('Not implemented') }, {
    params: PortsModel.assignPortParams,
    query: PortsModel.assignPortQuery,
    body: 'PortAssignInput',
    response: { 200: 'Port', 401: 'Error', 403: 'Error', 404: 'Error', 422: 'Error' },
    detail: {
      tags: ['Ports'],
      summary: 'Assign a port to virtual network',
      description: 'Assign a hardware port to a virtual network.',
      operationId: 'assignPort',
    },
  })
  .post('/ports/:id/bond', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: PortsModel.bondPortParams,
    query: PortsModel.bondPortQuery,
    response: { 200: 'Port', 401: 'Error', 403: 'Error', 404: 'Error', 422: 'Error' },
    detail: {
      tags: ['Ports'],
      summary: 'Enabling bonding',
      description: 'Enabling bonding for one or all ports',
      operationId: 'bondPort',
    },
  })
  .post('/ports/:id/convert/layer-2', ({ params, query, body }) => { throw new Error('Not implemented') }, {
    params: PortsModel.convertLayer2Params,
    query: PortsModel.convertLayer2Query,
    body: 'PortAssignInput',
    response: { 200: 'Port', 401: 'Error', 403: 'Error', 404: 'Error', 422: 'Error' },
    detail: {
      tags: ['Ports'],
      summary: 'Convert to Layer 2',
      description: 'Converts a bond port to Layer 2. IP assignments of the port will be removed.',
      operationId: 'convertLayer2',
    },
  })
  .post('/ports/:id/convert/layer-3', ({ params, query, body }) => { throw new Error('Not implemented') }, {
    params: PortsModel.convertLayer3Params,
    query: PortsModel.convertLayer3Query,
    body: 'PortConvertLayer3Input',
    response: { 200: 'Port', 401: 'Error', 403: 'Error', 404: 'Error', 422: 'Error' },
    detail: {
      tags: ['Ports'],
      summary: 'Convert to Layer 3',
      description: 'Converts a bond port to Layer 3. VLANs must first be unassigned.',
      operationId: 'convertLayer3',
    },
  })
  .post('/ports/:id/disbond', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: PortsModel.disbondPortParams,
    query: PortsModel.disbondPortQuery,
    response: { 200: 'Port', 401: 'Error', 403: 'Error', 404: 'Error', 422: 'Error' },
    detail: {
      tags: ['Ports'],
      summary: 'Disabling bonding',
      description: 'Disabling bonding for one or all ports',
      operationId: 'disbondPort',
    },
  })
  .post('/ports/:id/native-vlan', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: PortsModel.assignNativeVlanParams,
    query: PortsModel.assignNativeVlanQuery,
    response: { 200: 'Port', 401: 'Error', 404: 'Error', 422: 'Error' },
    detail: {
      tags: ['Ports'],
      summary: 'Assign a native VLAN',
      description:
        'Sets a virtual network on this port as a "native VLAN". The VLAN must have already been assigned using the using the "Assign a port to a virtual network" operation.',
      operationId: 'assignNativeVlan',
    },
  })
  .delete('/ports/:id/native-vlan', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: PortsModel.deleteNativeVlanParams,
    query: PortsModel.deleteNativeVlanQuery,
    response: { 200: 'Port', 401: 'Error', 404: 'Error', 422: 'Error' },
    detail: {
      tags: ['Ports'],
      summary: 'Remove native VLAN',
      description: 'Removes the native VLAN from this port',
      operationId: 'deleteNativeVlan',
    },
  })
  .post('/ports/:id/unassign', ({ params, query, body }) => { throw new Error('Not implemented') }, {
    params: PortsModel.unassignPortParams,
    query: PortsModel.unassignPortQuery,
    body: 'PortAssignInput',
    response: { 200: 'Port', 401: 'Error', 403: 'Error', 404: 'Error', 422: 'Error' },
    detail: {
      tags: ['Ports'],
      summary: 'Unassign a port',
      description: 'Unassign a port for a hardware.',
      operationId: 'unassignPort',
    },
  })
  .get('/ports/:id/vlan-assignments', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: PortsModel.findPortVlanAssignmentsParams,
    query: PortsModel.findPortVlanAssignmentsQuery,
    response: { 200: 'PortVlanAssignmentList', 401: 'Error', 403: 'Error', 404: 'Error' },
    detail: {
      tags: ['Ports'],
      summary: 'List Current VLAN assignments for a port',
      description:
        "Show the port's current VLAN assignments, including if this VLAN is set as native, and the current state of the assignment (ex. 'assigned' or 'unassigning')",
      operationId: 'findPortVlanAssignments',
    },
  })
  .get('/ports/:id/vlan-assignments/:assignment_id', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: PortsModel.findPortVlanAssignmentByPortIdAndAssignmentIdParams,
    query: PortsModel.findPortVlanAssignmentByPortIdAndAssignmentIdQuery,
    response: { 200: 'PortVlanAssignment', 401: 'Error', 403: 'Error', 404: 'Error' },
    detail: {
      tags: ['Ports'],
      summary: "Show a particular Port VLAN assignment's details",
      description:
        'Show the details of a specific Port-VLAN assignment, including the current state and if the VLAN is set as native.',
      operationId: 'findPortVlanAssignmentByPortIdAndAssignmentId',
    },
  })
  .get('/ports/:id/vlan-assignments/batches', ({ params }) => { throw new Error('Not implemented') }, {
    params: PortsModel.findPortVlanAssignmentBatchesParams,
    response: { 200: 'PortVlanAssignmentBatchList', 401: 'Error', 403: 'Error', 404: 'Error' },
    detail: {
      tags: ['Ports'],
      summary: 'List the VLAN Assignment Batches for a port',
      description:
        "Show all the VLAN assignment batches that have been created for managing this port's VLAN assignments",
      operationId: 'findPortVlanAssignmentBatches',
    },
  })
  .post('/ports/:id/vlan-assignments/batches', ({ params, query, body }) => { throw new Error('Not implemented') }, {
    params: PortsModel.createPortVlanAssignmentBatchParams,
    query: PortsModel.createPortVlanAssignmentBatchQuery,
    body: 'PortVlanAssignmentBatchCreateInput',
    response: {
      201: 'PortVlanAssignmentBatch',
      401: 'Error',
      403: 'Error',
      404: 'Error',
      422: 'Error',
    },
    detail: {
      tags: ['Ports'],
      summary: 'Create a new Port-VLAN Assignment management batch',
      description:
        'Create a new asynchronous batch request which handles adding and/or removing the VLANs to which the port is assigned.',
      operationId: 'createPortVlanAssignmentBatch',
    },
  })
  .get('/ports/:id/vlan-assignments/batches/:batch_id', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: PortsModel.findPortVlanAssignmentBatchByPortIdAndBatchIdParams,
    query: PortsModel.findPortVlanAssignmentBatchByPortIdAndBatchIdQuery,
    response: { 200: 'PortVlanAssignmentBatch', 401: 'Error', 403: 'Error', 404: 'Error' },
    detail: {
      tags: ['Ports'],
      summary: "Retrieve a VLAN Assignment Batch's details",
      description:
        'Returns the details of an existing Port-VLAN Assignment batch, including the list of VLANs to assign or unassign, and the current state of the batch.',
      operationId: 'findPortVlanAssignmentBatchByPortIdAndBatchId',
    },
  })
