import { Hono } from 'hono'
import { postListresourcesharepermissionsHandler } from '../routes'

export const listresourcesharepermissionsHandler = new Hono().post(
  '/listresourcesharepermissions',
  postListresourcesharepermissionsHandler(async (c, { query, header, json }) => { throw new Error('Not implemented') }),
)
