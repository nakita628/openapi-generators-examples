import { Hono } from 'hono'
import {
  getShieldInformationBarrierSegmentsShieldInformationBarrierSegmentIdHandler,
  putShieldInformationBarrierSegmentsShieldInformationBarrierSegmentIdHandler,
  deleteShieldInformationBarrierSegmentsShieldInformationBarrierSegmentIdHandler,
  getShieldInformationBarrierSegmentsHandler,
  postShieldInformationBarrierSegmentsHandler,
} from '../routes'

export const shieldInformationBarrierSegmentsHandler = new Hono()
  .get(
    '/shield_information_barrier_segments/:shield_information_barrier_segment_id',
    getShieldInformationBarrierSegmentsShieldInformationBarrierSegmentIdHandler(
      async (c, { param }) => { throw new Error('Not implemented') },
    ),
  )
  .put(
    '/shield_information_barrier_segments/:shield_information_barrier_segment_id',
    putShieldInformationBarrierSegmentsShieldInformationBarrierSegmentIdHandler(
      async (c, { param, json }) => { throw new Error('Not implemented') },
    ),
  )
  .delete(
    '/shield_information_barrier_segments/:shield_information_barrier_segment_id',
    deleteShieldInformationBarrierSegmentsShieldInformationBarrierSegmentIdHandler(
      async (c, { param }) => { throw new Error('Not implemented') },
    ),
  )
  .get(
    '/shield_information_barrier_segments',
    getShieldInformationBarrierSegmentsHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/shield_information_barrier_segments',
    postShieldInformationBarrierSegmentsHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
