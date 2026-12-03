import { t, type UnwrapSchema } from 'elysia'
import { SsoStrategyEntitySchema } from '../../components/schemas'

export const SsoStrategiesModel = {
  GetSsoStrategiesQuery: t.Object({
    cursor: t.Optional(t.String()),
    per_page: t.Optional(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
  }),
  GetSsoStrategiesResponse200: t.Array(SsoStrategyEntitySchema),
  GetSsoStrategiesIdParams: t.Object({
    id: t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
  }),
  PostSsoStrategiesIdSyncParams: t.Object({
    id: t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
  }),
} as const

export type SsoStrategiesModel = {
  [k in keyof typeof SsoStrategiesModel]: UnwrapSchema<(typeof SsoStrategiesModel)[k]>
}
