import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import {
  BatchInputPublicObjectIdSchema,
  PublicDealSplitsBatchCreateRequestSchema,
} from '../components'

export const dealSplitsHandler = new Hono()
  .post(
    '/deal-splits/2026-09/batch/read',
    tbValidator('json', BatchInputPublicObjectIdSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/deal-splits/2026-09/batch/upsert',
    tbValidator('json', PublicDealSplitsBatchCreateRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
