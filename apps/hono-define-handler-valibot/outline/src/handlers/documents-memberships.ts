import { Hono } from 'hono'
import { postDocumentsMembershipsHandler } from '../routes'

export const documentsMembershipsHandler = new Hono().post(
  '/documents.memberships',
  postDocumentsMembershipsHandler(async (c, { json }) => { throw new Error('Not implemented') }),
)
