import { Hono } from 'hono'
import {
  getSchedulesScheduleAIndexHandler,
  getSchedulesScheduleAByEmployerIndexHandler,
  getSchedulesScheduleAByOccupationIndexHandler,
  getSchedulesScheduleABySizeIndexHandler,
  getSchedulesScheduleABySizeByCandidateIndexHandler,
  getSchedulesScheduleAByStateIndexHandler,
  getSchedulesScheduleAByStateByCandidateIndexHandler,
  getSchedulesScheduleAByStateByCandidateTotalsIndexHandler,
  getSchedulesScheduleAByStateTotalsIndexHandler,
  getSchedulesScheduleAByZipIndexHandler,
  getSchedulesScheduleAEfileIndexHandler,
  getSchedulesScheduleASubIdIndexHandler,
  getSchedulesScheduleBIndexHandler,
  getSchedulesScheduleBByPurposeIndexHandler,
  getSchedulesScheduleBByRecipientIndexHandler,
  getSchedulesScheduleBByRecipientIdIndexHandler,
  getSchedulesScheduleBEfileIndexHandler,
  getSchedulesScheduleBSubIdIndexHandler,
  getSchedulesScheduleCIndexHandler,
  getSchedulesScheduleCSubIdIndexHandler,
  getSchedulesScheduleDIndexHandler,
  getSchedulesScheduleDSubIdIndexHandler,
  getSchedulesScheduleEIndexHandler,
  getSchedulesScheduleEByCandidateIndexHandler,
  getSchedulesScheduleEEfileIndexHandler,
  getSchedulesScheduleETotalsByCandidateIndexHandler,
  getSchedulesScheduleFIndexHandler,
  getSchedulesScheduleFSubIdIndexHandler,
} from '../routes'

export const schedulesHandler = new Hono()
  .get(
    '/schedules/schedule_a/',
    getSchedulesScheduleAIndexHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/schedules/schedule_a/by_employer/',
    getSchedulesScheduleAByEmployerIndexHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/schedules/schedule_a/by_occupation/',
    getSchedulesScheduleAByOccupationIndexHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/schedules/schedule_a/by_size/',
    getSchedulesScheduleABySizeIndexHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/schedules/schedule_a/by_size/by_candidate/',
    getSchedulesScheduleABySizeByCandidateIndexHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/schedules/schedule_a/by_state/',
    getSchedulesScheduleAByStateIndexHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/schedules/schedule_a/by_state/by_candidate/',
    getSchedulesScheduleAByStateByCandidateIndexHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/schedules/schedule_a/by_state/by_candidate/totals/',
    getSchedulesScheduleAByStateByCandidateTotalsIndexHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/schedules/schedule_a/by_state/totals/',
    getSchedulesScheduleAByStateTotalsIndexHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/schedules/schedule_a/by_zip/',
    getSchedulesScheduleAByZipIndexHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/schedules/schedule_a/efile/',
    getSchedulesScheduleAEfileIndexHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/schedules/schedule_a/:sub_id/',
    getSchedulesScheduleASubIdIndexHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/schedules/schedule_b/',
    getSchedulesScheduleBIndexHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/schedules/schedule_b/by_purpose/',
    getSchedulesScheduleBByPurposeIndexHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/schedules/schedule_b/by_recipient/',
    getSchedulesScheduleBByRecipientIndexHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/schedules/schedule_b/by_recipient_id/',
    getSchedulesScheduleBByRecipientIdIndexHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/schedules/schedule_b/efile/',
    getSchedulesScheduleBEfileIndexHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/schedules/schedule_b/:sub_id/',
    getSchedulesScheduleBSubIdIndexHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/schedules/schedule_c/',
    getSchedulesScheduleCIndexHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/schedules/schedule_c/:sub_id/',
    getSchedulesScheduleCSubIdIndexHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/schedules/schedule_d/',
    getSchedulesScheduleDIndexHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/schedules/schedule_d/:sub_id/',
    getSchedulesScheduleDSubIdIndexHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/schedules/schedule_e/',
    getSchedulesScheduleEIndexHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/schedules/schedule_e/by_candidate/',
    getSchedulesScheduleEByCandidateIndexHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/schedules/schedule_e/efile/',
    getSchedulesScheduleEEfileIndexHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/schedules/schedule_e/totals/by_candidate/',
    getSchedulesScheduleETotalsByCandidateIndexHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/schedules/schedule_f/',
    getSchedulesScheduleFIndexHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/schedules/schedule_f/:sub_id/',
    getSchedulesScheduleFSubIdIndexHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
