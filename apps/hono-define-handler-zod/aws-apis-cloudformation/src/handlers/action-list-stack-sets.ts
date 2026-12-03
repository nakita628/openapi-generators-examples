import { Hono } from 'hono'
import { getActionListStackSetsHandler, postActionListStackSetsHandler } from '../routes'

export const actionListStackSetsHandler = new Hono()
  .get(
    '/#Action=ListStackSets',
    getActionListStackSetsHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/#Action=ListStackSets',
    postActionListStackSetsHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
