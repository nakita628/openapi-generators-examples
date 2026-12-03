import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { Schema } from 'effect'
import { WkHtmlToPdfHtmlToPdfRequestSchema, WkHtmlToPdfUrlToPdfRequestSchema } from '../components'

export const wkhtmltopdfHandler = new Hono()
  .post(
    '/wkhtmltopdf/html',
    sValidator('json', Schema.toStandardSchemaV1(WkHtmlToPdfHtmlToPdfRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/wkhtmltopdf/url',
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({ url: Schema.String, output: Schema.optionalKey(Schema.String) }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/wkhtmltopdf/url',
    sValidator('json', Schema.toStandardSchemaV1(WkHtmlToPdfUrlToPdfRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
