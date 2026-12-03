import { Hono } from 'hono'
import {
  getEventsHandler,
  getEventsExploreHandler,
  getEventsSearchHandler,
  getEventsSummaryHandler,
  getEventsEventIdHandler,
  deleteEventsEventIdHandler,
  postEventsEventIdPlusHandler,
  putEventsEventIdFalsePositiveHandler,
  postEventsEventIdSubLabelHandler,
  postEventsEventIdRecognizedLicensePlateHandler,
  postEventsEventIdAttributesHandler,
  postEventsEventIdDescriptionHandler,
  putEventsEventIdDescriptionRegenerateHandler,
  deleteEventsIndexHandler,
  postEventsCameraNameLabelCreateHandler,
  putEventsEventIdEndHandler,
  getEventsEventIdSnapshotJpgHandler,
  getEventsEventIdThumbnailExtensionHandler,
  getEventsEventIdSnapshotCleanWebpHandler,
  getEventsEventIdClipMp4Handler,
  getEventsEventIdPreviewGifHandler,
} from '../routes'

export const eventsHandler = new Hono()
  .get(
    '/events',
    getEventsHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/events/explore',
    getEventsExploreHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/events/search',
    getEventsSearchHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/events/summary',
    getEventsSummaryHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/events/:event_id',
    getEventsEventIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/events/:event_id',
    deleteEventsEventIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/events/:event_id/plus',
    postEventsEventIdPlusHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/events/:event_id/false_positive',
    putEventsEventIdFalsePositiveHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/events/:event_id/sub_label',
    postEventsEventIdSubLabelHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/events/:event_id/recognized_license_plate',
    postEventsEventIdRecognizedLicensePlateHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/events/:event_id/attributes',
    postEventsEventIdAttributesHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/events/:event_id/description',
    postEventsEventIdDescriptionHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/events/:event_id/description/regenerate',
    putEventsEventIdDescriptionRegenerateHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/events/',
    deleteEventsIndexHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/events/:camera_name/:label/create',
    postEventsCameraNameLabelCreateHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/events/:event_id/end',
    putEventsEventIdEndHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/events/:event_id/snapshot.jpg',
    getEventsEventIdSnapshotJpgHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/events/:event_id/thumbnail.:extension',
    getEventsEventIdThumbnailExtensionHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/events/:event_id/snapshot-clean.webp',
    getEventsEventIdSnapshotCleanWebpHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/events/:event_id/clip.mp4',
    getEventsEventIdClipMp4Handler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/events/:event_id/preview.gif',
    getEventsEventIdPreviewGifHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
