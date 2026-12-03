import { Elysia, t } from 'elysia'
import {
  SettingThresholdModelGetSchema,
  SettingThresholdModelPatchSchema,
  ThresholdModelSchema,
} from '../../components/schemas'
import { ThresholdSettingsModel } from './model'

export const thresholdSettings = new Elysia()
  .model({
    SettingThresholdModelGet: SettingThresholdModelGetSchema,
    SettingThresholdModelPatch: SettingThresholdModelPatchSchema,
    ThresholdModel: ThresholdModelSchema,
  })
  .get('/threshold_settings', ({ headers }) => { throw new Error('Not implemented') }, {
    headers: ThresholdSettingsModel.get_settings_threshold_resourceHeaders,
    response: {
      200: ThresholdSettingsModel.get_settings_threshold_resourceResponse200,
      403: t.Void(),
    },
    detail: {
      tags: ['threshold_settings'],
      summary: 'Get all thresholds settings',
      description: '**Permission required:** read_thresholds_settings / review',
      operationId: 'get_settings_threshold_resource',
    },
  })
  .get('/threshold_settings/:scope', ({ params, query, headers }) => { throw new Error('Not implemented') }, {
    params: ThresholdSettingsModel.get_setting_threshold_resourceParams,
    query: ThresholdSettingsModel.get_setting_threshold_resourceQuery,
    headers: ThresholdSettingsModel.get_setting_threshold_resourceHeaders,
    response: { 200: 'SettingThresholdModelGet', 403: t.Void() },
    detail: {
      tags: ['threshold_settings'],
      summary: 'Get the scoped thresholds settings',
      description: '**Permission required:** read_thresholds_settings / review',
      operationId: 'get_setting_threshold_resource',
    },
  })
  .delete('/threshold_settings/:scope', ({ params }) => { throw new Error('Not implemented') }, {
    params: ThresholdSettingsModel.delete_setting_threshold_resourceParams,
    response: { 204: t.Void(), 403: t.Void(), 404: t.Void() },
    detail: {
      tags: ['threshold_settings'],
      summary: 'Delete the thresholds settings',
      description: '**Permission required:** edit_thresholds_settings',
      operationId: 'delete_setting_threshold_resource',
    },
  })
  .patch('/threshold_settings/:scope', ({ params, headers, body }) => { throw new Error('Not implemented') }, {
    params: ThresholdSettingsModel.patch_setting_threshold_resourceParams,
    headers: ThresholdSettingsModel.patch_setting_threshold_resourceHeaders,
    body: 'SettingThresholdModelPatch',
    response: { 200: 'SettingThresholdModelGet', 403: t.Void() },
    detail: {
      tags: ['threshold_settings'],
      summary: 'Update the scoped thresholds settings',
      description: '**Permission required:** edit_thresholds_settings',
      operationId: 'patch_setting_threshold_resource',
    },
  })
