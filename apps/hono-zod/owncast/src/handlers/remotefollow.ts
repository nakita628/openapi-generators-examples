import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'

export const remotefollowHandler = new Hono().post(
  '/remotefollow',
  sValidator('json', z.object({ account: z.string().exactOptional() })),
  (c) => { throw new Error('Not implemented') },
)
