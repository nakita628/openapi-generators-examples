import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'
import { WkHtmlToPdfHtmlToPdfRequestSchema, WkHtmlToPdfUrlToPdfRequestSchema } from '../components'

export const wkhtmltopdfHandler = new Hono()
  .post('/wkhtmltopdf/html', sValidator('json', WkHtmlToPdfHtmlToPdfRequestSchema), (c) => { throw new Error('Not implemented') })
  .get(
    '/wkhtmltopdf/url',
    sValidator('query', v.object({ url: v.string(), output: v.optional(v.string()) })),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/wkhtmltopdf/url', sValidator('json', WkHtmlToPdfUrlToPdfRequestSchema), (c) => { throw new Error('Not implemented') })
