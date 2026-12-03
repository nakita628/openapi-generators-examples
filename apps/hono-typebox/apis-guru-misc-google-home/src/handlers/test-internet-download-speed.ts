import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { TestInternetDownloadSpeedRequestSchema } from '../components'

export const testInternetDownloadSpeedHandler = new Hono().post(
  '/test_internet_download_speed',
  tbValidator('json', TestInternetDownloadSpeedRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
