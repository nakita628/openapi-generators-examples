import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'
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
    sValidator('param', z.object({ office_hours_schedule_id: z.string(), id: z.string() })),
    sValidator('header', z.object({ 'intercom-version': IntercomVersionSchema.exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/office_hours_schedules/:office_hours_schedule_id/office_hours_exceptions/:id',
    sValidator('param', z.object({ office_hours_schedule_id: z.string(), id: z.string() })),
    sValidator('header', z.object({ 'intercom-version': IntercomVersionSchema.exactOptional() })),
    sValidator('json', UpdateOfficeHoursExceptionRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/office_hours_schedules/:office_hours_schedule_id/office_hours_exceptions/:id',
    sValidator('param', z.object({ office_hours_schedule_id: z.string(), id: z.string() })),
    sValidator('header', z.object({ 'intercom-version': IntercomVersionSchema.exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/office_hours_schedules/:office_hours_schedule_id/office_hours_exceptions',
    sValidator('param', z.object({ office_hours_schedule_id: z.string() })),
    sValidator('header', z.object({ 'intercom-version': IntercomVersionSchema.exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/office_hours_schedules/:office_hours_schedule_id/office_hours_exceptions',
    sValidator('param', z.object({ office_hours_schedule_id: z.string() })),
    sValidator('header', z.object({ 'intercom-version': IntercomVersionSchema.exactOptional() })),
    sValidator('json', CreateOfficeHoursExceptionRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/office_hours_schedules/:id',
    sValidator('param', z.object({ id: z.string() })),
    sValidator('header', z.object({ 'intercom-version': IntercomVersionSchema.exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/office_hours_schedules/:id',
    sValidator('param', z.object({ id: z.string() })),
    sValidator('header', z.object({ 'intercom-version': IntercomVersionSchema.exactOptional() })),
    sValidator('json', UpdateOfficeHoursScheduleRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/office_hours_schedules/:id',
    sValidator('param', z.object({ id: z.string() })),
    sValidator('header', z.object({ 'intercom-version': IntercomVersionSchema.exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/office_hours_schedules',
    sValidator('header', z.object({ 'intercom-version': IntercomVersionSchema.exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/office_hours_schedules',
    sValidator('header', z.object({ 'intercom-version': IntercomVersionSchema.exactOptional() })),
    sValidator('json', CreateOfficeHoursScheduleRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
