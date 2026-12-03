import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'

export const getServiceDetailsByIdHandler = new Hono().get(
  '/getServiceDetailsByID/:serviceID',
  sValidator('param', z.object({ serviceID: z.string() })),
  sValidator('query', z.object({ apiKey: z.string() })),
  (c) => { throw new Error('Not implemented') },
)
