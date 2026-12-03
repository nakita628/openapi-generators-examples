import { Elysia, t } from 'elysia'
import {
  AgentKeySchema,
  NodeAddSchema,
  NodeFullSchema,
  NodeInheritedPropertiesSchema,
  NodeSettingsSchema,
  OsSchema,
  TimezoneSchema,
} from '../../components/schemas'
import { NodesModel } from './model'

export const nodes = new Elysia()
  .model({
    AgentKey: AgentKeySchema,
    NodeAdd: NodeAddSchema,
    NodeFull: NodeFullSchema,
    NodeInheritedProperties: NodeInheritedPropertiesSchema,
    NodeSettings: NodeSettingsSchema,
    Os: OsSchema,
    Timezone: TimezoneSchema,
  })
  .get('/nodes', ({ query }) => { throw new Error('Not implemented') }, {
    query: NodesModel.listAcceptedNodesQuery,
    response: { 200: NodesModel.listAcceptedNodesResponse200 },
    detail: {
      tags: ['Nodes'],
      summary: 'List managed nodes',
      description: 'Get information about the nodes managed by the target server',
      operationId: 'listAcceptedNodes',
    },
  })
  .put('/nodes', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'NodeAdd',
    response: { 200: NodesModel.createNodesResponse200 },
    detail: {
      tags: ['Nodes'],
      summary: 'Create one or several new nodes',
      description: 'Use the provided array of node information to create new nodes',
      operationId: 'createNodes',
    },
  })
  .post('/nodes/applyPolicy', () => { throw new Error('Not implemented') }, {
    response: { 200: NodesModel.applyPolicyAllNodesResponse200 },
    detail: {
      tags: ['Nodes'],
      summary: 'Trigger an agent run on all nodes',
      description:
        'This API allows to trigger an agent run on all nodes. Response contains a json stating if agent could be started on each node, but not if the run went fine and do not display any output from it. You can see the result of the run in Rudder web interface or in the each agent logs.',
      operationId: 'applyPolicyAllNodes',
    },
  })
  .get('/nodes/pending', ({ query }) => { throw new Error('Not implemented') }, {
    query: NodesModel.listPendingNodesQuery,
    response: { 200: NodesModel.listPendingNodesResponse200 },
    detail: {
      tags: ['Nodes'],
      summary: 'List pending nodes',
      description: 'Get information about the nodes pending acceptation',
      operationId: 'listPendingNodes',
    },
  })
  .post('/nodes/pending/:nodeId', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: NodesModel.changePendingNodeStatusParams,
    body: NodesModel.changePendingNodeStatusBody,
    response: { 200: NodesModel.changePendingNodeStatusResponse200 },
    detail: {
      tags: ['Nodes'],
      summary: 'Update pending Node status',
      description: 'Accept or refuse a pending node',
      operationId: 'changePendingNodeStatus',
    },
  })
  .get('/nodes/status', ({ query }) => { throw new Error('Not implemented') }, {
    query: NodesModel.getNodesStatusQuery,
    response: { 200: NodesModel.getNodesStatusResponse200 },
    detail: {
      tags: ['Nodes'],
      summary: 'Get nodes acceptation status',
      description:
        'Get acceptation status (pending, accepted, deleted, unknown) of a list of nodes',
      operationId: 'getNodesStatus',
    },
  })
  .get('/nodes/:nodeId', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: NodesModel.nodeDetailsParams,
    query: NodesModel.nodeDetailsQuery,
    response: { 200: NodesModel.nodeDetailsResponse200 },
    detail: {
      tags: ['Nodes'],
      summary: 'Get information about a node',
      description: 'Get details about a given node',
      operationId: 'nodeDetails',
    },
  })
  .post('/nodes/:nodeId', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: NodesModel.updateNodeParams,
    body: 'NodeSettings',
    response: { 200: NodesModel.updateNodeResponse200 },
    detail: {
      tags: ['Nodes'],
      summary: 'Update node settings and properties',
      description: 'Update node settings and properties',
      operationId: 'updateNode',
    },
  })
  .delete('/nodes/:nodeId', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: NodesModel.deleteNodeParams,
    query: NodesModel.deleteNodeQuery,
    response: { 200: NodesModel.deleteNodeResponse200 },
    detail: {
      tags: ['Nodes'],
      summary: 'Delete a node',
      description: "Remove a node from the Rudder server. It won't be managed anymore.",
      operationId: 'deleteNode',
    },
  })
  .post('/nodes/:nodeId/applyPolicy', ({ params }) => { throw new Error('Not implemented') }, {
    params: NodesModel.applyNodeParams,
    response: { 200: t.Void() },
    detail: {
      tags: ['Nodes'],
      summary: 'Trigger an agent run',
      description:
        'This API allows to trigger an agent run on the target node. Response is a stream of the actual agent run on the node.',
      operationId: 'applyNode',
    },
  })
  .post('/nodes/:nodeId/fetchData', ({ params }) => { throw new Error('Not implemented') }, {
    params: NodesModel.ReloadAllDatasourcesOneNodeParams,
    response: { 200: NodesModel.ReloadAllDatasourcesOneNodeResponse200 },
    detail: {
      tags: ['🧩 Data sources'],
      summary: 'Update properties for one node from all data sources',
      description:
        'Update properties from all data sources on one nodes. The call is asynchronous.',
      operationId: 'ReloadAllDatasourcesOneNode',
    },
  })
  .post('/nodes/:nodeId/fetchData/:datasourceId', ({ params }) => { throw new Error('Not implemented') }, {
    params: NodesModel.ReloadOneDatasourceOneNodeParams,
    response: { 200: NodesModel.ReloadOneDatasourceOneNodeResponse200 },
    detail: {
      tags: ['🧩 Data sources'],
      summary: 'Update properties for one node from a data source',
      description: 'Update properties from a data source on one nodes. The call is asynchronous.',
      operationId: 'ReloadOneDatasourceOneNode',
    },
  })
  .get('/nodes/:nodeId/inheritedProperties', ({ params }) => { throw new Error('Not implemented') }, {
    params: NodesModel.nodeInheritedPropertiesParams,
    response: { 200: NodesModel.nodeInheritedPropertiesResponse200 },
    detail: {
      tags: ['Nodes'],
      summary: 'Get inherited node properties for a node',
      description:
        'This API returns all node properties for a node, including group inherited ones.',
      operationId: 'nodeInheritedProperties',
    },
  })
