import { Hono } from 'hono'
import { getCatalogHandler } from '../routes'

export const catalogHandler = new Hono().get(
  '/catalog',
  getCatalogHandler(async (c) => { throw new Error('Not implemented') }),
)
