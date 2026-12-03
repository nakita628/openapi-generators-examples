import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import {
  BatchInputPublicObjectIdSchema,
  PublicDealSplitsBatchCreateRequestSchema,
} from '../components'

export const dealSplitsHandler = new Hono()
  .post(
    '/deal-splits/2026-09/batch/read',
    sValidator('json', BatchInputPublicObjectIdSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/deal-splits/2026-09/batch/upsert',
    sValidator('json', PublicDealSplitsBatchCreateRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
