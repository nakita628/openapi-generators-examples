import { Hono } from 'hono'
import {
  postV3IndexHandler,
  postV3BatchHandler,
  getV3HealthHandler,
  getV3VersionHandler,
} from '../routes'

export const v3Handler = new Hono()
  .post(
    '/v3/',
    postV3IndexHandler(async (c, { query, header, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v3/batch',
    postV3BatchHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v3/health',
    getV3HealthHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v3/version',
    getV3VersionHandler(async (c) => { throw new Error('Not implemented') }),
  )
