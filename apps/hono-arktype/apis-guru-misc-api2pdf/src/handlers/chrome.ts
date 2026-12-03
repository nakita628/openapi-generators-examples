import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'
import { ChromeHtmlToPdfRequestSchema, ChromeUrlToPdfRequestSchema } from '../components'

export const chromeHandler = new Hono()
  .post('/chrome/html', sValidator('json', ChromeHtmlToPdfRequestSchema), (c) => { throw new Error('Not implemented') })
  .get('/chrome/url', sValidator('query', type({ url: 'string', 'output?': 'string' })), (c) => { throw new Error('Not implemented') })
  .post('/chrome/url', sValidator('json', ChromeUrlToPdfRequestSchema), (c) => { throw new Error('Not implemented') })
