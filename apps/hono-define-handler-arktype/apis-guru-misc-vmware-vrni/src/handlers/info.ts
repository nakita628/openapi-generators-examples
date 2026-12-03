import { Hono } from 'hono'
import { getInfoVersionHandler } from '../routes'

export const infoHandler = new Hono().get(
  '/info/version',
  getInfoVersionHandler(async (c) => { throw new Error('Not implemented') }),
)
