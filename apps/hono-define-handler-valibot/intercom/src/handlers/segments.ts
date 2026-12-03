import { Hono } from 'hono'
import { getSegmentsHandler, getSegmentsSegmentIdHandler } from '../routes'

export const segmentsHandler = new Hono()
  .get(
    '/segments',
    getSegmentsHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/segments/:segment_id',
    getSegmentsSegmentIdHandler(async (c, { param, query, header }) => { throw new Error('Not implemented') }),
  )
