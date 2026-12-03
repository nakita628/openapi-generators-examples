import { Hono } from 'hono'
import {
  getShieldInformationBarrierSegmentMembersShieldInformationBarrierSegmentMemberIdHandler,
  deleteShieldInformationBarrierSegmentMembersShieldInformationBarrierSegmentMemberIdHandler,
  getShieldInformationBarrierSegmentMembersHandler,
  postShieldInformationBarrierSegmentMembersHandler,
} from '../routes'

export const shieldInformationBarrierSegmentMembersHandler = new Hono()
  .get(
    '/shield_information_barrier_segment_members/:shield_information_barrier_segment_member_id',
    getShieldInformationBarrierSegmentMembersShieldInformationBarrierSegmentMemberIdHandler(
      async (c, { param }) => { throw new Error('Not implemented') },
    ),
  )
  .delete(
    '/shield_information_barrier_segment_members/:shield_information_barrier_segment_member_id',
    deleteShieldInformationBarrierSegmentMembersShieldInformationBarrierSegmentMemberIdHandler(
      async (c, { param }) => { throw new Error('Not implemented') },
    ),
  )
  .get(
    '/shield_information_barrier_segment_members',
    getShieldInformationBarrierSegmentMembersHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/shield_information_barrier_segment_members',
    postShieldInformationBarrierSegmentMembersHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
