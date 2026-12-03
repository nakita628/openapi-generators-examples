import { Hono } from 'hono'
import { postConvertUrlPdfHandler, postConvertUrlScreenshotHandler } from '../routes'

export const convertHandler = new Hono()
  .post(
    '/convert/url/pdf',
    postConvertUrlPdfHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/convert/url/screenshot',
    postConvertUrlScreenshotHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
