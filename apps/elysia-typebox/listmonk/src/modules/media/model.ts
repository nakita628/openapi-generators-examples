import { t, type UnwrapSchema } from 'elysia'
import { MediaFileObjectSchema } from '../../components/schemas'

export const MediaModel = {
  getMediaResponse200: t.Object({ data: t.Optional(t.Array(MediaFileObjectSchema)) }),
  uploadMediaBody: t.File(),
  uploadMediaResponse200: t.Object({ data: t.Optional(MediaFileObjectSchema) }),
  getMediaByIdParams: t.Object({ id: t.Integer({ maximum: 9007199254740991 }) }),
  getMediaByIdResponse200: t.Object({ data: t.Optional(MediaFileObjectSchema) }),
  deleteMediaByIdParams: t.Object({ id: t.Integer({ maximum: 9007199254740991 }) }),
  deleteMediaByIdResponse200: t.Object({ data: t.Optional(t.Boolean()) }),
} as const

export type MediaModel = { [k in keyof typeof MediaModel]: UnwrapSchema<(typeof MediaModel)[k]> }
