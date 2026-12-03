import { Hono } from 'hono'
import {
  postSettingsV1RecordingRulesServiceDeleteRecordingRuleHandler,
  postSettingsV1RecordingRulesServiceGetRecordingRuleHandler,
  postSettingsV1RecordingRulesServiceListRecordingRulesHandler,
  postSettingsV1RecordingRulesServiceUpsertRecordingRuleHandler,
} from '../routes'

export const settingsV1RecordingRulesServiceHandler = new Hono()
  .post(
    '/settings.v1.RecordingRulesService/DeleteRecordingRule',
    postSettingsV1RecordingRulesServiceDeleteRecordingRuleHandler(
      async (c, { header, json }) => { throw new Error('Not implemented') },
    ),
  )
  .post(
    '/settings.v1.RecordingRulesService/GetRecordingRule',
    postSettingsV1RecordingRulesServiceGetRecordingRuleHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/settings.v1.RecordingRulesService/ListRecordingRules',
    postSettingsV1RecordingRulesServiceListRecordingRulesHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/settings.v1.RecordingRulesService/UpsertRecordingRule',
    postSettingsV1RecordingRulesServiceUpsertRecordingRuleHandler(
      async (c, { header, json }) => { throw new Error('Not implemented') },
    ),
  )
