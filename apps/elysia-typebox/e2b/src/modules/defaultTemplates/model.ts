import { t, type UnwrapSchema } from 'elysia'
import { TemplateSchema } from '../../components/schemas'

export const DefaultTemplatesModel = {
  getDefaultTemplatesResponse200: t.Array(TemplateSchema),
} as const

export type DefaultTemplatesModel = {
  [k in keyof typeof DefaultTemplatesModel]: UnwrapSchema<(typeof DefaultTemplatesModel)[k]>
}
