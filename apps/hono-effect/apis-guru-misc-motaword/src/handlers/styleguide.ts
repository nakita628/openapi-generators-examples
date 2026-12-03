import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { Schema } from 'effect'
import { AccountStyleGuideUploadRequestSchema } from '../components'

export const styleguideHandler = new Hono()
  .get('/styleguide', (c) => { throw new Error('Not implemented') })
  .post(
    '/styleguide',
    sValidator('json', Schema.toStandardSchemaV1(AccountStyleGuideUploadRequestSchema)),
    sValidator('form', Schema.toStandardSchemaV1(AccountStyleGuideUploadRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
