import { Hono } from 'hono'
import {
  putUsersApplicationsetsApplicationSetIdHandler,
  deleteUsersApplicationsetsApplicationSetIdHandler,
  getUsersInitiatedworkflowsHandler,
  getUsersIntegrationsHandler,
  getUsersUserIdApplicationsetsHandler,
  postUsersUserIdApplicationsetsHandler,
  getUsersUserIdYourcampusurlHandler,
} from '../routes'

export const usersHandler = new Hono()
  .put(
    '/users/applicationsets/:applicationSetId',
    putUsersApplicationsetsApplicationSetIdHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/users/applicationsets/:applicationSetId',
    deleteUsersApplicationsetsApplicationSetIdHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/users/initiatedworkflows',
    getUsersInitiatedworkflowsHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/users/integrations',
    getUsersIntegrationsHandler(async (c, { header }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/users/:userId/applicationsets',
    getUsersUserIdApplicationsetsHandler(async (c, { param, query, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/users/:userId/applicationsets',
    postUsersUserIdApplicationsetsHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/users/:userId/yourcampusurl',
    getUsersUserIdYourcampusurlHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
