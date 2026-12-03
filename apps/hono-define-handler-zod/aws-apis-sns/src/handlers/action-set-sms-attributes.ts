import { Hono } from 'hono'
import { getActionSetSMSAttributesHandler, postActionSetSMSAttributesHandler } from '../routes'

export const actionSetSmsAttributesHandler = new Hono()
  .get(
    '/#Action=SetSMSAttributes',
    getActionSetSMSAttributesHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/#Action=SetSMSAttributes',
    postActionSetSMSAttributesHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
