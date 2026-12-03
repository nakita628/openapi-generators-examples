import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { ApplicationGetRequestSchema } from '../components'

export const applicationHandler = new Hono().post(
  '/application/get',
  sValidator('json', ApplicationGetRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
