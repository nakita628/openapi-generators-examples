import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { PrintRequestSchema } from '../components'

export const printHandler = new Hono().post(
  '/print',
  tbValidator('json', PrintRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
