import { t, type UnwrapSchema } from 'elysia'
import { PositionSchema } from '../../components/schemas'

export const PositionsModel = {
  getPositionsQuery: t.Object({
    deviceId: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    from: t.Optional(t.Date()),
    to: t.Optional(t.Date()),
    id: t.Optional(t.Integer({ maximum: 9007199254740991 })),
  }),
  getPositionsResponse200: t.Array(PositionSchema),
} as const

export type PositionsModel = {
  [k in keyof typeof PositionsModel]: UnwrapSchema<(typeof PositionsModel)[k]>
}
