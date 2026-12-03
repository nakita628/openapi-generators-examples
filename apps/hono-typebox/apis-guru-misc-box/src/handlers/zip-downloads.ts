import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type } from 'typebox'
import { ZipDownloadRequestSchema } from '../components'

export const zipDownloadsHandler = new Hono()
  .post('/zip_downloads', tbValidator('json', ZipDownloadRequestSchema), (c) => { throw new Error('Not implemented') })
  .get(
    '/zip_downloads/:zip_download_id/content',
    tbValidator('param', Type.Object({ zip_download_id: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/zip_downloads/:zip_download_id/status',
    tbValidator('param', Type.Object({ zip_download_id: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
