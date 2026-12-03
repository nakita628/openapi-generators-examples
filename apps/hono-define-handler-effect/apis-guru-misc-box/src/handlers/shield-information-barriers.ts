import { Hono } from 'hono'
import {
  getShieldInformationBarriersHandler,
  postShieldInformationBarriersHandler,
  postShieldInformationBarriersChangeStatusHandler,
  getShieldInformationBarriersShieldInformationBarrierIdHandler,
} from '../routes'

export const shieldInformationBarriersHandler = new Hono()
  .get(
    '/shield_information_barriers',
    getShieldInformationBarriersHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/shield_information_barriers',
    postShieldInformationBarriersHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/shield_information_barriers/change_status',
    postShieldInformationBarriersChangeStatusHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/shield_information_barriers/:shield_information_barrier_id',
    getShieldInformationBarriersShieldInformationBarrierIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
