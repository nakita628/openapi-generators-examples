import { Elysia } from 'elysia'
import {
  ConnectErrorSchema,
  ConnectErrorDetailsAnySchema,
  SettingsV1DeleteRecordingRuleRequestSchema,
  SettingsV1DeleteRecordingRuleResponseSchema,
  SettingsV1GetRecordingRuleRequestSchema,
  SettingsV1GetRecordingRuleResponseSchema,
  SettingsV1ListRecordingRulesRequestSchema,
  SettingsV1ListRecordingRulesResponseSchema,
  SettingsV1MetricTypeSchema,
  SettingsV1RecordingRuleSchema,
  SettingsV1StacktraceFilterSchema,
  SettingsV1StacktraceFilterFunctionNameSchema,
  SettingsV1UpsertRecordingRuleRequestSchema,
  SettingsV1UpsertRecordingRuleResponseSchema,
  TypesV1LabelPairSchema,
} from '../../components/schemas'
import { SettingsV1RecordingrulesserviceModel } from './model'

export const settingsV1Recordingrulesservice = new Elysia()
  .model({
    ConnectError: ConnectErrorSchema,
    ConnectErrorDetailsAny: ConnectErrorDetailsAnySchema,
    SettingsV1DeleteRecordingRuleRequest: SettingsV1DeleteRecordingRuleRequestSchema,
    SettingsV1DeleteRecordingRuleResponse: SettingsV1DeleteRecordingRuleResponseSchema,
    SettingsV1GetRecordingRuleRequest: SettingsV1GetRecordingRuleRequestSchema,
    SettingsV1GetRecordingRuleResponse: SettingsV1GetRecordingRuleResponseSchema,
    SettingsV1ListRecordingRulesRequest: SettingsV1ListRecordingRulesRequestSchema,
    SettingsV1ListRecordingRulesResponse: SettingsV1ListRecordingRulesResponseSchema,
    SettingsV1MetricType: SettingsV1MetricTypeSchema,
    SettingsV1RecordingRule: SettingsV1RecordingRuleSchema,
    SettingsV1StacktraceFilter: SettingsV1StacktraceFilterSchema,
    SettingsV1StacktraceFilterFunctionName: SettingsV1StacktraceFilterFunctionNameSchema,
    SettingsV1UpsertRecordingRuleRequest: SettingsV1UpsertRecordingRuleRequestSchema,
    SettingsV1UpsertRecordingRuleResponse: SettingsV1UpsertRecordingRuleResponseSchema,
    TypesV1LabelPair: TypesV1LabelPairSchema,
  })
  .post('/settings.v1.RecordingRulesService/DeleteRecordingRule', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers:
      SettingsV1RecordingrulesserviceModel.settingsV1RecordingRulesServiceDeleteRecordingRuleHeaders,
    body: 'SettingsV1DeleteRecordingRuleRequest',
    response: { 200: 'SettingsV1DeleteRecordingRuleResponse', default: 'ConnectError' },
    detail: {
      tags: ['settings.v1.RecordingRulesService'],
      summary: 'DeleteRecordingRule',
      operationId: 'settings.v1.RecordingRulesService.DeleteRecordingRule',
    },
  })
  .post('/settings.v1.RecordingRulesService/GetRecordingRule', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers:
      SettingsV1RecordingrulesserviceModel.settingsV1RecordingRulesServiceGetRecordingRuleHeaders,
    body: 'SettingsV1GetRecordingRuleRequest',
    response: { 200: 'SettingsV1GetRecordingRuleResponse', default: 'ConnectError' },
    detail: {
      tags: ['settings.v1.RecordingRulesService'],
      summary: 'GetRecordingRule',
      operationId: 'settings.v1.RecordingRulesService.GetRecordingRule',
    },
  })
  .post('/settings.v1.RecordingRulesService/ListRecordingRules', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers:
      SettingsV1RecordingrulesserviceModel.settingsV1RecordingRulesServiceListRecordingRulesHeaders,
    body: 'SettingsV1ListRecordingRulesRequest',
    response: { 200: 'SettingsV1ListRecordingRulesResponse', default: 'ConnectError' },
    detail: {
      tags: ['settings.v1.RecordingRulesService'],
      summary: 'ListRecordingRules',
      operationId: 'settings.v1.RecordingRulesService.ListRecordingRules',
    },
  })
  .post('/settings.v1.RecordingRulesService/UpsertRecordingRule', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers:
      SettingsV1RecordingrulesserviceModel.settingsV1RecordingRulesServiceUpsertRecordingRuleHeaders,
    body: 'SettingsV1UpsertRecordingRuleRequest',
    response: { 200: 'SettingsV1UpsertRecordingRuleResponse', default: 'ConnectError' },
    detail: {
      tags: ['settings.v1.RecordingRulesService'],
      summary: 'UpsertRecordingRule',
      operationId: 'settings.v1.RecordingRulesService.UpsertRecordingRule',
    },
  })
