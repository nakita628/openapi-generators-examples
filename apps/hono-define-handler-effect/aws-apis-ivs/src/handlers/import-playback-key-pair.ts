import { Hono } from 'hono'
import { postImportPlaybackKeyPairHandler } from '../routes'

export const importPlaybackKeyPairHandler = new Hono().post(
  '/ImportPlaybackKeyPair',
  postImportPlaybackKeyPairHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)
