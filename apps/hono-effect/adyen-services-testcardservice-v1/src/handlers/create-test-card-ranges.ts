import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { Schema } from 'effect'
import { CreateTestCardRangesRequestSchema } from '../components'

export const createTestCardRangesHandler = new Hono().post(
  '/createTestCardRanges',
  sValidator('json', Schema.toStandardSchemaV1(CreateTestCardRangesRequestSchema)),
  (c) => { throw new Error('Not implemented') },
)
