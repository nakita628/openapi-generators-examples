import { t, type UnwrapSchema } from 'elysia'

export const VersionModel = {
  versionResponse200: t.String({ title: 'Response Version Version Get' }),
} as const

export type VersionModel = {
  [k in keyof typeof VersionModel]: UnwrapSchema<(typeof VersionModel)[k]>
}
