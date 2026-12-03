import { Hono } from 'hono'
import {
  postEventsRestSearchHandler,
  postEventsAddHandler,
  putEventsEditEventIdHandler,
  deleteEventsDeleteEventIdHandler,
  getEventsHandler,
  postEventsIndexHandler,
  getEventsViewEventIdHandler,
  postEventsPublishEventIdHandler,
  postEventsUnpublishEventIdHandler,
  postEventsAddTagEventIdTagIdLocalLocalHandler,
  postEventsRemoveTagEventIdTagIdHandler,
  postEventsEnrichEventEventIdHandler,
} from '../routes'

export const eventsHandler = new Hono()
  .post(
    '/events/restSearch',
    postEventsRestSearchHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/events/add',
    postEventsAddHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/events/edit/:eventId',
    putEventsEditEventIdHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/events/delete/:eventId',
    deleteEventsDeleteEventIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/events',
    getEventsHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .post(
    '/events/index',
    postEventsIndexHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/events/view/:eventId',
    getEventsViewEventIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/events/publish/:eventId',
    postEventsPublishEventIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/events/unpublish/:eventId',
    postEventsUnpublishEventIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/events/addTag/:eventId/:tagId/local::local',
    postEventsAddTagEventIdTagIdLocalLocalHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/events/removeTag/:eventId/:tagId',
    postEventsRemoveTagEventIdTagIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/events/enrichEvent/:eventId',
    postEventsEnrichEventEventIdHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
