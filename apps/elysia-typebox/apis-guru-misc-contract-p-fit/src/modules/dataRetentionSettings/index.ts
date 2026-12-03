import { Elysia, t } from 'elysia'
import {
  DataRetentionAtomModelSchema,
  DataRetentionModelSchema,
  DataRetentionModelPatchSchema,
  ScopeModelSchema,
} from '../../components/schemas'
import { DataRetentionSettingsModel } from './model'

export const dataRetentionSettings = new Elysia()
  .model({
    DataRetentionAtomModel: DataRetentionAtomModelSchema,
    DataRetentionModel: DataRetentionModelSchema,
    DataRetentionModelPatch: DataRetentionModelPatchSchema,
    ScopeModel: ScopeModelSchema,
  })
  .get('/data_retention_settings', ({ headers }) => { throw new Error('Not implemented') }, {
    headers: DataRetentionSettingsModel.get_data_retention_resourceHeaders,
    response: {
      200: DataRetentionSettingsModel.get_data_retention_resourceResponse200,
      403: t.Void(),
    },
    detail: {
      tags: ['data_retention_settings'],
      summary: 'Get all data retention settings',
      description: '**Permission required:** read_data_retention_settings',
      operationId: 'get_data_retention_resource',
    },
  })
  .get('/data_retention_settings/:level/:id', ({ params, headers }) => { throw new Error('Not implemented') }, {
    params: DataRetentionSettingsModel.getData_retention_settingsByLevelByIdParams,
    headers: DataRetentionSettingsModel.getData_retention_settingsByLevelByIdHeaders,
    response: { 200: 'DataRetentionModel', 403: t.Void() },
    detail: {
      tags: ['data_retention_settings'],
      summary: 'Get scoped data retention settings',
      description: '**Permission required:** read_data_retention_settings',
      operationId: 'getData_retention_settingsByLevelById',
    },
  })
  .delete('/data_retention_settings/:level/:id', ({ params }) => { throw new Error('Not implemented') }, {
    params: DataRetentionSettingsModel.delete_data_retention_resourceParams,
    response: { 204: t.Void(), 403: t.Void(), 404: t.Void() },
    detail: {
      tags: ['data_retention_settings'],
      summary: 'Delete scoped sampling settings',
      description: '**Permission required:** edit_data_retention_settings',
      operationId: 'delete_data_retention_resource',
    },
  })
  .patch('/data_retention_settings/:level/:id', ({ params, headers, body }) => { throw new Error('Not implemented') }, {
    params: DataRetentionSettingsModel.patch_data_retention_resourceParams,
    headers: DataRetentionSettingsModel.patch_data_retention_resourceHeaders,
    body: 'DataRetentionModelPatch',
    response: { 200: 'DataRetentionModel', 403: t.Void() },
    detail: {
      tags: ['data_retention_settings'],
      summary: 'Update scoped data retention settings',
      description: '**Permission required:** edit_data_retention_settings',
      operationId: 'patch_data_retention_resource',
    },
  })
