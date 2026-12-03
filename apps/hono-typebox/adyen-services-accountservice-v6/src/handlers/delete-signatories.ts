import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { DeleteSignatoriesRequestSchema } from '../components'

export const deleteSignatoriesHandler = new Hono().post(
  '/deleteSignatories',
  tbValidator('json', DeleteSignatoriesRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
