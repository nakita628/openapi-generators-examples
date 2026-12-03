import { Hono } from 'hono'
import {
  getShieldInformationBarrierSegmentRestrictionsShieldInformationBarrierSegmentRestrictionIdHandler,
  deleteShieldInformationBarrierSegmentRestrictionsShieldInformationBarrierSegmentRestrictionIdHandler,
  getShieldInformationBarrierSegmentRestrictionsHandler,
  postShieldInformationBarrierSegmentRestrictionsHandler,
} from '../routes'

export const shieldInformationBarrierSegmentRestrictionsHandler = new Hono()
  .get(
    '/shield_information_barrier_segment_restrictions/:shield_information_barrier_segment_restriction_id',
    getShieldInformationBarrierSegmentRestrictionsShieldInformationBarrierSegmentRestrictionIdHandler(
      async (c, { param }) => { throw new Error('Not implemented') },
    ),
  )
  .delete(
    '/shield_information_barrier_segment_restrictions/:shield_information_barrier_segment_restriction_id',
    deleteShieldInformationBarrierSegmentRestrictionsShieldInformationBarrierSegmentRestrictionIdHandler(
      async (c, { param }) => { throw new Error('Not implemented') },
    ),
  )
  .get(
    '/shield_information_barrier_segment_restrictions',
    getShieldInformationBarrierSegmentRestrictionsHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/shield_information_barrier_segment_restrictions',
    postShieldInformationBarrierSegmentRestrictionsHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
