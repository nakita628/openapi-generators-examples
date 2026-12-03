import { t, type UnwrapSchema } from 'elysia'
import { GlobalAlertSchema } from '../../components/schemas'

export const GlobalalertsModel = {
  GetGlobalAlertsQuery: t.Object({ includestreaming: t.Optional(t.Boolean()) }),
  GetGlobalAlertsResponse200: t.Object({
    Response: t.Optional(t.Array(GlobalAlertSchema)),
    ErrorCode: t.Optional(
      t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
    ),
    ThrottleSeconds: t.Optional(
      t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
    ),
    ErrorStatus: t.Optional(t.String()),
    Message: t.Optional(t.String()),
    MessageData: t.Optional(t.Record(t.String(), t.String())),
    DetailedErrorTrace: t.Optional(t.String()),
  }),
} as const

export type GlobalalertsModel = {
  [k in keyof typeof GlobalalertsModel]: UnwrapSchema<(typeof GlobalalertsModel)[k]>
}
