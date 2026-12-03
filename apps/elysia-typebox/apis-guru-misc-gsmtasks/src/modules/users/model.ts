import { t, type UnwrapSchema } from 'elysia'

export const UsersModel = {
  users_listQuery: t.Object({
    cursor: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    format: t.Optional(t.UnionEnum(['json', 'xml'], { default: undefined })),
    page_size: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    search: t.Optional(t.String()),
  }),
  users_createQuery: t.Object({
    format: t.Optional(t.UnionEnum(['json', 'xml'], { default: undefined })),
  }),
  users_retrieveParams: t.Object({ id: t.String({ format: 'uuid' }) }),
  users_retrieveQuery: t.Object({
    format: t.Optional(t.UnionEnum(['json', 'xml'], { default: undefined })),
  }),
  users_updateParams: t.Object({ id: t.String({ format: 'uuid' }) }),
  users_updateQuery: t.Object({
    format: t.Optional(t.UnionEnum(['json', 'xml'], { default: undefined })),
  }),
  users_destroyParams: t.Object({ id: t.String({ format: 'uuid' }) }),
  users_destroyQuery: t.Object({
    format: t.Optional(t.UnionEnum(['json', 'xml'], { default: undefined })),
  }),
  users_partial_updateParams: t.Object({ id: t.String({ format: 'uuid' }) }),
  users_partial_updateQuery: t.Object({
    format: t.Optional(t.UnionEnum(['json', 'xml'], { default: undefined })),
  }),
  users_activate_createParams: t.Object({ id: t.String({ format: 'uuid' }) }),
  users_activate_createQuery: t.Object({
    format: t.Optional(t.UnionEnum(['json', 'xml'], { default: undefined })),
  }),
  users_on_duty_retrieveParams: t.Object({ id: t.String({ format: 'uuid' }) }),
  users_on_duty_retrieveQuery: t.Object({
    format: t.Optional(t.UnionEnum(['json', 'xml'], { default: undefined })),
  }),
  users_on_duty_updateParams: t.Object({ id: t.String({ format: 'uuid' }) }),
  users_on_duty_updateQuery: t.Object({
    format: t.Optional(t.UnionEnum(['json', 'xml'], { default: undefined })),
  }),
  users_on_duty_destroyParams: t.Object({ id: t.String({ format: 'uuid' }) }),
  users_on_duty_destroyQuery: t.Object({
    format: t.Optional(t.UnionEnum(['json', 'xml'], { default: undefined })),
  }),
} as const

export type UsersModel = { [k in keyof typeof UsersModel]: UnwrapSchema<(typeof UsersModel)[k]> }
