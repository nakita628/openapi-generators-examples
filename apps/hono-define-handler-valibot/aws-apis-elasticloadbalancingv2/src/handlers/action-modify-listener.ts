import { Hono } from 'hono'
import { getActionModifyListenerHandler, postActionModifyListenerHandler } from '../routes'

export const actionModifyListenerHandler = new Hono()
  .get(
    '/#Action=ModifyListener',
    getActionModifyListenerHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/#Action=ModifyListener',
    postActionModifyListenerHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
