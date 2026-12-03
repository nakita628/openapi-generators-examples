import { Hono } from 'hono'
import { getDownloadVideosGenerateVideoIdOrUUIDHandler } from '../routes'

export const downloadHandler = new Hono().get(
  '/download/videos/generate/:videoIdOrUUID',
  getDownloadVideosGenerateVideoIdOrUUIDHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
)
