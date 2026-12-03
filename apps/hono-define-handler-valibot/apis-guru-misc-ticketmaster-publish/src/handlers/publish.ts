import { Hono } from 'hono'
import {
  postPublishV2AttractionsHandler,
  patchPublishV2AttractionsIdHandler,
  postPublishV2AttractionsIdVideosHandler,
  postPublishV2EntitlementsHandler,
  postPublishV2EventsHandler,
  patchPublishV2EventsIdHandler,
  postPublishV2EventsIdVideosHandler,
  postPublishV2ExtensionsHandler,
  postPublishV2VenuesHandler,
  patchPublishV2VenuesIdHandler,
} from '../routes'

export const publishHandler = new Hono()
  .post(
    '/publish/v2/attractions',
    postPublishV2AttractionsHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
  )
  .patch(
    '/publish/v2/attractions/:id',
    patchPublishV2AttractionsIdHandler(async (c, { param, header, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/publish/v2/attractions/:id/videos',
    postPublishV2AttractionsIdVideosHandler(async (c, { param, header, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/publish/v2/entitlements',
    postPublishV2EntitlementsHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/publish/v2/events',
    postPublishV2EventsHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
  )
  .patch(
    '/publish/v2/events/:id',
    patchPublishV2EventsIdHandler(async (c, { param, header, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/publish/v2/events/:id/videos',
    postPublishV2EventsIdVideosHandler(async (c, { param, header, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/publish/v2/extensions',
    postPublishV2ExtensionsHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/publish/v2/venues',
    postPublishV2VenuesHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
  )
  .patch(
    '/publish/v2/venues/:id',
    patchPublishV2VenuesIdHandler(async (c, { param, header, json }) => { throw new Error('Not implemented') }),
  )
