import { t, type UnwrapSchema } from 'elysia'

export const FormatsModel = {
  get_formats_doc_types_resourceHeaders: t.Object({ 'x-fields': t.Optional(t.String()) }),
  get_format_resourceParams: t.Object({ format_id: t.String() }),
  delete_format_resourceParams: t.Object({ format_id: t.String() }),
  patch_format_resourceParams: t.Object({ format_id: t.String() }),
  patch_format_resourceHeaders: t.Object({ 'x-fields': t.Optional(t.String()) }),
  get_format_tag_fields_resourceParams: t.Object({ format_id: t.String() }),
  get_format_tag_fields_resourceHeaders: t.Object({ 'x-fields': t.Optional(t.String()) }),
} as const

export type FormatsModel = {
  [k in keyof typeof FormatsModel]: UnwrapSchema<(typeof FormatsModel)[k]>
}
