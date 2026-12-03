import { Hono } from 'hono'
import {
  getV3SchedulesHandler,
  postV3SchedulesHandler,
  getV3SchedulesIdHandler,
  putV3SchedulesIdHandler,
  deleteV3SchedulesIdHandler,
  getV3SchedulesIdAuditRecordsHandler,
  getV3SchedulesIdCustomShiftsHandler,
  postV3SchedulesIdCustomShiftsHandler,
  getV3SchedulesIdCustomShiftsCustomShiftIdHandler,
  putV3SchedulesIdCustomShiftsCustomShiftIdHandler,
  deleteV3SchedulesIdCustomShiftsCustomShiftIdHandler,
  getV3SchedulesIdOverridesHandler,
  postV3SchedulesIdOverridesHandler,
  getV3SchedulesIdOverridesOverrideIdHandler,
  putV3SchedulesIdOverridesOverrideIdHandler,
  deleteV3SchedulesIdOverridesOverrideIdHandler,
  getV3SchedulesIdRotationsHandler,
  postV3SchedulesIdRotationsHandler,
  getV3SchedulesIdRotationsRotationIdHandler,
  deleteV3SchedulesIdRotationsRotationIdHandler,
  getV3SchedulesIdRotationsRotationIdEventsHandler,
  postV3SchedulesIdRotationsRotationIdEventsHandler,
  getV3SchedulesIdRotationsRotationIdEventsEventIdHandler,
  putV3SchedulesIdRotationsRotationIdEventsEventIdHandler,
  deleteV3SchedulesIdRotationsRotationIdEventsEventIdHandler,
} from '../routes'

export const v3Handler = new Hono()
  .get(
    '/v3/schedules',
    getV3SchedulesHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v3/schedules',
    postV3SchedulesHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v3/schedules/:id',
    getV3SchedulesIdHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/v3/schedules/:id',
    putV3SchedulesIdHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/v3/schedules/:id',
    deleteV3SchedulesIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v3/schedules/:id/audit/records',
    getV3SchedulesIdAuditRecordsHandler(async (c, { param, query, header }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v3/schedules/:id/custom_shifts',
    getV3SchedulesIdCustomShiftsHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v3/schedules/:id/custom_shifts',
    postV3SchedulesIdCustomShiftsHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v3/schedules/:id/custom_shifts/:custom_shift_id',
    getV3SchedulesIdCustomShiftsCustomShiftIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/v3/schedules/:id/custom_shifts/:custom_shift_id',
    putV3SchedulesIdCustomShiftsCustomShiftIdHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/v3/schedules/:id/custom_shifts/:custom_shift_id',
    deleteV3SchedulesIdCustomShiftsCustomShiftIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v3/schedules/:id/overrides',
    getV3SchedulesIdOverridesHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v3/schedules/:id/overrides',
    postV3SchedulesIdOverridesHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v3/schedules/:id/overrides/:override_id',
    getV3SchedulesIdOverridesOverrideIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/v3/schedules/:id/overrides/:override_id',
    putV3SchedulesIdOverridesOverrideIdHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/v3/schedules/:id/overrides/:override_id',
    deleteV3SchedulesIdOverridesOverrideIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v3/schedules/:id/rotations',
    getV3SchedulesIdRotationsHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v3/schedules/:id/rotations',
    postV3SchedulesIdRotationsHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v3/schedules/:id/rotations/:rotation_id',
    getV3SchedulesIdRotationsRotationIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/v3/schedules/:id/rotations/:rotation_id',
    deleteV3SchedulesIdRotationsRotationIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v3/schedules/:id/rotations/:rotation_id/events',
    getV3SchedulesIdRotationsRotationIdEventsHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v3/schedules/:id/rotations/:rotation_id/events',
    postV3SchedulesIdRotationsRotationIdEventsHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v3/schedules/:id/rotations/:rotation_id/events/:event_id',
    getV3SchedulesIdRotationsRotationIdEventsEventIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/v3/schedules/:id/rotations/:rotation_id/events/:event_id',
    putV3SchedulesIdRotationsRotationIdEventsEventIdHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/v3/schedules/:id/rotations/:rotation_id/events/:event_id',
    deleteV3SchedulesIdRotationsRotationIdEventsEventIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
