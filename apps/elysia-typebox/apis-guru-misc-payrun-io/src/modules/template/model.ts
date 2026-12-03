import { t, type UnwrapSchema } from 'elysia'

export const TemplateModel = {
  GetTemplateModelParams: t.Object({ DtoDataType: t.String() }),
  GetTemplateModelHeaders: t.Object({
    authorization: t.String({ default: 'Auto' }),
    'api-version': t.String({ default: 'default' }),
  }),
  GetTemplateModelResponse200: t.File(),
} as const

export type TemplateModel = {
  [k in keyof typeof TemplateModel]: UnwrapSchema<(typeof TemplateModel)[k]>
}
