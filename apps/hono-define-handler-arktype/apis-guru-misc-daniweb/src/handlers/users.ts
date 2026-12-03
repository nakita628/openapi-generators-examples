import { Hono } from 'hono'
import {
  getUsersHandler,
  postUsersInvitesHandler,
  postUsersMetadataFiltersHandler,
  getUsersNearbyHandler,
  postUsersSearchesHandler,
  getUsersIDHandler,
  getUsersIDGroupsHandler,
  getUsersIDGroupsMessagesHandler,
  postUsersIDMessagesHandler,
  getUsersIDMetadataHandler,
  postUsersIDMetadataHandler,
  getUsersIDMetadataCollectionsHandler,
  getUsersIDPositionsHandler,
  getUsersIDSynergiesHandler,
  patchUsersIDSynergiesHandler,
  getUsersHandler2,
  patchUsersHandler,
} from '../routes'

export const usersHandler = new Hono()
  .get(
    '/users',
    getUsersHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/users/invites',
    postUsersInvitesHandler(async (c, { form }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/users/metadata/filters',
    postUsersMetadataFiltersHandler(async (c, { form }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/users/nearby',
    getUsersNearbyHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/users/searches',
    postUsersSearchesHandler(async (c, { form }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/users/:ID',
    getUsersIDHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/users/:ID/groups',
    getUsersIDGroupsHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/users/:ID/groups/messages',
    getUsersIDGroupsMessagesHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/users/:ID/messages',
    postUsersIDMessagesHandler(async (c, { param, form }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/users/:ID/metadata',
    getUsersIDMetadataHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/users/:ID/metadata',
    postUsersIDMetadataHandler(async (c, { param, form }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/users/:ID/metadata/collections',
    getUsersIDMetadataCollectionsHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/users/:ID/positions',
    getUsersIDPositionsHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/users/:ID/synergies',
    getUsersIDSynergiesHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .patch(
    '/users/:ID/synergies',
    patchUsersIDSynergiesHandler(async (c, { param, form }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/users/~',
    getUsersHandler2(async (c) => { throw new Error('Not implemented') }),
  )
  .patch(
    '/users/~',
    patchUsersHandler(async (c, { form }) => { throw new Error('Not implemented') }),
  )
