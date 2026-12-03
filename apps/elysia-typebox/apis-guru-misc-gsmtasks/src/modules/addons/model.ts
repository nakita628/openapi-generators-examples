import { t, type UnwrapSchema } from 'elysia'

export const AddonsModel = {
  addons_listQuery: t.Object({
    cursor: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    format: t.Optional(t.UnionEnum(['json', 'xlsx'], { default: undefined })),
    page_size: t.Optional(t.Integer({ maximum: 9007199254740991 })),
  }),
  addons_retrieveParams: t.Object({ id: t.String({ format: 'uuid' }) }),
  addons_retrieveQuery: t.Object({
    format: t.Optional(t.UnionEnum(['json', 'xlsx'], { default: undefined })),
  }),
} as const

export type AddonsModel = { [k in keyof typeof AddonsModel]: UnwrapSchema<(typeof AddonsModel)[k]> }
