import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type } from 'typebox'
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
    tbValidator(
      'param',
      Type.Object({ office_hours_schedule_id: Type.String(), id: Type.String() }),
    ),
    tbValidator(
      'header',
      Type.Object({ 'intercom-version': Type.Optional(IntercomVersionSchema) }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/office_hours_schedules/:office_hours_schedule_id/office_hours_exceptions/:id',
    tbValidator(
      'param',
      Type.Object({ office_hours_schedule_id: Type.String(), id: Type.String() }),
    ),
    tbValidator(
      'header',
      Type.Object({ 'intercom-version': Type.Optional(IntercomVersionSchema) }),
    ),
    tbValidator('json', UpdateOfficeHoursExceptionRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/office_hours_schedules/:office_hours_schedule_id/office_hours_exceptions/:id',
    tbValidator(
      'param',
      Type.Object({ office_hours_schedule_id: Type.String(), id: Type.String() }),
    ),
    tbValidator(
      'header',
      Type.Object({ 'intercom-version': Type.Optional(IntercomVersionSchema) }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/office_hours_schedules/:office_hours_schedule_id/office_hours_exceptions',
    tbValidator('param', Type.Object({ office_hours_schedule_id: Type.String() })),
    tbValidator(
      'header',
      Type.Object({ 'intercom-version': Type.Optional(IntercomVersionSchema) }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/office_hours_schedules/:office_hours_schedule_id/office_hours_exceptions',
    tbValidator('param', Type.Object({ office_hours_schedule_id: Type.String() })),
    tbValidator(
      'header',
      Type.Object({ 'intercom-version': Type.Optional(IntercomVersionSchema) }),
    ),
    tbValidator('json', CreateOfficeHoursExceptionRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/office_hours_schedules/:id',
    tbValidator('param', Type.Object({ id: Type.String() })),
    tbValidator(
      'header',
      Type.Object({ 'intercom-version': Type.Optional(IntercomVersionSchema) }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/office_hours_schedules/:id',
    tbValidator('param', Type.Object({ id: Type.String() })),
    tbValidator(
      'header',
      Type.Object({ 'intercom-version': Type.Optional(IntercomVersionSchema) }),
    ),
    tbValidator('json', UpdateOfficeHoursScheduleRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/office_hours_schedules/:id',
    tbValidator('param', Type.Object({ id: Type.String() })),
    tbValidator(
      'header',
      Type.Object({ 'intercom-version': Type.Optional(IntercomVersionSchema) }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/office_hours_schedules',
    tbValidator(
      'header',
      Type.Object({ 'intercom-version': Type.Optional(IntercomVersionSchema) }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/office_hours_schedules',
    tbValidator(
      'header',
      Type.Object({ 'intercom-version': Type.Optional(IntercomVersionSchema) }),
    ),
    tbValidator('json', CreateOfficeHoursScheduleRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
