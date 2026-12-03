import { Hono } from 'hono'
import {
  postAssistantA11yModeHandler,
  getAssistantAlarmsHandler,
  postAssistantAlarmsDeleteHandler,
  postAssistantAlarmsVolumeHandler,
  postAssistantCheckReadyStatusHandler,
  postAssistantNotificationsHandler,
  postAssistantSetNightModeParamsHandler,
} from '../routes'

export const assistantHandler = new Hono()
  .post(
    '/assistant/a11y_mode',
    postAssistantA11yModeHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/assistant/alarms',
    getAssistantAlarmsHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .post(
    '/assistant/alarms/delete',
    postAssistantAlarmsDeleteHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/assistant/alarms/volume',
    postAssistantAlarmsVolumeHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/assistant/check_ready_status',
    postAssistantCheckReadyStatusHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/assistant/notifications',
    postAssistantNotificationsHandler(async (c, { header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/assistant/set_night_mode_params',
    postAssistantSetNightModeParamsHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
