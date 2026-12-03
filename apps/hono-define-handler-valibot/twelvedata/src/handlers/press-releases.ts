import { Hono } from 'hono'
import { getPressReleasesHandler } from '../routes'

export const pressReleasesHandler = new Hono().get(
  '/press_releases',
  getPressReleasesHandler(async (c, { query }) => { throw new Error('Not implemented') }),
)
