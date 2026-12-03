import { Hono } from 'hono'
import {
  getPgDatabaseMetadataQueryHandler,
  postPgQueryMetadataValidateHandler,
  postPgQueryValidateHandler,
} from '../routes'

export const pgHandler = new Hono()
  .get(
    '/pg/database-metadata-query',
    getPgDatabaseMetadataQueryHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .post(
    '/pg/query/metadata-validate',
    postPgQueryMetadataValidateHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/pg/query/validate',
    postPgQueryValidateHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
