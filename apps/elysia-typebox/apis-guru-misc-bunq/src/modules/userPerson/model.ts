import { t, type UnwrapSchema } from 'elysia'
import { ErrorSchema } from '../../components/schemas'

export const UserPersonModel = {
  READ_UserPersonParams: t.Object({ itemId: t.Integer({ maximum: 9007199254740991 }) }),
  READ_UserPersonHeaders: t.Object({
    'cache-control': t.Optional(t.String()),
    'user-agent': t.String(),
    'x-bunq-language': t.Optional(t.String()),
    'x-bunq-region': t.Optional(t.String()),
    'x-bunq-client-request-id': t.Optional(t.String()),
    'x-bunq-geolocation': t.Optional(t.String()),
    'x-bunq-client-authentication': t.String(),
  }),
  READ_UserPersonResponse400: t.Object({ Error: t.Optional(ErrorSchema) }),
  UPDATE_UserPersonParams: t.Object({ itemId: t.Integer({ maximum: 9007199254740991 }) }),
  UPDATE_UserPersonHeaders: t.Object({
    'cache-control': t.Optional(t.String()),
    'user-agent': t.String(),
    'x-bunq-language': t.Optional(t.String()),
    'x-bunq-region': t.Optional(t.String()),
    'x-bunq-client-request-id': t.Optional(t.String()),
    'x-bunq-geolocation': t.Optional(t.String()),
    'x-bunq-client-authentication': t.String(),
  }),
  UPDATE_UserPersonResponse400: t.Object({ Error: t.Optional(ErrorSchema) }),
} as const

export type UserPersonModel = {
  [k in keyof typeof UserPersonModel]: UnwrapSchema<(typeof UserPersonModel)[k]>
}
