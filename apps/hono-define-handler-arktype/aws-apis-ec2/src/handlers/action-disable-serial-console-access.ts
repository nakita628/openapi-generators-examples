import { Hono } from 'hono'
import {
  getActionDisableSerialConsoleAccessHandler,
  postActionDisableSerialConsoleAccessHandler,
} from '../routes'

export const actionDisableSerialConsoleAccessHandler = new Hono()
  .get(
    '/#Action=DisableSerialConsoleAccess',
    getActionDisableSerialConsoleAccessHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/#Action=DisableSerialConsoleAccess',
    postActionDisableSerialConsoleAccessHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
