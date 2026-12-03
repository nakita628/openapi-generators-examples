import { Hono } from 'hono'
import { postCollectionsGroupMembershipsHandler } from '../routes'

export const collectionsGroupMembershipsHandler = new Hono().post(
  '/collections.group_memberships',
  postCollectionsGroupMembershipsHandler(async (c, { json }) => { throw new Error('Not implemented') }),
)
