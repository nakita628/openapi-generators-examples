import { t, type UnwrapSchema } from 'elysia'

export const IndexPhpModel = {
  logSettingsDownloadResponse401: t.Object({ message: t.String() }),
  logSettingsDownloadResponse403: t.Object({ message: t.String() }),
} as const

export type IndexPhpModel = {
  [k in keyof typeof IndexPhpModel]: UnwrapSchema<(typeof IndexPhpModel)[k]>
}
