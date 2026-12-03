import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'

export const apiHandler = new Hono().post(
  '/api/mail-service/pvt/providers/:EmailProvider/dkim',
  sValidator('param', type({ EmailProvider: 'string' })),
  (c) => { throw new Error('Not implemented') },
)
