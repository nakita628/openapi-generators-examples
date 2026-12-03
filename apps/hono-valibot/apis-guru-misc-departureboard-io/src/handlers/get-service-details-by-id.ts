import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'

export const getServiceDetailsByIdHandler = new Hono().get(
  '/getServiceDetailsByID/:serviceID',
  sValidator('param', v.object({ serviceID: v.string() })),
  sValidator('query', v.object({ apiKey: v.string() })),
  (c) => { throw new Error('Not implemented') },
)
