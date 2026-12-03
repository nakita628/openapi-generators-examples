import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type } from 'typebox'
import {
  AccessibilityRequestSchema,
  AlarmVolumeRequestSchema,
  CheckReadyStatusRequestSchema,
  DeleteAlarmsandTimersRequestSchema,
  NightModesettingsRequestSchema,
} from '../components'

export const assistantHandler = new Hono()
  .post('/assistant/a11y_mode', tbValidator('json', AccessibilityRequestSchema), (c) => { throw new Error('Not implemented') })
  .get('/assistant/alarms', (c) => { throw new Error('Not implemented') })
  .post(
    '/assistant/alarms/delete',
    tbValidator('json', DeleteAlarmsandTimersRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/assistant/alarms/volume', tbValidator('json', AlarmVolumeRequestSchema), (c) => { throw new Error('Not implemented') })
  .post(
    '/assistant/check_ready_status',
    tbValidator('json', CheckReadyStatusRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/assistant/notifications',
    tbValidator(
      'header',
      Type.Object({ 'content-type': Type.String({ examples: ['application/json'] }) }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/assistant/set_night_mode_params',
    tbValidator('json', NightModesettingsRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
