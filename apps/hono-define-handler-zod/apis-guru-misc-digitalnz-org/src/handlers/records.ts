import { Hono } from 'hono'
import {
  getRecordsRecordIdFormatHandler,
  getRecordsRecordIdMoreLikeThisFormatHandler,
} from '../routes'

export const recordsHandler = new Hono()
  .get(
    '/records/:record_id.:format',
    getRecordsRecordIdFormatHandler(async (c, { param, query, header }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/records/:record_id/more_like_this.:format',
    getRecordsRecordIdMoreLikeThisFormatHandler(async (c, { param, query, header }) => { throw new Error('Not implemented') }),
  )
