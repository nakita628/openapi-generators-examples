import { Hono } from 'hono'
import {
  getActionResetImageAttributeHandler,
  postActionResetImageAttributeHandler,
} from '../routes'

export const actionResetImageAttributeHandler = new Hono()
  .get(
    '/#Action=ResetImageAttribute',
    getActionResetImageAttributeHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/#Action=ResetImageAttribute',
    postActionResetImageAttributeHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
