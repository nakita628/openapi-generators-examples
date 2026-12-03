import { Hono } from 'hono'
import {
  postGroupMembershipsHandler,
  getGroupMembershipsGroupMembershipIdHandler,
  putGroupMembershipsGroupMembershipIdHandler,
  deleteGroupMembershipsGroupMembershipIdHandler,
} from '../routes'

export const groupMembershipsHandler = new Hono()
  .post(
    '/group_memberships',
    postGroupMembershipsHandler(async (c, { query, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/group_memberships/:group_membership_id',
    getGroupMembershipsGroupMembershipIdHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/group_memberships/:group_membership_id',
    putGroupMembershipsGroupMembershipIdHandler(async (c, { param, query, json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/group_memberships/:group_membership_id',
    deleteGroupMembershipsGroupMembershipIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
