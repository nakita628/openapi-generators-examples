import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'

export const userBadgesJsonHandler = new Hono().post(
  '/user_badges.json',
  sValidator('json', z.union([z.any(), z.any()])),
  (c) => { throw new Error('Not implemented') },
)
