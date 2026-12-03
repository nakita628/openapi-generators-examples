import { Hono } from 'hono'
import {
  getActionImportStacksToStackSetHandler,
  postActionImportStacksToStackSetHandler,
} from '../routes'

export const actionImportStacksToStackSetHandler = new Hono()
  .get(
    '/#Action=ImportStacksToStackSet',
    getActionImportStacksToStackSetHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/#Action=ImportStacksToStackSet',
    postActionImportStacksToStackSetHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
