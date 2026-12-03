import { Hono } from 'hono'
import { getGetXrefListHandler } from '../routes'

export const getXrefListHandler = new Hono().get(
  '/getXrefList',
  getGetXrefListHandler(async (c, { query }) => { throw new Error('Not implemented') }),
)
