import { Hono } from 'hono'
import { postDeletePlaybackKeyPairHandler } from '../routes'

export const deletePlaybackKeyPairHandler = new Hono().post(
  '/DeletePlaybackKeyPair',
  postDeletePlaybackKeyPairHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)
