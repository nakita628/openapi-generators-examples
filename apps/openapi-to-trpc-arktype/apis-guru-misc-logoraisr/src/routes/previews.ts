import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import { PreviewResponseSchema } from '../components'

const t = initTRPC.create()

export const previewsRouter = t.router({
  getPreviewsFileId: t.procedure
    .input(type({ file_id: 'string' }))
    .output(PreviewResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
