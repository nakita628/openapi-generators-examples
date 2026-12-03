import { t, type UnwrapSchema } from 'elysia'
import { TemplateSchema } from '../../components/schemas'

export const TemplatesModel = {
  getTemplatesQuery: t.Object({ no_body: t.Boolean() }),
  getTemplatesResponse200: t.Object({ data: t.Optional(t.Array(TemplateSchema)) }),
  createTemplateResponse200: t.Object({ data: t.Optional(TemplateSchema) }),
  getTemplateByIdParams: t.Object({ id: t.Integer({ maximum: 9007199254740991 }) }),
  getTemplateByIdQuery: t.Object({ no_body: t.Optional(t.Boolean()) }),
  getTemplateByIdResponse200: t.Object({ data: t.Optional(TemplateSchema) }),
  updateTemplateByIdParams: t.Object({ id: t.Integer({ maximum: 9007199254740991 }) }),
  updateTemplateByIdResponse200: t.Object({ data: t.Optional(TemplateSchema) }),
  deleteTemplateByIdParams: t.Object({ id: t.Integer({ maximum: 9007199254740991 }) }),
  deleteTemplateByIdResponse200: t.Object({ data: t.Optional(t.Boolean()) }),
  previewTemplateBody: t.Object({
    template_type: t.Optional(t.String({ description: 'type of template' })),
    body: t.Optional(t.String({ description: 'template body' })),
  }),
  previewTemplateByIdParams: t.Object({ id: t.Integer({ maximum: 9007199254740991 }) }),
  previewTemplateByIdBody: t.Object({
    template_type: t.Optional(t.String({ description: 'type of template' })),
    body: t.Optional(t.String({ description: 'template body' })),
  }),
  setDefaultTemplateByIdParams: t.Object({ id: t.Integer({ maximum: 9007199254740991 }) }),
} as const

export type TemplatesModel = {
  [k in keyof typeof TemplatesModel]: UnwrapSchema<(typeof TemplatesModel)[k]>
}
