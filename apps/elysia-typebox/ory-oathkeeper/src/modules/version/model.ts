import { t, type UnwrapSchema } from 'elysia'

export const VersionModel = {
  getVersionResponse200: t.Object({
    version: t.String({ description: 'The version of Ory Oathkeeper.' }),
  }),
} as const

export type VersionModel = {
  [k in keyof typeof VersionModel]: UnwrapSchema<(typeof VersionModel)[k]>
}
