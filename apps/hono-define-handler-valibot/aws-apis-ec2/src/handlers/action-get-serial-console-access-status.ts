import { Hono } from 'hono'
import {
  getActionGetSerialConsoleAccessStatusHandler,
  postActionGetSerialConsoleAccessStatusHandler,
} from '../routes'

export const actionGetSerialConsoleAccessStatusHandler = new Hono()
  .get(
    '/#Action=GetSerialConsoleAccessStatus',
    getActionGetSerialConsoleAccessStatusHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/#Action=GetSerialConsoleAccessStatus',
    postActionGetSerialConsoleAccessStatusHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
