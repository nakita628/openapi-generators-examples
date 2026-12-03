import { Hono } from 'hono'
import {
  getActionCreateCustomDBEngineVersionHandler,
  postActionCreateCustomDBEngineVersionHandler,
} from '../routes'

export const actionCreateCustomDbEngineVersionHandler = new Hono()
  .get(
    '/#Action=CreateCustomDBEngineVersion',
    getActionCreateCustomDBEngineVersionHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/#Action=CreateCustomDBEngineVersion',
    postActionCreateCustomDBEngineVersionHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
