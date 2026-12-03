import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { ValidateShopperIdRequestSchema } from '../components'

export const validateShopperIdHandler = new Hono().post(
  '/validateShopperId',
  tbValidator('json', ValidateShopperIdRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
