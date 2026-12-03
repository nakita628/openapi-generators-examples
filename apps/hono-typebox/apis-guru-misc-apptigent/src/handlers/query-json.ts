import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { InputDataQuerySchema } from '../components'

export const queryJsonHandler = new Hono().post(
  '/QueryJSON',
  tbValidator('json', InputDataQuerySchema),
  (c) => { throw new Error('Not implemented') },
)
