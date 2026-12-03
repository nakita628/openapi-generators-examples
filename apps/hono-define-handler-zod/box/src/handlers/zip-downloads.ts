import { Hono } from 'hono'
import {
  postZipDownloadsHandler,
  getZipDownloadsZipDownloadIdContentHandler,
  getZipDownloadsZipDownloadIdStatusHandler,
} from '../routes'

export const zipDownloadsHandler = new Hono()
  .post(
    '/zip_downloads',
    postZipDownloadsHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/zip_downloads/:zip_download_id/content',
    getZipDownloadsZipDownloadIdContentHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/zip_downloads/:zip_download_id/status',
    getZipDownloadsZipDownloadIdStatusHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
