import { Hono } from 'hono'
import { getMasterBrandsHandler } from '../routes'

export const masterBrandsHandler = new Hono().get(
  '/master_brands',
  getMasterBrandsHandler(async (c, { query }) => { throw new Error('Not implemented') }),
)
