import { Hono } from 'hono'
import {
  getActionModifyInstanceEventStartTimeHandler,
  postActionModifyInstanceEventStartTimeHandler,
} from '../routes'

export const actionModifyInstanceEventStartTimeHandler = new Hono()
  .get(
    '/#Action=ModifyInstanceEventStartTime',
    getActionModifyInstanceEventStartTimeHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/#Action=ModifyInstanceEventStartTime',
    postActionModifyInstanceEventStartTimeHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
