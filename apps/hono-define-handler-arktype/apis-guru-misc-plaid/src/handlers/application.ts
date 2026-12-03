import { Hono } from 'hono'
import { postApplicationGetHandler } from '../routes'

export const applicationHandler = new Hono().post(
  '/application/get',
  postApplicationGetHandler(async (c, { json }) => { throw new Error('Not implemented') }),
)
