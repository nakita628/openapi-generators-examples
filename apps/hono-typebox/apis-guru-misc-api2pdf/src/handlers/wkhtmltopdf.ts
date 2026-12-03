import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type } from 'typebox'
import { WkHtmlToPdfHtmlToPdfRequestSchema, WkHtmlToPdfUrlToPdfRequestSchema } from '../components'

export const wkhtmltopdfHandler = new Hono()
  .post('/wkhtmltopdf/html', tbValidator('json', WkHtmlToPdfHtmlToPdfRequestSchema), (c) => { throw new Error('Not implemented') })
  .get(
    '/wkhtmltopdf/url',
    tbValidator('query', Type.Object({ url: Type.String(), output: Type.Optional(Type.String()) })),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/wkhtmltopdf/url', tbValidator('json', WkHtmlToPdfUrlToPdfRequestSchema), (c) => { throw new Error('Not implemented') })
