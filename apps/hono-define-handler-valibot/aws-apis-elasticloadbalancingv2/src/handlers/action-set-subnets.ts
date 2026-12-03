import { Hono } from 'hono'
import { getActionSetSubnetsHandler, postActionSetSubnetsHandler } from '../routes'

export const actionSetSubnetsHandler = new Hono()
  .get(
    '/#Action=SetSubnets',
    getActionSetSubnetsHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/#Action=SetSubnets',
    postActionSetSubnetsHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
