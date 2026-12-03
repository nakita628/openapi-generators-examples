import { Hono } from 'hono'
import { postV1PackageNameDecodeIntegrityTokenHandler } from '../routes'

export const v1Handler = new Hono().post(
  '/v1/:packageName:decodeIntegrityToken',
  postV1PackageNameDecodeIntegrityTokenHandler(async (c, { param, query, json }) => { throw new Error('Not implemented') }),
)
