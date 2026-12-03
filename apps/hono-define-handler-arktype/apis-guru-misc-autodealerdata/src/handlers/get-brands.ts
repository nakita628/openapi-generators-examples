import { Hono } from 'hono'
import { getGetBrandsHandler } from '../routes'

export const getBrandsHandler = new Hono().get(
  '/getBrands',
  getGetBrandsHandler(async (c, { query }) => { throw new Error('Not implemented') }),
)
