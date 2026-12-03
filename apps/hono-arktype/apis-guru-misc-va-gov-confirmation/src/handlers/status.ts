import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { VeteranStatusRequestSchema } from '../components'

export const statusHandler = new Hono().post(
  '/status',
  sValidator('json', VeteranStatusRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
