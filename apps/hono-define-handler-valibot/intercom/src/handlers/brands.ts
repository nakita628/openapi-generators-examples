import { Hono } from 'hono'
import { getBrandsHandler, getBrandsIdHandler } from '../routes'

export const brandsHandler = new Hono()
  .get(
    '/brands',
    getBrandsHandler(async (c, { header }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/brands/:id',
    getBrandsIdHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
