import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'

const t = initTRPC.create()

export const spriteRouter = t.router({
  getSpriteSourceIdsJson: t.procedure.input(type({ source_ids: 'string' })).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getSpriteSourceIdsPng: t.procedure.input(type({ source_ids: 'string' })).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
})
