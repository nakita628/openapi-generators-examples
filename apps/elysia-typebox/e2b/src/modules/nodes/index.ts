import { Elysia, t } from 'elysia'
import {
  DiskMetricsSchema,
  ErrorSchema,
  MachineInfoSchema,
  NodeSchema,
  NodeDetailSchema,
  NodeMetricsSchema,
  NodeSandboxSchema,
  NodeSandboxesSchema,
  NodeStatusSchema,
  NodeStatusChangeSchema,
} from '../../components/schemas'
import { NodesModel } from './model'

export const nodes = new Elysia()
  .model({
    DiskMetrics: DiskMetricsSchema,
    Error: ErrorSchema,
    MachineInfo: MachineInfoSchema,
    Node: NodeSchema,
    NodeDetail: NodeDetailSchema,
    NodeMetrics: NodeMetricsSchema,
    NodeSandbox: NodeSandboxSchema,
    NodeSandboxes: NodeSandboxesSchema,
    NodeStatus: NodeStatusSchema,
    NodeStatusChange: NodeStatusChangeSchema,
  })
  .get('/nodes', ({ query }) => { throw new Error('Not implemented') }, {
    query: NodesModel.getNodesQuery,
    response: { 200: NodesModel.getNodesResponse200, 401: 'Error', 429: 'Error', 500: 'Error' },
    detail: {
      tags: ['admin'],
      summary: 'List nodes',
      description: 'List all nodes',
      operationId: 'getNodes',
      security: [{ AdminApiKeyAuth: [] }, { AdminJWTAuth: [] }],
    },
  })
  .get('/nodes/:nodeID', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: NodesModel.getNodesByNodeIDParams,
    query: NodesModel.getNodesByNodeIDQuery,
    response: { 200: 'NodeDetail', 401: 'Error', 404: 'Error', 429: 'Error', 500: 'Error' },
    detail: {
      tags: ['admin'],
      summary: 'Node info',
      description: 'Get node info',
      operationId: 'getNodesByNodeID',
      security: [{ AdminApiKeyAuth: [] }, { AdminJWTAuth: [] }],
    },
  })
  .post('/nodes/:nodeID', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: NodesModel.postNodesByNodeIDParams,
    body: 'NodeStatusChange',
    response: {
      204: t.Void(),
      400: 'Error',
      401: 'Error',
      404: 'Error',
      409: 'Error',
      429: 'Error',
      500: 'Error',
    },
    detail: {
      tags: ['admin'],
      summary: 'Change node status',
      description: 'Change status of a node',
      operationId: 'postNodesByNodeID',
      security: [{ AdminApiKeyAuth: [] }, { AdminJWTAuth: [] }],
    },
  })
  .get('/nodes/:nodeID/sandboxes', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: NodesModel.getNodesByNodeIDSandboxesParams,
    query: NodesModel.getNodesByNodeIDSandboxesQuery,
    response: { 200: 'NodeSandboxes', 401: 'Error', 404: 'Error', 429: 'Error', 500: 'Error' },
    detail: {
      tags: ['admin'],
      summary: 'Node sandboxes',
      description: 'List the sandboxes the API confirms are running on the node',
      operationId: 'getNodesByNodeIDSandboxes',
      security: [{ AdminApiKeyAuth: [] }, { AdminJWTAuth: [] }],
    },
  })
