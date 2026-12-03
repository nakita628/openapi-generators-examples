import { t, type UnwrapSchema } from 'elysia'
import { VideoVariantSchema } from '../../components/schemas'

export const VideoModel = {
  GetVideoStreamOutputVariantsResponse200: t.Array(VideoVariantSchema),
} as const

export type VideoModel = { [k in keyof typeof VideoModel]: UnwrapSchema<(typeof VideoModel)[k]> }
