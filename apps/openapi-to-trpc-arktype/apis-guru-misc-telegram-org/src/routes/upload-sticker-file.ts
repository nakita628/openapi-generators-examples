import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import { FileSchema } from '../components'

const t = initTRPC.create()

export const uploadStickerFileRouter = t.router({
  postUploadStickerFile: t.procedure
    .output(type({ ok: 'boolean', result: FileSchema }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
