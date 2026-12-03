import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'

export const licenseHandler = new Hono().get(
  '/license/:license_id/',
  sValidator('param', type({ license_id: 'string' })),
  (c) => { throw new Error('Not implemented') },
)
