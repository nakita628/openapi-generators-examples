import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { Schema } from 'effect'
import { ValidateShopperIdRequestSchema } from '../components'

export const validateShopperIdHandler = new Hono().post(
  '/validateShopperId',
  sValidator('json', Schema.toStandardSchemaV1(ValidateShopperIdRequestSchema)),
  (c) => { throw new Error('Not implemented') },
)
