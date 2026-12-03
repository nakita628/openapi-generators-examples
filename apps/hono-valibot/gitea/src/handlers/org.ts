import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'
import { CreateRepoOptionSchema } from '../components'

export const orgHandler = new Hono().post(
  '/org/:org/repos',
  sValidator('param', v.object({ org: v.string() })),
  sValidator('json', CreateRepoOptionSchema),
  (c) => { throw new Error('Not implemented') },
)
