import { Hono } from 'hono'
import {
  getActionResetInstanceAttributeHandler,
  postActionResetInstanceAttributeHandler,
} from '../routes'

export const actionResetInstanceAttributeHandler = new Hono()
  .get(
    '/#Action=ResetInstanceAttribute',
    getActionResetInstanceAttributeHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/#Action=ResetInstanceAttribute',
    postActionResetInstanceAttributeHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
