import { Hono } from 'hono'
import {
  getActionGetSMSSandboxAccountStatusHandler,
  postActionGetSMSSandboxAccountStatusHandler,
} from '../routes'

export const actionGetSmsSandboxAccountStatusHandler = new Hono()
  .get(
    '/#Action=GetSMSSandboxAccountStatus',
    getActionGetSMSSandboxAccountStatusHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/#Action=GetSMSSandboxAccountStatus',
    postActionGetSMSSandboxAccountStatusHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
