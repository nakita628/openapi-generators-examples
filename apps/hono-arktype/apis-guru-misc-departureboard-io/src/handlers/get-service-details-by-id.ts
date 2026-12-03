import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'

export const getServiceDetailsByIdHandler = new Hono().get(
  '/getServiceDetailsByID/:serviceID',
  sValidator('param', type({ serviceID: 'string' })),
  sValidator('query', type({ apiKey: 'string' })),
  (c) => { throw new Error('Not implemented') },
)
