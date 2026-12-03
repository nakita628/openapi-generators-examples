import { t, type UnwrapSchema } from 'elysia'

export const PreviewsModel = { previews_readParams: t.Object({ file_id: t.String() }) } as const

export type PreviewsModel = {
  [k in keyof typeof PreviewsModel]: UnwrapSchema<(typeof PreviewsModel)[k]>
}
