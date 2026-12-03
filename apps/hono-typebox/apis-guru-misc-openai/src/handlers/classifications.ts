import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { CreateClassificationRequestSchema } from '../components'

export const classificationsHandler = new Hono().post(
  '/classifications',
  tbValidator('json', CreateClassificationRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
