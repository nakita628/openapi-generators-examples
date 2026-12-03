import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { ApiResponseSuccessSchema, LibreOfficeConvertRequestSchema } from '../components'

const t = initTRPC.create()

export const libreofficeRouter = t.router({
  postLibreofficeConvert: t.procedure
    .input(Schema.toStandardSchemaV1(LibreOfficeConvertRequestSchema))
    .output(Schema.toStandardSchemaV1(ApiResponseSuccessSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
