import { Hono } from 'hono'
import {
  getOfficeHoursSchedulesOfficeHoursScheduleIdOfficeHoursExceptionsIdHandler,
  putOfficeHoursSchedulesOfficeHoursScheduleIdOfficeHoursExceptionsIdHandler,
  deleteOfficeHoursSchedulesOfficeHoursScheduleIdOfficeHoursExceptionsIdHandler,
  getOfficeHoursSchedulesOfficeHoursScheduleIdOfficeHoursExceptionsHandler,
  postOfficeHoursSchedulesOfficeHoursScheduleIdOfficeHoursExceptionsHandler,
  getOfficeHoursSchedulesIdHandler,
  putOfficeHoursSchedulesIdHandler,
  deleteOfficeHoursSchedulesIdHandler,
  getOfficeHoursSchedulesHandler,
  postOfficeHoursSchedulesHandler,
} from '../routes'

export const officeHoursSchedulesHandler = new Hono()
  .get(
    '/office_hours_schedules/:office_hours_schedule_id/office_hours_exceptions/:id',
    getOfficeHoursSchedulesOfficeHoursScheduleIdOfficeHoursExceptionsIdHandler(
      async (c, { param, header }) => { throw new Error('Not implemented') },
    ),
  )
  .put(
    '/office_hours_schedules/:office_hours_schedule_id/office_hours_exceptions/:id',
    putOfficeHoursSchedulesOfficeHoursScheduleIdOfficeHoursExceptionsIdHandler(
      async (c, { param, header, json }) => { throw new Error('Not implemented') },
    ),
  )
  .delete(
    '/office_hours_schedules/:office_hours_schedule_id/office_hours_exceptions/:id',
    deleteOfficeHoursSchedulesOfficeHoursScheduleIdOfficeHoursExceptionsIdHandler(
      async (c, { param, header }) => { throw new Error('Not implemented') },
    ),
  )
  .get(
    '/office_hours_schedules/:office_hours_schedule_id/office_hours_exceptions',
    getOfficeHoursSchedulesOfficeHoursScheduleIdOfficeHoursExceptionsHandler(
      async (c, { param, header }) => { throw new Error('Not implemented') },
    ),
  )
  .post(
    '/office_hours_schedules/:office_hours_schedule_id/office_hours_exceptions',
    postOfficeHoursSchedulesOfficeHoursScheduleIdOfficeHoursExceptionsHandler(
      async (c, { param, header, json }) => { throw new Error('Not implemented') },
    ),
  )
  .get(
    '/office_hours_schedules/:id',
    getOfficeHoursSchedulesIdHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/office_hours_schedules/:id',
    putOfficeHoursSchedulesIdHandler(async (c, { param, header, json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/office_hours_schedules/:id',
    deleteOfficeHoursSchedulesIdHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/office_hours_schedules',
    getOfficeHoursSchedulesHandler(async (c, { header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/office_hours_schedules',
    postOfficeHoursSchedulesHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
  )
