import { t, type UnwrapSchema } from 'elysia'
import { ServerConfigSchema } from '../../components/schemas'

export const ConfigModel = {
  getServerConfigResponse200: t.Object({ data: t.Optional(ServerConfigSchema) }),
} as const

export type ConfigModel = { [k in keyof typeof ConfigModel]: UnwrapSchema<(typeof ConfigModel)[k]> }
