import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import { NodeDetailSchema, NodeSandboxesSchema, NodeSchema, NodeStatusSchema } from '../components'

const t = initTRPC.create()

export const nodesRouter = t.router({
  getNodes: t.procedure
    .input(type({ 'clusterID?': 'string.uuid' }))
    .output(type(NodeSchema).array())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getNodesNodeID: t.procedure
    .input(type({ nodeID: 'string', 'clusterID?': 'string.uuid' }))
    .output(NodeDetailSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postNodesNodeID: t.procedure
    .input(
      type({
        nodeID: 'string',
        'clusterID?': type('string.uuid').describe('Identifier of the cluster'),
        status: NodeStatusSchema,
        'owner?': type('string')
          .and(/^[a-z0-9]([a-z0-9-]*[a-z0-9])?$/)
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 63 || ctx.mustBe('at most 63 characters'))
          .describe('Owner of a standby override; required to release a standby that carries one'),
        'force?': type('boolean').describe(
          'Apply the status and owner regardless of the recorded owner',
        ),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getNodesNodeIDSandboxes: t.procedure
    .input(type({ nodeID: 'string', 'clusterID?': 'string.uuid' }))
    .output(NodeSandboxesSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
