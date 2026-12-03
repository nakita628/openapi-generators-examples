import { t, type UnwrapSchema } from 'elysia'

export const TemplatesModel = {
  listQuery: t.Object({
    limit: t.Optional(t.Integer({ minimum: 1, maximum: 1000, title: 'Limit', default: 100 })),
    offset: t.Optional(
      t.Integer({ minimum: 0, maximum: 9007199254740991, title: 'Offset', default: 0 }),
    ),
  }),
  createBody: t.Form({ file: t.File({ title: 'File' }) }, { title: 'Body_create' }),
  getParams: t.Object({ id: t.String({ title: 'Id' }) }),
  updateParams: t.Object({ id: t.String({ title: 'Id' }) }),
  delete__templates__id__deleteParams: t.Object({ id: t.String({ title: 'Id' }) }),
  get_file_templates__id__file_getParams: t.Object({ id: t.String({ title: 'Id' }) }),
  fillParams: t.Object({ id: t.String({ title: 'Id' }) }),
  fillResponse200: t.Unknown(),
} as const

export type TemplatesModel = {
  [k in keyof typeof TemplatesModel]: UnwrapSchema<(typeof TemplatesModel)[k]>
}
