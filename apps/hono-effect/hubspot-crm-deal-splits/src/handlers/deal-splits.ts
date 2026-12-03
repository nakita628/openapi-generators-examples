import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { Schema } from 'effect'
import {
  BatchInputPublicObjectIdSchema,
  PublicDealSplitsBatchCreateRequestSchema,
} from '../components'

export const dealSplitsHandler = new Hono()
  .post(
    '/deal-splits/2026-09/batch/read',
    sValidator('json', Schema.toStandardSchemaV1(BatchInputPublicObjectIdSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/deal-splits/2026-09/batch/upsert',
    sValidator('json', Schema.toStandardSchemaV1(PublicDealSplitsBatchCreateRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
