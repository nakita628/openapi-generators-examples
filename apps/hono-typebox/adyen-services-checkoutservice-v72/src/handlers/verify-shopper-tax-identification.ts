import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { VerifyShopperTaxIdentificationRequestSchema } from '../components'

export const verifyShopperTaxIdentificationHandler = new Hono().post(
  '/verifyShopperTaxIdentification',
  tbValidator('json', VerifyShopperTaxIdentificationRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
