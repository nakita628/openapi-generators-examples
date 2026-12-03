import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import { ParserequestSchema } from '../components'

const t = initTRPC.create()

export const parseRouter = t.router({
  postParse: t.procedure
    .input(ParserequestSchema)
    .output(type({}))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
