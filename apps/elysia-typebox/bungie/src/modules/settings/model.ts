import { t, type UnwrapSchema } from 'elysia'
import { CommonModelsCoreSettingsConfigurationSchema } from '../../components/schemas'

export const SettingsModel = {
  GetCommonSettingsResponse200: t.Object({
    Response: t.Optional(CommonModelsCoreSettingsConfigurationSchema),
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

export type SettingsModel = {
  [k in keyof typeof SettingsModel]: UnwrapSchema<(typeof SettingsModel)[k]>
}
