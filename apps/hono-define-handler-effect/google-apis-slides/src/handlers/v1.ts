import { Hono } from 'hono'
import {
  postV1PresentationsHandler,
  getV1PresentationsPresentationIdHandler,
  getV1PresentationsPresentationIdPagesPageObjectIdHandler,
  getV1PresentationsPresentationIdPagesPageObjectIdThumbnailHandler,
  postV1PresentationsPresentationIdBatchUpdateHandler,
} from '../routes'

export const v1Handler = new Hono()
  .post(
    '/v1/presentations',
    postV1PresentationsHandler(async (c, { query, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v1/presentations/:presentationId',
    getV1PresentationsPresentationIdHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v1/presentations/:presentationId/pages/:pageObjectId',
    getV1PresentationsPresentationIdPagesPageObjectIdHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v1/presentations/:presentationId/pages/:pageObjectId/thumbnail',
    getV1PresentationsPresentationIdPagesPageObjectIdThumbnailHandler(
      async (c, { param, query }) => { throw new Error('Not implemented') },
    ),
  )
  .post(
    '/v1/presentations/:presentationId:batchUpdate',
    postV1PresentationsPresentationIdBatchUpdateHandler(async (c, { param, query, json }) => { throw new Error('Not implemented') }),
  )
