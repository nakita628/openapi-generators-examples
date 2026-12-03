import { Hono } from 'hono'
import {
  getShuttleSystemsHandler,
  postShuttleSystemsHandler,
  getShuttleSystemsShuttleSystemIdHandler,
  putShuttleSystemsShuttleSystemIdHandler,
  deleteShuttleSystemsShuttleSystemIdHandler,
  postShuttleSystemsShuttleSystemIdIssueRegistrationTokenHandler,
} from '../routes'

export const shuttleSystemsHandler = new Hono()
  .get(
    '/shuttle_systems',
    getShuttleSystemsHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/shuttle_systems',
    postShuttleSystemsHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/shuttle_systems/:shuttle_system_id',
    getShuttleSystemsShuttleSystemIdHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/shuttle_systems/:shuttle_system_id',
    putShuttleSystemsShuttleSystemIdHandler(async (c, { param, header, json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/shuttle_systems/:shuttle_system_id',
    deleteShuttleSystemsShuttleSystemIdHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/shuttle_systems/:shuttle_system_id/issue_registration_token',
    postShuttleSystemsShuttleSystemIdIssueRegistrationTokenHandler(
      async (c, { param, header }) => { throw new Error('Not implemented') },
    ),
  )
