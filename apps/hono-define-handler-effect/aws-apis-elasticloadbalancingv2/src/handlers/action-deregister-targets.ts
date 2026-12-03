import { Hono } from 'hono'
import { getActionDeregisterTargetsHandler, postActionDeregisterTargetsHandler } from '../routes'

export const actionDeregisterTargetsHandler = new Hono()
  .get(
    '/#Action=DeregisterTargets',
    getActionDeregisterTargetsHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/#Action=DeregisterTargets',
    postActionDeregisterTargetsHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
