import { Hono } from 'hono'
import { getGetcitystandardHandler } from '../routes'

export const getcitystandardHandler = new Hono().get(
  '/getcitystandard',
  getGetcitystandardHandler(async (c, { query }) => { throw new Error('Not implemented') }),
)
