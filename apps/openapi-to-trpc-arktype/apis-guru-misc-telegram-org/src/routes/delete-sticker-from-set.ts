import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'

const t = initTRPC.create()

export const deleteStickerFromSetRouter = t.router({
  postDeleteStickerFromSet: t.procedure
    .input(type({ sticker: type('string').describe('File identifier of the sticker') }))
    .output(type({ ok: 'boolean', result: 'boolean' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
