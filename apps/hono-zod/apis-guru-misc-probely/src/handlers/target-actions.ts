import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { TargetIdsSchema } from '../components'

export const targetActionsHandler = new Hono().post(
  '/target-actions/',
  sValidator('json', TargetIdsSchema),
  (c) => { throw new Error('Not implemented') },
)
