import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'

export const teamHandler = new Hono().get(
  '/team/:teamname',
  sValidator('param', z.object({ teamname: z.string() })),
  (c) => { throw new Error('Not implemented') },
)
