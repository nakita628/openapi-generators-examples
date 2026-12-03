import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { InputDataQuerySchema } from '../components'

export const queryJsonHandler = new Hono().post(
  '/QueryJSON',
  sValidator('json', InputDataQuerySchema),
  (c) => { throw new Error('Not implemented') },
)
