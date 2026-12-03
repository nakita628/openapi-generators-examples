import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import { DeleteResourceShareResponseSchema } from '../components'

const t = initTRPC.create()

export const deleteresourceshareResourceShareArnRouter = t.router({
  deleteDeleteresourceshareResourceShareArn: t.procedure
    .input(type({ resourceShareArn: 'string', 'clientToken?': 'string' }))
    .output(DeleteResourceShareResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
