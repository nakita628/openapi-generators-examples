import { t, type UnwrapSchema } from 'elysia'

export const FfmpegModel = { ffmpeg_presets_ffmpeg_presets_getResponse200: t.Unknown() } as const

export type FfmpegModel = { [k in keyof typeof FfmpegModel]: UnwrapSchema<(typeof FfmpegModel)[k]> }
