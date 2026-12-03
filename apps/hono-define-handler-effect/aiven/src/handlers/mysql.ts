import { Hono } from 'hono'
import {
  getMysqlDatabaseMetadataQueryHandler,
  postMysqlQueryMetadataValidateHandler,
  postMysqlQueryValidateHandler,
} from '../routes'

export const mysqlHandler = new Hono()
  .get(
    '/mysql/database-metadata-query',
    getMysqlDatabaseMetadataQueryHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .post(
    '/mysql/query/metadata-validate',
    postMysqlQueryMetadataValidateHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/mysql/query/validate',
    postMysqlQueryValidateHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
