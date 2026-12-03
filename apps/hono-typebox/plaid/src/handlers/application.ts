import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { ApplicationGetRequestSchema } from '../components'

export const applicationHandler = new Hono().post(
  '/application/get',
  tbValidator('json', ApplicationGetRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
