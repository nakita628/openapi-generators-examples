import { t, type UnwrapSchema } from 'elysia'

export const FieldsModel = {
  listSearchableFieldsParams: t.Object({ dataset: t.String(), version: t.String() }),
  listSearchableFieldsResponse200: t.String(),
  listSearchableFieldsResponse404: t.String(),
} as const

export type FieldsModel = { [k in keyof typeof FieldsModel]: UnwrapSchema<(typeof FieldsModel)[k]> }
