import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { Schema } from 'effect'
import {
  PGServiceMetadataValidateRequestBodySchema,
  PGServiceQueryValidateRequestBodySchema,
} from '../components'

export const pgHandler = new Hono()
  .get('/pg/database-metadata-query', (c) => { throw new Error('Not implemented') })
  .post(
    '/pg/query/metadata-validate',
    sValidator('json', Schema.toStandardSchemaV1(PGServiceMetadataValidateRequestBodySchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/pg/query/validate',
    sValidator('json', Schema.toStandardSchemaV1(PGServiceQueryValidateRequestBodySchema)),
    (c) => { throw new Error('Not implemented') },
  )
