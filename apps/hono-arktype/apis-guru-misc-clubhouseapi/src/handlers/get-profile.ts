import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'

export const getProfileHandler = new Hono().post(
  '/get_profile',
  sValidator('json', type({})),
  (c) => { throw new Error('Not implemented') },
)
