import { Hono } from 'hono'
import { getActionDeletePartnerHandler, postActionDeletePartnerHandler } from '../routes'

export const actionDeletePartnerHandler = new Hono()
  .get(
    '/#Action=DeletePartner',
    getActionDeletePartnerHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/#Action=DeletePartner',
    postActionDeletePartnerHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
