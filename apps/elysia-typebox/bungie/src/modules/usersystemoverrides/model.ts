import { t, type UnwrapSchema } from 'elysia'
import { CommonModelsCoreSystemSchema } from '../../components/schemas'

export const UsersystemoverridesModel = {
  GetUserSystemOverridesResponse200: t.Object({
    Response: t.Optional(t.Record(t.String(), CommonModelsCoreSystemSchema)),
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

export type UsersystemoverridesModel = {
  [k in keyof typeof UsersystemoverridesModel]: UnwrapSchema<(typeof UsersystemoverridesModel)[k]>
}
