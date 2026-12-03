import { Hono } from 'hono'
import {
  getAlarmModelsHandler,
  postAlarmModelsHandler,
  getAlarmModelsAlarmModelNameHandler,
  postAlarmModelsAlarmModelNameHandler,
  deleteAlarmModelsAlarmModelNameHandler,
  getAlarmModelsAlarmModelNameVersionsHandler,
} from '../routes'

export const alarmModelsHandler = new Hono()
  .get(
    '/alarm-models',
    getAlarmModelsHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/alarm-models',
    postAlarmModelsHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/alarm-models/:alarmModelName',
    getAlarmModelsAlarmModelNameHandler(async (c, { param, query, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/alarm-models/:alarmModelName',
    postAlarmModelsAlarmModelNameHandler(async (c, { param, header, json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/alarm-models/:alarmModelName',
    deleteAlarmModelsAlarmModelNameHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/alarm-models/:alarmModelName/versions',
    getAlarmModelsAlarmModelNameVersionsHandler(async (c, { param, query, header }) => { throw new Error('Not implemented') }),
  )
