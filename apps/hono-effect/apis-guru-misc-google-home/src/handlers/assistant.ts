import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { Schema } from 'effect'
import {
  AccessibilityRequestSchema,
  AlarmVolumeRequestSchema,
  CheckReadyStatusRequestSchema,
  DeleteAlarmsandTimersRequestSchema,
  NightModesettingsRequestSchema,
} from '../components'

export const assistantHandler = new Hono()
  .post(
    '/assistant/a11y_mode',
    sValidator('json', Schema.toStandardSchemaV1(AccessibilityRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/assistant/alarms', (c) => { throw new Error('Not implemented') })
  .post(
    '/assistant/alarms/delete',
    sValidator('json', Schema.toStandardSchemaV1(DeleteAlarmsandTimersRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/assistant/alarms/volume',
    sValidator('json', Schema.toStandardSchemaV1(AlarmVolumeRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/assistant/check_ready_status',
    sValidator('json', Schema.toStandardSchemaV1(CheckReadyStatusRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/assistant/notifications',
    sValidator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'content-type': Schema.String.annotate({ jsonSchemaExamples: ['application/json'] }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/assistant/set_night_mode_params',
    sValidator('json', Schema.toStandardSchemaV1(NightModesettingsRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
