import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { CartConfigUpdateSchema } from '../components'

export const cartConfigUpdateJsonHandler = new Hono().put(
  '/cart.config.update.json',
  sValidator('json', CartConfigUpdateSchema),
  (c) => { throw new Error('Not implemented') },
)
