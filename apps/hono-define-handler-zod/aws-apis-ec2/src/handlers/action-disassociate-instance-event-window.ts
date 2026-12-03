import { Hono } from 'hono'
import {
  getActionDisassociateInstanceEventWindowHandler,
  postActionDisassociateInstanceEventWindowHandler,
} from '../routes'

export const actionDisassociateInstanceEventWindowHandler = new Hono()
  .get(
    '/#Action=DisassociateInstanceEventWindow',
    getActionDisassociateInstanceEventWindowHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/#Action=DisassociateInstanceEventWindow',
    postActionDisassociateInstanceEventWindowHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
