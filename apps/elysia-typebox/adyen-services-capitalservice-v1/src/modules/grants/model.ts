import { t, type UnwrapSchema } from 'elysia'

export const GrantsModel = {
  getGrantsQuery: t.Object({ counterpartyAccountHolderId: t.String() }),
  getGrantsGrantIdParams: t.Object({ grantId: t.String() }),
  getGrantsGrantIdDisbursementsParams: t.Object({ grantId: t.String() }),
  getGrantsGrantIdDisbursementsDisbursementIdParams: t.Object({
    grantId: t.String(),
    disbursementId: t.String(),
  }),
  patchGrantsGrantIdDisbursementsDisbursementIdParams: t.Object({
    grantId: t.String({ minLength: 1 }),
    disbursementId: t.String({ minLength: 1 }),
  }),
} as const

export type GrantsModel = { [k in keyof typeof GrantsModel]: UnwrapSchema<(typeof GrantsModel)[k]> }
