import { Hono } from 'hono'
import { getActionListChangeSetsHandler, postActionListChangeSetsHandler } from '../routes'

export const actionListChangeSetsHandler = new Hono()
  .get(
    '/#Action=ListChangeSets',
    getActionListChangeSetsHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/#Action=ListChangeSets',
    postActionListChangeSetsHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
