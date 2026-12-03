import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'
import { ChromeHtmlToPdfRequestSchema, ChromeUrlToPdfRequestSchema } from '../components'

export const chromeHandler = new Hono()
  .post('/chrome/html', sValidator('json', ChromeHtmlToPdfRequestSchema), (c) => { throw new Error('Not implemented') })
  .get(
    '/chrome/url',
    sValidator('query', v.object({ url: v.string(), output: v.optional(v.string()) })),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/chrome/url', sValidator('json', ChromeUrlToPdfRequestSchema), (c) => { throw new Error('Not implemented') })
