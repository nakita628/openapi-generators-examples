import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'
import { ChromeHtmlToPdfRequestSchema, ChromeUrlToPdfRequestSchema } from '../components'

export const chromeHandler = new Hono()
  .post('/chrome/html', sValidator('json', ChromeHtmlToPdfRequestSchema), (c) => { throw new Error('Not implemented') })
  .get(
    '/chrome/url',
    sValidator('query', z.object({ url: z.string(), output: z.string().exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/chrome/url', sValidator('json', ChromeUrlToPdfRequestSchema), (c) => { throw new Error('Not implemented') })
