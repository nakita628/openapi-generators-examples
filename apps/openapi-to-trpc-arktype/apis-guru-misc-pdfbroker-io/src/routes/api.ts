import { initTRPC, TRPCError } from '@trpc/server'
import {
  FoRequestDtoSchema,
  FoTransformRequestDtoSchema,
  ImageResponseDtoSchema,
  PdfConcatenationRequestDtoSchema,
  PdfResponseDtoSchema,
  PdfToImageRequestDtoSchema,
  PdfWriteStringRequestDtoSchema,
  WkHtmlToPdfRequestDtoSchema,
} from '../components'

const t = initTRPC.create()

export const apiRouter = t.router({
  getApiPdf: t.procedure.query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postApiPdfPdfconcat: t.procedure
    .input(PdfConcatenationRequestDtoSchema)
    .output(PdfResponseDtoSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiPdfPdftoimage: t.procedure
    .input(PdfToImageRequestDtoSchema)
    .output(ImageResponseDtoSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiPdfPdfwritestring: t.procedure
    .input(PdfWriteStringRequestDtoSchema)
    .output(PdfResponseDtoSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiPdfWkhtmltopdf: t.procedure
    .input(WkHtmlToPdfRequestDtoSchema)
    .output(PdfResponseDtoSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiPdfXslfo: t.procedure
    .input(FoRequestDtoSchema)
    .output(PdfResponseDtoSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiPdfXslfowithtransform: t.procedure
    .input(FoTransformRequestDtoSchema)
    .output(PdfResponseDtoSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
