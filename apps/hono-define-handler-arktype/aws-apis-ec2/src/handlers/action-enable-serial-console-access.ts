import { Hono } from 'hono'
import {
  getActionEnableSerialConsoleAccessHandler,
  postActionEnableSerialConsoleAccessHandler,
} from '../routes'

export const actionEnableSerialConsoleAccessHandler = new Hono()
  .get(
    '/#Action=EnableSerialConsoleAccess',
    getActionEnableSerialConsoleAccessHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/#Action=EnableSerialConsoleAccess',
    postActionEnableSerialConsoleAccessHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
