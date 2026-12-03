import { Hono } from 'hono'
import { postMembershipDatasourcesGetHandler, postMembershipRemovalHandler } from '../routes'

export const membershipHandler = new Hono()
  .post(
    '/membership/datasources/get',
    postMembershipDatasourcesGetHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/membership/removal',
    postMembershipRemovalHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
  )
