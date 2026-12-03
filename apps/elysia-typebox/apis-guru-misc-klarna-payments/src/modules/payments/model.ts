import { t, type UnwrapSchema } from 'elysia'

export const PaymentsModel = {
  cancelAuthorizationParams: t.Object({ authorizationToken: t.String() }),
  purchaseTokenParams: t.Object({ authorizationToken: t.String() }),
  createOrderParams: t.Object({ authorizationToken: t.String() }),
  readCreditSessionParams: t.Object({ session_id: t.String() }),
  updateCreditSessionParams: t.Object({ session_id: t.String() }),
} as const

export type PaymentsModel = {
  [k in keyof typeof PaymentsModel]: UnwrapSchema<(typeof PaymentsModel)[k]>
}
