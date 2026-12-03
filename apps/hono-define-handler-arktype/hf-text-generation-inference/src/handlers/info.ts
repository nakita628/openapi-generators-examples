import { Hono } from 'hono'
import { getInfoHandler } from '../routes'

export const infoHandler = new Hono().get(
  '/info',
  getInfoHandler(async (c) => { throw new Error('Not implemented') }),
)
