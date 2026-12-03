import { Hono } from 'hono'
import {
  getActionModifyCustomDBEngineVersionHandler,
  postActionModifyCustomDBEngineVersionHandler,
} from '../routes'

export const actionModifyCustomDbEngineVersionHandler = new Hono()
  .get(
    '/#Action=ModifyCustomDBEngineVersion',
    getActionModifyCustomDBEngineVersionHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/#Action=ModifyCustomDBEngineVersion',
    postActionModifyCustomDBEngineVersionHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
