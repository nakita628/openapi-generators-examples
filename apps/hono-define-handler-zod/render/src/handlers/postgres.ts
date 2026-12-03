import { Hono } from 'hono'
import {
  getPostgresHandler,
  postPostgresHandler,
  getPostgresPostgresIdHandler,
  deletePostgresPostgresIdHandler,
  patchPostgresPostgresIdHandler,
  getPostgresPostgresIdConnectionInfoHandler,
  getPostgresPostgresIdRecoveryHandler,
  postPostgresPostgresIdRecoveryHandler,
  postPostgresPostgresIdSuspendHandler,
  postPostgresPostgresIdResumeHandler,
  postPostgresPostgresIdRestartHandler,
  postPostgresPostgresIdFailoverHandler,
  getPostgresPostgresIdExportHandler,
  postPostgresPostgresIdExportHandler,
  getPostgresPostgresIdCredentialsHandler,
  postPostgresPostgresIdCredentialsHandler,
  deletePostgresPostgresIdCredentialsUsernameHandler,
  getPostgresPostgresIdQueryProcessesHandler,
  getPostgresPostgresIdQueryTopQueriesHandler,
  getPostgresPostgresIdQuerySizesHandler,
  getPostgresPostgresIdQueryTableScansHandler,
} from '../routes'

export const postgresHandler = new Hono()
  .get(
    '/postgres',
    getPostgresHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/postgres',
    postPostgresHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/postgres/:postgresId',
    getPostgresPostgresIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/postgres/:postgresId',
    deletePostgresPostgresIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .patch(
    '/postgres/:postgresId',
    patchPostgresPostgresIdHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/postgres/:postgresId/connection-info',
    getPostgresPostgresIdConnectionInfoHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/postgres/:postgresId/recovery',
    getPostgresPostgresIdRecoveryHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/postgres/:postgresId/recovery',
    postPostgresPostgresIdRecoveryHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/postgres/:postgresId/suspend',
    postPostgresPostgresIdSuspendHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/postgres/:postgresId/resume',
    postPostgresPostgresIdResumeHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/postgres/:postgresId/restart',
    postPostgresPostgresIdRestartHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/postgres/:postgresId/failover',
    postPostgresPostgresIdFailoverHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/postgres/:postgresId/export',
    getPostgresPostgresIdExportHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/postgres/:postgresId/export',
    postPostgresPostgresIdExportHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/postgres/:postgresId/credentials',
    getPostgresPostgresIdCredentialsHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/postgres/:postgresId/credentials',
    postPostgresPostgresIdCredentialsHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/postgres/:postgresId/credentials/:username',
    deletePostgresPostgresIdCredentialsUsernameHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/postgres/:postgresId/query/processes',
    getPostgresPostgresIdQueryProcessesHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/postgres/:postgresId/query/top-queries',
    getPostgresPostgresIdQueryTopQueriesHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/postgres/:postgresId/query/sizes',
    getPostgresPostgresIdQuerySizesHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/postgres/:postgresId/query/table-scans',
    getPostgresPostgresIdQueryTableScansHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
