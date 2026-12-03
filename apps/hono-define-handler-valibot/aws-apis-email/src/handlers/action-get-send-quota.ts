import { Hono } from 'hono'
import { getActionGetSendQuotaHandler, postActionGetSendQuotaHandler } from '../routes'

export const actionGetSendQuotaHandler = new Hono()
  .get(
    '/#Action=GetSendQuota',
    getActionGetSendQuotaHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/#Action=GetSendQuota',
    postActionGetSendQuotaHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
