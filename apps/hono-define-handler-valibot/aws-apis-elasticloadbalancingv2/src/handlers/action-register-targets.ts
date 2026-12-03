import { Hono } from 'hono'
import { getActionRegisterTargetsHandler, postActionRegisterTargetsHandler } from '../routes'

export const actionRegisterTargetsHandler = new Hono()
  .get(
    '/#Action=RegisterTargets',
    getActionRegisterTargetsHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/#Action=RegisterTargets',
    postActionRegisterTargetsHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
