import { Hono } from 'hono'
import { describeRoute } from 'hono-openapi'

export const ffmpegHandler = new Hono().get(
  '/ffmpeg/presets',
  describeRoute({
    tags: ['App'],
    summary: 'Ffmpeg Presets',
    description:
      '**Access:** Admin role required.\n\nReturn available ffmpeg preset keys for config UI usage.',
    operationId: 'ffmpeg_presets_ffmpeg_presets_get',
    responses: {
      '200': {
        description: 'Successful Response',
        content: { 'application/json': { schema: {} } },
      },
    },
    security: [{ frigateAdminAuth: [] }],
  }),
  (c) => { throw new Error('Not implemented') },
)
