import { Hono } from 'hono'
import {
  getTimelineHandler,
  postTimelineHandler,
  getTimelineIdHandler,
  putTimelineIdHandler,
  deleteTimelineIdHandler,
  patchTimelineIdHandler,
  getTimelineItemIdAttachmentsHandler,
  postTimelineItemIdAttachmentsHandler,
  getTimelineItemIdAttachmentsAttachmentIdHandler,
  deleteTimelineItemIdAttachmentsAttachmentIdHandler,
} from '../routes'

export const timelineHandler = new Hono()
  .get(
    '/timeline',
    getTimelineHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/timeline',
    postTimelineHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/timeline/:id',
    getTimelineIdHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/timeline/:id',
    putTimelineIdHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/timeline/:id',
    deleteTimelineIdHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .patch(
    '/timeline/:id',
    patchTimelineIdHandler(async (c, { param, query, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/timeline/:itemId/attachments',
    getTimelineItemIdAttachmentsHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/timeline/:itemId/attachments',
    postTimelineItemIdAttachmentsHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/timeline/:itemId/attachments/:attachmentId',
    getTimelineItemIdAttachmentsAttachmentIdHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/timeline/:itemId/attachments/:attachmentId',
    deleteTimelineItemIdAttachmentsAttachmentIdHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
