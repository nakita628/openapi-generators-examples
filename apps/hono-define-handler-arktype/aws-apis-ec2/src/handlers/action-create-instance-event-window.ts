import { Hono } from 'hono'
import {
  getActionCreateInstanceEventWindowHandler,
  postActionCreateInstanceEventWindowHandler,
} from '../routes'

export const actionCreateInstanceEventWindowHandler = new Hono()
  .get(
    '/#Action=CreateInstanceEventWindow',
    getActionCreateInstanceEventWindowHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/#Action=CreateInstanceEventWindow',
    postActionCreateInstanceEventWindowHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
