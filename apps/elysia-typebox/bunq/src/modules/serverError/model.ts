import { t, type UnwrapSchema } from 'elysia'
import { ErrorSchema } from '../../components/schemas'

export const ServerErrorModel = {
  CREATE_ServerErrorHeaders: t.Object({
    'cache-control': t.Optional(t.String()),
    'user-agent': t.String(),
    'x-bunq-language': t.Optional(t.String()),
    'x-bunq-region': t.Optional(t.String()),
    'x-bunq-client-request-id': t.Optional(t.String()),
    'x-bunq-geolocation': t.Optional(t.String()),
    'x-bunq-client-authentication': t.String(),
  }),
  CREATE_ServerErrorResponse400: t.Object({ Error: t.Optional(ErrorSchema) }),
} as const

export type ServerErrorModel = {
  [k in keyof typeof ServerErrorModel]: UnwrapSchema<(typeof ServerErrorModel)[k]>
}
