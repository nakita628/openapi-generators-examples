import { Hono } from 'hono'
import { getGetcountrymatchHandler } from '../routes'

export const getcountrymatchHandler = new Hono().get(
  '/getcountrymatch',
  getGetcountrymatchHandler(async (c, { query }) => { throw new Error('Not implemented') }),
)
