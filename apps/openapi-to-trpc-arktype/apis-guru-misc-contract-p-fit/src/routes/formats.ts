import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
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
  postFormats: t.procedure.input(FormatModelPostSchema).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getFormatsDocumentTypes: t.procedure.output(DocumentTypeModelGetSchema).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getFormatsFormatId: t.procedure.input(type({ format_id: 'string' })).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  deleteFormatsFormatId: t.procedure.input(type({ format_id: 'string' })).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  patchFormatsFormatId: t.procedure
    .input(
      type({
        format_id: 'string',
        'display_name?': 'string',
        'document_types?': type(DocumentTypeModelSchema).array(),
        'labels?': type(LabelModelSchema).array(),
        'name?': 'string',
        'separators?': type(SectionModelSchema).array(),
        'table_types?': type(TableModelSchema).array(),
      }),
    )
    .output(FormatModelGetSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getFormatsScopeTagFields: t.procedure
    .input(type({ scope: 'string' }))
    .output(TagFieldModelGetSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
