import { Hono } from 'hono'
import {
  getPortsIdHandler,
  postPortsIdAssignHandler,
  postPortsIdBondHandler,
  postPortsIdConvertLayer2Handler,
  postPortsIdConvertLayer3Handler,
  postPortsIdDisbondHandler,
  postPortsIdNativeVlanHandler,
  deletePortsIdNativeVlanHandler,
  postPortsIdUnassignHandler,
  getPortsIdVlanAssignmentsHandler,
  getPortsIdVlanAssignmentsAssignmentIdHandler,
  getPortsIdVlanAssignmentsBatchesHandler,
  postPortsIdVlanAssignmentsBatchesHandler,
  getPortsIdVlanAssignmentsBatchesBatchIdHandler,
} from '../routes'

export const portsHandler = new Hono()
  .get(
    '/ports/:id',
    getPortsIdHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/ports/:id/assign',
    postPortsIdAssignHandler(async (c, { param, query, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/ports/:id/bond',
    postPortsIdBondHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/ports/:id/convert/layer-2',
    postPortsIdConvertLayer2Handler(async (c, { param, query, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/ports/:id/convert/layer-3',
    postPortsIdConvertLayer3Handler(async (c, { param, query, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/ports/:id/disbond',
    postPortsIdDisbondHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/ports/:id/native-vlan',
    postPortsIdNativeVlanHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/ports/:id/native-vlan',
    deletePortsIdNativeVlanHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/ports/:id/unassign',
    postPortsIdUnassignHandler(async (c, { param, query, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/ports/:id/vlan-assignments',
    getPortsIdVlanAssignmentsHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/ports/:id/vlan-assignments/:assignment_id',
    getPortsIdVlanAssignmentsAssignmentIdHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/ports/:id/vlan-assignments/batches',
    getPortsIdVlanAssignmentsBatchesHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/ports/:id/vlan-assignments/batches',
    postPortsIdVlanAssignmentsBatchesHandler(async (c, { param, query, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/ports/:id/vlan-assignments/batches/:batch_id',
    getPortsIdVlanAssignmentsBatchesBatchIdHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
