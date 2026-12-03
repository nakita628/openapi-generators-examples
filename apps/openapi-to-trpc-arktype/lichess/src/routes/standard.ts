import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import { TablebaseJsonSchema } from '../components'

const t = initTRPC.create()

export const standardRouter = t.router({
  getStandard: t.procedure
    .input(type({ fen: 'string', 'dtc?': "'never' | 'auxiliary' | 'always'" }))
    .output(TablebaseJsonSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
