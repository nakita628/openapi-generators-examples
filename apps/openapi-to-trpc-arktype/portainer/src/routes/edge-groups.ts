import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import {
  EdgegroupsDecoratedEdgeGroupSchema,
  EdgegroupsEdgeGroupCreatePayloadSchema,
  PortainerEdgeGroupSchema,
} from '../components'

const t = initTRPC.create()

export const edgeGroupsRouter = t.router({
  getEdgeGroups: t.procedure.output(type(EdgegroupsDecoratedEdgeGroupSchema).array()).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postEdgeGroups: t.procedure
    .input(EdgegroupsEdgeGroupCreatePayloadSchema)
    .output(PortainerEdgeGroupSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getEdgeGroupsId: t.procedure
    .input(type({ id: 'number.integer' }))
    .output(PortainerEdgeGroupSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putEdgeGroupsId: t.procedure
    .input(
      type({
        id: 'number.integer',
        'Dynamic?': 'boolean',
        'Endpoints?': 'number.integer[]',
        'Name?': 'string',
        'PartialMatch?': 'boolean',
        'TagIDs?': 'number.integer[]',
      }),
    )
    .output(PortainerEdgeGroupSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteEdgeGroupsId: t.procedure.input(type({ id: 'number.integer' })).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
})
