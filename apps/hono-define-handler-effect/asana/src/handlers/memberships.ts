import { Hono } from 'hono'
import {
  getMembershipsHandler,
  postMembershipsHandler,
  getMembershipsMembershipGidHandler,
  putMembershipsMembershipGidHandler,
  deleteMembershipsMembershipGidHandler,
} from '../routes'

export const membershipsHandler = new Hono()
  .get(
    '/memberships',
    getMembershipsHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/memberships',
    postMembershipsHandler(async (c, { query, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/memberships/:membership_gid',
    getMembershipsMembershipGidHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/memberships/:membership_gid',
    putMembershipsMembershipGidHandler(async (c, { param, query, json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/memberships/:membership_gid',
    deleteMembershipsMembershipGidHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
