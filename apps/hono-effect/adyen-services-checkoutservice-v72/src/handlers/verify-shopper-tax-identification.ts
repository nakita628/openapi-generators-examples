import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { Schema } from 'effect'
import { VerifyShopperTaxIdentificationRequestSchema } from '../components'

export const verifyShopperTaxIdentificationHandler = new Hono().post(
  '/verifyShopperTaxIdentification',
  sValidator('json', Schema.toStandardSchemaV1(VerifyShopperTaxIdentificationRequestSchema)),
  (c) => { throw new Error('Not implemented') },
)
