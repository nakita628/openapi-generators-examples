import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { CreateTestCardRangesRequestSchema } from '../components'

export const createTestCardRangesHandler = new Hono().post(
  '/createTestCardRanges',
  tbValidator('json', CreateTestCardRangesRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
