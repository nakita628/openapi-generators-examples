import { Hono } from 'hono'
import {
  getGroupsHandler,
  postGroupsHandler,
  postGroupsMessagesMetadataFiltersHandler,
  getGroupsMessagesIDHandler,
  deleteGroupsMessagesIDHandler,
  getGroupsMessagesIDMetadataHandler,
  postGroupsMessagesIDMetadataHandler,
  getGroupsMessagesIDMetadataCollectionsHandler,
  postGroupsSchedulesHandler,
  getGroupsStatusesHandler,
  getGroupsIDHandler,
  patchGroupsIDHandler,
  getGroupsIDMembershipsHandler,
  postGroupsIDMembershipsHandler,
  deleteGroupsIDMembershipsHandler,
  patchGroupsIDMembershipsHandler,
  getGroupsIDMessagesHandler,
  postGroupsIDMessagesHandler,
  postGroupsIDSchedulesHandler,
  getGroupsIDStatusesHandler,
} from '../routes'

export const groupsHandler = new Hono()
  .get(
    '/groups',
    getGroupsHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/groups',
    postGroupsHandler(async (c, { form }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/groups/messages/metadata/filters',
    postGroupsMessagesMetadataFiltersHandler(async (c, { form }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/groups/messages/:ID',
    getGroupsMessagesIDHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/groups/messages/:ID',
    deleteGroupsMessagesIDHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/groups/messages/:ID/metadata',
    getGroupsMessagesIDMetadataHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/groups/messages/:ID/metadata',
    postGroupsMessagesIDMetadataHandler(async (c, { param, form }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/groups/messages/:ID/metadata/collections',
    getGroupsMessagesIDMetadataCollectionsHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/groups/schedules',
    postGroupsSchedulesHandler(async (c, { form }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/groups/statuses',
    getGroupsStatusesHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/groups/:ID',
    getGroupsIDHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .patch(
    '/groups/:ID',
    patchGroupsIDHandler(async (c, { param, form }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/groups/:ID/memberships',
    getGroupsIDMembershipsHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/groups/:ID/memberships',
    postGroupsIDMembershipsHandler(async (c, { param, form }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/groups/:ID/memberships',
    deleteGroupsIDMembershipsHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .patch(
    '/groups/:ID/memberships',
    patchGroupsIDMembershipsHandler(async (c, { param, form }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/groups/:ID/messages',
    getGroupsIDMessagesHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/groups/:ID/messages',
    postGroupsIDMessagesHandler(async (c, { param, form }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/groups/:ID/schedules',
    postGroupsIDSchedulesHandler(async (c, { param, form }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/groups/:ID/statuses',
    getGroupsIDStatusesHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
