import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'
import { ZipDownloadRequestSchema } from '../components'

export const zipDownloadsHandler = new Hono()
  .post('/zip_downloads', sValidator('json', ZipDownloadRequestSchema), (c) => { throw new Error('Not implemented') })
  .get(
    '/zip_downloads/:zip_download_id/content',
    sValidator('param', type({ zip_download_id: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/zip_downloads/:zip_download_id/status',
    sValidator('param', type({ zip_download_id: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
