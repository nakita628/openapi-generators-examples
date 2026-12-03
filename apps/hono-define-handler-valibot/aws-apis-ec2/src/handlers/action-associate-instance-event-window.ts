import { Hono } from 'hono'
import {
  getActionAssociateInstanceEventWindowHandler,
  postActionAssociateInstanceEventWindowHandler,
} from '../routes'

export const actionAssociateInstanceEventWindowHandler = new Hono()
  .get(
    '/#Action=AssociateInstanceEventWindow',
    getActionAssociateInstanceEventWindowHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/#Action=AssociateInstanceEventWindow',
    postActionAssociateInstanceEventWindowHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
