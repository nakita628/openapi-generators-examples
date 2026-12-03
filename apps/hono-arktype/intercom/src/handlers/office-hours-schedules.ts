import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'
import {
  CreateOfficeHoursScheduleRequestSchema,
  UpdateOfficeHoursScheduleRequestSchema,
  CreateOfficeHoursExceptionRequestSchema,
  UpdateOfficeHoursExceptionRequestSchema,
  IntercomVersionSchema,
} from '../components'

export const officeHoursSchedulesHandler = new Hono()
  .get(
    '/office_hours_schedules/:office_hours_schedule_id/office_hours_exceptions/:id',
    sValidator('param', type({ office_hours_schedule_id: 'string', id: 'string' })),
    sValidator('header', type({ 'intercom-version?': IntercomVersionSchema })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/office_hours_schedules/:office_hours_schedule_id/office_hours_exceptions/:id',
    sValidator('param', type({ office_hours_schedule_id: 'string', id: 'string' })),
    sValidator('header', type({ 'intercom-version?': IntercomVersionSchema })),
    sValidator('json', UpdateOfficeHoursExceptionRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/office_hours_schedules/:office_hours_schedule_id/office_hours_exceptions/:id',
    sValidator('param', type({ office_hours_schedule_id: 'string', id: 'string' })),
    sValidator('header', type({ 'intercom-version?': IntercomVersionSchema })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/office_hours_schedules/:office_hours_schedule_id/office_hours_exceptions',
    sValidator('param', type({ office_hours_schedule_id: 'string' })),
    sValidator('header', type({ 'intercom-version?': IntercomVersionSchema })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/office_hours_schedules/:office_hours_schedule_id/office_hours_exceptions',
    sValidator('param', type({ office_hours_schedule_id: 'string' })),
    sValidator('header', type({ 'intercom-version?': IntercomVersionSchema })),
    sValidator('json', CreateOfficeHoursExceptionRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/office_hours_schedules/:id',
    sValidator('param', type({ id: 'string' })),
    sValidator('header', type({ 'intercom-version?': IntercomVersionSchema })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/office_hours_schedules/:id',
    sValidator('param', type({ id: 'string' })),
    sValidator('header', type({ 'intercom-version?': IntercomVersionSchema })),
    sValidator('json', UpdateOfficeHoursScheduleRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/office_hours_schedules/:id',
    sValidator('param', type({ id: 'string' })),
    sValidator('header', type({ 'intercom-version?': IntercomVersionSchema })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/office_hours_schedules',
    sValidator('header', type({ 'intercom-version?': IntercomVersionSchema })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/office_hours_schedules',
    sValidator('header', type({ 'intercom-version?': IntercomVersionSchema })),
    sValidator('json', CreateOfficeHoursScheduleRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
