import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import {
  MySQLServiceMetadataValidateRequestBodySchema,
  MySQLServiceQueryValidateRequestBodySchema,
} from '../components'

export const mysqlHandler = new Hono()
  .get('/mysql/database-metadata-query', (c) => { throw new Error('Not implemented') })
  .post(
    '/mysql/query/metadata-validate',
    tbValidator('json', MySQLServiceMetadataValidateRequestBodySchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/mysql/query/validate',
    tbValidator('json', MySQLServiceQueryValidateRequestBodySchema),
    (c) => { throw new Error('Not implemented') },
  )
