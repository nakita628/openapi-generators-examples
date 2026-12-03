import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { Schema } from 'effect'
import { AccountGlossaryUploadRequestSchema } from '../components'

export const glossaryHandler = new Hono()
  .get('/glossary', (c) => { throw new Error('Not implemented') })
  .post(
    '/glossary',
    sValidator('json', Schema.toStandardSchemaV1(AccountGlossaryUploadRequestSchema)),
    sValidator('form', Schema.toStandardSchemaV1(AccountGlossaryUploadRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
