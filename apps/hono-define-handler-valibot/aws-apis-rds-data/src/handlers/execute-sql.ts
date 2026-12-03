import { Hono } from 'hono'
import { postExecuteSqlHandler } from '../routes'

export const executeSqlHandler = new Hono().post(
  '/ExecuteSql',
  postExecuteSqlHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)
