import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'

export const getProfileHandler = new Hono().post(
  '/get_profile',
  sValidator('json', z.object({})),
  (c) => { throw new Error('Not implemented') },
)
