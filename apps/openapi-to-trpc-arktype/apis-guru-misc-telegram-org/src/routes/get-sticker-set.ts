import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import { StickerSetSchema } from '../components'

const t = initTRPC.create()

export const getStickerSetRouter = t.router({
  postGetStickerSet: t.procedure
    .input(type({ name: type('string').describe('Name of the sticker set') }))
    .output(type({ ok: 'boolean', result: StickerSetSchema }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
