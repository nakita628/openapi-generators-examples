import { Hono } from 'hono'
import {
  getActionDeleteInstanceEventWindowHandler,
  postActionDeleteInstanceEventWindowHandler,
} from '../routes'

export const actionDeleteInstanceEventWindowHandler = new Hono()
  .get(
    '/#Action=DeleteInstanceEventWindow',
    getActionDeleteInstanceEventWindowHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/#Action=DeleteInstanceEventWindow',
    postActionDeleteInstanceEventWindowHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
