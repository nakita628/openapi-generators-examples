import { Hono } from 'hono'
import { getActionRollbackStackHandler, postActionRollbackStackHandler } from '../routes'

export const actionRollbackStackHandler = new Hono()
  .get(
    '/#Action=RollbackStack',
    getActionRollbackStackHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/#Action=RollbackStack',
    postActionRollbackStackHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
