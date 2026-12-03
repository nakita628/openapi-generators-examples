import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import {
  PGServiceMetadataValidateRequestBodySchema,
  PGServiceQueryValidateRequestBodySchema,
} from '../components'

export const pgHandler = new Hono()
  .get('/pg/database-metadata-query', (c) => { throw new Error('Not implemented') })
  .post(
    '/pg/query/metadata-validate',
    tbValidator('json', PGServiceMetadataValidateRequestBodySchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/pg/query/validate',
    tbValidator('json', PGServiceQueryValidateRequestBodySchema),
    (c) => { throw new Error('Not implemented') },
  )
