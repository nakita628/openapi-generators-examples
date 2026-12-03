import { t, type UnwrapSchema } from 'elysia'
import {
  TemplateExportByIDSchema,
  TemplateExportByNameSchema,
  TemplateSummarySchema,
} from '../../components/schemas'

export const TemplatesModel = {
  ApplyTemplateResponse422: t.Intersect([
    TemplateSummarySchema,
    t.Object({ message: t.String(), code: t.String() }),
  ]),
  ExportTemplateBody: t.Union([TemplateExportByIDSchema, TemplateExportByNameSchema]),
} as const

export type TemplatesModel = {
  [k in keyof typeof TemplatesModel]: UnwrapSchema<(typeof TemplatesModel)[k]>
}
