import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import { FileSchema } from '../components'

const t = initTRPC.create()

export const sharedItemsRouter = t.router({
  getSharedItems: t.procedure
    .input(type({ 'fields?': 'string[]' }))
    .output(FileSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
