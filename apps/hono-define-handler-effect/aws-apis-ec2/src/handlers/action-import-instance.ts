import { Hono } from 'hono'
import { getActionImportInstanceHandler, postActionImportInstanceHandler } from '../routes'

export const actionImportInstanceHandler = new Hono()
  .get(
    '/#Action=ImportInstance',
    getActionImportInstanceHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/#Action=ImportInstance',
    postActionImportInstanceHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
