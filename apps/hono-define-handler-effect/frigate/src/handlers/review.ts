import { Hono } from 'hono'
import {
  getReviewHandler,
  getReviewSummaryHandler,
  getReviewActivityMotionHandler,
  getReviewEventEventIdHandler,
  getReviewReviewIdHandler,
  putReviewReviewIdRegenerateDescriptionHandler,
  deleteReviewReviewIdViewedHandler,
  postReviewSummarizeStartStartTsEndEndTsHandler,
  getReviewReviewIdClipMp4Handler,
  getReviewEventIdPreviewHandler,
} from '../routes'

export const reviewHandler = new Hono()
  .get(
    '/review',
    getReviewHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/review/summary',
    getReviewSummaryHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/review/activity/motion',
    getReviewActivityMotionHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/review/event/:event_id',
    getReviewEventEventIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/review/:review_id',
    getReviewReviewIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/review/:review_id/regenerate_description',
    putReviewReviewIdRegenerateDescriptionHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/review/:review_id/viewed',
    deleteReviewReviewIdViewedHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/review/summarize/start/:start_ts/end/:end_ts',
    postReviewSummarizeStartStartTsEndEndTsHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/review/:review_id/clip.mp4',
    getReviewReviewIdClipMp4Handler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/review/:event_id/preview',
    getReviewEventIdPreviewHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
