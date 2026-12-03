import { t, type UnwrapSchema } from 'elysia'
import { TemplateExportByIDSchema, TemplateExportByNameSchema } from '../../components/schemas'

export const TemplatesModel = {
  ExportTemplateBody: t.Union([TemplateExportByIDSchema, TemplateExportByNameSchema]),
} as const

export type TemplatesModel = {
  [k in keyof typeof TemplatesModel]: UnwrapSchema<(typeof TemplatesModel)[k]>
}
