import { Hono } from 'hono'
import { getListsFormatHandler } from '../routes'

export const listsFormatHandler = new Hono().get(
  '/lists.:format',
  getListsFormatHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
)
