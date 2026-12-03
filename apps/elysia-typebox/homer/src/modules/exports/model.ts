import { t, type UnwrapSchema } from 'elysia'

export const ExportsModel = {
  exportsGetParams: t.Object({ exportId: t.String() }),
  exportsDownloadParams: t.Object({ exportId: t.String() }),
} as const

export type ExportsModel = {
  [k in keyof typeof ExportsModel]: UnwrapSchema<(typeof ExportsModel)[k]>
}
