import { t, type UnwrapSchema } from 'elysia'

export const TemplateModel = {
  templateAddUserParams: t.Object({ template_id: t.String() }),
  templateDeleteParams: t.Object({ template_id: t.String() }),
  templateFilesParams: t.Object({ template_id: t.String() }),
  templateFilesQuery: t.Object({
    file_type: t.Optional(t.UnionEnum(['pdf', 'zip'], { default: undefined })),
  }),
  templateFilesAsDataUriParams: t.Object({ template_id: t.String() }),
  templateFilesAsFileUrlParams: t.Object({ template_id: t.String() }),
  templateFilesAsFileUrlQuery: t.Object({
    force_download: t.Optional(t.Integer({ maximum: 9007199254740991, default: 1 })),
  }),
  templateGetParams: t.Object({ template_id: t.String() }),
  templateListQuery: t.Object({
    account_id: t.Optional(t.String()),
    page: t.Optional(t.Integer({ maximum: 9007199254740991, default: 1 })),
    page_size: t.Optional(t.Integer({ minimum: 1, maximum: 100, default: 20 })),
    query: t.Optional(t.String()),
  }),
  templateRemoveUserParams: t.Object({ template_id: t.String() }),
  templateUpdateFilesParams: t.Object({ template_id: t.String() }),
} as const

export type TemplateModel = {
  [k in keyof typeof TemplateModel]: UnwrapSchema<(typeof TemplateModel)[k]>
}
