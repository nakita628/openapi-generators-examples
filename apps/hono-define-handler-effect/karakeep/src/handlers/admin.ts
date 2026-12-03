import { Hono } from 'hono'
import {
  putAdminUsersUserIdHandler,
  postAdminJobsTriggerRecrawlHandler,
  postAdminJobsTriggerReindexHandler,
  postAdminJobsTriggerInferenceHandler,
} from '../routes'

export const adminHandler = new Hono()
  .put(
    '/admin/users/:userId',
    putAdminUsersUserIdHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/admin/jobs/trigger/recrawl',
    postAdminJobsTriggerRecrawlHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/admin/jobs/trigger/reindex',
    postAdminJobsTriggerReindexHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/admin/jobs/trigger/inference',
    postAdminJobsTriggerInferenceHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
