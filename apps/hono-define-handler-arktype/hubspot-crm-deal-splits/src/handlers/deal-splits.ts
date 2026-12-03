import { Hono } from 'hono'
import {
  postDealSplits202609BatchReadHandler,
  postDealSplits202609BatchUpsertHandler,
} from '../routes'

export const dealSplitsHandler = new Hono()
  .post(
    '/deal-splits/2026-09/batch/read',
    postDealSplits202609BatchReadHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/deal-splits/2026-09/batch/upsert',
    postDealSplits202609BatchUpsertHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
