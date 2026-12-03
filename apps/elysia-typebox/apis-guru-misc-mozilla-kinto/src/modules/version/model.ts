import { t, type UnwrapSchema } from 'elysia'

export const VersionModel = {
  __version__Response200: t.Record(t.String(), t.Unknown(), { title: 'SchemaNode' }),
} as const

export type VersionModel = {
  [k in keyof typeof VersionModel]: UnwrapSchema<(typeof VersionModel)[k]>
}
