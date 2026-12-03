import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { DeleteSignatoriesRequestSchema } from '../components'

export const deleteSignatoriesHandler = new Hono().post(
  '/deleteSignatories',
  sValidator('json', DeleteSignatoriesRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
