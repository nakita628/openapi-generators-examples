import { initTRPC, TRPCError } from '@trpc/server'
import { AnchoreImageListSchema } from '../components'

const t = initTRPC.create()

export const importRouter = t.router({
  postImportImages: t.procedure.output(AnchoreImageListSchema).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
})
