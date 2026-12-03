import { Hono } from 'hono'
import {
  postV2IndexHandler,
  getV2HealthHandler,
  getV2TimestampHandler,
  postV2TokenHandler,
  getV2VersionHandler,
} from '../routes'

export const v2Handler = new Hono()
  .post(
    '/v2/',
    postV2IndexHandler(async (c, { query, header, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v2/health',
    getV2HealthHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v2/timestamp',
    getV2TimestampHandler(async (c, { header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v2/token',
    postV2TokenHandler(async (c, { header }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v2/version',
    getV2VersionHandler(async (c) => { throw new Error('Not implemented') }),
  )
