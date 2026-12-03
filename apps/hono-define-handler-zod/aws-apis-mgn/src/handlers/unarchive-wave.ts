import { Hono } from 'hono'
import { postUnarchiveWaveHandler } from '../routes'

export const unarchiveWaveHandler = new Hono().post(
  '/UnarchiveWave',
  postUnarchiveWaveHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)
