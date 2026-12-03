import { Hono } from 'hono'
import {
  getOperationGetStatusActionGetStatusHandler,
  postOperationGetStatusActionGetStatusHandler,
} from '../routes'

export const operationGetStatusActionGetStatusHandler = new Hono()
  .get(
    '/#Operation=GetStatus&Action=GetStatus',
    getOperationGetStatusActionGetStatusHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/#Operation=GetStatus&Action=GetStatus',
    postOperationGetStatusActionGetStatusHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
