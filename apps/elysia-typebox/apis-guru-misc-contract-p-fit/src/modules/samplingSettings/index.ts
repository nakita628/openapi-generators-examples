import { Elysia, t } from 'elysia'
import { SamplingModelGetSchema, SamplingModelPatchSchema } from '../../components/schemas'
import { SamplingSettingsModel } from './model'

export const samplingSettings = new Elysia()
  .model({ SamplingModelGet: SamplingModelGetSchema, SamplingModelPatch: SamplingModelPatchSchema })
  .get('/sampling_settings', ({ headers }) => { throw new Error('Not implemented') }, {
    headers: SamplingSettingsModel.get_setting_samplings_resourceHeaders,
    response: {
      200: SamplingSettingsModel.get_setting_samplings_resourceResponse200,
      403: t.Void(),
    },
    detail: {
      tags: ['sampling_settings'],
      summary: 'Get all sampling settings',
      description: '**Permission required:** edit_sampling_settings / review',
      operationId: 'get_setting_samplings_resource',
    },
  })
  .get('/sampling_settings/:scope', ({ params, headers }) => { throw new Error('Not implemented') }, {
    params: SamplingSettingsModel.get_setting_sampling_resourceParams,
    headers: SamplingSettingsModel.get_setting_sampling_resourceHeaders,
    response: { 200: 'SamplingModelGet', 403: t.Void() },
    detail: {
      tags: ['sampling_settings'],
      summary: 'Get scoped sampling settings',
      description: '**Permission required:** edit_sampling_settings / review',
      operationId: 'get_setting_sampling_resource',
    },
  })
  .delete('/sampling_settings/:scope', ({ params }) => { throw new Error('Not implemented') }, {
    params: SamplingSettingsModel.delete_setting_sampling_resourceParams,
    response: { 204: t.Void(), 403: t.Void(), 404: t.Void() },
    detail: {
      tags: ['sampling_settings'],
      summary: 'Delete scoped sampling settings',
      description: '**Permission required:** edit_sampling_settings',
      operationId: 'delete_setting_sampling_resource',
    },
  })
  .patch('/sampling_settings/:scope', ({ params, headers, body }) => { throw new Error('Not implemented') }, {
    params: SamplingSettingsModel.patch_setting_sampling_resourceParams,
    headers: SamplingSettingsModel.patch_setting_sampling_resourceHeaders,
    body: 'SamplingModelPatch',
    response: { 200: 'SamplingModelGet', 403: t.Void() },
    detail: {
      tags: ['sampling_settings'],
      summary: 'Update scoped sampling settings',
      description: '**Permission required:** edit_sampling_settings',
      operationId: 'patch_setting_sampling_resource',
    },
  })
