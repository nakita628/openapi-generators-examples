import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { VeteranStatusRequestSchema } from '../components'

export const statusHandler = new Hono().post(
  '/status',
  tbValidator('json', VeteranStatusRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
