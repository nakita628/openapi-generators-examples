import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import {
  PGServiceMetadataValidateRequestBodySchema,
  PGServiceQueryValidateRequestBodySchema,
} from '../components'

export const pgHandler = new Hono()
  .get('/pg/database-metadata-query', (c) => { throw new Error('Not implemented') })
  .post(
    '/pg/query/metadata-validate',
    sValidator('json', PGServiceMetadataValidateRequestBodySchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/pg/query/validate',
    sValidator('json', PGServiceQueryValidateRequestBodySchema),
    (c) => { throw new Error('Not implemented') },
  )
