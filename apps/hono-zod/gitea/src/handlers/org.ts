import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'
import { CreateRepoOptionSchema } from '../components'

export const orgHandler = new Hono().post(
  '/org/:org/repos',
  sValidator('param', z.object({ org: z.string() })),
  sValidator('json', CreateRepoOptionSchema),
  (c) => { throw new Error('Not implemented') },
)
