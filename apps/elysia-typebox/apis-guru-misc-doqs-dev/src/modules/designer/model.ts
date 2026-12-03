import { t, type UnwrapSchema } from 'elysia'

export const DesignerModel = {
  list_templates_designer_templates__getQuery: t.Object({
    limit: t.Optional(t.Integer({ minimum: 1, maximum: 1000, title: 'Limit', default: 100 })),
    offset: t.Optional(
      t.Integer({ minimum: 0, maximum: 9007199254740991, title: 'Offset', default: 0 }),
    ),
  }),
  list_templates_designer_templates__id__getParams: t.Object({ id: t.String({ title: 'Id' }) }),
  update_template_designer_templates__id__putParams: t.Object({ id: t.String({ title: 'Id' }) }),
  delete_designer_templates__id__deleteParams: t.Object({ id: t.String({ title: 'Id' }) }),
  generate_pdf_designer_templates__id__generate_postParams: t.Object({
    id: t.String({ title: 'Id' }),
  }),
  generate_pdf_designer_templates__id__generate_postResponse200: t.Unknown(),
} as const

export type DesignerModel = {
  [k in keyof typeof DesignerModel]: UnwrapSchema<(typeof DesignerModel)[k]>
}
