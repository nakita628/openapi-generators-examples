import { Hono } from 'hono'
import { postProductManufacturerAddJsonHandler } from '../routes'

export const productManufacturerAddJsonHandler = new Hono().post(
  '/product.manufacturer.add.json',
  postProductManufacturerAddJsonHandler(async (c, { query }) => { throw new Error('Not implemented') }),
)
