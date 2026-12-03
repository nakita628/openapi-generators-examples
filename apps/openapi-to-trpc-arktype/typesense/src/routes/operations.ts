import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import { SchemaChangeStatusSchema, SuccessStatusSchema } from '../components'

const t = initTRPC.create()

export const operationsRouter = t.router({
  getOperationsSchemaChanges: t.procedure
    .output(type(SchemaChangeStatusSchema).array())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postOperationsSnapshot: t.procedure
    .input(type({ snapshot_path: 'string' }))
    .output(SuccessStatusSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postOperationsVote: t.procedure.output(SuccessStatusSchema).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postOperationsCacheClear: t.procedure.output(SuccessStatusSchema).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postOperationsDbCompact: t.procedure.output(SuccessStatusSchema).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
})
