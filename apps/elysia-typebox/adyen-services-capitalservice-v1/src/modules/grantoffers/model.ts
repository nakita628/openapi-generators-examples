import { t, type UnwrapSchema } from 'elysia'

export const GrantoffersModel = {
  getGrantOffersQuery: t.Object({ accountHolderId: t.String({ minLength: 1 }) }),
  getGrantOffersIdParams: t.Object({ id: t.String() }),
} as const

export type GrantoffersModel = {
  [k in keyof typeof GrantoffersModel]: UnwrapSchema<(typeof GrantoffersModel)[k]>
}
