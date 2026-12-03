import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'

export const userBadgesJsonHandler = new Hono().post(
  '/user_badges.json',
  sValidator('json', type('unknown | unknown')),
  (c) => { throw new Error('Not implemented') },
)
