import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Effect, Schema } from 'effect'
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
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    action: Schema.Literal('listAcceptedNodes').annotate({
                      description: 'The id of the action',
                    }),
                    data: Schema.Struct({ nodes: Schema.Array(NodeFullSchema) }).annotate({
                      description: 'Information about the nodes',
                    }),
                    result: Schema.Literals(['success', 'error']).annotate({
                      description: 'Result of the request',
                    }),
                  }),
                ),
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
      Schema.toStandardSchemaV1(
        Schema.Struct({
          include: Schema.String.pipe(
            Schema.withDecodingDefaultType(Effect.succeed('default')),
          ).annotate({ jsonSchemaExamples: ['minimal'] }),
          composition: Schema.Literals(['and', 'or'])
            .pipe(Schema.withDecodingDefaultType(Effect.succeed('and')))
            .annotate({ jsonSchemaExamples: ['and'] }),
          select: Schema.String.pipe(Schema.withDecodingDefaultType(Effect.succeed('node'))),
        }),
      ),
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
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    action: Schema.Literal('createNode').annotate({
                      description: 'The id of the action',
                    }),
                    data: Schema.Struct({
                      created: Schema.Array(
                        Schema.String.annotate({
                          description: 'created nodes ID',
                          jsonSchemaExamples: ['378740d3-c4a9-4474-8485-478e7e52db52'],
                        }),
                      ),
                      failed: Schema.Array(
                        Schema.String.annotate({ description: 'failed nodes ID' }),
                      ),
                    }),
                    result: Schema.Literals(['success', 'error']).annotate({
                      description: 'Result of the request',
                    }),
                  }),
                ),
              ),
            },
          },
          description: 'Creation information',
        },
      },
      summary: 'Create one or several new nodes',
      tags: ['Nodes'],
    }),
    validator('json', Schema.toStandardSchemaV1(NodeAddSchema)),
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
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    action: Schema.Literal('applyPolicyAllNodes').annotate({
                      description: 'The id of the action',
                    }),
                    data: Schema.Array(
                      Schema.Struct({
                        hostname: Schema.optionalKey(
                          Schema.String.annotate({
                            description: 'Node hostname',
                            jsonSchemaExamples: ['node.example.com'],
                          }),
                        ),
                        id: Schema.optionalKey(
                          Schema.String.annotate({
                            description: 'Rudder id of the node',
                            jsonSchemaExamples: ['249e14ac-2418-457c-a27d-1650907b13c7'],
                          }),
                        ),
                        result: Schema.optionalKey(
                          Schema.String.annotate({
                            description: 'Result or policy application trigger',
                            jsonSchemaExamples: ['Started'],
                          }),
                        ),
                      }),
                    ),
                    result: Schema.Literals(['success', 'error']).annotate({
                      description: 'Result of the request',
                    }),
                  }),
                ),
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
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    action: Schema.Literal('listPendingNodes').annotate({
                      description: 'The id of the action',
                    }),
                    data: Schema.Struct({ nodes: Schema.Array(NodeFullSchema) }).annotate({
                      description: 'Information about the nodes',
                    }),
                    result: Schema.Literals(['success', 'error']).annotate({
                      description: 'Result of the request',
                    }),
                  }),
                ),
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
      Schema.toStandardSchemaV1(
        Schema.Struct({
          include: Schema.String.pipe(
            Schema.withDecodingDefaultType(Effect.succeed('default')),
          ).annotate({ jsonSchemaExamples: ['minimal'] }),
          composition: Schema.Literals(['and', 'or'])
            .pipe(Schema.withDecodingDefaultType(Effect.succeed('and')))
            .annotate({ jsonSchemaExamples: ['and'] }),
          select: Schema.String.pipe(Schema.withDecodingDefaultType(Effect.succeed('node'))),
        }),
      ),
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
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    action: Schema.Literal('changePendingNodeStatus').annotate({
                      description: 'The id of the action',
                    }),
                    data: Schema.Struct({ nodes: Schema.Array(NodeFullSchema) }).annotate({
                      description: 'Information about the node',
                    }),
                    result: Schema.Literals(['success', 'error']).annotate({
                      description: 'Result of the request',
                    }),
                  }),
                ),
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
      Schema.toStandardSchemaV1(
        Schema.Struct({
          nodeId: Schema.String.annotate({
            jsonSchemaExamples: ['9a1773c9-0889-40b6-be89-f6504443ac1b'],
          }),
        }),
      ),
    ),
    validator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          status: Schema.optionalKey(
            Schema.Literals(['accepted', 'refused']).annotate({
              description: 'New status of the pending node',
              jsonSchemaExamples: ['accepted'],
            }),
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
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    action: Schema.Literal('getNodesStatus').annotate({
                      description: 'The id of the action',
                    }),
                    data: Schema.Struct({
                      nodes: Schema.Array(
                        Schema.Struct({
                          id: Schema.String.annotate({
                            description: 'Unique id of the node',
                            jsonSchemaExamples: ['9a1773c9-0889-40b6-be89-f6504443ac1b'],
                          }),
                          status: Schema.Literals([
                            'pending',
                            'accepted',
                            'deleted',
                            'unknown',
                          ]).annotate({ description: 'Status of the node' }),
                        }),
                      ).annotate({ description: 'List of nodeId and associated status' }),
                    }).annotate({ description: 'List of nodeId and associated status' }),
                    result: Schema.Literals(['success', 'error']).annotate({
                      description: 'Result of the request',
                    }),
                  }),
                ),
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
      Schema.toStandardSchemaV1(
        Schema.Struct({
          ids: Schema.String.pipe(
            Schema.withDecodingDefaultType(Effect.succeed('default')),
          ).annotate({ jsonSchemaExamples: ['8403353b-42c4-46f5-a08d-bc77a1a0bad9,root'] }),
        }),
      ),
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
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    action: Schema.Literal('nodeDetails').annotate({
                      description: 'The id of the action',
                    }),
                    data: Schema.Struct({ nodes: Schema.Array(NodeFullSchema) }).annotate({
                      description: 'Information about the node',
                    }),
                    result: Schema.Literals(['success', 'error']).annotate({
                      description: 'Result of the request',
                    }),
                  }),
                ),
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
      Schema.toStandardSchemaV1(
        Schema.Struct({
          nodeId: Schema.String.annotate({
            jsonSchemaExamples: ['9a1773c9-0889-40b6-be89-f6504443ac1b'],
          }),
        }),
      ),
    ),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          include: Schema.String.pipe(
            Schema.withDecodingDefaultType(Effect.succeed('default')),
          ).annotate({ jsonSchemaExamples: ['minimal'] }),
        }),
      ),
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
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    action: Schema.Literal('updateNode').annotate({
                      description: 'The id of the action',
                    }),
                    data: Schema.Struct({ nodes: Schema.Array(NodeFullSchema) }).annotate({
                      description: 'Information about the node',
                    }),
                    result: Schema.Literals(['success', 'error']).annotate({
                      description: 'Result of the request',
                    }),
                  }),
                ),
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
      Schema.toStandardSchemaV1(
        Schema.Struct({
          nodeId: Schema.String.annotate({
            jsonSchemaExamples: ['9a1773c9-0889-40b6-be89-f6504443ac1b'],
          }),
        }),
      ),
    ),
    validator('json', Schema.toStandardSchemaV1(NodeSettingsSchema)),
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
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    action: Schema.Literal('deleteNode').annotate({
                      description: 'The id of the action',
                    }),
                    data: Schema.Struct({ nodes: Schema.Array(NodeFullSchema) }).annotate({
                      description: 'Information about the node',
                    }),
                    result: Schema.Literals(['success', 'error']).annotate({
                      description: 'Result of the request',
                    }),
                  }),
                ),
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
      Schema.toStandardSchemaV1(
        Schema.Struct({
          nodeId: Schema.String.annotate({
            jsonSchemaExamples: ['9a1773c9-0889-40b6-be89-f6504443ac1b'],
          }),
        }),
      ),
    ),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          mode: Schema.Literals(['move', 'erase'])
            .pipe(Schema.withDecodingDefaultType(Effect.succeed('move')))
            .annotate({ jsonSchemaExamples: ['move'] }),
        }),
      ),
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
      Schema.toStandardSchemaV1(
        Schema.Struct({
          nodeId: Schema.String.annotate({
            jsonSchemaExamples: ['9a1773c9-0889-40b6-be89-f6504443ac1b'],
          }),
        }),
      ),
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
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    action: Schema.Literal('ReloadAllDatasourcesOneNode').annotate({
                      description: 'The id of the action',
                    }),
                    data: Schema.String.annotate({
                      jsonSchemaExamples: [
                        "Data for node '4e3336f9-ace8-44d6-8d07-496ff1631b01', for all configured data sources, is going to be updated",
                      ],
                    }),
                    result: Schema.Literals(['success', 'error']).annotate({
                      description: 'Result of the request',
                    }),
                  }),
                ),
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
      Schema.toStandardSchemaV1(
        Schema.Struct({
          nodeId: Schema.String.annotate({
            jsonSchemaExamples: ['9a1773c9-0889-40b6-be89-f6504443ac1b'],
          }),
        }),
      ),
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
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    action: Schema.Literal('ReloadOneDatasourceOneNode').annotate({
                      description: 'The id of the action',
                    }),
                    data: Schema.String.annotate({
                      jsonSchemaExamples: [
                        "Data for node '4e3336f9-ace8-44d6-8d07-496ff1631b01', for ' test-data-source' data source, is going to be updated",
                      ],
                    }),
                    result: Schema.Literals(['success', 'error']).annotate({
                      description: 'Result of the request',
                    }),
                  }),
                ),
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
      Schema.toStandardSchemaV1(
        Schema.Struct({
          nodeId: Schema.String.annotate({
            jsonSchemaExamples: ['9a1773c9-0889-40b6-be89-f6504443ac1b'],
          }),
          datasourceId: Schema.String.annotate({ jsonSchemaExamples: ['test-data-source'] }),
        }),
      ),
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
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    action: Schema.Literal('nodeInheritedProperties').annotate({
                      description: 'The id of the action',
                    }),
                    data: Schema.Array(NodeInheritedPropertiesSchema).annotate({
                      description: 'Information about the node inherited properties',
                    }),
                    result: Schema.Literals(['success', 'error']).annotate({
                      description: 'Result of the request',
                    }),
                  }),
                ),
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
      Schema.toStandardSchemaV1(
        Schema.Struct({
          nodeId: Schema.String.annotate({
            jsonSchemaExamples: ['9a1773c9-0889-40b6-be89-f6504443ac1b'],
          }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
