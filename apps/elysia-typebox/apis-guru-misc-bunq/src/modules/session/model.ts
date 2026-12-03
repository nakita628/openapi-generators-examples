import { t, type UnwrapSchema } from 'elysia'
import { ErrorSchema } from '../../components/schemas'

export const SessionModel = {
  DELETE_SessionParams: t.Object({ itemId: t.Integer({ maximum: 9007199254740991 }) }),
  DELETE_SessionHeaders: t.Object({
    'cache-control': t.Optional(t.String()),
    'user-agent': t.String(),
    'x-bunq-language': t.Optional(t.String()),
    'x-bunq-region': t.Optional(t.String()),
    'x-bunq-client-request-id': t.Optional(t.String()),
    'x-bunq-geolocation': t.Optional(t.String()),
    'x-bunq-client-authentication': t.String(),
  }),
  DELETE_SessionResponse400: t.Object({ Error: t.Optional(ErrorSchema) }),
} as const

export type SessionModel = {
  [k in keyof typeof SessionModel]: UnwrapSchema<(typeof SessionModel)[k]>
}
