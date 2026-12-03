import { Hono } from 'hono'
import { getCatalogPvtSkusellersSkuIdHandler } from '../routes'

export const catalogHandler = new Hono().get(
  '/catalog/pvt/skusellers/:skuId',
  getCatalogPvtSkusellersSkuIdHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
)
