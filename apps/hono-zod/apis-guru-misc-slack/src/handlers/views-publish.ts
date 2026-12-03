import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'

export const viewsPublishHandler = new Hono().get(
  '/views.publish',
  sValidator(
    'query',
    z.object({ user_id: z.string(), view: z.string(), hash: z.string().exactOptional() }),
  ),
  sValidator('header', z.object({ token: z.string() })),
  (c) => { throw new Error('Not implemented') },
)
