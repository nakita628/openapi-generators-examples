import { Hono } from 'hono'
import { postUpdateWaveHandler } from '../routes'

export const updateWaveHandler = new Hono().post(
  '/UpdateWave',
  postUpdateWaveHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)
