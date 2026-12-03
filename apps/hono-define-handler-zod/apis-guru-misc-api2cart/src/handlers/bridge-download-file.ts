import { Hono } from 'hono'
import { getBridgeDownloadFileHandler } from '../routes'

export const bridgeDownloadFileHandler = new Hono().get(
  '/bridge.download.file',
  getBridgeDownloadFileHandler(async (c, { query }) => { throw new Error('Not implemented') }),
)
