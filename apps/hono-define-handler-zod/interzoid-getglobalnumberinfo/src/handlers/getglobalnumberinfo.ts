import { Hono } from 'hono'
import { getGetglobalnumberinfoHandler } from '../routes'

export const getglobalnumberinfoHandler = new Hono().get(
  '/getglobalnumberinfo',
  getGetglobalnumberinfoHandler(async (c, { query }) => { throw new Error('Not implemented') }),
)
