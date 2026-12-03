import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { Schema } from 'effect'
import { Url2pdfrequestSchema, Url2screenshotrequestSchema } from '../components'

export const convertHandler = new Hono()
  .post(
    '/convert/url/pdf',
    sValidator('json', Schema.toStandardSchemaV1(Url2pdfrequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/convert/url/screenshot',
    sValidator('json', Schema.toStandardSchemaV1(Url2screenshotrequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
