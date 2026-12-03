import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'

const t = initTRPC.create()

export const sdfSpriteRouter = t.router({
  getSdfSpriteSourceIdsJson: t.procedure.input(type({ source_ids: 'string' })).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getSdfSpriteSourceIdsPng: t.procedure.input(type({ source_ids: 'string' })).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
})
