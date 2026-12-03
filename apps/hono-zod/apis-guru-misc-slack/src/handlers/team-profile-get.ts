import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'

export const teamProfileGetHandler = new Hono().get(
  '/team.profile.get',
  sValidator('query', z.object({ token: z.string(), visibility: z.string().exactOptional() })),
  (c) => { throw new Error('Not implemented') },
)
