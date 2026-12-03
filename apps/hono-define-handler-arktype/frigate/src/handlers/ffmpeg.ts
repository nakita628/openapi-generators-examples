import { Hono } from 'hono'
import { getFfmpegPresetsHandler } from '../routes'

export const ffmpegHandler = new Hono().get(
  '/ffmpeg/presets',
  getFfmpegPresetsHandler(async (c) => { throw new Error('Not implemented') }),
)
