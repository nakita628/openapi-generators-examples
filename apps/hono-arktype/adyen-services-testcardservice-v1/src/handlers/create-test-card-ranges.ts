import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { CreateTestCardRangesRequestSchema } from '../components'

export const createTestCardRangesHandler = new Hono().post(
  '/createTestCardRanges',
  sValidator('json', CreateTestCardRangesRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
