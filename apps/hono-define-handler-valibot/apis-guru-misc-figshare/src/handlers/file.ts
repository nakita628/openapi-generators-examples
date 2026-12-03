import { Hono } from 'hono'
import { getFileDownloadFileIdHandler } from '../routes'

export const fileHandler = new Hono().get(
  '/file/download/:file_id',
  getFileDownloadFileIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
)
