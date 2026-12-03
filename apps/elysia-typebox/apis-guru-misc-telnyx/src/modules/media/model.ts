import { t, type UnwrapSchema } from 'elysia'
import { MediaResourceSchema, PaginationMetaSchema } from '../../components/schemas'

export const MediaModel = {
  listMediaResponse200: t.Object(
    { data: t.Optional(t.Array(MediaResourceSchema)), meta: t.Optional(PaginationMetaSchema) },
    { title: 'List of media resources response' },
  ),
  createMediaResponse201: t.Object(
    { data: t.Optional(MediaResourceSchema) },
    { title: 'Media resource response' },
  ),
  getMediaParams: t.Object({ media_name: t.String() }),
  getMediaResponse200: t.Object(
    { data: t.Optional(MediaResourceSchema) },
    { title: 'Media resource response' },
  ),
  updateMediaParams: t.Object({ media_name: t.String() }),
  updateMediaResponse200: t.Object(
    { data: t.Optional(MediaResourceSchema) },
    { title: 'Media resource response' },
  ),
  deleteMediaParams: t.Object({ media_name: t.String() }),
  downloadMediaParams: t.Object({ media_name: t.String() }),
} as const

export type MediaModel = { [k in keyof typeof MediaModel]: UnwrapSchema<(typeof MediaModel)[k]> }
