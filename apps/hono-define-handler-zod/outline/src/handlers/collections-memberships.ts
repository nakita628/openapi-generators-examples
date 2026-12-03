import { Hono } from 'hono'
import { postCollectionsMembershipsHandler } from '../routes'

export const collectionsMembershipsHandler = new Hono().post(
  '/collections.memberships',
  postCollectionsMembershipsHandler(async (c, { json }) => { throw new Error('Not implemented') }),
)
