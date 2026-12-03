import { Hono } from 'hono'
import { postListPlaybackKeyPairsHandler } from '../routes'

export const listPlaybackKeyPairsHandler = new Hono().post(
  '/ListPlaybackKeyPairs',
  postListPlaybackKeyPairsHandler(async (c, { query, header, json }) => { throw new Error('Not implemented') }),
)
