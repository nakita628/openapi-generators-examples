import { Hono } from 'hono'
import { getGetCurationTagsByNameHandler } from '../routes'

export const getCurationTagsByNameHandler = new Hono().get(
  '/getCurationTagsByName',
  getGetCurationTagsByNameHandler(async (c, { query }) => { throw new Error('Not implemented') }),
)
