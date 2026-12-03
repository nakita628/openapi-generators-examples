import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type } from 'typebox'
import { ChromeHtmlToPdfRequestSchema, ChromeUrlToPdfRequestSchema } from '../components'

export const chromeHandler = new Hono()
  .post('/chrome/html', tbValidator('json', ChromeHtmlToPdfRequestSchema), (c) => { throw new Error('Not implemented') })
  .get(
    '/chrome/url',
    tbValidator('query', Type.Object({ url: Type.String(), output: Type.Optional(Type.String()) })),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/chrome/url', tbValidator('json', ChromeUrlToPdfRequestSchema), (c) => { throw new Error('Not implemented') })
