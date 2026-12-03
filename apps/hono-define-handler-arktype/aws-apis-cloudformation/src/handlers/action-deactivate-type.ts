import { Hono } from 'hono'
import { getActionDeactivateTypeHandler, postActionDeactivateTypeHandler } from '../routes'

export const actionDeactivateTypeHandler = new Hono()
  .get(
    '/#Action=DeactivateType',
    getActionDeactivateTypeHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/#Action=DeactivateType',
    postActionDeactivateTypeHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
