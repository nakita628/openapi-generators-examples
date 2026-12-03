import { Hono } from 'hono'
import { getActionListTypeVersionsHandler, postActionListTypeVersionsHandler } from '../routes'

export const actionListTypeVersionsHandler = new Hono()
  .get(
    '/#Action=ListTypeVersions',
    getActionListTypeVersionsHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/#Action=ListTypeVersions',
    postActionListTypeVersionsHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
