import { Hono } from 'hono'
import { getActionDefineIndexFieldHandler, postActionDefineIndexFieldHandler } from '../routes'

export const actionDefineIndexFieldHandler = new Hono()
  .get(
    '/#Action=DefineIndexField',
    getActionDefineIndexFieldHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/#Action=DefineIndexField',
    postActionDefineIndexFieldHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
