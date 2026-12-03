import { t, type UnwrapSchema } from 'elysia'

export const GrantsModel = {
  getGrantsQuery: t.Object({ counterpartyAccountHolderId: t.Optional(t.String()) }),
  postGrantsHeaders: t.Object({ 'idempotency-key': t.Optional(t.String()) }),
  getGrantsIdParams: t.Object({ id: t.String() }),
} as const

export type GrantsModel = { [k in keyof typeof GrantsModel]: UnwrapSchema<(typeof GrantsModel)[k]> }
