import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'
import { ZipDownloadRequestSchema } from '../components'

export const zipDownloadsHandler = new Hono()
  .post('/zip_downloads', sValidator('json', ZipDownloadRequestSchema), (c) => { throw new Error('Not implemented') })
  .get(
    '/zip_downloads/:zip_download_id/content',
    sValidator('param', z.object({ zip_download_id: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/zip_downloads/:zip_download_id/status',
    sValidator('param', z.object({ zip_download_id: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
