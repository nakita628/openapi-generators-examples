import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { Schema } from 'effect'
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
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ office_hours_schedule_id: Schema.String, id: Schema.String }),
      ),
    ),
    sValidator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({ 'intercom-version': Schema.optionalKey(IntercomVersionSchema) }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/office_hours_schedules/:office_hours_schedule_id/office_hours_exceptions/:id',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ office_hours_schedule_id: Schema.String, id: Schema.String }),
      ),
    ),
    sValidator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({ 'intercom-version': Schema.optionalKey(IntercomVersionSchema) }),
      ),
    ),
    sValidator('json', Schema.toStandardSchemaV1(UpdateOfficeHoursExceptionRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/office_hours_schedules/:office_hours_schedule_id/office_hours_exceptions/:id',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ office_hours_schedule_id: Schema.String, id: Schema.String }),
      ),
    ),
    sValidator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({ 'intercom-version': Schema.optionalKey(IntercomVersionSchema) }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/office_hours_schedules/:office_hours_schedule_id/office_hours_exceptions',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ office_hours_schedule_id: Schema.String })),
    ),
    sValidator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({ 'intercom-version': Schema.optionalKey(IntercomVersionSchema) }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/office_hours_schedules/:office_hours_schedule_id/office_hours_exceptions',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ office_hours_schedule_id: Schema.String })),
    ),
    sValidator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({ 'intercom-version': Schema.optionalKey(IntercomVersionSchema) }),
      ),
    ),
    sValidator('json', Schema.toStandardSchemaV1(CreateOfficeHoursExceptionRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/office_hours_schedules/:id',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String }))),
    sValidator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({ 'intercom-version': Schema.optionalKey(IntercomVersionSchema) }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/office_hours_schedules/:id',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String }))),
    sValidator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({ 'intercom-version': Schema.optionalKey(IntercomVersionSchema) }),
      ),
    ),
    sValidator('json', Schema.toStandardSchemaV1(UpdateOfficeHoursScheduleRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/office_hours_schedules/:id',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String }))),
    sValidator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({ 'intercom-version': Schema.optionalKey(IntercomVersionSchema) }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/office_hours_schedules',
    sValidator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({ 'intercom-version': Schema.optionalKey(IntercomVersionSchema) }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/office_hours_schedules',
    sValidator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({ 'intercom-version': Schema.optionalKey(IntercomVersionSchema) }),
      ),
    ),
    sValidator('json', Schema.toStandardSchemaV1(CreateOfficeHoursScheduleRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
