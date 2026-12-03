import { initTRPC, TRPCError } from '@trpc/server'
import { ApiResponseSuccessSchema, LibreOfficeConvertRequestSchema } from '../components'

const t = initTRPC.create()

export const libreofficeRouter = t.router({
  postLibreofficeConvert: t.procedure
    .input(LibreOfficeConvertRequestSchema)
    .output(ApiResponseSuccessSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
