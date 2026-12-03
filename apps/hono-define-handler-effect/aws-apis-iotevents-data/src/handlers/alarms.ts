import { Hono } from 'hono'
import {
  postAlarmsAcknowledgeHandler,
  postAlarmsDisableHandler,
  postAlarmsEnableHandler,
  postAlarmsResetHandler,
  postAlarmsSnoozeHandler,
  getAlarmsAlarmModelNameKeyValuesIndexHandler,
  getAlarmsAlarmModelNameHandler,
} from '../routes'

export const alarmsHandler = new Hono()
  .post(
    '/alarms/acknowledge',
    postAlarmsAcknowledgeHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/alarms/disable',
    postAlarmsDisableHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/alarms/enable',
    postAlarmsEnableHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/alarms/reset',
    postAlarmsResetHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/alarms/snooze',
    postAlarmsSnoozeHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/alarms/:alarmModelName/keyValues/',
    getAlarmsAlarmModelNameKeyValuesIndexHandler(async (c, { param, query, header }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/alarms/:alarmModelName',
    getAlarmsAlarmModelNameHandler(async (c, { param, query, header }) => { throw new Error('Not implemented') }),
  )
