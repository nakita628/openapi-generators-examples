import { t, type UnwrapSchema } from 'elysia'
import { ErrorSchema } from '../../components/schemas'

export const ServerModel = {
  serverInfoResponse200: t.Object({ data: t.Optional(t.Object({})) }),
  serverInfoResponse401: t.Object({ errors: t.Optional(t.Array(ErrorSchema)) }),
  serverInfoResponse404: t.Object({ errors: t.Optional(t.Array(ErrorSchema)) }),
} as const

export type ServerModel = { [k in keyof typeof ServerModel]: UnwrapSchema<(typeof ServerModel)[k]> }
