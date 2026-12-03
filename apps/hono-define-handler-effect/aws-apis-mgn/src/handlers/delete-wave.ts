import { Hono } from 'hono'
import { postDeleteWaveHandler } from '../routes'

export const deleteWaveHandler = new Hono().post(
  '/DeleteWave',
  postDeleteWaveHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)
