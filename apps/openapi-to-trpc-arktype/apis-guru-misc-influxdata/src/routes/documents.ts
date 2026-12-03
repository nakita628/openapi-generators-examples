import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import {
  DocumentCreateSchema,
  DocumentMetaSchema,
  DocumentSchema,
  DocumentsSchema,
  LabelResponseSchema,
  LabelsResponseSchema,
} from '../components'

const t = initTRPC.create()

export const documentsRouter = t.router({
  getDocumentsTemplates: t.procedure
    .input(type({ 'org?': 'string', 'orgID?': 'string' }))
    .output(DocumentsSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDocumentsTemplates: t.procedure
    .input(DocumentCreateSchema)
    .output(DocumentSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDocumentsTemplatesTemplateID: t.procedure
    .input(type({ templateID: 'string' }))
    .output(DocumentSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putDocumentsTemplatesTemplateID: t.procedure
    .input(type({ templateID: 'string', 'content?': type({}), 'meta?': DocumentMetaSchema }))
    .output(DocumentSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteDocumentsTemplatesTemplateID: t.procedure
    .input(type({ templateID: 'string' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDocumentsTemplatesTemplateIDLabels: t.procedure
    .input(type({ templateID: 'string' }))
    .output(LabelsResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDocumentsTemplatesTemplateIDLabels: t.procedure
    .input(type({ templateID: 'string', 'labelID?': 'string' }))
    .output(LabelResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteDocumentsTemplatesTemplateIDLabelsLabelID: t.procedure
    .input(type({ templateID: 'string', labelID: 'string' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
