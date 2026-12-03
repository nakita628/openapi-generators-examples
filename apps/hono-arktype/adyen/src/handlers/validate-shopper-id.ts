import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { ValidateShopperIdRequestSchema } from '../components'

export const validateShopperIdHandler = new Hono().post(
  '/validateShopperId',
  sValidator('json', ValidateShopperIdRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
