import { t, type UnwrapSchema } from 'elysia'

export const MediaModel = {
  sync_media_media_sync_postResponse200: t.Unknown(),
  get_media_sync_current_media_sync_current_getResponse200: t.Unknown(),
  get_media_sync_status_media_sync_status__job_id__getParams: t.Object({
    job_id: t.String({ title: 'Job Id' }),
  }),
  get_media_sync_status_media_sync_status__job_id__getResponse200: t.Unknown(),
} as const

export type MediaModel = { [k in keyof typeof MediaModel]: UnwrapSchema<(typeof MediaModel)[k]> }
