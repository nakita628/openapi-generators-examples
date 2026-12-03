import { Elysia, t } from 'elysia'
import {
  FieldSettingsDictModelSchema,
  FieldSettingsModelSchema,
  KeyValyePairSettingsModelSchema,
  PredictorModelGetSchema,
  PredictorSettingModelSchema,
  SpanDictModelSchema,
  TableExtractionSettingsModelSchema,
} from '../../components/schemas'
import { PredictorSettingsModel } from './model'

export const predictorSettings = new Elysia()
  .model({
    FieldSettingsDictModel: FieldSettingsDictModelSchema,
    FieldSettingsModel: FieldSettingsModelSchema,
    KeyValyePairSettingsModel: KeyValyePairSettingsModelSchema,
    PredictorModelGet: PredictorModelGetSchema,
    PredictorSettingModel: PredictorSettingModelSchema,
    SpanDictModel: SpanDictModelSchema,
    TableExtractionSettingsModel: TableExtractionSettingsModelSchema,
  })
  .get('/predictor_settings', ({ headers }) => { throw new Error('Not implemented') }, {
    headers: PredictorSettingsModel.get_predictor_settings_resourceHeaders,
    response: {
      200: PredictorSettingsModel.get_predictor_settings_resourceResponse200,
      403: t.Void(),
    },
    detail: {
      tags: ['predictor_settings'],
      summary: 'Get all predictor settings',
      description: '**Permission required:** edit_predictor_settings',
      operationId: 'get_predictor_settings_resource',
    },
  })
  .get('/predictor_settings/:scope', ({ params, headers }) => { throw new Error('Not implemented') }, {
    params: PredictorSettingsModel.get_predictor_setting_resourceParams,
    headers: PredictorSettingsModel.get_predictor_setting_resourceHeaders,
    response: { 200: 'PredictorModelGet', 403: t.Void() },
    detail: {
      tags: ['predictor_settings'],
      summary: 'Get scoped predictor settings',
      description: '**Permission required:** edit_predictor_settings',
      operationId: 'get_predictor_setting_resource',
    },
  })
  .delete('/predictor_settings/:scope', ({ params }) => { throw new Error('Not implemented') }, {
    params: PredictorSettingsModel.delete_predictor_setting_resourceParams,
    response: { 204: t.Void(), 403: t.Void(), 404: t.Void() },
    detail: {
      tags: ['predictor_settings'],
      summary: 'Delete scoped predictor settings',
      description: '**Permission required:** edit_predictor_settings',
      operationId: 'delete_predictor_setting_resource',
    },
  })
  .patch('/predictor_settings/:scope', ({ params, headers, body }) => { throw new Error('Not implemented') }, {
    params: PredictorSettingsModel.patch_predictor_setting_resourceParams,
    headers: PredictorSettingsModel.patch_predictor_setting_resourceHeaders,
    body: 'PredictorSettingModel',
    response: { 200: 'PredictorModelGet', 403: t.Void() },
    detail: {
      tags: ['predictor_settings'],
      summary: 'Update scoped predictor settings',
      description: '**Permission required:** edit_predictor_settings',
      operationId: 'patch_predictor_setting_resource',
    },
  })
