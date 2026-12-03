import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type } from 'typebox'
import { CreateRepoOptionSchema } from '../components'

export const orgHandler = new Hono().post(
  '/org/:org/repos',
  tbValidator('param', Type.Object({ org: Type.String() })),
  tbValidator('json', CreateRepoOptionSchema),
  (c) => { throw new Error('Not implemented') },
)
