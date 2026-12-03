import { Hono } from 'hono'
import {
  getActionRecordHandlerProgressHandler,
  postActionRecordHandlerProgressHandler,
} from '../routes'

export const actionRecordHandlerProgressHandler = new Hono()
  .get(
    '/#Action=RecordHandlerProgress',
    getActionRecordHandlerProgressHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/#Action=RecordHandlerProgress',
    postActionRecordHandlerProgressHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
