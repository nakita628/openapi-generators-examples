import { Hono } from 'hono'
import { postVersionV1VersionVersionHandler } from '../routes'

export const versionV1VersionHandler = new Hono().post(
  '/version.v1.Version/Version',
  postVersionV1VersionVersionHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)
