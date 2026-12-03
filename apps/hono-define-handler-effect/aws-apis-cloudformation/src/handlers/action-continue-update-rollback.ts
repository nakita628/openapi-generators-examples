import { Hono } from 'hono'
import {
  getActionContinueUpdateRollbackHandler,
  postActionContinueUpdateRollbackHandler,
} from '../routes'

export const actionContinueUpdateRollbackHandler = new Hono()
  .get(
    '/#Action=ContinueUpdateRollback',
    getActionContinueUpdateRollbackHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/#Action=ContinueUpdateRollback',
    postActionContinueUpdateRollbackHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
