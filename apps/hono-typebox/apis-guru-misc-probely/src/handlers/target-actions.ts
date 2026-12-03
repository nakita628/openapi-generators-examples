import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { TargetIdsSchema } from '../components'

export const targetActionsHandler = new Hono().post(
  '/target-actions/',
  tbValidator('json', TargetIdsSchema),
  (c) => { throw new Error('Not implemented') },
)
