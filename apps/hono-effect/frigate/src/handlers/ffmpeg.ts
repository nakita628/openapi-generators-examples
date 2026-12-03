import { Hono } from 'hono'

export const ffmpegHandler = new Hono().get('/ffmpeg/presets', (c) => { throw new Error('Not implemented') })
