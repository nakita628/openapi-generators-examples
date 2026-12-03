import { Hono } from 'hono'
import { getListsIndexHandler } from '../routes'

export const listsHandler = new Hono().get(
  '/lists/',
  getListsIndexHandler(async (c) => { throw new Error('Not implemented') }),
)
