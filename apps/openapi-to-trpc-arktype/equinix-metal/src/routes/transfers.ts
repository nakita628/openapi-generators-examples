import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import { TransferRequestSchema } from '../components'

const t = initTRPC.create()

export const transfersRouter = t.router({
  getTransfersId: t.procedure
    .input(type({ id: 'string.uuid', 'include?': 'string[]' }))
    .output(TransferRequestSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putTransfersId: t.procedure.input(type({ id: 'string.uuid' })).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  deleteTransfersId: t.procedure.input(type({ id: 'string.uuid' })).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
})
