import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import {
  BusinessCardRecognitionResultSchema,
  FormRecognitionResultSchema,
  GetPageAngleResultSchema,
  ImageToLinesWithLocationResultSchema,
  ImageToTextResponseSchema,
  ImageToWordsWithLocationResultSchema,
  PdfToLinesWithLocationResultSchema,
  PdfToTextResponseSchema,
  PdfToWordsWithLocationResultSchema,
  PhotoToWordsWithLocationResultSchema,
  ReceiptRecognitionResultSchema,
} from '../components'

const t = initTRPC.create()

export const ocrRouter = t.router({
  postOcrImageToLinesWithLocation: t.procedure
    .output(Schema.toStandardSchemaV1(ImageToLinesWithLocationResultSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postOcrImageToWordsWithLocation: t.procedure
    .output(Schema.toStandardSchemaV1(ImageToWordsWithLocationResultSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postOcrImageToText: t.procedure
    .output(Schema.toStandardSchemaV1(ImageToTextResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postOcrPdfToLinesWithLocation: t.procedure
    .output(Schema.toStandardSchemaV1(PdfToLinesWithLocationResultSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postOcrPdfToWordsWithLocation: t.procedure
    .output(Schema.toStandardSchemaV1(PdfToWordsWithLocationResultSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postOcrPdfToText: t.procedure
    .output(Schema.toStandardSchemaV1(PdfToTextResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postOcrPhotoRecognizeBusinessCard: t.procedure
    .output(Schema.toStandardSchemaV1(BusinessCardRecognitionResultSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postOcrPhotoRecognizeForm: t.procedure
    .output(Schema.toStandardSchemaV1(FormRecognitionResultSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postOcrPhotoRecognizeFormAdvanced: t.procedure
    .output(Schema.toStandardSchemaV1(FormRecognitionResultSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postOcrPhotoRecognizeReceipt: t.procedure
    .output(Schema.toStandardSchemaV1(ReceiptRecognitionResultSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postOcrPhotoToWordsWithLocation: t.procedure
    .output(Schema.toStandardSchemaV1(PhotoToWordsWithLocationResultSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postOcrPhotoToText: t.procedure
    .output(Schema.toStandardSchemaV1(ImageToTextResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postOcrPreprocessingImageBinarize: t.procedure
    .output(Schema.toStandardSchemaV1(Schema.String))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postOcrPreprocessingImageBinarizeAdvanced: t.procedure
    .output(Schema.toStandardSchemaV1(Schema.String))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postOcrPreprocessingImageGetPageAngle: t.procedure
    .output(Schema.toStandardSchemaV1(GetPageAngleResultSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postOcrPreprocessingImageUnrotate: t.procedure
    .output(Schema.toStandardSchemaV1(Schema.String))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postOcrPreprocessingImageUnrotateAdvanced: t.procedure
    .output(Schema.toStandardSchemaV1(Schema.String))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postOcrPreprocessingImageUnskew: t.procedure
    .output(Schema.toStandardSchemaV1(Schema.String))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postOcrReceiptsPhotoToCsv: t.procedure
    .output(Schema.toStandardSchemaV1(Schema.Struct({})))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
