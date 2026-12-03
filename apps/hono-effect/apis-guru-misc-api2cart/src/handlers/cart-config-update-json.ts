import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { Schema } from 'effect'
import { CartConfigUpdateSchema } from '../components'

export const cartConfigUpdateJsonHandler = new Hono().put(
  '/cart.config.update.json',
  sValidator('json', Schema.toStandardSchemaV1(CartConfigUpdateSchema)),
  (c) => { throw new Error('Not implemented') },
)
