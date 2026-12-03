import { Hono } from 'hono'
import { getDagSourcesFileTokenHandler } from '../routes'

export const dagSourcesHandler = new Hono().get(
  '/dagSources/:file_token',
  getDagSourcesFileTokenHandler(async (c, { param }) => { throw new Error('Not implemented') }),
)
