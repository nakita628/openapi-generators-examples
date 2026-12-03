import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import {
  ContinuousProjectDocumentSchema,
  DocumentListSchema,
  DocumentSubjectsSchema,
  ListOrderTypeSchema,
  OperationStatusSchema,
  ProgressSchema,
  RegeneratePreviewResponseSchema,
} from '../components'

const t = initTRPC.create()

export const documentsRouter = t.router({
  getDocuments: t.procedure
    .input(
      type({
        'recent?': 'boolean',
        'search?': 'string',
        'type_filter?':
          "'ALL' | 'TEXT_DOCUMENTS' | 'PRESENTATIONS' | 'SPREADSHEETS' | 'PDFS' | 'IMAGES' | 'SUBTITLES' | 'DESIGNS' | 'LOCALIZATION' | 'WEB' | 'STYLE_GUIDES' | 'GLOSSARIES'",
        'language_code?': 'string',
        'page?': type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        'per_page?': type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        'order_by?': "'id' | 'updated_at' | 'created_at' | 'name'",
        'order_type?': ListOrderTypeSchema,
        'with[]?': type("'preview' | 'editors'").array(),
      }),
    )
    .output(DocumentListSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDocumentsSubjects: t.procedure.output(type(DocumentSubjectsSchema).array()).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getDocumentsDocumentId: t.procedure
    .input(type({ documentId: 'string' }))
    .output(ContinuousProjectDocumentSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDocumentsDocumentIdProgress: t.procedure
    .input(type({ documentId: 'number' }))
    .output(ProgressSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDocumentsDocumentIdRegeneratePreview: t.procedure
    .input(
      type({
        documentId: type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
      }),
    )
    .output(RegeneratePreviewResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDocumentsDocumentIdSimilars: t.procedure
    .input(
      type({
        documentId: type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        'per_page?': type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        'with[]?': type("'preview' | 'editors'").array(),
      }),
    )
    .output(DocumentListSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDocumentsDocumentIdUseAsDraft: t.procedure
    .input(
      type({
        documentId: type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        'fromFileId?': 'number',
        'fromManualTranslationFileId?': 'number',
        'toManualTranslationFileId?': 'number',
      }),
    )
    .output(OperationStatusSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDocumentsDocumentIdUseAsRegular: t.procedure
    .input(
      type({
        documentId: type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        'allowOriginalFilePreview?': 'boolean',
        'allowReviewInManualEditor?': 'boolean',
        'disableInvitations?': 'boolean',
        'fromManualTranslationFileId?': 'number',
        'hideNumbers?': 'boolean',
        'recreate?': 'boolean',
      }),
    )
    .output(OperationStatusSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
