import { Hono } from 'hono'
import { getActionActivateTypeHandler, postActionActivateTypeHandler } from '../routes'

export const actionActivateTypeHandler = new Hono()
  .get(
    '/#Action=ActivateType',
    getActionActivateTypeHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/#Action=ActivateType',
    postActionActivateTypeHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
