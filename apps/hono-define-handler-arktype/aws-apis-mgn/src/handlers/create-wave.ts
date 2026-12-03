import { Hono } from 'hono'
import { postCreateWaveHandler } from '../routes'

export const createWaveHandler = new Hono().post(
  '/CreateWave',
  postCreateWaveHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)
