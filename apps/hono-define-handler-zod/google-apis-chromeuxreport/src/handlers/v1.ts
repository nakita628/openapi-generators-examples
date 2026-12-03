import { Hono } from 'hono'
import { postV1RecordsQueryHistoryRecordHandler, postV1RecordsQueryRecordHandler } from '../routes'

export const v1Handler = new Hono()
  .post(
    '/v1/records:queryHistoryRecord',
    postV1RecordsQueryHistoryRecordHandler(async (c, { query, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v1/records:queryRecord',
    postV1RecordsQueryRecordHandler(async (c, { query, json }) => { throw new Error('Not implemented') }),
  )
