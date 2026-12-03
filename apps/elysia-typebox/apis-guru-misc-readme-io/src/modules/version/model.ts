import { t, type UnwrapSchema } from 'elysia'

export const VersionModel = {
  getVersionParams: t.Object({ versionId: t.String() }),
  updateVersionParams: t.Object({ versionId: t.String() }),
  deleteVersionParams: t.Object({ versionId: t.String() }),
} as const

export type VersionModel = {
  [k in keyof typeof VersionModel]: UnwrapSchema<(typeof VersionModel)[k]>
}
