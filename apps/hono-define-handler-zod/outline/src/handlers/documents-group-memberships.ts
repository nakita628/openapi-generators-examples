import { Hono } from 'hono'
import { postDocumentsGroupMembershipsHandler } from '../routes'

export const documentsGroupMembershipsHandler = new Hono().post(
  '/documents.group_memberships',
  postDocumentsGroupMembershipsHandler(async (c, { json }) => { throw new Error('Not implemented') }),
)
