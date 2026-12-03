import { initTRPC, TRPCError } from '@trpc/server'
import { Effect, Schema } from 'effect'
import {
  DocumentTypeModelGetSchema,
  DocumentTypeModelSchema,
  FormatModelGetSchema,
  FormatModelPostSchema,
  LabelModelSchema,
  SectionModelSchema,
  TableModelSchema,
  TagFieldModelGetSchema,
} from '../components'

const t = initTRPC.create()

export const formatsRouter = t.router({
  getFormats: t.procedure.query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postFormats: t.procedure.input(Schema.toStandardSchemaV1(FormatModelPostSchema)).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getFormatsDocumentTypes: t.procedure
    .output(Schema.toStandardSchemaV1(DocumentTypeModelGetSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getFormatsFormatId: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ format_id: Schema.String })))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteFormatsFormatId: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ format_id: Schema.String })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchFormatsFormatId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          format_id: Schema.String,
          display_name: Schema.optionalKey(Schema.String),
          document_types: Schema.optionalKey(Schema.Array(DocumentTypeModelSchema)),
          labels: Schema.optionalKey(Schema.Array(LabelModelSchema)),
          name: Schema.optionalKey(Schema.String),
          separators: Schema.Array(SectionModelSchema).pipe(
            Schema.withDecodingDefault(Effect.succeed([])),
          ),
          table_types: Schema.optionalKey(Schema.Array(TableModelSchema)),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(FormatModelGetSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getFormatsScopeTagFields: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ scope: Schema.String })))
    .output(Schema.toStandardSchemaV1(TagFieldModelGetSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
