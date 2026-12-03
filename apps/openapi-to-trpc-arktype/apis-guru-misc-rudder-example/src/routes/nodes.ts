import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import {
  AgentKeySchema,
  NodeAddSchema,
  NodeFullSchema,
  NodeInheritedPropertiesSchema,
} from '../components'

const t = initTRPC.create()

export const nodesRouter = t.router({
  getNodes: t.procedure
    .input(type({ 'include?': 'string', 'composition?': "'and' | 'or'", 'select?': 'string' }))
    .output(
      type({
        action: type("'listAcceptedNodes'").describe('The id of the action'),
        data: type({ nodes: type(NodeFullSchema).array() }).describe('Information about the nodes'),
        result: type("'success' | 'error'").describe('Result of the request'),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putNodes: t.procedure
    .input(NodeAddSchema)
    .output(
      type({
        action: type("'createNode'").describe('The id of the action'),
        data: type({
          created: type(type('string').describe('created nodes ID')).array(),
          failed: type(type('string').describe('failed nodes ID')).array(),
        }),
        result: type("'success' | 'error'").describe('Result of the request'),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postNodesApplyPolicy: t.procedure
    .output(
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
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getNodesPending: t.procedure
    .input(type({ 'include?': 'string', 'composition?': "'and' | 'or'", 'select?': 'string' }))
    .output(
      type({
        action: type("'listPendingNodes'").describe('The id of the action'),
        data: type({ nodes: type(NodeFullSchema).array() }).describe('Information about the nodes'),
        result: type("'success' | 'error'").describe('Result of the request'),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postNodesPendingNodeId: t.procedure
    .input(
      type({
        nodeId: 'string',
        'status?': type("'accepted' | 'refused'").describe('New status of the pending node'),
      }),
    )
    .output(
      type({
        action: type("'changePendingNodeStatus'").describe('The id of the action'),
        data: type({ nodes: type(NodeFullSchema).array() }).describe('Information about the node'),
        result: type("'success' | 'error'").describe('Result of the request'),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getNodesStatus: t.procedure
    .input(type({ ids: 'string' }))
    .output(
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
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getNodesNodeId: t.procedure
    .input(type({ nodeId: 'string', 'include?': 'string' }))
    .output(
      type({
        action: type("'nodeDetails'").describe('The id of the action'),
        data: type({ nodes: type(NodeFullSchema).array() }).describe('Information about the node'),
        result: type("'success' | 'error'").describe('Result of the request'),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postNodesNodeId: t.procedure
    .input(
      type({
        nodeId: 'string',
        'agentKey?': AgentKeySchema,
        'policyMode?': type("'audit' | 'enforce' | 'default'").describe(
          'In which mode the node will apply its configuration policy. Use `default` to use the global mode.',
        ),
        'properties?': type(
          type({
            name: type('string').describe('Property name'),
            value: type('unknown').describe('Property value (can be a string or JSON object)'),
          }),
        ).array(),
        'state?': type(
          "'enabled' | 'ignored' | 'empty-policies' | 'initializing' | 'preparing-eol'",
        ).describe(
          'The node life cycle state. See [dedicated doc](https://docs.rudder.io/reference/current/usage/advanced_node_management.html#node-lifecycle) for more information.',
        ),
      }),
    )
    .output(
      type({
        action: type("'updateNode'").describe('The id of the action'),
        data: type({ nodes: type(NodeFullSchema).array() }).describe('Information about the node'),
        result: type("'success' | 'error'").describe('Result of the request'),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteNodesNodeId: t.procedure
    .input(type({ nodeId: 'string', 'mode?': "'move' | 'erase'" }))
    .output(
      type({
        action: type("'deleteNode'").describe('The id of the action'),
        data: type({ nodes: type(NodeFullSchema).array() }).describe('Information about the node'),
        result: type("'success' | 'error'").describe('Result of the request'),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postNodesNodeIdApplyPolicy: t.procedure.input(type({ nodeId: 'string' })).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postNodesNodeIdFetchData: t.procedure
    .input(type({ nodeId: 'string' }))
    .output(
      type({
        action: type("'ReloadAllDatasourcesOneNode'").describe('The id of the action'),
        data: 'string',
        result: type("'success' | 'error'").describe('Result of the request'),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postNodesNodeIdFetchDataDatasourceId: t.procedure
    .input(type({ nodeId: 'string', datasourceId: 'string' }))
    .output(
      type({
        action: type("'ReloadOneDatasourceOneNode'").describe('The id of the action'),
        data: 'string',
        result: type("'success' | 'error'").describe('Result of the request'),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getNodesNodeIdInheritedProperties: t.procedure
    .input(type({ nodeId: 'string' }))
    .output(
      type({
        action: type("'nodeInheritedProperties'").describe('The id of the action'),
        data: type(NodeInheritedPropertiesSchema)
          .array()
          .describe('Information about the node inherited properties'),
        result: type("'success' | 'error'").describe('Result of the request'),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
