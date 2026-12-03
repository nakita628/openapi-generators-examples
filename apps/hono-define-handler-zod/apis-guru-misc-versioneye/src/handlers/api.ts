import { Hono } from 'hono'
import {
  getApiV1ScansHandler,
  getApiV1ScansIdHandler,
  getApiV1ScansIdFilesFileIdHandler,
} from '../routes'

export const apiHandler = new Hono()
  .get(
    '/api/v1/scans',
    getApiV1ScansHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/v1/scans/:id',
    getApiV1ScansIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/v1/scans/:id/files/:file_id',
    getApiV1ScansIdFilesFileIdHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
