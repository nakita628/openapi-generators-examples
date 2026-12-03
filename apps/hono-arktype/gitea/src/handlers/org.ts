import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'
import { CreateRepoOptionSchema } from '../components'

export const orgHandler = new Hono().post(
  '/org/:org/repos',
  sValidator('param', type({ org: 'string' })),
  sValidator('json', CreateRepoOptionSchema),
  (c) => { throw new Error('Not implemented') },
)
