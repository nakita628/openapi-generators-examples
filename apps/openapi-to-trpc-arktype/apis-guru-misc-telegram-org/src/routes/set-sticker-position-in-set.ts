import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'

const t = initTRPC.create()

export const setStickerPositionInSetRouter = t.router({
  postSetStickerPositionInSet: t.procedure
    .input(
      type({
        position: type('number.integer').describe('New sticker position in the set, zero-based'),
        sticker: type('string').describe('File identifier of the sticker'),
      }),
    )
    .output(type({ ok: 'boolean', result: 'boolean' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
