import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { CartConfigUpdateSchema } from '../components'

export const cartConfigUpdateJsonHandler = new Hono().put(
  '/cart.config.update.json',
  tbValidator('json', CartConfigUpdateSchema),
  (c) => { throw new Error('Not implemented') },
)
