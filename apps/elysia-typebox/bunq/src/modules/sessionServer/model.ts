import { t, type UnwrapSchema } from 'elysia'
import { ErrorSchema } from '../../components/schemas'

export const SessionServerModel = {
  CREATE_SessionServerHeaders: t.Object({
    'cache-control': t.Optional(t.String()),
    'user-agent': t.String(),
    'x-bunq-language': t.Optional(t.String()),
    'x-bunq-region': t.Optional(t.String()),
    'x-bunq-client-request-id': t.Optional(t.String()),
    'x-bunq-geolocation': t.Optional(t.String()),
    'x-bunq-client-authentication': t.String(),
  }),
  CREATE_SessionServerResponse400: t.Object({ Error: t.Optional(ErrorSchema) }),
} as const

export type SessionServerModel = {
  [k in keyof typeof SessionServerModel]: UnwrapSchema<(typeof SessionServerModel)[k]>
}
