import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { Schema } from 'effect'
import {
  MySQLServiceMetadataValidateRequestBodySchema,
  MySQLServiceQueryValidateRequestBodySchema,
} from '../components'

export const mysqlHandler = new Hono()
  .get('/mysql/database-metadata-query', (c) => { throw new Error('Not implemented') })
  .post(
    '/mysql/query/metadata-validate',
    sValidator('json', Schema.toStandardSchemaV1(MySQLServiceMetadataValidateRequestBodySchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/mysql/query/validate',
    sValidator('json', Schema.toStandardSchemaV1(MySQLServiceQueryValidateRequestBodySchema)),
    (c) => { throw new Error('Not implemented') },
  )
