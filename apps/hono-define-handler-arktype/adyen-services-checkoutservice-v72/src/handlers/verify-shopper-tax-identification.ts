import { Hono } from 'hono'
import { postVerifyShopperTaxIdentificationHandler } from '../routes'

export const verifyShopperTaxIdentificationHandler = new Hono().post(
  '/verifyShopperTaxIdentification',
  postVerifyShopperTaxIdentificationHandler(async (c, { json }) => { throw new Error('Not implemented') }),
)
