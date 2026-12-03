import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import { BgpSessionSchema } from '../components'

const t = initTRPC.create()

export const bgpRouter = t.router({
  getBgpSessionsId: t.procedure
    .input(type({ id: 'string.uuid', 'include?': 'string[]' }))
    .output(BgpSessionSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putBgpSessionsId: t.procedure.input(type({ id: 'string.uuid', body: 'boolean' })).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  deleteBgpSessionsId: t.procedure.input(type({ id: 'string.uuid' })).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
})
