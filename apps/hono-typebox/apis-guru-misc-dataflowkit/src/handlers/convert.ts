import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Url2pdfrequestSchema, Url2screenshotrequestSchema } from '../components'

export const convertHandler = new Hono()
  .post('/convert/url/pdf', tbValidator('json', Url2pdfrequestSchema), (c) => { throw new Error('Not implemented') })
  .post('/convert/url/screenshot', tbValidator('json', Url2screenshotrequestSchema), (c) => { throw new Error('Not implemented') })
