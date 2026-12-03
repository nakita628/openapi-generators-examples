import { Hono } from 'hono'
import {
  getActionDeleteCustomDBEngineVersionHandler,
  postActionDeleteCustomDBEngineVersionHandler,
} from '../routes'

export const actionDeleteCustomDbEngineVersionHandler = new Hono()
  .get(
    '/#Action=DeleteCustomDBEngineVersion',
    getActionDeleteCustomDBEngineVersionHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/#Action=DeleteCustomDBEngineVersion',
    postActionDeleteCustomDBEngineVersionHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
