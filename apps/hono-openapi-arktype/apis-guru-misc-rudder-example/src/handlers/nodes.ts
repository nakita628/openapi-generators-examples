import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { type } from 'arktype'
import {
  NodeAddSchema,
  NodeFullSchema,
  NodeInheritedPropertiesSchema,
  NodeSettingsSchema,
  AgentOutputResponse,
} from '../components'

export const nodesHandler = new Hono()
  .get(
    '/nodes',
    describeRoute({
      description: 'Get information about the nodes managed by the target server',
      operationId: 'listAcceptedNodes',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(
                type({
                  action: type("'listAcceptedNodes'").describe('The id of the action'),
                  data: type({ nodes: type(NodeFullSchema).array() }).describe(
                    'Information about the nodes',
                  ),
                  result: type("'success' | 'error'").describe('Result of the request'),
                }),
              ),
            },
          },
          description: 'Nodes',
        },
      },
      summary: 'List managed nodes',
      tags: ['Nodes'],
    }),
    validator(
      'query',
      type({ 'include?': 'string', 'composition?': "'and' | 'or'", 'select?': 'string' }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/nodes',
    describeRoute({
      description: 'Use the provided array of node information to create new nodes',
      operationId: 'createNodes',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(
                type({
                  action: type("'createNode'").describe('The id of the action'),
                  data: type({
                    created: type(type('string').describe('created nodes ID')).array(),
                    failed: type(type('string').describe('failed nodes ID')).array(),
                  }),
                  result: type("'success' | 'error'").describe('Result of the request'),
                }),
              ),
            },
          },
          description: 'Creation information',
        },
      },
      summary: 'Create one or several new nodes',
      tags: ['Nodes'],
    }),
    validator('json', NodeAddSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/nodes/applyPolicy',
    describeRoute({
      description:
        'This API allows to trigger an agent run on all nodes. Response contains a json stating if agent could be started on each node, but not if the run went fine and do not display any output from it. You can see the result of the run in Rudder web interface or in the each agent logs.',
      operationId: 'applyPolicyAllNodes',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(
                type({
                  action: type("'applyPolicyAllNodes'").describe('The id of the action'),
                  data: type(
                    type({
                      'hostname?': type('string').describe('Node hostname'),
                      'id?': type('string').describe('Rudder id of the node'),
                      'result?': type('string').describe('Result or policy application trigger'),
                    }),
                  ).array(),
                  result: type("'success' | 'error'").describe('Result of the request'),
                }),
              ),
            },
          },
          description: 'Result',
        },
      },
      summary: 'Trigger an agent run on all nodes',
      tags: ['Nodes'],
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/nodes/pending',
    describeRoute({
      description: 'Get information about the nodes pending acceptation',
      operationId: 'listPendingNodes',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(
                type({
                  action: type("'listPendingNodes'").describe('The id of the action'),
                  data: type({ nodes: type(NodeFullSchema).array() }).describe(
                    'Information about the nodes',
                  ),
                  result: type("'success' | 'error'").describe('Result of the request'),
                }),
              ),
            },
          },
          description: 'Nodes',
        },
      },
      summary: 'List pending nodes',
      tags: ['Nodes'],
    }),
    validator(
      'query',
      type({ 'include?': 'string', 'composition?': "'and' | 'or'", 'select?': 'string' }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/nodes/pending/:nodeId',
    describeRoute({
      description: 'Accept or refuse a pending node',
      operationId: 'changePendingNodeStatus',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(
                type({
                  action: type("'changePendingNodeStatus'").describe('The id of the action'),
                  data: type({ nodes: type(NodeFullSchema).array() }).describe(
                    'Information about the node',
                  ),
                  result: type("'success' | 'error'").describe('Result of the request'),
                }),
              ),
            },
          },
          description: 'Nodes',
        },
      },
      summary: 'Update pending Node status',
      tags: ['Nodes'],
    }),
    validator('param', type({ nodeId: 'string' })),
    validator(
      'json',
      type({
        'status?': type("'accepted' | 'refused'").describe('New status of the pending node'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/nodes/status',
    describeRoute({
      description:
        'Get acceptation status (pending, accepted, deleted, unknown) of a list of nodes',
      operationId: 'getNodesStatus',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(
                type({
                  action: type("'getNodesStatus'").describe('The id of the action'),
                  data: type({
                    nodes: type(
                      type({
                        id: type('string').describe('Unique id of the node'),
                        status: type("'pending' | 'accepted' | 'deleted' | 'unknown'").describe(
                          'Status of the node',
                        ),
                      }),
                    )
                      .array()
                      .describe('List of nodeId and associated status'),
                  }).describe('List of nodeId and associated status'),
                  result: type("'success' | 'error'").describe('Result of the request'),
                }),
              ),
            },
          },
          description: 'nodes',
        },
      },
      summary: 'Get nodes acceptation status',
      tags: ['Nodes'],
    }),
    validator('query', type({ ids: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/nodes/:nodeId',
    describeRoute({
      description: 'Get details about a given node',
      operationId: 'nodeDetails',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(
                type({
                  action: type("'nodeDetails'").describe('The id of the action'),
                  data: type({ nodes: type(NodeFullSchema).array() }).describe(
                    'Information about the node',
                  ),
                  result: type("'success' | 'error'").describe('Result of the request'),
                }),
              ),
            },
          },
          description: 'Nodes',
        },
      },
      summary: 'Get information about a node',
      tags: ['Nodes'],
    }),
    validator('param', type({ nodeId: 'string' })),
    validator('query', type({ 'include?': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/nodes/:nodeId',
    describeRoute({
      description: 'Update node settings and properties',
      operationId: 'updateNode',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(
                type({
                  action: type("'updateNode'").describe('The id of the action'),
                  data: type({ nodes: type(NodeFullSchema).array() }).describe(
                    'Information about the node',
                  ),
                  result: type("'success' | 'error'").describe('Result of the request'),
                }),
              ),
            },
          },
          description: 'Nodes',
        },
      },
      summary: 'Update node settings and properties',
      tags: ['Nodes'],
    }),
    validator('param', type({ nodeId: 'string' })),
    validator('json', NodeSettingsSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/nodes/:nodeId',
    describeRoute({
      description: "Remove a node from the Rudder server. It won't be managed anymore.",
      operationId: 'deleteNode',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(
                type({
                  action: type("'deleteNode'").describe('The id of the action'),
                  data: type({ nodes: type(NodeFullSchema).array() }).describe(
                    'Information about the node',
                  ),
                  result: type("'success' | 'error'").describe('Result of the request'),
                }),
              ),
            },
          },
          description: 'Nodes',
        },
      },
      summary: 'Delete a node',
      tags: ['Nodes'],
    }),
    validator('param', type({ nodeId: 'string' })),
    validator('query', type({ 'mode?': "'move' | 'erase'" })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/nodes/:nodeId/applyPolicy',
    describeRoute({
      description:
        'This API allows to trigger an agent run on the target node. Response is a stream of the actual agent run on the node.',
      operationId: 'applyNode',
      responses: { '200': AgentOutputResponse },
      summary: 'Trigger an agent run',
      tags: ['Nodes'],
    }),
    validator('param', type({ nodeId: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/nodes/:nodeId/fetchData',
    describeRoute({
      description:
        'Update properties from all data sources on one nodes. The call is asynchronous.',
      operationId: 'ReloadAllDatasourcesOneNode',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(
                type({
                  action: type("'ReloadAllDatasourcesOneNode'").describe('The id of the action'),
                  data: 'string',
                  result: type("'success' | 'error'").describe('Result of the request'),
                }),
              ),
            },
          },
          description: 'Data sources reloaded',
        },
      },
      summary: 'Update properties for one node from all data sources',
      tags: ['🧩 Data sources'],
    }),
    validator('param', type({ nodeId: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/nodes/:nodeId/fetchData/:datasourceId',
    describeRoute({
      description: 'Update properties from a data source on one nodes. The call is asynchronous.',
      operationId: 'ReloadOneDatasourceOneNode',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(
                type({
                  action: type("'ReloadOneDatasourceOneNode'").describe('The id of the action'),
                  data: 'string',
                  result: type("'success' | 'error'").describe('Result of the request'),
                }),
              ),
            },
          },
          description: 'Data sources reloaded',
        },
      },
      summary: 'Update properties for one node from a data source',
      tags: ['🧩 Data sources'],
    }),
    validator('param', type({ nodeId: 'string', datasourceId: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/nodes/:nodeId/inheritedProperties',
    describeRoute({
      description:
        'This API returns all node properties for a node, including group inherited ones.',
      operationId: 'nodeInheritedProperties',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(
                type({
                  action: type("'nodeInheritedProperties'").describe('The id of the action'),
                  data: type(NodeInheritedPropertiesSchema)
                    .array()
                    .describe('Information about the node inherited properties'),
                  result: type("'success' | 'error'").describe('Result of the request'),
                }),
              ),
            },
          },
          description: 'Node',
        },
      },
      summary: 'Get inherited node properties for a node',
      tags: ['Nodes'],
    }),
    validator('param', type({ nodeId: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
