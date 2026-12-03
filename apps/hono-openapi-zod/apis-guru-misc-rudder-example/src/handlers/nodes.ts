import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'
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
                z.object({
                  action: z
                    .literal('listAcceptedNodes')
                    .meta({ description: 'The id of the action' }),
                  data: z
                    .object({ nodes: z.array(NodeFullSchema) })
                    .meta({ description: 'Information about the nodes' }),
                  result: z
                    .enum(['success', 'error'])
                    .meta({ description: 'Result of the request' }),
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
      z.object({
        include: z
          .string()
          .default('default')
          .meta({ examples: ['minimal'] })
          .exactOptional(),
        composition: z
          .enum(['and', 'or'])
          .default('and')
          .meta({ examples: ['and'] })
          .exactOptional(),
        select: z.string().default('node').exactOptional(),
      }),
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
                z.object({
                  action: z.literal('createNode').meta({ description: 'The id of the action' }),
                  data: z.object({
                    created: z.array(
                      z
                        .string()
                        .meta({
                          description: 'created nodes ID',
                          examples: ['378740d3-c4a9-4474-8485-478e7e52db52'],
                        }),
                    ),
                    failed: z.array(z.string().meta({ description: 'failed nodes ID' })),
                  }),
                  result: z
                    .enum(['success', 'error'])
                    .meta({ description: 'Result of the request' }),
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
                z.object({
                  action: z
                    .literal('applyPolicyAllNodes')
                    .meta({ description: 'The id of the action' }),
                  data: z.array(
                    z.object({
                      hostname: z
                        .string()
                        .meta({ description: 'Node hostname', examples: ['node.example.com'] })
                        .exactOptional(),
                      id: z
                        .string()
                        .meta({
                          description: 'Rudder id of the node',
                          examples: ['249e14ac-2418-457c-a27d-1650907b13c7'],
                        })
                        .exactOptional(),
                      result: z
                        .string()
                        .meta({
                          description: 'Result or policy application trigger',
                          examples: ['Started'],
                        })
                        .exactOptional(),
                    }),
                  ),
                  result: z
                    .enum(['success', 'error'])
                    .meta({ description: 'Result of the request' }),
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
                z.object({
                  action: z
                    .literal('listPendingNodes')
                    .meta({ description: 'The id of the action' }),
                  data: z
                    .object({ nodes: z.array(NodeFullSchema) })
                    .meta({ description: 'Information about the nodes' }),
                  result: z
                    .enum(['success', 'error'])
                    .meta({ description: 'Result of the request' }),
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
      z.object({
        include: z
          .string()
          .default('default')
          .meta({ examples: ['minimal'] })
          .exactOptional(),
        composition: z
          .enum(['and', 'or'])
          .default('and')
          .meta({ examples: ['and'] })
          .exactOptional(),
        select: z.string().default('node').exactOptional(),
      }),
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
                z.object({
                  action: z
                    .literal('changePendingNodeStatus')
                    .meta({ description: 'The id of the action' }),
                  data: z
                    .object({ nodes: z.array(NodeFullSchema) })
                    .meta({ description: 'Information about the node' }),
                  result: z
                    .enum(['success', 'error'])
                    .meta({ description: 'Result of the request' }),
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
    validator(
      'param',
      z.object({ nodeId: z.string().meta({ examples: ['9a1773c9-0889-40b6-be89-f6504443ac1b'] }) }),
    ),
    validator(
      'json',
      z.object({
        status: z
          .enum(['accepted', 'refused'])
          .meta({ description: 'New status of the pending node', examples: ['accepted'] })
          .exactOptional(),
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
                z.object({
                  action: z.literal('getNodesStatus').meta({ description: 'The id of the action' }),
                  data: z
                    .object({
                      nodes: z
                        .array(
                          z.object({
                            id: z
                              .string()
                              .meta({
                                description: 'Unique id of the node',
                                examples: ['9a1773c9-0889-40b6-be89-f6504443ac1b'],
                              }),
                            status: z
                              .enum(['pending', 'accepted', 'deleted', 'unknown'])
                              .meta({ description: 'Status of the node' }),
                          }),
                        )
                        .meta({ description: 'List of nodeId and associated status' }),
                    })
                    .meta({ description: 'List of nodeId and associated status' }),
                  result: z
                    .enum(['success', 'error'])
                    .meta({ description: 'Result of the request' }),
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
    validator(
      'query',
      z.object({
        ids: z
          .string()
          .default('default')
          .meta({ examples: ['8403353b-42c4-46f5-a08d-bc77a1a0bad9,root'] }),
      }),
    ),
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
                z.object({
                  action: z.literal('nodeDetails').meta({ description: 'The id of the action' }),
                  data: z
                    .object({ nodes: z.array(NodeFullSchema) })
                    .meta({ description: 'Information about the node' }),
                  result: z
                    .enum(['success', 'error'])
                    .meta({ description: 'Result of the request' }),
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
    validator(
      'param',
      z.object({ nodeId: z.string().meta({ examples: ['9a1773c9-0889-40b6-be89-f6504443ac1b'] }) }),
    ),
    validator(
      'query',
      z.object({
        include: z
          .string()
          .default('default')
          .meta({ examples: ['minimal'] })
          .exactOptional(),
      }),
    ),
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
                z.object({
                  action: z.literal('updateNode').meta({ description: 'The id of the action' }),
                  data: z
                    .object({ nodes: z.array(NodeFullSchema) })
                    .meta({ description: 'Information about the node' }),
                  result: z
                    .enum(['success', 'error'])
                    .meta({ description: 'Result of the request' }),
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
    validator(
      'param',
      z.object({ nodeId: z.string().meta({ examples: ['9a1773c9-0889-40b6-be89-f6504443ac1b'] }) }),
    ),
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
                z.object({
                  action: z.literal('deleteNode').meta({ description: 'The id of the action' }),
                  data: z
                    .object({ nodes: z.array(NodeFullSchema) })
                    .meta({ description: 'Information about the node' }),
                  result: z
                    .enum(['success', 'error'])
                    .meta({ description: 'Result of the request' }),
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
    validator(
      'param',
      z.object({ nodeId: z.string().meta({ examples: ['9a1773c9-0889-40b6-be89-f6504443ac1b'] }) }),
    ),
    validator(
      'query',
      z.object({
        mode: z
          .enum(['move', 'erase'])
          .default('move')
          .meta({ examples: ['move'] })
          .exactOptional(),
      }),
    ),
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
    validator(
      'param',
      z.object({ nodeId: z.string().meta({ examples: ['9a1773c9-0889-40b6-be89-f6504443ac1b'] }) }),
    ),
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
                z.object({
                  action: z
                    .literal('ReloadAllDatasourcesOneNode')
                    .meta({ description: 'The id of the action' }),
                  data: z
                    .string()
                    .meta({
                      examples: [
                        "Data for node '4e3336f9-ace8-44d6-8d07-496ff1631b01', for all configured data sources, is going to be updated",
                      ],
                    }),
                  result: z
                    .enum(['success', 'error'])
                    .meta({ description: 'Result of the request' }),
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
    validator(
      'param',
      z.object({ nodeId: z.string().meta({ examples: ['9a1773c9-0889-40b6-be89-f6504443ac1b'] }) }),
    ),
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
                z.object({
                  action: z
                    .literal('ReloadOneDatasourceOneNode')
                    .meta({ description: 'The id of the action' }),
                  data: z
                    .string()
                    .meta({
                      examples: [
                        "Data for node '4e3336f9-ace8-44d6-8d07-496ff1631b01', for ' test-data-source' data source, is going to be updated",
                      ],
                    }),
                  result: z
                    .enum(['success', 'error'])
                    .meta({ description: 'Result of the request' }),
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
    validator(
      'param',
      z.object({
        nodeId: z.string().meta({ examples: ['9a1773c9-0889-40b6-be89-f6504443ac1b'] }),
        datasourceId: z.string().meta({ examples: ['test-data-source'] }),
      }),
    ),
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
                z.object({
                  action: z
                    .literal('nodeInheritedProperties')
                    .meta({ description: 'The id of the action' }),
                  data: z
                    .array(NodeInheritedPropertiesSchema)
                    .meta({ description: 'Information about the node inherited properties' }),
                  result: z
                    .enum(['success', 'error'])
                    .meta({ description: 'Result of the request' }),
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
    validator(
      'param',
      z.object({ nodeId: z.string().meta({ examples: ['9a1773c9-0889-40b6-be89-f6504443ac1b'] }) }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
