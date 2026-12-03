import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'

export const userdataHandler = new Hono().post(
  '/userdata/validate',
  sValidator('query', z.object({ userdata: z.string().exactOptional() })),
  (c) => { throw new Error('Not implemented') },
)
