import { t, type UnwrapSchema } from 'elysia'

export const BridgeUpdateJsonModel = {
  BridgeUpdateResponse200: t.Object({
    result: t.Optional(t.Object({ updated: t.Optional(t.Boolean()) })),
    return_code: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    return_message: t.Optional(t.String()),
  }),
} as const

export type BridgeUpdateJsonModel = {
  [k in keyof typeof BridgeUpdateJsonModel]: UnwrapSchema<(typeof BridgeUpdateJsonModel)[k]>
}
