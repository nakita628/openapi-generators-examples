import { Hono } from 'hono'
import { getGetcountrystandardHandler } from '../routes'

export const getcountrystandardHandler = new Hono().get(
  '/getcountrystandard',
  getGetcountrystandardHandler(async (c, { query }) => { throw new Error('Not implemented') }),
)
