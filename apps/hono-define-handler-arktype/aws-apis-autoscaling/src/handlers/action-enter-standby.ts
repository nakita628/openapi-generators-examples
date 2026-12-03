import { Hono } from 'hono'
import { getActionEnterStandbyHandler, postActionEnterStandbyHandler } from '../routes'

export const actionEnterStandbyHandler = new Hono()
  .get(
    '/#Action=EnterStandby',
    getActionEnterStandbyHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/#Action=EnterStandby',
    postActionEnterStandbyHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
