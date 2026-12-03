import { t, type UnwrapSchema } from 'elysia'

export const FormrulesModel = {
  formrules_listQuery: t.Object({
    account: t.Optional(t.String()),
    cursor: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    format: t.Optional(t.UnionEnum(['json', 'xlsx'], { default: undefined })),
    page_size: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    search: t.Optional(t.String()),
  }),
  formrules_createQuery: t.Object({
    format: t.Optional(t.UnionEnum(['json', 'xlsx'], { default: undefined })),
  }),
  formrules_retrieveParams: t.Object({ id: t.String({ format: 'uuid' }) }),
  formrules_retrieveQuery: t.Object({
    format: t.Optional(t.UnionEnum(['json', 'xlsx'], { default: undefined })),
  }),
  formrules_updateParams: t.Object({ id: t.String({ format: 'uuid' }) }),
  formrules_updateQuery: t.Object({
    format: t.Optional(t.UnionEnum(['json', 'xlsx'], { default: undefined })),
  }),
  formrules_destroyParams: t.Object({ id: t.String({ format: 'uuid' }) }),
  formrules_destroyQuery: t.Object({
    format: t.Optional(t.UnionEnum(['json', 'xlsx'], { default: undefined })),
  }),
  formrules_partial_updateParams: t.Object({ id: t.String({ format: 'uuid' }) }),
  formrules_partial_updateQuery: t.Object({
    format: t.Optional(t.UnionEnum(['json', 'xlsx'], { default: undefined })),
  }),
} as const

export type FormrulesModel = {
  [k in keyof typeof FormrulesModel]: UnwrapSchema<(typeof FormrulesModel)[k]>
}
