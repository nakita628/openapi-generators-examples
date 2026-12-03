import { Hono } from 'hono'
import { getActionGetSMSAttributesHandler, postActionGetSMSAttributesHandler } from '../routes'

export const actionGetSmsAttributesHandler = new Hono()
  .get(
    '/#Action=GetSMSAttributes',
    getActionGetSMSAttributesHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/#Action=GetSMSAttributes',
    postActionGetSMSAttributesHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
