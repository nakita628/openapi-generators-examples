import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { PrintRequestSchema } from '../components'

export const printHandler = new Hono().post(
  '/print',
  sValidator('json', PrintRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
