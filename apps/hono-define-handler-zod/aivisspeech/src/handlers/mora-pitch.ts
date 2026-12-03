import { Hono } from 'hono'
import { postMoraPitchHandler } from '../routes'

export const moraPitchHandler = new Hono().post(
  '/mora_pitch',
  postMoraPitchHandler(async (c, { query, json }) => { throw new Error('Not implemented') }),
)
