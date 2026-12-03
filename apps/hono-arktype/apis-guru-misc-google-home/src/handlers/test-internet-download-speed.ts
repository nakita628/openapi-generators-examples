import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { TestInternetDownloadSpeedRequestSchema } from '../components'

export const testInternetDownloadSpeedHandler = new Hono().post(
  '/test_internet_download_speed',
  sValidator('json', TestInternetDownloadSpeedRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
