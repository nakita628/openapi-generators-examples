import { t, type UnwrapSchema } from 'elysia'

export const MediaModel = {
  DownloadMediaParams: t.Object({ MediaId: t.String() }),
  DeleteMediaParams: t.Object({ MediaId: t.String() }),
} as const

export type MediaModel = { [k in keyof typeof MediaModel]: UnwrapSchema<(typeof MediaModel)[k]> }
