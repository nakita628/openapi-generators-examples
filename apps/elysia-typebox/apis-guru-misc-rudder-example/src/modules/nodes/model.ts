import { t, type UnwrapSchema } from 'elysia'
import { NodeFullSchema, NodeInheritedPropertiesSchema } from '../../components/schemas'

export const NodesModel = {
  listAcceptedNodesQuery: t.Object({
    include: t.Optional(t.String({ example: 'minimal', default: 'default' })),
    query: t.Optional(
      t.ObjectString({
        composition: t.Optional(
          t.UnionEnum(['and', 'or'], {
            example: 'and',
            description: 'Boolean operator to use between each  `where` criteria.',
            default: 'and',
          }),
        ),
        select: t.Optional(
          t.String({
            description:
              'What kind of data we want to include. Here we can get policy servers/relay by setting `nodeAndPolicyServer`. Only used if `where` is defined.',
            default: 'node',
          }),
        ),
        where: t.Optional(
          t.Array(
            t.Object({
              attribute: t.Optional(
                t.String({ example: 'OS', description: 'Attribute to compare' }),
              ),
              comparator: t.Optional(t.String({ example: 'eq', description: 'Comparator to use' })),
              objectType: t.Optional(
                t.String({ example: 'node', description: 'Type of the object' }),
              ),
              value: t.Optional(
                t.String({ example: 'Linux', description: 'Value to compare against' }),
              ),
            }),
            { description: 'List of criteria' },
          ),
        ),
      }),
    ),
    where: t.Optional(
      t.ArrayString(
        t.Object({
          attribute: t.Optional(t.String({ example: 'OS', description: 'Attribute to compare' })),
          comparator: t.Optional(t.String({ example: 'eq', description: 'Comparator to use' })),
          objectType: t.Optional(t.String({ example: 'node', description: 'Type of the object' })),
          value: t.Optional(
            t.String({ example: 'Linux', description: 'Value to compare against' }),
          ),
        }),
        { description: 'List of criteria' },
      ),
    ),
    composition: t.Optional(t.UnionEnum(['and', 'or'], { example: 'and', default: 'and' })),
    select: t.Optional(t.String({ default: 'node' })),
  }),
  listAcceptedNodesResponse200: t.Object({
    action: t.Literal('listAcceptedNodes', { description: 'The id of the action' }),
    data: t.Object(
      { nodes: t.Array(NodeFullSchema) },
      { description: 'Information about the nodes' },
    ),
    result: t.UnionEnum(['success', 'error'], {
      description: 'Result of the request',
      default: undefined,
    }),
  }),
  createNodesResponse200: t.Object({
    action: t.Literal('createNode', { description: 'The id of the action' }),
    data: t.Object({
      created: t.Array(
        t.String({
          example: '378740d3-c4a9-4474-8485-478e7e52db52',
          description: 'created nodes ID',
        }),
      ),
      failed: t.Array(t.String({ description: 'failed nodes ID' })),
    }),
    result: t.UnionEnum(['success', 'error'], {
      description: 'Result of the request',
      default: undefined,
    }),
  }),
  applyPolicyAllNodesResponse200: t.Object({
    action: t.Literal('applyPolicyAllNodes', { description: 'The id of the action' }),
    data: t.Array(
      t.Object({
        hostname: t.Optional(
          t.String({ example: 'node.example.com', description: 'Node hostname' }),
        ),
        id: t.Optional(
          t.String({
            example: '249e14ac-2418-457c-a27d-1650907b13c7',
            description: 'Rudder id of the node',
          }),
        ),
        result: t.Optional(
          t.String({ example: 'Started', description: 'Result or policy application trigger' }),
        ),
      }),
    ),
    result: t.UnionEnum(['success', 'error'], {
      description: 'Result of the request',
      default: undefined,
    }),
  }),
  listPendingNodesQuery: t.Object({
    include: t.Optional(t.String({ example: 'minimal', default: 'default' })),
    query: t.Optional(
      t.ObjectString({
        composition: t.Optional(
          t.UnionEnum(['and', 'or'], {
            example: 'and',
            description: 'Boolean operator to use between each  `where` criteria.',
            default: 'and',
          }),
        ),
        select: t.Optional(
          t.String({
            description:
              'What kind of data we want to include. Here we can get policy servers/relay by setting `nodeAndPolicyServer`. Only used if `where` is defined.',
            default: 'node',
          }),
        ),
        where: t.Optional(
          t.Array(
            t.Object({
              attribute: t.Optional(
                t.String({ example: 'OS', description: 'Attribute to compare' }),
              ),
              comparator: t.Optional(t.String({ example: 'eq', description: 'Comparator to use' })),
              objectType: t.Optional(
                t.String({ example: 'node', description: 'Type of the object' }),
              ),
              value: t.Optional(
                t.String({ example: 'Linux', description: 'Value to compare against' }),
              ),
            }),
            { description: 'List of criteria' },
          ),
        ),
      }),
    ),
    where: t.Optional(
      t.ArrayString(
        t.Object({
          attribute: t.Optional(t.String({ example: 'OS', description: 'Attribute to compare' })),
          comparator: t.Optional(t.String({ example: 'eq', description: 'Comparator to use' })),
          objectType: t.Optional(t.String({ example: 'node', description: 'Type of the object' })),
          value: t.Optional(
            t.String({ example: 'Linux', description: 'Value to compare against' }),
          ),
        }),
        { description: 'List of criteria' },
      ),
    ),
    composition: t.Optional(t.UnionEnum(['and', 'or'], { example: 'and', default: 'and' })),
    select: t.Optional(t.String({ default: 'node' })),
  }),
  listPendingNodesResponse200: t.Object({
    action: t.Literal('listPendingNodes', { description: 'The id of the action' }),
    data: t.Object(
      { nodes: t.Array(NodeFullSchema) },
      { description: 'Information about the nodes' },
    ),
    result: t.UnionEnum(['success', 'error'], {
      description: 'Result of the request',
      default: undefined,
    }),
  }),
  changePendingNodeStatusParams: t.Object({
    nodeId: t.String({ example: '9a1773c9-0889-40b6-be89-f6504443ac1b' }),
  }),
  changePendingNodeStatusBody: t.Object({
    status: t.Optional(
      t.UnionEnum(['accepted', 'refused'], {
        example: 'accepted',
        description: 'New status of the pending node',
        default: undefined,
      }),
    ),
  }),
  changePendingNodeStatusResponse200: t.Object({
    action: t.Literal('changePendingNodeStatus', { description: 'The id of the action' }),
    data: t.Object(
      { nodes: t.Array(NodeFullSchema) },
      { description: 'Information about the node' },
    ),
    result: t.UnionEnum(['success', 'error'], {
      description: 'Result of the request',
      default: undefined,
    }),
  }),
  getNodesStatusQuery: t.Object({
    ids: t.String({ example: '8403353b-42c4-46f5-a08d-bc77a1a0bad9,root', default: 'default' }),
  }),
  getNodesStatusResponse200: t.Object({
    action: t.Literal('getNodesStatus', { description: 'The id of the action' }),
    data: t.Object(
      {
        nodes: t.Array(
          t.Object({
            id: t.String({
              example: '9a1773c9-0889-40b6-be89-f6504443ac1b',
              description: 'Unique id of the node',
            }),
            status: t.UnionEnum(['pending', 'accepted', 'deleted', 'unknown'], {
              description: 'Status of the node',
              default: undefined,
            }),
          }),
          { description: 'List of nodeId and associated status' },
        ),
      },
      { description: 'List of nodeId and associated status' },
    ),
    result: t.UnionEnum(['success', 'error'], {
      description: 'Result of the request',
      default: undefined,
    }),
  }),
  nodeDetailsParams: t.Object({
    nodeId: t.String({ example: '9a1773c9-0889-40b6-be89-f6504443ac1b' }),
  }),
  nodeDetailsQuery: t.Object({
    include: t.Optional(t.String({ example: 'minimal', default: 'default' })),
  }),
  nodeDetailsResponse200: t.Object({
    action: t.Literal('nodeDetails', { description: 'The id of the action' }),
    data: t.Object(
      { nodes: t.Array(NodeFullSchema) },
      { description: 'Information about the node' },
    ),
    result: t.UnionEnum(['success', 'error'], {
      description: 'Result of the request',
      default: undefined,
    }),
  }),
  updateNodeParams: t.Object({
    nodeId: t.String({ example: '9a1773c9-0889-40b6-be89-f6504443ac1b' }),
  }),
  updateNodeResponse200: t.Object({
    action: t.Literal('updateNode', { description: 'The id of the action' }),
    data: t.Object(
      { nodes: t.Array(NodeFullSchema) },
      { description: 'Information about the node' },
    ),
    result: t.UnionEnum(['success', 'error'], {
      description: 'Result of the request',
      default: undefined,
    }),
  }),
  deleteNodeParams: t.Object({
    nodeId: t.String({ example: '9a1773c9-0889-40b6-be89-f6504443ac1b' }),
  }),
  deleteNodeQuery: t.Object({
    mode: t.Optional(t.UnionEnum(['move', 'erase'], { example: 'move', default: 'move' })),
  }),
  deleteNodeResponse200: t.Object({
    action: t.Literal('deleteNode', { description: 'The id of the action' }),
    data: t.Object(
      { nodes: t.Array(NodeFullSchema) },
      { description: 'Information about the node' },
    ),
    result: t.UnionEnum(['success', 'error'], {
      description: 'Result of the request',
      default: undefined,
    }),
  }),
  applyNodeParams: t.Object({
    nodeId: t.String({ example: '9a1773c9-0889-40b6-be89-f6504443ac1b' }),
  }),
  ReloadAllDatasourcesOneNodeParams: t.Object({
    nodeId: t.String({ example: '9a1773c9-0889-40b6-be89-f6504443ac1b' }),
  }),
  ReloadAllDatasourcesOneNodeResponse200: t.Object({
    action: t.Literal('ReloadAllDatasourcesOneNode', { description: 'The id of the action' }),
    data: t.String({
      example:
        "Data for node '4e3336f9-ace8-44d6-8d07-496ff1631b01', for all configured data sources, is going to be updated",
    }),
    result: t.UnionEnum(['success', 'error'], {
      description: 'Result of the request',
      default: undefined,
    }),
  }),
  ReloadOneDatasourceOneNodeParams: t.Object({
    nodeId: t.String({ example: '9a1773c9-0889-40b6-be89-f6504443ac1b' }),
    datasourceId: t.String({ example: 'test-data-source' }),
  }),
  ReloadOneDatasourceOneNodeResponse200: t.Object({
    action: t.Literal('ReloadOneDatasourceOneNode', { description: 'The id of the action' }),
    data: t.String({
      example:
        "Data for node '4e3336f9-ace8-44d6-8d07-496ff1631b01', for ' test-data-source' data source, is going to be updated",
    }),
    result: t.UnionEnum(['success', 'error'], {
      description: 'Result of the request',
      default: undefined,
    }),
  }),
  nodeInheritedPropertiesParams: t.Object({
    nodeId: t.String({ example: '9a1773c9-0889-40b6-be89-f6504443ac1b' }),
  }),
  nodeInheritedPropertiesResponse200: t.Object({
    action: t.Literal('nodeInheritedProperties', { description: 'The id of the action' }),
    data: t.Array(NodeInheritedPropertiesSchema, {
      description: 'Information about the node inherited properties',
    }),
    result: t.UnionEnum(['success', 'error'], {
      description: 'Result of the request',
      default: undefined,
    }),
  }),
} as const

export type NodesModel = { [k in keyof typeof NodesModel]: UnwrapSchema<(typeof NodesModel)[k]> }
