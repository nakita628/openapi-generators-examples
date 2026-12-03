import { Hono } from 'hono'
import { getActionAddPartnerHandler, postActionAddPartnerHandler } from '../routes'

export const actionAddPartnerHandler = new Hono()
  .get(
    '/#Action=AddPartner',
    getActionAddPartnerHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/#Action=AddPartner',
    postActionAddPartnerHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
