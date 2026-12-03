import { t, type UnwrapSchema } from 'elysia'

export const ArizePhoenixVersionModel = {
  version_arize_phoenix_version_getResponse200: t.Unknown(),
} as const

export type ArizePhoenixVersionModel = {
  [k in keyof typeof ArizePhoenixVersionModel]: UnwrapSchema<(typeof ArizePhoenixVersionModel)[k]>
}
