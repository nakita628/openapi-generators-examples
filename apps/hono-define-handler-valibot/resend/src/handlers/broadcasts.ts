import { Hono } from 'hono'
import {
  getBroadcastsHandler,
  postBroadcastsHandler,
  getBroadcastsIdHandler,
  deleteBroadcastsIdHandler,
  patchBroadcastsIdHandler,
  postBroadcastsIdSendHandler,
  postBroadcastsIdCancelHandler,
  postBroadcastsIdDuplicateHandler,
  getBroadcastsIdRecipientsHandler,
  getBroadcastsIdClickedLinksHandler,
} from '../routes'

export const broadcastsHandler = new Hono()
  .get(
    '/broadcasts',
    getBroadcastsHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/broadcasts',
    postBroadcastsHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/broadcasts/:id',
    getBroadcastsIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/broadcasts/:id',
    deleteBroadcastsIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .patch(
    '/broadcasts/:id',
    patchBroadcastsIdHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/broadcasts/:id/send',
    postBroadcastsIdSendHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/broadcasts/:id/cancel',
    postBroadcastsIdCancelHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/broadcasts/:id/duplicate',
    postBroadcastsIdDuplicateHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/broadcasts/:id/recipients',
    getBroadcastsIdRecipientsHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/broadcasts/:id/clicked-links',
    getBroadcastsIdClickedLinksHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
