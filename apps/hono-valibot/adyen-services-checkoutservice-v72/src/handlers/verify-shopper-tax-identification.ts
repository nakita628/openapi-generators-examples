import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { VerifyShopperTaxIdentificationRequestSchema } from '../components'

export const verifyShopperTaxIdentificationHandler = new Hono().post(
  '/verifyShopperTaxIdentification',
  sValidator('json', VerifyShopperTaxIdentificationRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
