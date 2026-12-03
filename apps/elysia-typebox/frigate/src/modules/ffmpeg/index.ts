import { Elysia } from 'elysia'
import { FfmpegModel } from './model'

export const ffmpeg = new Elysia().get('/ffmpeg/presets', () => { throw new Error('Not implemented') }, {
  response: { 200: FfmpegModel.ffmpeg_presets_ffmpeg_presets_getResponse200 },
  detail: {
    tags: ['App'],
    summary: 'Ffmpeg Presets',
    description:
      '**Access:** Admin role required.\n\nReturn available ffmpeg preset keys for config UI usage.',
    operationId: 'ffmpeg_presets_ffmpeg_presets_get',
    security: [{ frigateAdminAuth: [] }],
  },
})
