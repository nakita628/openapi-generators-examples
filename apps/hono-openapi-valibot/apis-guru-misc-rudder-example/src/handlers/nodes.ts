import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'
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
                v.object({
                  action: v.pipe(
                    v.literal('listAcceptedNodes'),
                    v.description('The id of the action'),
                  ),
                  data: v.pipe(
                    v.object({ nodes: v.array(NodeFullSchema) }),
                    v.description('Information about the nodes'),
                  ),
                  result: v.pipe(
                    v.picklist(['success', 'error']),
                    v.description('Result of the request'),
                  ),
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
      v.object({
        include: v.pipe(v.optional(v.string(), 'default'), v.metadata({ examples: ['minimal'] })),
        composition: v.pipe(
          v.optional(v.picklist(['and', 'or']), 'and'),
          v.metadata({ examples: ['and'] }),
        ),
        select: v.optional(v.string(), 'node'),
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
                v.object({
                  action: v.pipe(v.literal('createNode'), v.description('The id of the action')),
                  data: v.object({
                    created: v.array(
                      v.pipe(
                        v.string(),
                        v.description('created nodes ID'),
                        v.metadata({ examples: ['378740d3-c4a9-4474-8485-478e7e52db52'] }),
                      ),
                    ),
                    failed: v.array(v.pipe(v.string(), v.description('failed nodes ID'))),
                  }),
                  result: v.pipe(
                    v.picklist(['success', 'error']),
                    v.description('Result of the request'),
                  ),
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
                v.object({
                  action: v.pipe(
                    v.literal('applyPolicyAllNodes'),
                    v.description('The id of the action'),
                  ),
                  data: v.array(
                    v.partial(
                      v.object({
                        hostname: v.pipe(
                          v.string(),
                          v.description('Node hostname'),
                          v.metadata({ examples: ['node.example.com'] }),
                        ),
                        id: v.pipe(
                          v.string(),
                          v.description('Rudder id of the node'),
                          v.metadata({ examples: ['249e14ac-2418-457c-a27d-1650907b13c7'] }),
                        ),
                        result: v.pipe(
                          v.string(),
                          v.description('Result or policy application trigger'),
                          v.metadata({ examples: ['Started'] }),
                        ),
                      }),
                    ),
                  ),
                  result: v.pipe(
                    v.picklist(['success', 'error']),
                    v.description('Result of the request'),
                  ),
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
                v.object({
                  action: v.pipe(
                    v.literal('listPendingNodes'),
                    v.description('The id of the action'),
                  ),
                  data: v.pipe(
                    v.object({ nodes: v.array(NodeFullSchema) }),
                    v.description('Information about the nodes'),
                  ),
                  result: v.pipe(
                    v.picklist(['success', 'error']),
                    v.description('Result of the request'),
                  ),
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
      v.object({
        include: v.pipe(v.optional(v.string(), 'default'), v.metadata({ examples: ['minimal'] })),
        composition: v.pipe(
          v.optional(v.picklist(['and', 'or']), 'and'),
          v.metadata({ examples: ['and'] }),
        ),
        select: v.optional(v.string(), 'node'),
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
                v.object({
                  action: v.pipe(
                    v.literal('changePendingNodeStatus'),
                    v.description('The id of the action'),
                  ),
                  data: v.pipe(
                    v.object({ nodes: v.array(NodeFullSchema) }),
                    v.description('Information about the node'),
                  ),
                  result: v.pipe(
                    v.picklist(['success', 'error']),
                    v.description('Result of the request'),
                  ),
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
      v.object({
        nodeId: v.pipe(
          v.string(),
          v.metadata({ examples: ['9a1773c9-0889-40b6-be89-f6504443ac1b'] }),
        ),
      }),
    ),
    validator(
      'json',
      v.partial(
        v.object({
          status: v.pipe(
            v.picklist(['accepted', 'refused']),
            v.description('New status of the pending node'),
            v.metadata({ examples: ['accepted'] }),
          ),
        }),
      ),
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
                v.object({
                  action: v.pipe(
                    v.literal('getNodesStatus'),
                    v.description('The id of the action'),
                  ),
                  data: v.pipe(
                    v.object({
                      nodes: v.pipe(
                        v.array(
                          v.object({
                            id: v.pipe(
                              v.string(),
                              v.description('Unique id of the node'),
                              v.metadata({ examples: ['9a1773c9-0889-40b6-be89-f6504443ac1b'] }),
                            ),
                            status: v.pipe(
                              v.picklist(['pending', 'accepted', 'deleted', 'unknown']),
                              v.description('Status of the node'),
                            ),
                          }),
                        ),
                        v.description('List of nodeId and associated status'),
                      ),
                    }),
                    v.description('List of nodeId and associated status'),
                  ),
                  result: v.pipe(
                    v.picklist(['success', 'error']),
                    v.description('Result of the request'),
                  ),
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
      v.object({
        ids: v.pipe(
          v.optional(v.string(), 'default'),
          v.metadata({ examples: ['8403353b-42c4-46f5-a08d-bc77a1a0bad9,root'] }),
        ),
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
                v.object({
                  action: v.pipe(v.literal('nodeDetails'), v.description('The id of the action')),
                  data: v.pipe(
                    v.object({ nodes: v.array(NodeFullSchema) }),
                    v.description('Information about the node'),
                  ),
                  result: v.pipe(
                    v.picklist(['success', 'error']),
                    v.description('Result of the request'),
                  ),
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
      v.object({
        nodeId: v.pipe(
          v.string(),
          v.metadata({ examples: ['9a1773c9-0889-40b6-be89-f6504443ac1b'] }),
        ),
      }),
    ),
    validator(
      'query',
      v.object({
        include: v.pipe(v.optional(v.string(), 'default'), v.metadata({ examples: ['minimal'] })),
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
                v.object({
                  action: v.pipe(v.literal('updateNode'), v.description('The id of the action')),
                  data: v.pipe(
                    v.object({ nodes: v.array(NodeFullSchema) }),
                    v.description('Information about the node'),
                  ),
                  result: v.pipe(
                    v.picklist(['success', 'error']),
                    v.description('Result of the request'),
                  ),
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
      v.object({
        nodeId: v.pipe(
          v.string(),
          v.metadata({ examples: ['9a1773c9-0889-40b6-be89-f6504443ac1b'] }),
        ),
      }),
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
                v.object({
                  action: v.pipe(v.literal('deleteNode'), v.description('The id of the action')),
                  data: v.pipe(
                    v.object({ nodes: v.array(NodeFullSchema) }),
                    v.description('Information about the node'),
                  ),
                  result: v.pipe(
                    v.picklist(['success', 'error']),
                    v.description('Result of the request'),
                  ),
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
      v.object({
        nodeId: v.pipe(
          v.string(),
          v.metadata({ examples: ['9a1773c9-0889-40b6-be89-f6504443ac1b'] }),
        ),
      }),
    ),
    validator(
      'query',
      v.object({
        mode: v.pipe(
          v.optional(v.picklist(['move', 'erase']), 'move'),
          v.metadata({ examples: ['move'] }),
        ),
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
      v.object({
        nodeId: v.pipe(
          v.string(),
          v.metadata({ examples: ['9a1773c9-0889-40b6-be89-f6504443ac1b'] }),
        ),
      }),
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
                v.object({
                  action: v.pipe(
                    v.literal('ReloadAllDatasourcesOneNode'),
                    v.description('The id of the action'),
                  ),
                  data: v.pipe(
                    v.string(),
                    v.metadata({
                      examples: [
                        "Data for node '4e3336f9-ace8-44d6-8d07-496ff1631b01', for all configured data sources, is going to be updated",
                      ],
                    }),
                  ),
                  result: v.pipe(
                    v.picklist(['success', 'error']),
                    v.description('Result of the request'),
                  ),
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
      v.object({
        nodeId: v.pipe(
          v.string(),
          v.metadata({ examples: ['9a1773c9-0889-40b6-be89-f6504443ac1b'] }),
        ),
      }),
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
                v.object({
                  action: v.pipe(
                    v.literal('ReloadOneDatasourceOneNode'),
                    v.description('The id of the action'),
                  ),
                  data: v.pipe(
                    v.string(),
                    v.metadata({
                      examples: [
                        "Data for node '4e3336f9-ace8-44d6-8d07-496ff1631b01', for ' test-data-source' data source, is going to be updated",
                      ],
                    }),
                  ),
                  result: v.pipe(
                    v.picklist(['success', 'error']),
                    v.description('Result of the request'),
                  ),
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
      v.object({
        nodeId: v.pipe(
          v.string(),
          v.metadata({ examples: ['9a1773c9-0889-40b6-be89-f6504443ac1b'] }),
        ),
        datasourceId: v.pipe(v.string(), v.metadata({ examples: ['test-data-source'] })),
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
                v.object({
                  action: v.pipe(
                    v.literal('nodeInheritedProperties'),
                    v.description('The id of the action'),
                  ),
                  data: v.pipe(
                    v.array(NodeInheritedPropertiesSchema),
                    v.description('Information about the node inherited properties'),
                  ),
                  result: v.pipe(
                    v.picklist(['success', 'error']),
                    v.description('Result of the request'),
                  ),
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
      v.object({
        nodeId: v.pipe(
          v.string(),
          v.metadata({ examples: ['9a1773c9-0889-40b6-be89-f6504443ac1b'] }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
