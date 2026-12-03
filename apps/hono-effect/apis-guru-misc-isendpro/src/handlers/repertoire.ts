import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { Schema } from 'effect'
import { REPERTOIREcreaterequestSchema, REPERTOIREmodifrequestSchema } from '../components'

export const repertoireHandler = new Hono()
  .put(
    '/repertoire',
    sValidator('json', Schema.toStandardSchemaV1(REPERTOIREmodifrequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/repertoire',
    sValidator('json', Schema.toStandardSchemaV1(REPERTOIREcreaterequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
