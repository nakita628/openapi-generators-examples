import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'

export const teamProfileGetHandler = new Hono().get(
  '/team.profile.get',
  sValidator('query', v.object({ token: v.string(), visibility: v.optional(v.string()) })),
  (c) => { throw new Error('Not implemented') },
)
