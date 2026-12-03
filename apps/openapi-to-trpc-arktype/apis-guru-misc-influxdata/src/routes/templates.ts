import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import {
  TemplateApplySchema,
  TemplateExportByIDSchema,
  TemplateExportByNameSchema,
  TemplateSchema,
  TemplateSummarySchema,
} from '../components'

const t = initTRPC.create()

export const templatesRouter = t.router({
  postTemplatesApply: t.procedure
    .input(TemplateApplySchema)
    .output(TemplateSummarySchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postTemplatesExport: t.procedure
    .input(type(TemplateExportByIDSchema).or(TemplateExportByNameSchema))
    .output(TemplateSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
