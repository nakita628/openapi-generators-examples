import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { AnchoreImageListSchema } from '../components'

const t = initTRPC.create()

export const importRouter = t.router({
  postImportImages: t.procedure
    .output(Schema.toStandardSchemaV1(AnchoreImageListSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
