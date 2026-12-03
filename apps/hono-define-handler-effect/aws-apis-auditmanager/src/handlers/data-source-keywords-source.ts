import { Hono } from 'hono'
import { getDataSourceKeywordsSourceHandler } from '../routes'

export const dataSourceKeywordsSourceHandler = new Hono().get(
  '/dataSourceKeywords#source',
  getDataSourceKeywordsSourceHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
)
