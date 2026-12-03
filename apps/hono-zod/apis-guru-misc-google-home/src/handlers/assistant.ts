import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'
import {
  AccessibilityRequestSchema,
  AlarmVolumeRequestSchema,
  CheckReadyStatusRequestSchema,
  DeleteAlarmsandTimersRequestSchema,
  NightModesettingsRequestSchema,
} from '../components'

export const assistantHandler = new Hono()
  .post('/assistant/a11y_mode', sValidator('json', AccessibilityRequestSchema), (c) => { throw new Error('Not implemented') })
  .get('/assistant/alarms', (c) => { throw new Error('Not implemented') })
  .post(
    '/assistant/alarms/delete',
    sValidator('json', DeleteAlarmsandTimersRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/assistant/alarms/volume', sValidator('json', AlarmVolumeRequestSchema), (c) => { throw new Error('Not implemented') })
  .post(
    '/assistant/check_ready_status',
    sValidator('json', CheckReadyStatusRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/assistant/notifications',
    sValidator(
      'header',
      z.object({ 'content-type': z.string().meta({ examples: ['application/json'] }) }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/assistant/set_night_mode_params',
    sValidator('json', NightModesettingsRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
