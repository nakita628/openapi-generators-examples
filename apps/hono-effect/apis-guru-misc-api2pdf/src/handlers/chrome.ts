import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { Schema } from 'effect'
import { ChromeHtmlToPdfRequestSchema, ChromeUrlToPdfRequestSchema } from '../components'

export const chromeHandler = new Hono()
  .post(
    '/chrome/html',
    sValidator('json', Schema.toStandardSchemaV1(ChromeHtmlToPdfRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/chrome/url',
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({ url: Schema.String, output: Schema.optionalKey(Schema.String) }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/chrome/url',
    sValidator('json', Schema.toStandardSchemaV1(ChromeUrlToPdfRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
