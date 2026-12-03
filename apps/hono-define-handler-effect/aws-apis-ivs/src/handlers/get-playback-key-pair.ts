import { Hono } from 'hono'
import { postGetPlaybackKeyPairHandler } from '../routes'

export const getPlaybackKeyPairHandler = new Hono().post(
  '/GetPlaybackKeyPair',
  postGetPlaybackKeyPairHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)
