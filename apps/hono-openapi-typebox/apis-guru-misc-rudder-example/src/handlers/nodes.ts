import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Type, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
import { Compile } from 'typebox/compile'
import {
  NodeAddSchema,
  NodeFullSchema,
  NodeInheritedPropertiesSchema,
  NodeSettingsSchema,
  AgentOutputResponse,
} from '../components'

const toStandardSchemaV1 = <T extends TSchema>(schema: T) => {
  const validator = Compile(schema)
  return Object.assign(validator, {
    '~standard': {
      version: 1 as const,
      vendor: 'typebox',
      validate: (value: unknown) =>
        validator.Check(value)
          ? { value: validator.Decode(value) }
          : {
              issues: validator.Errors(value).map((error) => ({
                message: error.message,
                path: error.instancePath
                  .split('/')
                  .slice(1)
                  .map((key) => key.replaceAll('~1', '/').replaceAll('~0', '~')),
              })),
            },
      types: undefined as
        | { readonly input: StaticEncode<T>; readonly output: StaticDecode<T> }
        | undefined,
    },
  })
}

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
                toStandardSchemaV1(
                  Type.Object({
                    action: Type.Literal('listAcceptedNodes', {
                      description: 'The id of the action',
                    }),
                    data: Type.Object(
                      { nodes: Type.Array(NodeFullSchema) },
                      { description: 'Information about the nodes' },
                    ),
                    result: Type.Union([Type.Literal('success'), Type.Literal('error')], {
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
      toStandardSchemaV1(
        Type.Object({
          include: Type.Optional(Type.String({ examples: ['minimal'], default: 'default' })),
          composition: Type.Optional(
            Type.Union([Type.Literal('and'), Type.Literal('or')], {
              examples: ['and'],
              default: 'and',
            }),
          ),
          select: Type.Optional(Type.String({ default: 'node' })),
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
                toStandardSchemaV1(
                  Type.Object({
                    action: Type.Literal('createNode', { description: 'The id of the action' }),
                    data: Type.Object({
                      created: Type.Array(
                        Type.String({
                          description: 'created nodes ID',
                          examples: ['378740d3-c4a9-4474-8485-478e7e52db52'],
                        }),
                      ),
                      failed: Type.Array(Type.String({ description: 'failed nodes ID' })),
                    }),
                    result: Type.Union([Type.Literal('success'), Type.Literal('error')], {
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
    validator('json', toStandardSchemaV1(NodeAddSchema)),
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
                toStandardSchemaV1(
                  Type.Object({
                    action: Type.Literal('applyPolicyAllNodes', {
                      description: 'The id of the action',
                    }),
                    data: Type.Array(
                      Type.Object({
                        hostname: Type.Optional(
                          Type.String({
                            description: 'Node hostname',
                            examples: ['node.example.com'],
                          }),
                        ),
                        id: Type.Optional(
                          Type.String({
                            description: 'Rudder id of the node',
                            examples: ['249e14ac-2418-457c-a27d-1650907b13c7'],
                          }),
                        ),
                        result: Type.Optional(
                          Type.String({
                            description: 'Result or policy application trigger',
                            examples: ['Started'],
                          }),
                        ),
                      }),
                    ),
                    result: Type.Union([Type.Literal('success'), Type.Literal('error')], {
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
                toStandardSchemaV1(
                  Type.Object({
                    action: Type.Literal('listPendingNodes', {
                      description: 'The id of the action',
                    }),
                    data: Type.Object(
                      { nodes: Type.Array(NodeFullSchema) },
                      { description: 'Information about the nodes' },
                    ),
                    result: Type.Union([Type.Literal('success'), Type.Literal('error')], {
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
      toStandardSchemaV1(
        Type.Object({
          include: Type.Optional(Type.String({ examples: ['minimal'], default: 'default' })),
          composition: Type.Optional(
            Type.Union([Type.Literal('and'), Type.Literal('or')], {
              examples: ['and'],
              default: 'and',
            }),
          ),
          select: Type.Optional(Type.String({ default: 'node' })),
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
                toStandardSchemaV1(
                  Type.Object({
                    action: Type.Literal('changePendingNodeStatus', {
                      description: 'The id of the action',
                    }),
                    data: Type.Object(
                      { nodes: Type.Array(NodeFullSchema) },
                      { description: 'Information about the node' },
                    ),
                    result: Type.Union([Type.Literal('success'), Type.Literal('error')], {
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
      toStandardSchemaV1(
        Type.Object({
          nodeId: Type.String({ examples: ['9a1773c9-0889-40b6-be89-f6504443ac1b'] }),
        }),
      ),
    ),
    validator(
      'json',
      toStandardSchemaV1(
        Type.Object({
          status: Type.Optional(
            Type.Union([Type.Literal('accepted'), Type.Literal('refused')], {
              description: 'New status of the pending node',
              examples: ['accepted'],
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
                toStandardSchemaV1(
                  Type.Object({
                    action: Type.Literal('getNodesStatus', { description: 'The id of the action' }),
                    data: Type.Object(
                      {
                        nodes: Type.Array(
                          Type.Object({
                            id: Type.String({
                              description: 'Unique id of the node',
                              examples: ['9a1773c9-0889-40b6-be89-f6504443ac1b'],
                            }),
                            status: Type.Union(
                              [
                                Type.Literal('pending'),
                                Type.Literal('accepted'),
                                Type.Literal('deleted'),
                                Type.Literal('unknown'),
                              ],
                              { description: 'Status of the node' },
                            ),
                          }),
                          { description: 'List of nodeId and associated status' },
                        ),
                      },
                      { description: 'List of nodeId and associated status' },
                    ),
                    result: Type.Union([Type.Literal('success'), Type.Literal('error')], {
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
      toStandardSchemaV1(
        Type.Object({
          ids: Type.Optional(
            Type.String({
              examples: ['8403353b-42c4-46f5-a08d-bc77a1a0bad9,root'],
              default: 'default',
            }),
          ),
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
                toStandardSchemaV1(
                  Type.Object({
                    action: Type.Literal('nodeDetails', { description: 'The id of the action' }),
                    data: Type.Object(
                      { nodes: Type.Array(NodeFullSchema) },
                      { description: 'Information about the node' },
                    ),
                    result: Type.Union([Type.Literal('success'), Type.Literal('error')], {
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
      toStandardSchemaV1(
        Type.Object({
          nodeId: Type.String({ examples: ['9a1773c9-0889-40b6-be89-f6504443ac1b'] }),
        }),
      ),
    ),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          include: Type.Optional(Type.String({ examples: ['minimal'], default: 'default' })),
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
                toStandardSchemaV1(
                  Type.Object({
                    action: Type.Literal('updateNode', { description: 'The id of the action' }),
                    data: Type.Object(
                      { nodes: Type.Array(NodeFullSchema) },
                      { description: 'Information about the node' },
                    ),
                    result: Type.Union([Type.Literal('success'), Type.Literal('error')], {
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
      toStandardSchemaV1(
        Type.Object({
          nodeId: Type.String({ examples: ['9a1773c9-0889-40b6-be89-f6504443ac1b'] }),
        }),
      ),
    ),
    validator('json', toStandardSchemaV1(NodeSettingsSchema)),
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
                toStandardSchemaV1(
                  Type.Object({
                    action: Type.Literal('deleteNode', { description: 'The id of the action' }),
                    data: Type.Object(
                      { nodes: Type.Array(NodeFullSchema) },
                      { description: 'Information about the node' },
                    ),
                    result: Type.Union([Type.Literal('success'), Type.Literal('error')], {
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
      toStandardSchemaV1(
        Type.Object({
          nodeId: Type.String({ examples: ['9a1773c9-0889-40b6-be89-f6504443ac1b'] }),
        }),
      ),
    ),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          mode: Type.Optional(
            Type.Union([Type.Literal('move'), Type.Literal('erase')], {
              examples: ['move'],
              default: 'move',
            }),
          ),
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
      toStandardSchemaV1(
        Type.Object({
          nodeId: Type.String({ examples: ['9a1773c9-0889-40b6-be89-f6504443ac1b'] }),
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
                toStandardSchemaV1(
                  Type.Object({
                    action: Type.Literal('ReloadAllDatasourcesOneNode', {
                      description: 'The id of the action',
                    }),
                    data: Type.String({
                      examples: [
                        "Data for node '4e3336f9-ace8-44d6-8d07-496ff1631b01', for all configured data sources, is going to be updated",
                      ],
                    }),
                    result: Type.Union([Type.Literal('success'), Type.Literal('error')], {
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
      toStandardSchemaV1(
        Type.Object({
          nodeId: Type.String({ examples: ['9a1773c9-0889-40b6-be89-f6504443ac1b'] }),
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
                toStandardSchemaV1(
                  Type.Object({
                    action: Type.Literal('ReloadOneDatasourceOneNode', {
                      description: 'The id of the action',
                    }),
                    data: Type.String({
                      examples: [
                        "Data for node '4e3336f9-ace8-44d6-8d07-496ff1631b01', for ' test-data-source' data source, is going to be updated",
                      ],
                    }),
                    result: Type.Union([Type.Literal('success'), Type.Literal('error')], {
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
      toStandardSchemaV1(
        Type.Object({
          nodeId: Type.String({ examples: ['9a1773c9-0889-40b6-be89-f6504443ac1b'] }),
          datasourceId: Type.String({ examples: ['test-data-source'] }),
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
                toStandardSchemaV1(
                  Type.Object({
                    action: Type.Literal('nodeInheritedProperties', {
                      description: 'The id of the action',
                    }),
                    data: Type.Array(NodeInheritedPropertiesSchema, {
                      description: 'Information about the node inherited properties',
                    }),
                    result: Type.Union([Type.Literal('success'), Type.Literal('error')], {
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
      toStandardSchemaV1(
        Type.Object({
          nodeId: Type.String({ examples: ['9a1773c9-0889-40b6-be89-f6504443ac1b'] }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
