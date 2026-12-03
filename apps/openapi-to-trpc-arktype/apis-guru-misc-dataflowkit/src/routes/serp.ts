import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import { SerprequestSchema } from '../components'

const t = initTRPC.create()

export const serpRouter = t.router({
  postSerp: t.procedure
    .input(SerprequestSchema)
    .output(type({}))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
