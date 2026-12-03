import { Hono } from 'hono'
import {
  getActionModifyInstanceEventWindowHandler,
  postActionModifyInstanceEventWindowHandler,
} from '../routes'

export const actionModifyInstanceEventWindowHandler = new Hono()
  .get(
    '/#Action=ModifyInstanceEventWindow',
    getActionModifyInstanceEventWindowHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/#Action=ModifyInstanceEventWindow',
    postActionModifyInstanceEventWindowHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
