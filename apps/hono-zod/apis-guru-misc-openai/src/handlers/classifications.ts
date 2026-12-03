import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { CreateClassificationRequestSchema } from '../components'

export const classificationsHandler = new Hono().post(
  '/classifications',
  sValidator('json', CreateClassificationRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
