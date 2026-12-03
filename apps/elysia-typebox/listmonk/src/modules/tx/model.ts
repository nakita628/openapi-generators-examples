import { t, type UnwrapSchema } from 'elysia'

export const TxModel = {
  transactWithSubscriberResponse200: t.Object({ data: t.Optional(t.Boolean()) }),
} as const

export type TxModel = { [k in keyof typeof TxModel]: UnwrapSchema<(typeof TxModel)[k]> }
