import { Hono } from 'hono'
import { getGetcitymatchHandler } from '../routes'

export const getcitymatchHandler = new Hono().get(
  '/getcitymatch',
  getGetcitymatchHandler(async (c, { query }) => { throw new Error('Not implemented') }),
)
