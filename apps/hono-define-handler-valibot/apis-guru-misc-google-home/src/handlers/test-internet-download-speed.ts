import { Hono } from 'hono'
import { postTestInternetDownloadSpeedHandler } from '../routes'

export const testInternetDownloadSpeedHandler = new Hono().post(
  '/test_internet_download_speed',
  postTestInternetDownloadSpeedHandler(async (c, { json }) => { throw new Error('Not implemented') }),
)
