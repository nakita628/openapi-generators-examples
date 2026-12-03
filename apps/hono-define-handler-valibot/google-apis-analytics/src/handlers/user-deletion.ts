import { Hono } from 'hono'
import { postUserDeletionUserDeletionRequestsUpsertHandler } from '../routes'

export const userDeletionHandler = new Hono().post(
  '/userDeletion/userDeletionRequests:upsert',
  postUserDeletionUserDeletionRequestsUpsertHandler(async (c, { query, json }) => { throw new Error('Not implemented') }),
)
