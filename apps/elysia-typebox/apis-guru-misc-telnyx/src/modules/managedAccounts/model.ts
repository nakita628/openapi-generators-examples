import { t, type UnwrapSchema } from 'elysia'
import {
  ManagedAccountSchema,
  PaginationMetaSchema,
  UnprocessableEntityErrorSchema,
} from '../../components/schemas'

export const ManagedAccountsModel = {
  listManagedAccountsQuery: t.Object({
    'page[number]': t.Optional(t.Integer({ minimum: 1, maximum: 9007199254740991, default: 1 })),
    'page[size]': t.Optional(t.Integer({ minimum: 1, maximum: 250, default: 20 })),
    'filter[email][contains]': t.Optional(t.String({ default: 'null' })),
    'filter[email][eq]': t.Optional(t.String({ default: 'null' })),
    sort: t.Optional(
      t.UnionEnum(['created_at', 'email'], { example: 'email', default: 'created_at' }),
    ),
  }),
  listManagedAccountsResponse200: t.Object({
    data: t.Optional(t.Array(ManagedAccountSchema)),
    meta: t.Optional(PaginationMetaSchema),
  }),
  createManagedAccountResponse200: t.Object({ data: t.Optional(ManagedAccountSchema) }),
  createManagedAccountResponse422: t.Object({
    errors: t.Optional(t.Array(UnprocessableEntityErrorSchema)),
  }),
  retrieveManagedAccountParams: t.Object({ id: t.String() }),
  retrieveManagedAccountResponse200: t.Object({ data: t.Optional(ManagedAccountSchema) }),
  disableManagedAccountParams: t.Object({ id: t.String() }),
  disableManagedAccountResponse200: t.Object({ data: t.Optional(ManagedAccountSchema) }),
  disableManagedAccountResponse422: t.Object({
    errors: t.Optional(t.Array(UnprocessableEntityErrorSchema)),
  }),
  enableManagedAccountParams: t.Object({ id: t.String() }),
  enableManagedAccountResponse200: t.Object({ data: t.Optional(ManagedAccountSchema) }),
  enableManagedAccountResponse422: t.Object({
    errors: t.Optional(t.Array(UnprocessableEntityErrorSchema)),
  }),
} as const

export type ManagedAccountsModel = {
  [k in keyof typeof ManagedAccountsModel]: UnwrapSchema<(typeof ManagedAccountsModel)[k]>
}
