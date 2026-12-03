import { Hono } from 'hono'
import {
  getShieldInformationBarrierReportsHandler,
  postShieldInformationBarrierReportsHandler,
  getShieldInformationBarrierReportsShieldInformationBarrierReportIdHandler,
} from '../routes'

export const shieldInformationBarrierReportsHandler = new Hono()
  .get(
    '/shield_information_barrier_reports',
    getShieldInformationBarrierReportsHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/shield_information_barrier_reports',
    postShieldInformationBarrierReportsHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/shield_information_barrier_reports/:shield_information_barrier_report_id',
    getShieldInformationBarrierReportsShieldInformationBarrierReportIdHandler(
      async (c, { param }) => { throw new Error('Not implemented') },
    ),
  )
