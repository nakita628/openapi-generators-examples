import { Hono } from 'hono'
import { getRegionsSourceLanguageHandler } from '../routes'

export const regionsHandler = new Hono().get(
  '/regions/:source_language',
  getRegionsSourceLanguageHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
)
